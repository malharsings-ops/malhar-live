# Malhar Live

The official site for **Malhar Divekar** — singer, songwriter and performer.
Live at **https://malharlive.com**.

Next.js 15 (App Router) + TypeScript, deployed on Vercel.

## Setting up on a Mac — the easy way

Open **Terminal** and paste this one line:

```bash
curl -fsSL https://raw.githubusercontent.com/malharsings-ops/malhar-live/main/scripts/setup-mac.sh | bash
```

It installs what's missing (developer tools, Homebrew, Node, GitHub CLI),
signs you in to GitHub, **fixes the "cannot push" problem**, downloads the
project to `~/malhar-live` and installs it. Safe to run again any time — it
only fixes what's broken, and it tells you exactly what to do if your GitHub
account hasn't been given write access yet.

Then:

```bash
cd ~/malhar-live
npm run dev
```

Open **http://localhost:3000**. Edits appear straight away. Nothing you do
here touches the live site until you publish.

## Putting changes live

```bash
./scripts/publish.sh "what you changed"
```

That pulls anyone else's work first, type-checks, builds, and only then
commits and pushes. **If anything fails it stops without pushing**, so a
mistake can't reach malharlive.com. Live about a minute later.

## Doing it by hand instead

Most content — phone number, genres, songs, photos, show dates, bio facts —
is in **`lib/site.ts`**. Edit that file and the site updates.

Before pushing, check it builds:

```bash
npx tsc --noEmit
npx next build
```

Then:

```bash
git pull          # always, in case someone else pushed
git add -A
git commit -m "what changed"
git push
```

Vercel builds `main` and deploys to malharlive.com in about a minute. If the
build fails, nothing deploys and the live site is untouched.

## Working with Claude Code

```bash
npm install -g @anthropic-ai/claude-code
cd malhar-live
claude
```

**`CLAUDE.md` in this folder is the project brief** — the stack, the rules
that shouldn't be undone, and the facts about Malhar that are confirmed.
Claude reads it automatically. Keep it current; it's what stops a new session
reintroducing something already decided against.

## Show dates from Google Calendar

Malhar keeps using **his existing calendar**. Any event whose title starts
with **Gig** goes on the website — everything else on his calendar is ignored
and **nothing becomes public**.

    Gig: Swami Math Show          → listed as a show
    Gig: Private Solo Lonavala    → date shows as Booked only
    Hair Appointment              → ignored

(Colours/labels can't be used — Google doesn't share event labels with other
apps.) Add a Gig event, it appears on the site within ten minutes. Put
**Private** in the title ("Gig: Private Solo Lonavala") and the site only shows
that date as **Booked** — no name, venue or city. Move it,
the site moves it. Delete it, it goes.

- Event **title**, without "Gig:" → the venue
- Event **Location** → the city (the part after the last comma)

### Setting it up, once

**1. Make a service account** (this is what keeps the calendar private)

- console.cloud.google.com → create a project
- APIs & Services → Library → enable **Google Calendar API**
- Credentials → Create credentials → **Service account** → name it, create
- Open it → **Keys** → Add key → Create new key → **JSON** → it downloads

**2. Share the calendar with it, read-only**

- Open the JSON and copy `client_email` (ends `.iam.gserviceaccount.com`)
- Google Calendar → his calendar → Settings → **Share with specific people**
  → Add → paste that email → permission **See all event details** → Send

**3. Add three settings in Vercel** (Settings → Environment Variables)

| Name | Value |
|---|---|
| `GOOGLE_CALENDAR_ID` | his calendar id — usually his Gmail address |
| `GOOGLE_SA_EMAIL` | `client_email` from the JSON |
| `GOOGLE_SA_PRIVATE_KEY` | `private_key` from the JSON, the whole block including BEGIN/END |

**4. Redeploy.**

Optional: `GOOGLE_CALENDAR_COLOR_ID` also publishes events with that legacy
colour id. It is unset by default, and labels don't count.

Once connected, the sample dates stop appearing for good. If he has no
upcoming gigs the site says so plainly instead of inventing any.

## Two people, one repo

Pushing at the same time causes conflicts. `git pull` before you start, and
tell the other person when you're working on it.

## Project layout

```
app/           routes: / , /about , /book , /journal
components/    one per section of the page
lib/site.ts    all the content
public/images  photos      public/brand  logo files
app/globals.css  all the styling (hand-written, not Tailwind)
```
