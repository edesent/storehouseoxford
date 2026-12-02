import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";
import PrayerForm from "@/components/PrayerForm";
import { church, contactTopics } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have questions, need prayer or want to learn more about The StoreHouse Church in Oxford, NC? We would love to hear from you.",
};

export default function Contact() {
  return (
    <>
      <PageHead
        eyebrow="Contact"
        title="Let’s get connected."
        lead="Have questions, need prayer or want to learn more about The StoreHouse? We would love to hear from you."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <h2 className="font-display text-3xl text-cream">Send us a message</h2>
            <p className="mt-3 leading-relaxed text-cream/70">
              Whatever it is about — we read all of it.
            </p>
            <div className="mt-7">
              <ContactForm topics={contactTopics} />
            </div>
          </div>

          <div data-reveal>
            <div className="grain border border-navyline/60 bg-navy p-7 sm:p-9">
              <div className="relative z-10">
                <p className="eyebrow text-gold">House of prayer</p>
                <h2 className="mt-4 font-display text-3xl text-cream">
                  Let us carry something for you.
                </h2>
                <p className="mt-3 leading-relaxed text-cream/70">
                  You do not have to be part of the House to ask. You do not have to leave your
                  name either.
                </p>
                <div className="mt-7">
                  <PrayerForm />
                </div>
              </div>
            </div>

            <div className="mt-8 border border-navyline/40 p-7">
              <h2 className="eyebrow text-gold">Or reach us directly</h2>
              <dl className="mt-5 space-y-4 text-cream/80">
                <div>
                  <dt className="text-sm text-cream/50">Facebook</dt>
                  <dd className="mt-1">
                    <a href={church.facebook} className="hover:text-gold" rel="noreferrer">
                      The StoreHouse
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-cream/50">Instagram</dt>
                  <dd className="mt-1">
                    <a href={church.instagram} className="hover:text-gold" rel="noreferrer">
                      {church.instagramHandle}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-cream/50">YouTube</dt>
                  <dd className="mt-1">
                    <a href={church.youtube} className="hover:text-gold" rel="noreferrer">
                      @thestorehousenc
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-cream/50">Mail</dt>
                  <dd className="time mt-1 leading-relaxed">
                    {church.streetNumber} {church.street}, {church.suite}
                    <br />
                    {church.city}, {church.stateCode} {church.zip}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
