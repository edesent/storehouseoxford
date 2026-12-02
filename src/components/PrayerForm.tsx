"use client";

import Conversation from "@/components/Conversation";
import { useForm } from "@/components/useForm";

/** "House of Prayer" is the first line of their Facebook intro. */
export default function PrayerForm() {
  const { submit, status, error, chat, reset } = useForm("prayer");

  if (chat) {
    return (
      <div>
        {status === "sent" && (
          <p className="mb-5 font-display text-3xl text-gold">We have it, and we will pray.</p>
        )}
        <Conversation session={chat} onReset={reset} />
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div className="border border-gold/50 bg-night/50 p-7">
        <p className="font-display text-3xl text-gold">We have it, and we will pray.</p>
        <p className="mt-4 leading-relaxed text-cream/80">
          Thank you for trusting us with this. It goes straight to Aleik and Kyra, and no further
          than that unless you have asked us to share it.
        </p>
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
          request: f.get("request"),
          name: f.get("name"),
          contact: f.get("contact"),
          confidential: f.get("confidential") === "on",
          wantsCall: f.get("wantsCall") === "on",
          company: f.get("company"),
        });
      }}
    >
      <div>
        <label className="eyebrow block pb-2 text-cream/60" htmlFor="pf-request">
          What can we pray about?
        </label>
        <textarea
          id="pf-request"
          name="request"
          required
          rows={5}
          className="field"
          placeholder="You can say as much or as little as you want."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="eyebrow block pb-2 text-cream/60" htmlFor="pf-name">
            Your name <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input id="pf-name" name="name" className="field" placeholder="Or leave it blank" />
        </div>
        <div>
          <label className="eyebrow block pb-2 text-cream/60" htmlFor="pf-contact">
            Phone or email <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input id="pf-contact" name="contact" className="field" placeholder="So we can reach you" />
        </div>
      </div>

      <label className="flex items-start gap-3 text-cream/75">
        <input type="checkbox" name="confidential" className="mt-1.5 accent-[var(--gold)]" />
        <span>Keep this between me and the pastor.</span>
      </label>
      <label className="flex items-start gap-3 text-cream/75">
        <input type="checkbox" name="wantsCall" className="mt-1.5 accent-[var(--gold)]" />
        <span>I would like someone to call me.</span>
      </label>

      {/* honeypot */}
      <input
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      {error && <p className="text-gold">{error}</p>}

      <button type="submit" className="btn btn-gold w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send this to the pastor"}
      </button>
    </form>
  );
}
