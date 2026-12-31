import Image from "next/image";
import Link from "next/link";
import StoreHouse from "@/components/StoreHouse";
import Watch from "@/components/Watch";
import Wordmark from "@/components/Wordmark";
import { church, giving, pastor, pillars, waysIn } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* New Year's Day 2027 gathering */}
      <section aria-labelledby="shift-night-title" className="grain relative border-b border-gold/30 bg-night">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow text-gold">New Year's Day · Friday, January 1, 2027</p>
              <h2 id="shift-night-title" className="mt-3 font-display text-4xl leading-tight text-cream sm:text-6xl">
                SHIFT NIGHT
              </h2>
              <p className="mt-4 font-display text-xl italic leading-snug text-gold sm:text-2xl">
                Release what was. Embrace what God is doing now.
              </p>
              <p className="mt-4 max-w-lg leading-relaxed text-cream/75">
                Begin the new year in His presence with worship, prayer and the Word.
                Come as you are. Everyone is welcome.
              </p>
            </div>

            <div className="border border-navyline/60 bg-navy p-6 sm:p-8">
              <p className="eyebrow text-gold">Two gatherings. One location.</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="font-display text-xl leading-snug text-cream">We Got Food At The House</p>
                  <p className="mt-2 text-cream/75">Free community meal</p>
                  <p className="time mt-1 text-gold">3:30 PM to 4:30 PM</p>
                </div>
                <div>
                  <p className="font-display text-xl leading-snug text-cream">Shift Night</p>
                  <p className="mt-2 text-cream/75">Worship, prayer and the Word</p>
                  <p className="time mt-1 text-gold">4:30 PM to 6:30 PM</p>
                </div>
              </div>
              <div className="mt-6 border-t border-navyline/60 pt-5">
                <p className="leading-relaxed text-cream/80">
                  125 Orange St<br />Oxford, NC 27565
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&amp;query=125%20Orange%20St%2C%20Oxford%2C%20NC%2027565"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold mt-5"
                >
                  Get directions
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2 sm:items-start sm:gap-8">
            <a href="/events/shift-night-2027.jpg" target="_blank" rel="noopener noreferrer" className="block border border-navyline/60">
              <Image
                src="/events/shift-night-2027.jpg"
                alt="Official Shift Night flyer: January 1, 2027 at 4:30 PM, 125 Orange St, Oxford, NC. Worship by Ashley Heggie, Minister Aleik Heggie, and reflections from the Word by Pastor Tameka Heggie and Kyra Heggie."
                width={1229}
                height={1536}
                sizes="(min-width: 1024px) 430px, (min-width: 640px) 45vw, 100vw"
                className="h-auto w-full"
              />
            </a>
            <a href="/events/we-got-food-at-the-house-2027.jpg" target="_blank" rel="noopener noreferrer" className="block border border-navyline/60">
              <Image
                src="/events/we-got-food-at-the-house-2027.jpg"
                alt="We Got Food At The House: free community meal, January 1, 2027 from 3:30 PM to 4:30 PM at 125 Orange St, Oxford, NC 27565. Everyone is welcome."
                width={1122}
                height={1402}
                sizes="(min-width: 1024px) 430px, (min-width: 640px) 45vw, 100vw"
                className="h-auto w-full"
              />
            </a>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------
          The hero. John 6:12 — the fragments gather into the lit house.
         ---------------------------------------------------------------- */}
      <section className="grain relative overflow-hidden border-b border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-5 pb-12 pt-14 sm:px-8 sm:gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pb-36 lg:pt-20">
          <div>
            <p className="eyebrow text-gold">Oxford, North Carolina</p>

            <h1 className="mt-7 text-cream">
              <span className="sr-only">The StoreHouse Church, Oxford, North Carolina</span>
              <span aria-hidden="true">
                <Wordmark size="xl" />
              </span>
            </h1>

            <p className="mt-8 max-w-xl font-display text-[1.75rem] leading-[1.15] text-cream sm:text-[2.6rem]">
              Gather the Remain.
              <br />
              Build The StoreHouse.
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
              A house of refuge, restoration and preparation where people encounter Jesus,
              discover their purpose and become who God has called them to be.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/launch-team" className="btn btn-gold">
                Join the launch team
              </Link>
              <Link href="/visit" className="btn btn-line">
                Where we are
              </Link>
            </div>
          </div>

          <div className="-mx-3 sm:mx-0 lg:-mr-6">
            <StoreHouse className="w-full max-w-[34rem] mx-auto lg:max-w-none" />
          </div>
        </div>

        {/* the verse the whole house is named after */}
        <div className="relative z-10 border-t border-navyline/50">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <blockquote className="font-display text-xl italic leading-snug text-gold sm:text-2xl">
              “Gather up the fragments that remain, that nothing be lost.”
            </blockquote>
            <p className="eyebrow mt-3 text-cream/50">John 6:12 · and Matthew 3:12</p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------
          There is a place for you here — their words, their heading.
         ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl" data-reveal>
            There is a place
            <br />
            for you here.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-cream/80" data-reveal>
            <p>
              We exist to welcome the scattered, embrace the overlooked, restore the wounded,
              develop God-given gifts, and equip people to become faithful disciples of Jesus
              Christ.
            </p>
            <p className="font-display text-2xl italic leading-snug text-gold">
              Regardless of where you have been, what you have experienced or where you are in
              your spiritual journey, there is room for you in the House.
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------
          Mission and vision.
         ---------------------------------------------------------------- */}
      <section className="grain border-y border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto grid max-w-6xl gap-px bg-navyline/40 sm:grid-cols-2">
          <div className="bg-navy p-8 sm:p-12" data-reveal>
            <p className="eyebrow text-gold">Our Mission</p>
            <h2 className="mt-5 font-display text-3xl text-cream">What we are called to do.</h2>
            <p className="mt-6 leading-relaxed text-cream/75">
              To gather the remain and build a Christ-centered place of refuge and preparation
              where the scattered are received, the wounded are restored, the overlooked are
              embraced, and believers are equipped through biblical truth to live faithfully and
              prepare for the return of Jesus Christ.
            </p>
          </div>
          <div className="bg-navy p-8 sm:p-12" data-reveal>
            <p className="eyebrow text-gold">Our Vision</p>
            <h2 className="mt-5 font-display text-3xl text-cream">What we are building.</h2>
            <p className="mt-6 leading-relaxed text-cream/75">
              To become a house where people encounter Jesus Christ, experience genuine belonging,
              discover and develop their God-given gifts, and grow into spiritually mature
              disciples who demonstrate authentic worship through how they live.
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------
          The launch team — the one thing they are actually asking for.
         ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow text-gold">Join the launch team</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              Help us build the house.
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-cream/80">
              <p>
                Something new is taking root in Oxford, North Carolina, and we invite you to be
                part of the beginning.
              </p>
              <p>
                We are gathering individuals who have a heart for God, a love for people and a
                willingness to serve. Whether you are discovering your gifts, looking for a place
                to belong or ready to use what God has placed inside of you, there is a place for
                you here.
              </p>
              <p className="font-display text-3xl italic text-gold">Come build with us.</p>
            </div>
            <Link href="/launch-team" className="btn btn-gold mt-9">
              Become a launch team member
            </Link>
          </div>

          <div data-reveal>
            <p className="eyebrow text-cream/50">Everyone has something to contribute</p>
            <ul className="mt-5 grid gap-px bg-navyline/40 sm:grid-cols-2 lg:grid-cols-1">
              {waysIn.map((w) => (
                <li key={w.title} className="bg-night">
                  <Link href={w.href} className="group block p-6 transition-colors hover:bg-navy">
                    <h3 className="font-display text-2xl text-cream group-hover:text-gold">
                      {w.title}
                    </h3>
                    <p className="mt-1.5 text-cream/65">{w.body}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------
          Our heart for Oxford.
         ---------------------------------------------------------------- */}
      <section className="grain border-y border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="eyebrow text-gold" data-reveal>
            Our heart for Oxford
          </p>
          <h2
            className="mt-5 max-w-3xl font-display text-4xl leading-tight text-cream sm:text-5xl"
            data-reveal
          >
            We are here for more than Sundays.
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/80" data-reveal>
            We are not simply planting a church in Oxford. We are planting ourselves in Oxford.
            When our community thrives, we celebrate. When our community hurts, we respond. When
            our community faces challenges, we seek to become part of the solution.
          </p>

          <ul className="mt-12 grid gap-px bg-navyline/40 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            {pillars.map((p) => (
              <li key={p.title} className="bg-navy">
                <Image
                  src={p.photo.src}
                  alt={p.photo.alt}
                  width={p.photo.width}
                  height={p.photo.height}
                  className="aspect-[4/3] w-full object-cover"
                  sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                />
                <div className="p-7">
                  <h3 className="font-display text-2xl leading-tight text-gold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/70">{p.body}</p>
                </div>
              </li>
            ))}
            <li className="flex items-center justify-center bg-navy p-7">
              <Link href="/community" className="btn btn-line">
                Our city, in numbers
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------------------
          Aleik and Kyra.
         ---------------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <Image
              src="/photos/aleik-and-kyra-heggie-home.jpg"
              alt="Aleik and Kyra Heggie standing together holding hands against a plain light backdrop."
              width={800}
              height={1200}
              className="w-full object-cover"
              sizes="(min-width: 1024px) 380px, 100vw"
            />
          </div>
          <div data-reveal>
            <p className="eyebrow text-gold">Meet our senior leaders</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
              {pastor.pair}
            </h2>
            <div className="mt-7 space-y-5 leading-relaxed text-cream/80">
              <p>
                Aleik and Kyra Heggie are the founders and Senior Leaders of The StoreHouse Church
                in Oxford, North Carolina. With years of experience in ministry, creative worship,
                and discipleship, they share a passion for seeing people encounter Jesus in a real
                and transformative way.
              </p>
              <p>
                Rooted in John 6:12 and Matthew 3:12, they believe God has commissioned them to
                gather the remnant and build a house where His presence is prioritized, His truth
                is uncompromised, and His people can find belonging.
              </p>
            </div>
            <Link href="/about" className="btn btn-line mt-8">
              Read their story
            </Link>
          </div>
        </div>
      </section>

      {/* Watch live / latest message — from his intake form. */}
      <Watch />

      {/* ----------------------------------------------------------------
          Giving.
         ---------------------------------------------------------------- */}
      <section className="grain border-t border-navyline/50 bg-navy">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div data-reveal>
              <p className="eyebrow text-gold">Give</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-cream">
                Every gift goes into a house that is still being built.
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-cream/75">
                Giving at The StoreHouse runs through {giving.provider}. It goes into the launch,
                and into the meals, school supplies and resources we want to put into{" "}
                {church.city}’s hands.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col" data-reveal>
              <Link href="/give" className="btn btn-gold">
                Give online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
