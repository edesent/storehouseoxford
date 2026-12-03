import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { church, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The StoreHouse Church is a new church plant in Oxford, North Carolina, founded by Aleik and Kyra Heggie. Rooted in John 6:12 and Matthew 3:12.",
};

export default function About() {
  return (
    <>
      <PageHead
        eyebrow="About the house"
        title={
          <>
            A house for His
            <br />
            presence. A people
            <br />
            for His purpose.
          </>
        }
        lead={church.welcome}
      />

      {/* where the name comes from */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl" data-reveal>
            Why we are
            <br />
            called this.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-cream/80" data-reveal>
            <p>
              A storehouse is not a monument. It is the building you put the harvest in so that it
              keeps. In Matthew 3:12 the wheat is gathered into the garner — the storehouse — and
              in John 6:12, after five thousand people have eaten, Jesus says the thing our whole
              name hangs on:
            </p>
            <blockquote className="border-l-2 border-gold pl-6 font-display text-2xl italic leading-snug text-gold sm:text-3xl">
              “Gather up the fragments that remain, that nothing be lost.”
            </blockquote>
            <p>
              That is the job. Gather the remain. Build The StoreHouse. The scattered are received,
              the wounded are restored, the overlooked are embraced — and nothing is thrown away.
            </p>
            <p className="font-display text-2xl italic text-cream">{church.motto}</p>
          </div>
        </div>
      </section>

      {/* the leaders */}
      <section className="grain border-y border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div data-reveal>
              <Image
                src="https://o3hectmev11nr3rl.public.blob.vercel-storage.com/church-uploads/6U_LG4mlgLmG__6_JUxCq0FXeSZVjwl5/IMG_0485-Mx2v4IGX6D3M9k5UxFSMTXCw2ShCZS.jpeg"
                alt="Aleik and Kyra Heggie with their family."
                width={1000}
                height={1500}
                className="aspect-[4/5] w-full object-cover object-[center_75%]"
                sizes="(min-width: 1024px) 400px, 100vw"
              />
              <p className="eyebrow mt-4 text-cream/50">
                {pastor.pair} · {pastor.role}
              </p>
            </div>

            <div data-reveal>
              <p className="eyebrow text-gold">Meet our senior leaders</p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
                {pastor.pair}
              </h2>
              <div className="mt-7 space-y-5 leading-relaxed text-cream/80">
                <p>
                  Aleik and Kyra Heggie are the founders and Senior Leaders of The StoreHouse
                  Church in Oxford, North Carolina.
                </p>
                <p>
                  With years of experience in ministry, creative worship, and discipleship, they
                  share a passion for seeing people encounter Jesus in a real and transformative
                  way. Their heart is to create a place where the scattered are gathered, the
                  broken are restored, and people are empowered to walk confidently in their God
                  given purpose.
                </p>
                <p>
                  Rooted in John 6:12 and Matthew 3:12, they believe God has commissioned them to
                  gather the remnant and build a house where His presence is prioritized, His
                  truth is uncompromised, and His people can find belonging.
                </p>
                <p>
                  Beyond ministry, Aleik and Kyra are devoted to their marriage and their
                  beautiful family. They believe their greatest ministry begins at home and that
                  building strong, Christ centered families is essential to transforming
                  generations.
                </p>
                <p>
                  Together, they carry a heart for revival, restoration, and community
                  transformation. Their desire is not simply to build a church, but to build a
                  people who will carry the presence of God beyond the four walls and become an
                  answer to the needs of their city.
                </p>
                <p className="font-display text-2xl italic text-gold">
                  A house for His presence. A people for His purpose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* what we are */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-px bg-navyline/40 sm:grid-cols-3" data-reveal>
          {["House of Prayer", "House of Praise", "House of Worship"].map((h) => (
            <div key={h} className="bg-night p-8">
              <h2 className="font-display text-3xl text-cream">{h}</h2>
            </div>
          ))}
        </div>
        <p className="mt-8 font-display text-3xl italic text-gold" data-reveal>
          Christ at the center.
        </p>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row" data-reveal>
          <Link href="/launch-team" className="btn btn-gold">
            Join the launch team
          </Link>
          <Link href="/community" className="btn btn-line">
            Our heart for Oxford
          </Link>
        </div>
      </section>
    </>
  );
}
