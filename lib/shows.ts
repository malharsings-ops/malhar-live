import { liveShows, type Show } from './site'

/**
 * Upcoming shows, read from Malhar's own Google Calendar.
 *
 * Only events whose TITLE starts with "Gig" ("Gig: Swami Math Show",
 * "Gig - Yolo", "gig Akasa") are published; the marker is stripped from the
 * venue name. Everything else on the calendar is ignored.
 *
 * (Colours can't be used: his calendar uses Google's newer event *labels*, and
 * the Calendar API returns no colorId or label for them — checked 2026-12-14.)
 *
 * Two ways to connect, set in Vercel's environment variables:
 *
 * 1. Service account (recommended — the calendar stays PRIVATE):
 *      GOOGLE_CALENDAR_ID        his calendar id, often his gmail address
 *      GOOGLE_SA_EMAIL           the service account's email
 *      GOOGLE_SA_PRIVATE_KEY     its private key, the whole PEM block
 *    Then share the calendar with GOOGLE_SA_EMAIL ("See all event details").
 *    Nothing becomes public.
 *
 * 2. API key (only for a calendar that is already public — everything on a
 *    public calendar is readable by anyone, so never use this for a personal one):
 *      GOOGLE_CALENDAR_ID
 *      GOOGLE_CALENDAR_KEY
 *
 * Private gigs: a "Gig" event with "private" anywhere in its title (or one
 * whose visibility is set to Private) is never listed. Only its DATE reaches the
 * site, where it locks as "Booked" — no title, venue or city leaves the server.
 *
 * Optional:
 *      GOOGLE_CALENDAR_COLOR_ID  if set, ALSO accept events with this legacy
 *                                colour id. Unset by default.
 */

type GCalEvent = {
  summary?: string
  location?: string
  status?: string
  visibility?: string
  colorId?: string
  start?: { date?: string; dateTime?: string }
}

/** Mirrors the `export const revalidate` literal in the page files. */
const REVALIDATE = 600
/** "Gig: Venue", "Gig - Venue", "gig Venue" → captures "Venue". */
const GIG = /^\s*gig\b[\s:\-–—|]*/i

export type ShowsResult = {
  shows: Show[]
  /** Dates of private gigs, YYYY-MM-DD only. Shown as "Booked", never named. */
  booked: string[]
  /** True once a calendar is connected. Sample dates are then never shown. */
  fromCalendar: boolean
}

const isPrivate = (e: GCalEvent) =>
  e.visibility === 'private' || e.visibility === 'confidential' || /private/i.test(e.summary ?? '')

function toShow(e: GCalEvent): Show | null {
  const raw = e.start?.date ?? e.start?.dateTime
  if (!raw || !e.summary) return null
  if (e.status === 'cancelled' || isPrivate(e)) return null
  const venue = e.summary.replace(GIG, '').trim()
  if (!venue) return null
  return {
    date: raw.slice(0, 10),
    venue,
    // "Sky Stories, Baner, Pune" -> "Pune"
    city: e.location?.split(',').pop()?.trim() || '',
  }
}

/** Signs a JWT with the service account key and swaps it for an access token. */
async function serviceAccountToken(email: string, pem: string): Promise<string | null> {
  const { createSign } = await import('node:crypto')
  const now = Math.floor(Date.now() / 1000)
  const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url')
  const unsigned =
    `${b64({ alg: 'RS256', typ: 'JWT' })}.` +
    b64({
      iss: email,
      scope: 'https://www.googleapis.com/auth/calendar.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    })

  const signer = createSign('RSA-SHA256')
  signer.update(unsigned)
  // Vercel stores newlines as the two characters \n, so put them back.
  const assertion = `${unsigned}.${signer.sign(pem.replace(/\\n/g, '\n'), 'base64url')}`

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
    next: { revalidate: 3000 },
  })
  if (!res.ok) {
    console.error(`[shows] token exchange failed: ${res.status} ${await res.text()}`)
    return null
  }
  const json = (await res.json()) as { access_token?: string }
  return json.access_token ?? null
}

/**
 * Never throws. If the calendar can't be read the site falls back to whatever
 * is in `liveShows` rather than showing an error or an empty page.
 */
export async function getShows(): Promise<ShowsResult> {
  const id = process.env.GOOGLE_CALENDAR_ID
  const apiKey = process.env.GOOGLE_CALENDAR_KEY
  const saEmail = process.env.GOOGLE_SA_EMAIL
  const saKey = process.env.GOOGLE_SA_PRIVATE_KEY
  const wantColor = process.env.GOOGLE_CALENDAR_COLOR_ID

  if (!id || (!apiKey && !(saEmail && saKey))) return { shows: liveShows, booked: [], fromCalendar: false }

  const params = new URLSearchParams({
    timeMin: new Date().toISOString(),
    singleEvents: 'true',
    orderBy: 'startTime',
    maxResults: '50',
    showDeleted: 'false',
  })
  const headers: Record<string, string> = {}

  try {
    if (saEmail && saKey) {
      const token = await serviceAccountToken(saEmail, saKey)
      if (!token) return { shows: liveShows, booked: [], fromCalendar: false }
      headers.Authorization = `Bearer ${token}`
    } else if (apiKey) {
      params.set('key', apiKey)
    }

    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(id)}/events?${params}`,
      { headers, next: { revalidate: REVALIDATE } },
    )
    if (!res.ok) {
      console.error(`[shows] Google Calendar returned ${res.status}`)
      return { shows: liveShows, booked: [], fromCalendar: false }
    }

    const data = (await res.json()) as { items?: GCalEvent[] }
    const items = data.items ?? []
    // Only events he has titled "Gig ...". Everything personal drops out here.
    const picked = items.filter(
      (e) => GIG.test(e.summary ?? '') || (!!wantColor && e.colorId === wantColor),
    )
    const live = picked.filter((e) => e.status !== 'cancelled')
    const shows = live.map(toShow).filter((s): s is Show => s !== null)
    const booked = [
      ...new Set(
        live
          .filter(isPrivate)
          .map((e) => (e.start?.date ?? e.start?.dateTime)?.slice(0, 10))
          .filter((d): d is string => !!d),
      ),
    ]
    return { shows, booked, fromCalendar: true }
  } catch (err) {
    console.error('[shows] could not read Google Calendar:', err)
    return { shows: liveShows, booked: [], fromCalendar: false }
  }
}
