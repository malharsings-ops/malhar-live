import { liveShows, type Show } from './site'

/**
 * Upcoming shows, read from Google Calendar when it is configured.
 *
 * Set two environment variables in Vercel and this takes over automatically —
 * no code change, no redeploy needed beyond the next build:
 *
 *   GOOGLE_CALENDAR_ID   the calendar's ID, e.g. abc123@group.calendar.google.com
 *   GOOGLE_CALENDAR_KEY  a Google Cloud API key with the Calendar API enabled
 *
 * The calendar must be public, so it must be a calendar used ONLY for shows
 * people are allowed to see. Never point this at a personal calendar.
 *
 * Event title  -> venue
 * Location     -> city
 */

type GCalEvent = {
  summary?: string
  location?: string
  status?: string
  visibility?: string
  start?: { date?: string; dateTime?: string }
}

/** How often the site re-reads the calendar, in seconds. Mirrors the
 *  `export const revalidate` literal in app/page.tsx and app/book/page.tsx. */
const REVALIDATE = 600

function toShow(e: GCalEvent): Show | null {
  const raw = e.start?.date ?? e.start?.dateTime
  if (!raw || !e.summary) return null
  if (e.status === 'cancelled' || e.visibility === 'private') return null
  return {
    date: raw.slice(0, 10),
    venue: e.summary.trim(),
    // "Sky Stories, Baner, Pune" -> "Pune"
    city: e.location?.split(',').pop()?.trim() || '',
  }
}

/**
 * Returns the shows to display. Google Calendar first, then anything hand-written
 * in `liveShows`, then an empty list — which makes the calendar fall back to
 * sample dates. Never throws: if Google is unreachable the site still renders.
 */
export async function getShows(): Promise<Show[]> {
  const id = process.env.GOOGLE_CALENDAR_ID
  const key = process.env.GOOGLE_CALENDAR_KEY
  if (!id || !key) return liveShows

  const url =
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(id)}/events` +
    `?key=${encodeURIComponent(key)}` +
    `&timeMin=${encodeURIComponent(new Date().toISOString())}` +
    `&singleEvents=true&orderBy=startTime&maxResults=50`

  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE } })
    if (!res.ok) {
      console.error(`[shows] Google Calendar returned ${res.status}`)
      return liveShows
    }
    const data = (await res.json()) as { items?: GCalEvent[] }
    const shows = (data.items ?? []).map(toShow).filter((s): s is Show => s !== null)
    return shows.length ? shows : liveShows
  } catch (err) {
    console.error('[shows] could not read Google Calendar:', err)
    return liveShows
  }
}
