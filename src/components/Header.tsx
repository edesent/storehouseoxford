"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Wordmark from "@/components/Wordmark";
import { nav } from "@/lib/site";

/**
 * The phone menu is rendered as a SIBLING of the header, never inside it:
 * a backdrop-blur ancestor traps position:fixed children.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-navyline/60 bg-night/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="/" aria-label="The StoreHouse Church, Oxford NC — home" className="text-cream">
            <Wordmark size="sm" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`eyebrow transition-colors ${
                  path === n.href ? "text-gold" : "text-cream/75 hover:text-gold"
                }`}
              >
                {n.short}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="phone-menu"
            className="eyebrow border border-navyline px-4 py-2.5 text-cream lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open && (
        <div id="phone-menu" className="fixed inset-0 z-50 bg-night lg:hidden">
          <div className="flex items-center justify-between border-b border-navyline/60 px-5 py-3">
            <Wordmark size="sm" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="eyebrow border border-navyline px-4 py-2.5 text-cream"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-col px-5 py-4" aria-label="Main">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="wordmark border-b border-navyline/40 py-5 text-4xl text-cream"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="px-5 pt-4">
            <Link href="/launch-team" className="btn btn-gold w-full">
              Join the launch team
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
