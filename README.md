# The StoreHouse Church — Oxford, North Carolina

Website concept for The StoreHouse Church, a church plant in Oxford, NC led by
Pastor Aleik Heggie and Kyra Heggie, founders and Senior Leaders.
Requested through the Small Church Grant (December 2026). They asked to
**“Match the current free site I made just recently”** — their Square site at
`the-storehouse-nc.square.site` — with “New Pastor” listed as what is coming up
and Tithe.ly as how they take giving today.

Preview: https://storehouseoxford.elijahdesent.com (hidden from search engines; see “Going live”).

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await` it.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Type curly quotes and apostrophes as the characters themselves (’ “ ”), not as `&rsquo;` / `&ldquo;`.**
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/` (`bash scripts/get-font.sh "<Family>" <weight>`). Don’t switch to `next/font/google`.
- **Times are set in the sans** (`.time` class), never in a display serif.

## Where things live

| To change… | Edit |
| --- | --- |
| Service times (currently empty on purpose) | `services` in `src/lib/site.ts` |
| A launch date or special event (drops off by itself after `endsOn`) | `events` in `src/lib/site.ts` |
| Online giving (Tithe.ly) | `giving.url` in `src/lib/site.ts` |
| Mailing address, phone, Facebook, merch | `church` in `src/lib/site.ts` |
| Aleik and Kyra | `pastor` in `src/lib/site.ts` |
| Navigation | `nav` in `src/lib/site.ts` |
| The five community pillars | `pillars` in `src/lib/site.ts` |
| The Oxford statistics | `oxfordStats` in `src/lib/site.ts` |
| Volunteer / Partner / Give / Request support | `waysIn` in `src/lib/site.ts` |
| Contact-form reasons | `contactTopics` in `src/lib/site.ts` |
| Photos | `public/photos/`. Alt text sits beside each image where it is used |

## The concept — “that nothing be lost”

- Your own leaders’ bio says the house is **rooted in John 6:12 and Matthew 3:12**.
  In Matthew 3:12 the wheat is gathered into the garner — the storehouse. In
  John 6:12 Jesus says *“Gather up the fragments that remain, that nothing be
  lost.”* That is where your banner line, **“Gather the Remain. Build The
  StoreHouse,”** comes from, so the whole home page is built on it.
- **`src/components/StoreHouse.tsx`** draws it: a gabled storehouse in gold line
  that draws itself, its arched doorway lit from inside, and sixteen scattered
  gold fragments that drift in from both edges and settle into two streams
  running into the open door. It is one inline SVG — no image file, nothing to
  go blurry, and it scales to any screen. The animation runs once; with
  `prefers-reduced-motion` it doesn’t run at all.
  (The picture behind it is the blue-hour barn with the glowing arch that you
  pasted twice on your Square site — it is a stock architectural photo of
  somebody else’s building, so it is drawn here rather than reused.)
- **`src/components/Wordmark.tsx`** is your logo redrawn in live type rather
  than pasted in as a flat PNG: “The” riding over “StoreHouse” in a high-contrast
  italic didone with “OXFORD, NC” letter-spaced underneath, exactly as your
  `Remnant (Instagram Story).png` sets it. Playfair Display Italic is the closest
  free match to the face in your file. Because it is type, it is sharp at every
  size and readable to search engines and screen readers.
- **Colours are all yours:** `--night` / `--navy` from your Square site’s own
  `theme-color` (`#111a37`), `--cream` from the fill of your wordmark, `--gold`
  from your “Understanding Our City” graphic and your Facebook cover art, and
  `--glow` from the lit arch. Body type is **PT Sans**, the face your Square site
  already uses.
- **What you asked for is the first thing on the page.** Your live site has one
  call to action — *Join The Launch Team* — so that is the primary button in the
  hero, in the phone menu, and on its own page at `/launch-team`, with the roles
  you actually need hands for.
- **`/community`** is your Community Mission page rebuilt. The six Oxford
  statistics are set in type from your own graphic, with your census source line
  underneath, so they stay sharp and can be updated in `src/lib/site.ts` when the
  next ACS release lands.
- **Events expire by themselves.** Each event has `endsOn`; the pages re-render
  hourly (`revalidate = 3600` in `layout.tsx`). Keep that line.
- **Forms** post to `/api/form`, which sends to the Slack/Teams webhook in
  `FORM_WEBHOOK_URL`. Until that env var is set, the form tells people to call
  the church. Spam defences: signed load-time token, honeypot, rate limit, no
  links in free text. The contact form’s reasons and its thank-you message
  (“You’re connected to the House!”) are your own wording, copied across.

## Confirm with the church

Everything below is either a blank, a single-source fact, or a judgement call I
made for you. Nothing here is on the site as a certainty.

1. **Service times — blank on purpose.** There are none on your Square site,
   none on your Facebook page, and no Google listing exists. `/visit` says so
   plainly rather than guessing. Send them and they go in `services` in
   `src/lib/site.ts`.
2. **Where will you actually gather, and when do you launch?**
   `506 Granville Corners #21` is a private mailbox inside **ShipOnSite Oxford**,
   a UPS authorised shipping outlet in the Granville Corners Shopping Center. It
   is on the site as your *mailing* address only, with a line asking people not
   to drive to it on a Sunday, and the map on `/visit` shows **Oxford itself**,
   not that unit. Swap both the moment you have a room.
3. **“Coming up: New Pastor”** on the grant form — I could not work out what
   this is or when it happens, so it is not on the site. Tell me and I will give
   it a dated page that takes itself down afterwards.
4. **The Tithe.ly link** (`give.tithe.ly/?formId=79aadd96-…`) came from
   `linktr.ee/storehousenc`. Confirm it is the live form.
5. **“Gather the Remain” vs “Gather the Remnant.”** Your banner and your mission
   say *remain*; your leaders’ bio says *remnant*; every graphic file is named
   `Remnant`. I kept your banner wording verbatim on the home page and your bio
   wording verbatim on `/about`. Say the word and I will make them match.
6. **One sentence in your mission is duplicated** on the live Square site:
   “…equipped through biblical truth to live faithfully and prepare for *the
   truth to live faithfully and prepare for* the return of Jesus Christ.” I
   printed it once. Check I cut the right half.
7. **The phone number**, (919) 939-3462, is the one on your grant request. It is
   also publicly listed for Divine Nature Ministries Inc. in the Granville
   Chamber directory. Confirm it is the number you want the public to call, or
   send a different one.
8. **Photos.** Only two authentic photographs of yours exist anywhere online:
   the studio portrait of the two of you (used on `/` and `/about` — it sits
   directly above “Meet Our Senior Leaders” on your own site, which is how I
   know who it is), and a studio portrait of a family of five (used small on
   `/community`, **deliberately not captioned with anyone’s name** because I
   could not confirm who they are). Everything else on your Square site —
   the food-pantry photo, the library tutoring photo, the counselling-room photo,
   the “Understanding Our City” and “Everyone has something to contribute”
   graphics — is stock or AI-generated, so none of it was carried over. Send
   real photos of your people and the House and they go straight in.
9. **No “Watch live” anywhere**, because `youtube.com/@storehousenc` returns 404
   and there are no videos on your Facebook page. Tell me when you start
   streaming.
10. **The job list on `/launch-team`** (set-up, worship, kids, hospitality,
    community care, prayer) is my reading of your five pillars, not a list you
    wrote. Cut or add freely — it is plain prose in
    `src/app/launch-team/page.tsx`.
11. **Divine Nature Ministries Inc.** — your existing 501(c)3 — is not mentioned
    anywhere on the site, since I don’t know how the two relate. Say the word if
    it should be.

## Rules that keep the site honest

- Real church photos only. No stock photos and no AI images.
- No “Watch live” button unless they really stream.
- The phone number is stored base64 (`phoneB64`) and assembled in the browser by `src/components/Phone.tsx`. Never type the digits into a page.
- No raw email addresses on the site. Link to `/contact`.

## Going live

Set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel. That turns off the noindex robots rule and fixes canonicals and JSON-LD in one move. **Delete the two demo-tracking lines in `src/app/layout.tsx`** (the comment and the `demo.js` script) when the church pays or goes live.
