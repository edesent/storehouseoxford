/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, special events, giving, address and links.
 *
 * Sources for The StoreHouse Church, Oxford NC:
 *  - their Square site  https://the-storehouse-nc.square.site  (all the wording)
 *  - their Linktree     https://linktr.ee/storehousenc         (motto, Tithe.ly, merch)
 *  - their Facebook     facebook.com/share/1CNQEqePMV          (intro lines, logo, email)
 *  - the grant request form (phone, "Giving today: Tithe.ly", "Coming up: New Pastor")
 *
 * Deliberately EMPTY, because nothing published anywhere says otherwise:
 *  - `services` — they are pre-launch; no service times exist on their site,
 *    their Facebook page or Google. Do not invent any.
 *  - `gatheringAddress` — the only address they publish, 506 Granville Corners
 *    #21, is a private mailbox inside ShipOnSite Oxford (a UPS shipping outlet).
 *    It is their mail, not their meeting place.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.storehouseox.com";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/New_York";

export const church = {
  name: "The StoreHouse Church",
  short: "The StoreHouse",
  street: "Granville Corners",
  streetNumber: "506",
  suite: "21",
  city: "Oxford",
  stateCode: "NC",
  state: "North Carolina",
  zip: "27565",
  /** Their own words — the Facebook intro and the Linktree bio. */
  welcome: "House of Prayer | Praise | Worship. Christ at the Center.",
  tagline: "A place to belong. A people to become.",
  motto: "Gathering the Scattered. Restoring the Broken. Reaching The City.",
  /** Oxford itself. Their published address is a mailbox, not a meeting place. */
  mapsUrl: "https://www.google.com/maps?q=Oxford,+NC+27565",
  /** Social links from his intake form (2026-12-02). */
  facebook: "https://www.facebook.com/share/1MTWejadQa/",
  instagram: "https://www.instagram.com/storehousechurch.nc/",
  instagramHandle: "@storehousechurch.nc",
  youtube: "https://www.youtube.com/@thestorehousenc",
  youtubeChannelId: "UCyR93vTADM8xyXKa6nHD8IQ",
  linktree: "https://linktr.ee/storehousenc",
  merch: "https://storehousenc.printful.me",
};

export const pastor = {
  name: "Aleik Heggie",
  title: "Pastor",
  styled: "Pastor Aleik Heggie",
  /** Their own site: "Aleik and Kyra Heggie are the founders and Senior Leaders". */
  pair: "Aleik and Kyra Heggie",
  role: "Founders and Senior Leaders",
};

/**
 * The regular week. `nth` limits a service to certain weeks of the month
 * (e.g. worship on the first and third Sundays only).
 */
export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
};

/** Empty on purpose — see the note at the top of this file. */
export const services: Service[] = [];

/**
 * Special events. Give each one a start date and an `endsOn` date; it drops
 * off the site by itself the day after it ends (the layout re-renders hourly).
 * Dates are YYYY-MM-DD.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

/** Empty until they send a launch date. */
export const events: SpecialEvent[] = [];

/**
 * Online giving. Their Tithe.ly form, taken from linktr.ee/storehousenc.
 */
export const giving = {
  provider: "Tithe.ly",
  url: "https://give.tithe.ly/?formId=79aadd96-962e-46d1-9e2a-60698ddfa05c",
  label: "Give through Tithe.ly",
};

/** Keep labels short: long uppercase labels wrap and break the header on phones. */
export const nav: { href: string; label: string; short: string }[] = [
  { href: "/launch-team", label: "Launch Team", short: "Launch" },
  { href: "/about", label: "About", short: "About" },
  { href: "/community", label: "Our City", short: "City" },
  { href: "/visit", label: "Visit", short: "Visit" },
  { href: "https://give.tithe.ly/?formId=79aadd96-962e-46d1-9e2a-60698ddfa05c", label: "Give", short: "Give" },
  { href: "/contact", label: "Contact", short: "Contact" },
];

/**
 * The five things they say they are called to do in Oxford (their Community Mission page).
 * Photos sent by Pastor Heggie (2026-12-02), one per pillar.
 */
export const pillars = [
  {
    title: "Community Care",
    photo: { src: "/photos/community-care.jpg", alt: "Volunteers handing out bags of groceries and canned goods across a table in a school hallway.", width: 1320, height: 880 },
    body: "Addressing food insecurity, clothing needs, essential resources and families experiencing hardship.",
  },
  {
    title: "Next Generation Investment",
    photo: { src: "/photos/next-generation.jpg", alt: "A mentor and a teenager working through a notebook together at a library table.", width: 1320, height: 868 },
    body: "Investing in children, teenagers and young adults through mentorship, leadership development, education and purpose discovery.",
  },
  {
    title: "Economic Empowerment",
    photo: { src: "/photos/economic-empowerment.jpg", alt: "A woman teaching a financial literacy class, “Steps to Financial Success” on the screen behind her.", width: 1320, height: 869 },
    body: "Creating access to financial literacy, career development, entrepreneurship education and employment resources.",
  },
  {
    title: "Family and Personal Restoration",
    photo: { src: "/photos/family-restoration.jpg", alt: "A mother, father and three children sitting together on a couch, talking with a counselor.", width: 1320, height: 1292 },
    body: "Strengthening families through relationship education, mental health resource connections, support groups and personal development.",
  },
  {
    title: "Spiritual Development",
    photo: { src: "/photos/prayer-circle.jpg", alt: "Young adults sitting in a circle on the floor holding hands in prayer, Bibles open in the middle.", width: 1320, height: 1291 },
    body: "Creating opportunities for individuals to encounter Jesus, discover their identity, develop their gifts and grow through biblical discipleship.",
  },
];

/**
 * Oxford's own numbers, exactly as The StoreHouse published them on their
 * Community Mission page, with the source line they cite.
 */
export const oxfordStats = {
  source: "U.S. Census Bureau QuickFacts and the 2020–2024 American Community Survey",
  rows: [
    { value: "8,985", label: "people in Oxford", sub: "estimated population, 2025" },
    { value: "28.3%", label: "living in poverty", sub: "more than one in four of our neighbours" },
    { value: "22.9%", label: "under the age of 18", sub: "a city full of children" },
    { value: "$43,054", label: "median household income", sub: "a year, for a whole household" },
    { value: "45.6%", label: "employment rate", sub: "among working-age residents" },
    { value: "19.2%", label: "hold a bachelor’s degree", sub: "of adults 25 and over" },
  ],
};

/** Their own four ways in, from the "Everyone has something to contribute" graphic. */
export const waysIn = [
  { title: "Volunteer", body: "Give your time and talents.", href: "/launch-team" },
  { title: "Partner", body: "Collaborate with the House.", href: "/contact" },
  { title: "Give", body: "Invest in community impact.", href: "/give" },
  { title: "Request support", body: "Connect with our team.", href: "/contact" },
];

/** The reasons people write in, taken from their own contact form. */
export const contactTopics = [
  "General Inquiry",
  "I Want to Learn More",
  "Join the Launch Team",
  "Prayer Request",
  "Spiritual Guidance",
  "Community Partnership",
  "Stay Connected",
];
