import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import PhotoBand from "@/components/PhotoBand";
import Phone from "@/components/Phone";
import { church, giving, pillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Give to The StoreHouse Church in Oxford, North Carolina through Tithe.ly, or find another way to put something into the house.",
};

export default function Give() {
  return (
    <>
      <PageHead
        eyebrow="Give"
        title={
          <>
            Every gift goes
            <br />
            into a house that is
            <br />
            still being built.
          </>
        }
        lead="Giving here is not paying for a building we already have. It is the launch, the chairs, the meals, the school supplies and the resources we want to put into Oxford’s hands."
      />

      <PhotoBand {...pillars[0].photo} position="center 40%" />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <div className="grain border border-gold/40 bg-navy p-8 sm:p-10">
              <div className="relative z-10">
                <p className="eyebrow text-gold">Give online</p>
                <h2 className="mt-4 font-display text-4xl text-cream">
                  Through {giving.provider}
                </h2>
                <p className="mt-4 leading-relaxed text-cream/75">
                  One-off or repeating, card or bank. This is {giving.provider}’s own secure
                  form — we never see your card details.
                </p>
                <div className="mt-8 overflow-hidden rounded-sm bg-white">
                  <iframe
                    src={giving.url}
                    title={`Give to The StoreHouse through ${giving.provider}`}
                    className="block h-[860px] w-full border-0"
                    allow="payment"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-sm text-cream/60">
                  Form not loading?{" "}
                  <a
                    href={giving.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-gold"
                  >
                    Open it in a new tab
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-10 space-y-8">
              <div>
                <h2 className="font-display text-2xl text-cream">Give in person</h2>
                <p className="mt-3 leading-relaxed text-cream/75">
                  Once we are gathering, there will be a box at the back — no passing, no
                  pressure, no names read out.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl text-cream">Give something other than money</h2>
                <p className="mt-3 leading-relaxed text-cream/75">
                  Time and talent count. Set-up, worship, kids, hospitality, prayer, community
                  care — the launch team is where that goes.
                </p>
                <Link href="/launch-team" className="btn btn-line mt-5">
                  Join the launch team
                </Link>
              </div>
              <div>
                <h2 className="font-display text-2xl text-cream">Wear the House</h2>
                <p className="mt-3 leading-relaxed text-cream/75">
                  There is a StoreHouse merch store, and what it makes comes back here.
                </p>
                <a href={church.merch} className="btn btn-line mt-5" rel="noreferrer">
                  StoreHouse merch
                </a>
              </div>
            </div>
          </div>

          <aside data-reveal>
            <div className="border border-navyline/40 p-7">
              <h2 className="eyebrow text-gold">Where it goes</h2>
              <ul className="mt-5 space-y-4 leading-relaxed text-cream/75">
                <li>Free meals and groceries for families under pressure.</li>
                <li>School supplies, Bibles and essential resources.</li>
                <li>Children’s activities, mentoring and next-generation work.</li>
                <li>The ordinary cost of getting a new church off the ground.</li>
              </ul>
              <p className="mt-6 text-sm text-cream/50">
                Those are the things The StoreHouse has said it wants to do first in {church.city}.
              </p>
            </div>

            <div className="mt-8 border border-navyline/40 p-7">
              <h2 className="eyebrow text-gold">Questions about giving</h2>
              <p className="mt-4 leading-relaxed text-cream/75">
                Ask. Nobody will put you on a list for asking.
              </p>
              <p className="mt-5">
                <Phone className="time text-lg hover:text-gold" />
              </p>
              <Link href="/contact" className="btn btn-line mt-6">
                Send a message
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
