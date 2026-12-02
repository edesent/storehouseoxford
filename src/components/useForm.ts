"use client";

import { useCallback, useEffect, useState } from "react";

export type FormKind = "prayer" | "contact";

/** A live conversation the form opened in the church's Slack. */
export type ChatSession = { sessionId: string; name: string };

const KEEP_MS = 1000 * 60 * 60 * 24 * 14;
const storageKey = (kind: FormKind) => `storehouse-conversation-${kind}`;

function loadSaved(kind: FormKind): ChatSession | null {
  try {
    const raw = localStorage.getItem(storageKey(kind));
    if (!raw) return null;
    const d = JSON.parse(raw) as ChatSession & { ts: number };
    if (!d.sessionId || Date.now() - d.ts > KEEP_MS) return null;
    return { sessionId: d.sessionId, name: d.name };
  } catch {
    return null;
  }
}

function save(kind: FormKind, c: ChatSession | null) {
  try {
    if (c) localStorage.setItem(storageKey(kind), JSON.stringify({ ...c, ts: Date.now() }));
    else localStorage.removeItem(storageKey(kind));
  } catch {}
}

/**
 * Fetches a signed load-time token and posts a form to /api/form. When the
 * message opened a conversation, `chat` holds it (and is remembered, so a
 * visitor who comes back still sees the replies).
 */
export function useForm(kind: FormKind) {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [chat, setChat] = useState<ChatSession | null>(null);

  useEffect(() => {
    fetch("/api/form", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setToken(d.token ?? ""))
      .catch(() => {});
    setChat(loadSaved(kind));
  }, [kind]);

  const submit = useCallback(
    async (fields: Record<string, unknown>) => {
      setStatus("sending");
      setError("");
      try {
        const res = await fetch("/api/form", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...fields, kind, token }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || "Something went wrong. Please message us on Facebook instead.");
          setStatus("error");
          return;
        }
        if (data.chat?.sessionId) {
          setChat(data.chat);
          save(kind, data.chat);
        }
        setStatus("sent");
      } catch {
        setError("We couldn’t reach the server. Please message us on Facebook instead.");
        setStatus("error");
      }
    },
    [kind, token],
  );

  /** Close the conversation on this device and show a fresh form. */
  const reset = useCallback(() => {
    save(kind, null);
    setChat(null);
    setStatus("idle");
  }, [kind]);

  return { submit, status, error, chat, reset };
}
