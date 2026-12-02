import type { Metadata } from "next";
import Link from "next/link";
import LaunchForm from "@/components/LaunchForm";
import PageHead from "@/components/PageHead";
import PhotoBand from "@/components/PhotoBand";
import { waysIn, pillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join the launch team",
  description:
    "Something new is taking root in Oxford, North Carolina. The StoreHouse Church is gathering people who have a heart for God, a love for people and a willingness to serve.",
};

/** Their own site's four roles, expanded into what the job actually is. */
const roles = [
  {
    name: "Set up and tear down",
    body: "Chairs, sound, signage, coffee. The hour before and the hour after, every gathering.",
  },
  {
    name: "Worship and creative",
    body: "Singers, musicians, mime, media, photography. Aleik and Kyra have led creative worship for years.",
  },
  {
    name: "Kids and next generation",
    body: "Almost a quarter of Oxford is under eighteen. We want somewhere for every one of them to go.",
  },
  {
    name: "Hospitality and first impressions",
    body: "The door, the welcome, the name you remember. The first person anyone meets in the House.",
  },
  {
    name: "Community care",
    body: "Food, clothing, school supplies, essential resources for families under pressure.",
  },
  {
    name: "Prayer",
    body: "House of Prayer is the first line of our name. Some of you will build this on your knees.",
  },
];

export default function LaunchTeam() {
  return (
    <>
      <PageHead
        eyebrow="Join the launch team"
        title={
          <>
            Help us build
            <br />
            the house.
          </>
        }
        lead="Something new is taking root in Oxford, North Carolina, and we invite you to be part of the beginning."
      />

      <PhotoBand {...pillars[4].photo} position="center 12%" />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div data-reveal>
            <div className="space-y-5 text-lg leading-relaxed text-cream/80">
              <p>
                We are gathering individuals who have a heart for God, a love for people and a
                willingness to serve.
              </p>
              <p>
                Whether you are discovering your gifts, looking for a place to belong or ready to
                use what God has placed inside of you, there is a place for you here.
              </p>
              <p className="font-display text-3xl italic text-gold">Come build with us.</p>
            </div>

            <h2 className="eyebrow mt-12 text-gold">Where we need hands</h2>
            <ul className="mt-6 divide-y divide-navyline/40 border-y border-navyline/40">
              {roles.map((r) => (
                <li key={r.name} className="py-5">
                  <h3 className="font-display text-2xl text-cream">{r.name}</h3>
                  <p className="mt-1.5 leading-relaxed text-cream/65">{r.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-cream/55">
              Not sure where you fit? Say so on the form. That is a normal answer and a good one.
            </p>
          </div>

          <div data-reveal>
            <div className="grain border border-navyline/60 bg-navy p-7 sm:p-9">
              <div className="relative z-10">
                <h2 className="font-display text-3xl text-cream">
                  Become a launch team member
                </h2>
                <p className="mt-3 leading-relaxed text-cream/70">
                  Tell us who you are and what you would love to put your hands to. Aleik or Kyra
                  will come back to you personally.
                </p>
                <div className="mt-7">
                  <LaunchForm />
                </div>
              </div>
            </div>

            <ul className="mt-8 grid gap-px bg-navyline/40 sm:grid-cols-2">
              {waysIn.map((w) => (
                <li key={w.title} className="bg-night">
                  <Link href={w.href} className="group block p-5 transition-colors hover:bg-navy">
                    <h3 className="font-display text-xl text-cream group-hover:text-gold">
                      {w.title}
                    </h3>
                    <p className="mt-1 text-sm text-cream/60">{w.body}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
