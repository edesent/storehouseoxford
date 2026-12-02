"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { chat } from "@/lib/chat";
import type { ChatSession } from "@/components/useForm";

type Msg = { sender: "user" | "agent"; name?: string; text: string; timestamp: number };

const POLL_MS = 3000;

// Messages are written in Slack markdown; show them as plain text.
const plain = (t: string) =>
  t
    .split("\n")
    .filter((l) => !/— .+ website\*?$/.test(l)) // the form's own headline, meant for Slack
    .join("\n")
    .trim()
    .replace(/\*([^*\n]+)\*/g, "$1").replace(/(^|\n)_([^_\n]+)_/g, "$1$2").replace(/(^|\n)>/g, "$1");

const time = (ts: number) =>
  new Date(ts).toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" });

/**
 * The conversation a form opened. The pastor answers inside the Slack thread;
 * replies appear here within a few seconds, and the visitor can write back.
 */
export default function Conversation({
  session,
  onReset,
}: {
  session: ChatSession;
  onReset: () => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [closed, setClosed] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const last = useRef(0);
  const list = useRef<HTMLDivElement>(null);

  const poll = useCallback(async () => {
    try {
      const res = await fetch(
        `${chat.api}/api/chat/messages?sessionId=${encodeURIComponent(session.sessionId)}&since=${last.current}`,
        { cache: "no-store" },
      );
      if (res.status === 404) return setClosed(true);
      if (!res.ok) return;
      const { messages: fresh } = (await res.json()) as { messages: Msg[] };
      if (!fresh?.length) return;
      last.current = Math.max(last.current, ...fresh.map((m) => m.timestamp));
      setMessages((prev) => {
        const seen = new Set(prev.map((m) => `${m.timestamp}:${m.sender}`));
        return [...prev, ...fresh.filter((m) => !seen.has(`${m.timestamp}:${m.sender}`))];
      });
    } catch {}
  }, [session.sessionId]);

  useEffect(() => {
    poll();
    const id = setInterval(() => {
      if (document.visibilityState === "visible") poll();
    }, POLL_MS);
    return () => clearInterval(id);
  }, [poll]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [messages.length]);

  const send = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    setSending(true);
    setSendError("");
    try {
      const res = await fetch(`${chat.api}/api/chat/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: session.sessionId, text }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDraft("");
      await poll();
    } catch {
      setSendError("That didn’t send. Try again in a moment.");
    } finally {
      setSending(false);
    }
  };

  const answered = messages.some((m) => m.sender === "agent");

  return (
    <div className="border border-gold/50 bg-night/50">
      <div className="border-b border-navyline/50 p-6">
        <p className="font-display text-2xl text-gold">
          {answered ? "Your conversation with the House" : "It’s with Aleik and Kyra now."}
        </p>
        {!answered && (
          <p className="mt-2 text-sm leading-relaxed text-cream/70">
            They’ll answer right here — keep this page open, or come back to it later on this
            device. You can add anything else below.
          </p>
        )}
      </div>

      <div ref={list} className="max-h-[26rem] space-y-4 overflow-y-auto p-6" aria-live="polite">
        {messages.map((m) =>
          m.sender === "user" ? (
            <div key={`${m.timestamp}u`} className="ml-8 sm:ml-16">
              <div className="whitespace-pre-line border border-navyline/60 bg-navy/60 p-4 text-cream/85">
                {plain(m.text)}
              </div>
              <p className="mt-1 text-right text-xs text-cream/40">You · {time(m.timestamp)}</p>
            </div>
          ) : (
            <div key={`${m.timestamp}a`} className="mr-8 sm:mr-16">
              <div className="whitespace-pre-line bg-cream p-4 text-night">{plain(m.text)}</div>
              <p className="mt-1 text-xs text-cream/40">
                {m.name || "The StoreHouse"} · {time(m.timestamp)}
              </p>
            </div>
          ),
        )}
        {!answered && messages.length > 0 && (
          <p className="text-sm italic text-cream/45">Waiting for a reply…</p>
        )}
      </div>

      {closed ? (
        <div className="border-t border-navyline/50 p-6 text-sm text-cream/60">
          This conversation has closed.{" "}
          <button type="button" onClick={onReset} className="underline underline-offset-4 hover:text-gold">
            Send a new message
          </button>
        </div>
      ) : (
        <form
          className="border-t border-navyline/50 p-4 sm:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor={`reply-${session.sessionId}`} className="sr-only">
            Write a reply
          </label>
          <div className="flex gap-3">
            <textarea
              id={`reply-${session.sessionId}`}
              rows={2}
              value={draft}
              maxLength={2000}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              className="field flex-1 resize-none"
              placeholder="Write a reply…"
            />
            <button type="submit" className="btn btn-gold self-end" disabled={sending || !draft.trim()}>
              {sending ? "…" : "Send"}
            </button>
          </div>
          {sendError && <p className="mt-2 text-sm text-gold">{sendError}</p>}
          <p className="mt-3 text-xs text-cream/40">
            <button type="button" onClick={onReset} className="underline underline-offset-4 hover:text-gold">
              Start a new message instead
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
