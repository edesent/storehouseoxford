import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import PhotoBand from "@/components/PhotoBand";
import Phone from "@/components/Phone";
import { church, services, pillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "The StoreHouse Church is being planted in Oxford, North Carolina. Here is where we are, what to expect, and how to know the moment the doors open.",
};

const expect = [
  {
    q: "What do I wear?",
    a: "Whatever you own. Nobody here is going to look at your shoes.",
  },
  {
    q: "What happens when I walk in?",
    a: "Someone will say hello and mean it, and then leave you alone if that is what you want. House of Prayer, Praise and Worship — in that order, and with Christ at the centre.",
  },
  {
    q: "Can I bring my kids?",
    a: "Please do. Almost a quarter of Oxford is under eighteen and investing in them is one of the five things we have said we are called to do.",
  },
  {
    q: "What if I haven’t been to church in years?",
    a: "Then you are exactly who this house was named for. Regardless of where you have been, what you have experienced or where you are in your spiritual journey, there is room for you in the House.",
  },
];

export default function Visit() {
  return (
    <>
      <PageHead
        eyebrow="Visit"
        title={
          <>
            The doors
            <br />
            aren’t open yet.
          </>
        }
        lead="The StoreHouse is a church plant. We are gathering a launch team first and a congregation second, which means we would rather tell you the truth than give you a time to turn up to."
      />

      <PhotoBand {...pillars[3].photo} position="center 45%" />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div data-reveal>
            <h2 className="font-display text-3xl text-cream">Where we are</h2>
            <p className="mt-4 leading-relaxed text-cream/75">
              We are planting in {church.city}, {church.state} — population {" "}
              <span className="time">8,985</span>. Not a campus of something else. Here.
            </p>
            <p className="mt-4 leading-relaxed text-cream/75">
              Our gathering place is being settled now. The moment it is, it will be on this page
              with the times beside it — and we will tell the launch team first.
            </p>

            <div className="mt-8 border border-navyline/40 p-6">
              <h3 className="eyebrow text-gold">Service times</h3>
              <p className="time mt-4 text-lg text-cream/80">
                {services.length === 0
                  ? "Not set yet. Nothing goes on this page until it is true."
                  : null}
              </p>
              <Link href="/launch-team" className="btn btn-gold mt-6">
                Tell me when it’s set
              </Link>
            </div>

            <div className="mt-8 border border-navyline/40 p-6">
              <h3 className="eyebrow text-gold">Mail and paperwork</h3>
              <p className="time mt-4 leading-relaxed text-cream/80">
                {church.streetNumber} {church.street}, {church.suite}
                <br />
                {church.city}, {church.stateCode} {church.zip}
              </p>
              <p className="mt-3 text-sm text-cream/50">
                That is our mailbox, not a meeting place — please don’t drive to it on a Sunday.
              </p>
              <p className="mt-5">
                <Phone className="time text-lg hover:text-gold" />
              </p>
            </div>
          </div>

          <div data-reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-navyline/40 bg-navy">
              {/*
                Behind the map, not instead of it. If Google ever fails to
                paint — blocked embed, no network, a locked-down browser —
                this is what is there, rather than an empty rectangle.
              */}
              <div className="grain absolute inset-0 flex flex-col items-center justify-center bg-navy text-center">
                <span className="relative z-10 eyebrow text-gold">We are planting in</span>
                <span className="relative z-10 mt-3 font-display text-4xl text-cream">
                  {church.city}, {church.stateCode}
                </span>
                <span className="time relative z-10 mt-2 text-cream/50">{church.zip}</span>
              </div>
              {/*
                This is where `maps?q=…&output=embed` lands after its redirect.
                Use it directly: the 301 itself is served with
                `X-Frame-Options: SAMEORIGIN`, so framing the short form gives
                you a blank rectangle. Not lazy-loaded either — it is the only
                thing in this column.
              */}
              <iframe
                title={`Map of ${church.city}, ${church.state}`}
                src={`https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${encodeURIComponent(
                  `${church.city}, ${church.stateCode} ${church.zip}`,
                )}`}
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <p className="mt-3 text-sm text-cream/50">
              {church.city}, {church.state} — the city we are planting ourselves in.
            </p>
          </div>
        </div>
      </section>

      <section className="grain border-t border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="font-display text-4xl text-cream sm:text-5xl" data-reveal>
            What to expect
          </h2>
          <dl className="mt-10 grid gap-px bg-navyline/40 sm:grid-cols-2" data-reveal>
            {expect.map((e) => (
              <div key={e.q} className="bg-navy p-7">
                <dt className="font-display text-2xl text-gold">{e.q}</dt>
                <dd className="mt-3 leading-relaxed text-cream/75">{e.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
