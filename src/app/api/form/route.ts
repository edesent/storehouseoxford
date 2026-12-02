import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { chat } from "@/lib/chat";
import { church } from "@/lib/site";

/**
 * One endpoint for every form on the site: prayer requests and contact.
 * Add a kind (e.g. "pantry", "ride") by writing another *Message() function
 * below and a branch in POST.
 *
 * Every message first opens a conversation in the church's Slack through the
 * website chat backend (src/lib/chat.ts). The response carries the session id,
 * so the form turns into a live conversation on the page: the pastor answers
 * in the Slack thread and the visitor can keep writing back.
 *
 * If the chat can't take it (Slack not connected yet, backend down), the
 * message is emailed instead through Resend (RESEND_API_KEY, FORM_TO,
 * optional FORM_FROM), with Reply-To set to the visitor. FORM_WEBHOOK_URL
 * (Slack/Teams) also still works. With none of those, the endpoint answers
 * 503 and the form tells people to message the church on Facebook.
 *
 * Spam defences: a signed load-time token (GET) that must be at least 3
 * seconds old, a honeypot field, a per-IP rate limit, an allowlist of fields,
 * and a rule that free-text answers may not contain links. Anything that
 * trips a defence gets a fake success and is dropped.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET = process.env.FORM_SECRET || process.env.RESEND_API_KEY || process.env.FORM_WEBHOOK_URL || "";
const MIN_FILL_MS = 3000;
const MAX_AGE_MS = 1000 * 60 * 60 * 6;

function sign(ts: string) {
  return createHmac("sha256", SECRET).update(ts).digest("hex");
}

function tokenOk(token: unknown) {
  if (!SECRET) return true; // nothing to sign with yet; the webhook is unset too
  if (typeof token !== "string") return false;
  const [ts, sig] = token.split(".");
  if (!ts || !sig) return false;
  const expected = Buffer.from(sign(ts));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given))
    return false;
  const age = Date.now() - Number(ts);
  return age >= MIN_FILL_MS && age <= MAX_AGE_MS;
}

export async function GET() {
  const ts = String(Date.now());
  return NextResponse.json(
    { token: SECRET ? `${ts}.${sign(ts)}` : `${ts}.${randomBytes(8).toString("hex")}` },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// Best-effort, per serverless instance.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max = 2000) =>
  typeof v === "string"
    ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max)
    : "";

const hasLink = (s: string) => /(https?:\/\/|www\.|\.(com|net|ru|xyz|top)\b)/i.test(s);
// A "phone or email" answer: an email address is fine, a URL is not.
const badContact = (s: string) => /(https?:\/\/|www\.)/i.test(s) || (/\.(com|net|ru|xyz|top)\b/i.test(s) && !s.includes("@"));
const okEmail = (s: string) => !s || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
const fake = () => NextResponse.json({ ok: true });

type Body = Record<string, unknown>;

function prayerMessage(b: Body) {
  const request = clean(b.request, 3000);
  const name = clean(b.name, 80);
  const contact = clean(b.contact, 120);
  const confidential = b.confidential === true || b.confidential === "on";
  const wantsCall = b.wantsCall === true || b.wantsCall === "on";
  if (!request) return { error: "Please tell us what we can pray about." };
  if ([request, name].some(hasLink) || badContact(contact)) return { spam: true };
  if (wantsCall && !contact) return { error: "Leave a phone number or email so we can reach you." };
  return {
    text: [
      `*🙏 Prayer request — ${church.short} website*`,
      confidential && "_Pastor only — please keep confidential_",
      `>${request.replace(/\n/g, "\n>")}`,
      name && `*Name:* ${name}`,
      contact && `*Contact:* ${contact}`,
      wantsCall && "📞 *Would like someone to call*",
    ]
      .filter(Boolean)
      .join("\n"),
  };
}

function contactMessage(b: Body) {
  const name = clean(b.name, 80);
  const email = clean(b.email, 120);
  const phone = clean(b.phone, 40);
  const topic = clean(b.topic, 60);
  const message = clean(b.message, 4000);
  if (name.split(/\s+/).filter(Boolean).length < 2)
    return { error: "Please give your first and last name." };
  if (!message) return { error: "Please write a message." };
  if (!email && !phone) return { error: "Leave an email or phone so we can reply." };
  if (!okEmail(email)) return { error: "That email address does not look right." };
  if ([name, message, topic].some(hasLink)) return { spam: true };
  return {
    text: [
      `*New message — ${church.short} website*`,
      `*Name:* ${name}`,
      email && `*Email:* ${email}`,
      phone && `*Phone:* ${phone}`,
      topic && `*About:* ${topic}`,
    ]
      .filter(Boolean)
      .concat("", message)
      .join("\n"),
  };
}

// The messages are written in Slack markdown; strip the marks for a plain email.
const plain = (t: string) =>
  t.replace(/\*([^*\n]+)\*/g, "$1").replace(/(^|\n)_([^_\n]+)_/g, "$1$2").replace(/(^|\n)>/g, "$1");

/** Start a chat thread for this submission. Returns the session, or null if chat can't take it. */
async function startChat(body: Body, text: string) {
  const isPrayer = body.kind === "prayer";
  const name = clean(body.name, 80) || (isPrayer ? "Someone (anonymous prayer request)" : "");
  const contact = isPrayer ? clean(body.contact, 120) : "";
  const email = isPrayer ? (contact.includes("@") ? contact : "") : clean(body.email, 120);
  const phone = isPrayer ? (contact.includes("@") ? "" : contact) : clean(body.phone, 40);
  try {
    const start = await fetch(`${chat.api}/api/chat/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apiKey: chat.key, source: "form", name, phone, email }),
      signal: AbortSignal.timeout(8000),
    });
    if (!start.ok) throw new Error(`chat start ${start.status}`);
    const { sessionId, name: shownName } = (await start.json()) as { sessionId: string; name: string };
    const first = await fetch(`${chat.api}/api/chat/message`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, text: text.slice(0, 1990) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!first.ok) throw new Error(`chat message ${first.status}`);
    return { sessionId, name: shownName };
  } catch (err) {
    console.error("chat delivery failed, falling back", err);
    return null;
  }
}

async function sendEmail(key: string, to: string, text: string, visitorEmail: string, host: string) {
  const replyTo = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(visitorEmail) ? visitorEmail : undefined;
  const subject = plain(text.split("\n")[0]).replace(` — ${church.short} website`, "").replace(/^\W+/, "");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORM_FROM || `${church.short} website <forms@dfd.llc>`,
      to: to.split(",").map((a) => a.trim()),
      subject: `[Website] ${subject}`,
      text: `${plain(text)}\n\n—\nSent from the form on ${host}.${replyTo ? " Reply to this email to answer them." : ""}`,
      ...(replyTo && { reply_to: replyTo }),
    }),
  });
  if (!res.ok) throw new Error(`resend ${res.status} ${await res.text().catch(() => "")}`);
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 12_000) return NextResponse.json({ error: "Too long." }, { status: 413 });

  let body: Body;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.website || body.company) return fake();
  if (!tokenOk(body.token)) return fake();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`${body.kind}:${ip}`)) return fake();

  const built =
    body.kind === "prayer"
      ? prayerMessage(body)
      : body.kind === "contact"
        ? contactMessage(body)
        : null;
  if (!built) return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  if ("spam" in built) return fake();
  if ("error" in built) return NextResponse.json({ error: built.error }, { status: 400 });

  const conversation = await startChat(body, built.text);
  if (conversation) return NextResponse.json({ ok: true, chat: conversation });

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.FORM_TO;
  const webhook = process.env.FORM_WEBHOOK_URL;
  if (!(resendKey && to) && !webhook) {
    return NextResponse.json(
      {
        error:
          "Our online form isn’t connected yet. Please message us on Facebook — we’d love to hear from you.",
      },
      { status: 503 },
    );
  }

  try {
    if (resendKey && to) {
      const visitorEmail = clean(body.kind === "prayer" ? body.contact : body.email, 120);
      const host = request.headers.get("host") || "the website";
      await sendEmail(resendKey, to, built.text, visitorEmail, host);
    }
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: built.text }),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    }
  } catch (err) {
    console.error("form delivery failed", err);
    return NextResponse.json(
      { error: "We couldn’t send that just now. Please message us on Facebook instead." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
