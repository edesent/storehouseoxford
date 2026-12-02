import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { oxfordStats, pillars, waysIn } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our city",
  description:
    "The StoreHouse Church's community mission for Oxford, North Carolina: community care, the next generation, economic empowerment, family restoration and spiritual development.",
};

export default function Community() {
  return (
    <>
      <PageHead
        eyebrow="Our community mission"
        title={
          <>
            We are not simply
            <br />
            planting a church
            <br />
            in Oxford.
          </>
        }
        lead="We are planting ourselves in Oxford. When our community thrives, we celebrate. When our community hurts, we respond. When our community faces challenges, we seek to become part of the solution."
      />

      {/* their heart for Oxford */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl" data-reveal>
            We are here for
            <br />
            more than Sundays.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-cream/80" data-reveal>
            <p>We believe the presence of a church should make a difference in the community it calls home.</p>
            <p>
              At The StoreHouse Church, our commitment to Oxford extends beyond the walls of a
              building. We desire to be a resource for families, a refuge for the hurting, a
              foundation for the next generation and a source of hope for those facing life’s
              challenges.
            </p>
            <blockquote className="border-l-2 border-gold pl-6 font-display text-xl italic leading-snug text-gold sm:text-2xl">
              “And seek the peace of the city whither I have caused you to be carried away
              captives, and pray unto the LORD for it: for in the peace thereof shall ye have
              peace.”
              <footer className="eyebrow mt-4 not-italic text-cream/50">Jeremiah 29:7</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* the numbers — rebuilt from their own graphic, in type */}
      <section className="grain border-y border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="eyebrow text-gold" data-reveal>
            Understanding our city
          </p>
          <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-cream sm:text-5xl" data-reveal>
            This is who we are planting ourselves among.
          </h2>

          <dl className="mt-12 grid gap-px bg-navyline/40 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            {oxfordStats.rows.map((s) => (
              <div key={s.label} className="bg-navy p-7">
                <dt className="time text-4xl font-bold leading-none text-gold sm:text-5xl">
                  {s.value}
                </dt>
                <dd className="mt-4">
                  <span className="block text-lg text-cream">{s.label}</span>
                  <span className="mt-1 block text-sm text-cream/55">{s.sub}</span>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm text-cream/45" data-reveal>
            Source: {oxfordStats.source}.
          </p>

          <p className="mt-12 max-w-2xl font-display text-2xl italic leading-snug text-cream" data-reveal>
            Our mission is to strengthen the city of Oxford by addressing spiritual, social and
            economic needs through the love of Jesus Christ, intentional community partnerships,
            practical resources, education and opportunities that empower individuals and families
            to thrive.
          </p>
        </div>
      </section>

      {/* the five pillars */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl" data-reveal>
          Five things we have said we will do.
        </h2>
        <ol className="mt-10 divide-y divide-navyline/40 border-y border-navyline/40" data-reveal>
          {pillars.map((p, i) => (
            <li
              key={p.title}
              className="grid gap-5 py-8 sm:grid-cols-[4rem_1fr] sm:gap-8 lg:grid-cols-[4rem_1fr_20rem] lg:items-center"
            >
              <span className="time text-3xl leading-none text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl text-cream sm:text-3xl">{p.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-cream/70">{p.body}</p>
              </div>
              <Image
                src={p.photo.src}
                alt={p.photo.alt}
                width={p.photo.width}
                height={p.photo.height}
                className="aspect-[3/2] w-full object-cover sm:col-start-2 lg:col-start-3"
                sizes="(min-width: 1024px) 320px, 100vw"
              />
            </li>
          ))}
        </ol>
      </section>

      {/* better together */}
      <section className="grain border-y border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div data-reveal>
              <p className="eyebrow text-gold">We build better together</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
                We are not here to compete.
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-cream/80">
                <p>We recognize that transforming a community requires collaboration.</p>
                <p>
                  The StoreHouse Church seeks to build meaningful relationships with local
                  businesses, schools, nonprofit organizations, government agencies, community
                  leaders and individuals who share a desire to see Oxford thrive.
                </p>
                <p>
                  We are not here to compete with those already doing meaningful work. We are here
                  to collaborate, strengthen and contribute to that work.
                </p>
              </div>
              <Link href="/contact" className="btn btn-gold mt-9">
                Start a partnership
              </Link>
            </div>
            <div data-reveal>
              <Image
                src="/photos/family-portrait.jpg"
                alt="A family of five photographed together against a dark backdrop — two adults and three children in black tops and blue jeans."
                width={1365}
                height={2048}
                className="aspect-[4/5] w-full object-cover object-top"
                sizes="(min-width: 1024px) 420px, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ways in */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl" data-reveal>
          Everyone has something to contribute.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-cream/75" data-reveal>
          Help us make a lasting difference in the city we call home.
        </p>
        <ul className="mt-10 grid gap-px bg-navyline/40 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {waysIn.map((w) => (
            <li key={w.title} className="bg-night">
              <Link href={w.href} className="group block h-full p-7 transition-colors hover:bg-navy">
                <h3 className="font-display text-2xl text-cream group-hover:text-gold">
                  {w.title}
                </h3>
                <p className="mt-2 text-cream/65">{w.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
