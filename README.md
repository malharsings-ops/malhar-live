# Malhar Live

The official site for **Malhar Divekar** — singer, songwriter and performer.
Live at **https://malharlive.com**.

Next.js 15 (App Router) + TypeScript, deployed on Vercel.

## Running it on your Mac

You need **Node.js 18 or newer** (nodejs.org) and git.

```bash
git clone https://github.com/malharsings-ops/malhar-live.git
cd malhar-live
npm install
npm run dev
```

Open **http://localhost:3000**. Edits appear straight away. Nothing you do
here touches the live site until you push.

## Making a change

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
