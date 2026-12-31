import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import BackgroundMusic from "@/components/BackgroundMusic";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { chat } from "@/lib/chat";
import { church, isDemo, pastor, siteUrl } from "@/lib/site";
import "./globals.css";

// Dated things (the next service, events that expire) switch over on their own; re-render hourly.
export const revalidate = 3600;

/**
 * Playfair Display Italic stands in for the high-contrast didone in their logo;
 * PT Sans is the body face their own Square site already uses.
 */
const display = localFont({
  src: [
    { path: "../fonts/playfair-display-400-900.woff2", style: "normal" },
    { path: "../fonts/playfair-display-400-900-italic.woff2", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "../fonts/pt-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/pt-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const description = `${church.name} is a new church being planted in ${church.city}, ${church.state} by ${pastor.pair}. A house of refuge, restoration and preparation. Join the launch team.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${church.name} · ${church.city}, ${church.stateCode}`,
    template: `%s · ${church.short}`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: church.name,
    title: `${church.name} · ${church.city}, ${church.stateCode}`,
    description,
    images: [{ url: "/77cb1c59-026d-4064-9718-97016dcc4199.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0b1130",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  url: siteUrl,
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: church.city,
    addressRegion: church.stateCode,
    postalCode: church.zip,
    addressCountry: "US",
  },
  founder: { "@type": "Person", name: pastor.name },
  sameAs: [church.facebook, church.instagram, church.youtube, church.linktree].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BackgroundMusic />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Chat with the pastor (his intake form): lands in #website-livechats in their Slack. */}
        <script
          src={`${chat.api}/widget/wbc-chat.js`}
          data-api={chat.api}
          data-key={chat.bubbleKey}
          data-agent-icon-url={`${siteUrl}/photos/pastor-aleik.jpg`}
          data-header-subtitle="Pastor Aleik Heggie"
          data-greeting-message="Welcome to The StoreHouse! Questions about the launch, prayer, or anything else? Ask here."
          data-accent-color="#f0c34f"
          data-brand-color="#111a37"
          defer
        />
      </body>
    </html>
  );
}
