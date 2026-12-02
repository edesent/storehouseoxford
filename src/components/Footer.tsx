import Link from "next/link";
import Wordmark from "@/components/Wordmark";
import { church, nav, pastor } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="grain border-t border-navyline/60 bg-navy">
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Wordmark size="lg" />
            <p className="mt-7 max-w-xs font-display text-lg italic text-cream/80">
              {church.motto}
            </p>
          </div>

          <div>
            <h2 className="eyebrow text-gold">The House</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-cream/75 hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-gold">Reach us</h2>
            <ul className="mt-5 space-y-3 text-cream/75">
              <li>
                <Link href="/contact" className="hover:text-gold">
                  Send us a message
                </Link>
              </li>
              <li>
                <a href={church.facebook} className="hover:text-gold" rel="noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href={church.instagram} className="hover:text-gold" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={church.youtube} className="hover:text-gold" rel="noreferrer">
                  YouTube
                </a>
              </li>
              <li>
                <a href={church.merch} className="hover:text-gold" rel="noreferrer">
                  StoreHouse merch
                </a>
              </li>
            </ul>
            <p className="time mt-6 text-sm leading-relaxed text-cream/45">
              Mail reaches us at
              <br />
              {church.streetNumber} {church.street}, {church.suite}
              <br />
              {church.city}, {church.stateCode} {church.zip}
            </p>
          </div>
        </div>

        <hr className="rule my-12" />

        <div className="flex flex-col gap-3 text-sm text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {church.name} · {pastor.pair}, {pastor.role}
          </p>
          <p className="font-display italic">A house for His presence. A people for His purpose.</p>
        </div>
      </div>
    </footer>
  );
}
