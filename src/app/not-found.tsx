import Link from "next/link";
import Wordmark from "@/components/Wordmark";

export default function NotFound() {
  return (
    <section className="grain bg-navy">
      <div className="relative z-10 mx-auto max-w-2xl px-5 py-28 sm:px-8 sm:py-36">
        <Wordmark size="lg" />
        <h1 className="mt-10 font-display text-4xl leading-tight text-cream sm:text-5xl">
          Nothing is lost — but this page isn’t here.
        </h1>
        <p className="mt-5 leading-relaxed text-cream/70">
          Try the home page, or tell us what you were looking for and we’ll point you at it.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-gold">
            Back to the House
          </Link>
          <Link href="/contact" className="btn btn-line">
            Ask us
          </Link>
        </div>
      </div>
    </section>
  );
}
