# Malhar Live — project instructions

The live-performance and booking site for **Malhar Divekar**, a Pune singer,
songwriter and performer. Live at **https://malharlive.com**.

Read this before changing anything. It records decisions already taken, so a
new session doesn't quietly undo them.

## Stack

- **Next.js 15, App Router, TypeScript strict.** `noUnusedLocals`,
  `noUnusedParameters`, `noImplicitReturns` are on — return `undefined`
  explicitly from effects that return nothing on some paths.
- **Styling is hand-written CSS in `app/globals.css`.** Tailwind is installed
  but not used for styling. Do not start using it; match the existing CSS.
- Fonts: Cormorant Garamond (`--serif`) and Manrope (`--sans`), loaded in
  `app/layout.tsx`.

## Where things live

- **`lib/site.ts` is the content file.** Contact details, genres, formats,
  tracks, gallery, shows, destinations, bio facts, achievements, award, press.
  Most content edits are this file only.
- `components/` — one component per section. `app/` — routes.
- `public/images/` — photos. `public/brand/` — logo SVGs.

## Deploying

Push to `main`. Vercel builds and deploys to malharlive.com automatically.
There is no other deploy step. **Two people pushing at once will conflict —
`git pull` before starting, and say when you're working.**

Before every push:

```bash
npx tsc --noEmit     # must be clean
npx next build       # must pass
```

Then look at the result. Don't push a visual change you haven't seen —
screenshot it at desktop (1440) and phone (390) width.

## Rules that are not up for re-litigation

1. **No pricing anywhere on the site.** Not a number, not a range, not
   "starting from". Enquiries go to WhatsApp and he quotes privately.
2. **Do not change the hero image** (`public/images/malhar-hero-wide.jpg`)
   unless explicitly asked. It has been chosen deliberately and tested against
   alternatives.
3. **The homepage is artist-first, not for-hire.** No "Solo / Duo / Trio"
   pills in the header, no gig-seeking copy above the fold. The booking page
   is where line-ups and event types belong.
4. **Don't invent facts.** Every claim about Malhar, his shows, his awards or
   other people must come from him or from a verifiable source. If something
   can't be checked, leave it out and say so.
5. **Contact order is Call → WhatsApp → Email → Instagram.** Indian clients
   call first. Every enquiry CTA opens WhatsApp with the message pre-written
   (`lib/enquire.ts`), as a real link — never `window.open`, which browsers
   block as a pop-up.

## Facts, as Malhar has given them

- Born 1996 in Sangli, Maharashtra. Based in Pune.
- Performing live since 2016. **1600+ shows** — not 2250, an earlier draft had
  that wrong.
- India, Kuwait and Ghana (West Africa).
- Repertoire is **Bollywood, Sufi, Indie Pop, Bhajans and jamming sessions** —
  roughly 99% covers live. His own songs are a separate, smaller strand.
- Three originals on Spotify: *Teri Raah*, *Kya Karu Main*, *Ye Raastien*.
- His band is **The Jolly Pipers** — the YouTube clips branded that way are
  his own, not another act's.
- Every set is 2 hours including one 20-minute break, any line-up. Sound and
  lights are the host's; artist hospitality is the host's.
- Harishchandrachi Factory was **India's official entry** to the 82nd Academy
  Awards. It was **not nominated**. Word it accurately.

## Brand

```
--wine #172b25   background        --gold #bf8155   copper, primary
--wine-card #344c42  surface       --cream #f3ebdd  text
--sage #9cab92   secondary         --rose #d9826a
```

## Shows from Google Calendar

`lib/shows.ts`. Malhar uses his **own existing calendar** (malharlive96@gmail.com)
and starts gig titles with **"Gig"** ("Gig: Swami Math Show"); only those
events are published, so personal entries never reach the site. Colours do NOT
work: his calendar uses Google's event *labels*, which the Calendar API does not
return (no colorId, no label field — verified 2026-12-14). Read via a **service account**, so the calendar
stays private — do not switch this to a public calendar and an API key, which
would expose every event on it.

```
GOOGLE_CALENDAR_ID        his calendar id
GOOGLE_SA_EMAIL           service account email, shared on the calendar read-only
GOOGLE_SA_PRIVATE_KEY     its private key (PEM; \n escapes are handled)
GOOGLE_CALENDAR_COLOR_ID  optional, also accept this legacy colour id
```

Title (minus "Gig") → venue, Location → city. A Gig event with "private" in its title
(or Private visibility) is never listed: only its date reaches the client, as
`booked`, and locks as "Booked" on the calendar. Re-read every 10 minutes. Any failure logs and
falls back to `liveShows` rather than breaking the page. Once a calendar is
connected `fromCalendar` is true and **sample dates are never shown again** —
an empty list renders an honest "no dates announced" message.

## Known gaps

- `liveShows` is empty, so the calendar shows sample venues with "(sample)" in
  the name. Replace with real dates or hide the section.
- Testimonial videos don't exist; that section hides itself until they do.
- The journal has one placeholder post.
- The globe uses Accra for Ghana — the actual city is unconfirmed.
- Whether The Jolly Pipers was formed in Jan 2019 or ten years ago is
  contradicted between two of Malhar's own accounts. Unresolved.
