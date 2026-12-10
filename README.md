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

Add a show in Google Calendar and it appears on the site, with no code change.

**Setup, once:**

1. In Google Calendar, make a **new** calendar called "Malhar Live — Shows".
   Use a new one: the next step makes everything on it public.
2. That calendar → Settings → **Access permissions** → tick *Make available to
   public*. Copy the **Calendar ID** from "Integrate calendar".
3. At console.cloud.google.com: new project → enable **Google Calendar API** →
   Credentials → **Create API key**.
4. In Vercel → the project → Settings → Environment Variables, add:
   - `GOOGLE_CALENDAR_ID` — the calendar ID
   - `GOOGLE_CALENDAR_KEY` — the API key
5. Redeploy.

**Then, forever after:** add an event. The **title is the venue**, the
**Location is the city**. The site picks it up within ten minutes.

Delete or move an event and the site follows. If Google is unreachable the
site keeps showing the last dates rather than breaking.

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
