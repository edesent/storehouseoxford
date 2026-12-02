"use client";

import { useState } from "react";
import Conversation from "@/components/Conversation";
import { useForm } from "@/components/useForm";

/**
 * The contact form. The reason-for-writing options are the ones already on
 * their own Square contact page, and the thank-you is their own wording.
 */
export default function ContactForm({
  topics,
  defaultTopic = "",
  messageLabel = "Tell us what’s on your heart",
  messagePlaceholder = "Tell us what’s on your heart...",
  submit: submitLabel = "Send",
  showTopic = true,
}: {
  topics: string[];
  defaultTopic?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submit?: string;
  showTopic?: boolean;
}) {
  const { submit, status, error, chat, reset } = useForm("contact");
  const [topic, setTopic] = useState(defaultTopic);

  if (chat) {
    return (
      <div>
        {status === "sent" && (
          <p className="mb-5 font-display text-3xl text-gold">You’re connected to the House!</p>
        )}
        <Conversation session={chat} onReset={reset} />
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div className="border border-gold/50 bg-night/50 p-7">
        <p className="font-display text-3xl text-gold">You’re connected to the House!</p>
        <p className="mt-4 leading-relaxed text-cream/80">
          Thank you for reaching out to The StoreHouse Church. We look forward to connecting with
          you and being part of your journey.
        </p>
        <p className="mt-4 font-display text-xl italic text-cream">There’s a place for you here.</p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          topic: showTopic ? topic : defaultTopic,
          message: f.get("message"),
          website: f.get("website"),
        });
      }}
    >
      <div>
        <label className="eyebrow block pb-2 text-cream/60" htmlFor="cf-name">
          Full name
        </label>
        <input id="cf-name" name="name" required autoComplete="name" className="field" placeholder="Full name" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="eyebrow block pb-2 text-cream/60" htmlFor="cf-email">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            placeholder="Email address"
          />
        </div>
        <div>
          <label className="eyebrow block pb-2 text-cream/60" htmlFor="cf-phone">
            Phone number
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field time"
            placeholder="Phone number"
          />
        </div>
      </div>

      {showTopic && (
        <div>
          <label className="eyebrow block pb-2 text-cream/60" htmlFor="cf-topic">
            How can we connect with you?
          </label>
          <select
            id="cf-topic"
            className="field"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="">How can we connect with you?</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="eyebrow block pb-2 text-cream/60" htmlFor="cf-message">
          {messageLabel}
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          className="field"
          placeholder={messagePlaceholder}
        />
      </div>

      {/* honeypot */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      {error && <p className="text-gold">{error}</p>}

      <button type="submit" className="btn btn-gold w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      <p className="text-sm text-cream/45">
        We read everything that comes through here, and we will not pass your details on to anyone.
      </p>
    </form>
  );
}
