/**
 * Single place to edit all site content.
 * Anything left empty ('' or []) is hidden or shown as "coming soon" automatically.
 */

export const site = {
  name: 'Malhar Live',
  artist: 'Malhar Divekar',
  city: 'Pune',
  email: 'malharsings@gmail.com',
  /** Shown as a tap-to-call button. Indian clients call first. */
  phone: '+919527621280',
  phoneLabel: '+91 95276 21280',
  instagram: 'https://www.instagram.com/malharlive',
  instagramHandle: '@malharlive',
  /** Add a number like '919876543210' to show a WhatsApp button. */
  whatsapp: '919527621280',
  /** Add a path like '/images/malhar-hero.jpg' (file in /public) to replace the hero artwork. */
  /** Portrait crop (used in the Meet Malhar section). */
  heroImage: '/images/gallery/bw-01.jpg',
  /** Wide full-bleed hero photo. */
  heroWide: '/images/malhar-hero-wide.jpg',
  /** Wide photo for the /book page hero. */
  bookImage: '/images/malhar-book.jpg',
  spotifyArtist: 'https://open.spotify.com/artist/2FMfij9wKbvg8yQHf2JJI8',
  youtube: 'https://www.youtube.com/@malharlive96',
}

/** What a live set is actually made of. Honest with clients, and it is what they search for. */
export const repertoire = {
  lead:
    'Bollywood, Sufi, Indie Pop and soulful Bhajans, plus interactive jamming sessions — familiar favourites brought to life with vocals and acoustic guitar.',
  tags: ['Bollywood', 'Sufi', 'Indie Pop', 'Bhajans', 'Jamming sessions', 'Malhar originals'],
}

export type Track = { id: string; title: string }

export const tracks: Track[] = [
  { id: '4eyKW8RTPKcDHIfx3eZbKx', title: 'Teri Raah' },
  { id: '2SfnaN396Y8dv7jN522JVv', title: 'Kya Karu Main' },
  { id: '18CZPRe60TkvepSP68Uo7t', title: 'Ye Raastien' },
]

/** `vertical` marks a YouTube Short (9:16): it gets a tall card and a tall player. */
export type Video = { title: string; youtubeId?: string; vertical?: boolean }

/** Live clips of Malhar with his band, The Jolly Pipers (YouTube Shorts). */
export const reel: Video[] = [
  { title: '3-piece band · The Jolly Pipers', youtubeId: 'Y7so7FHomb4', vertical: true },
  { title: '5-piece band · The Jolly Pipers', youtubeId: 'CeTH4_u28_c', vertical: true },
  { title: 'The energy we bring · 3-piece band', youtubeId: '5MKw2CXbtvk', vertical: true },
]

/** Malhar's original music videos, shown under "Songs from the heart". */
export const musicVideos: Video[] = [
  { title: 'Teri Raah · Single, 2026', youtubeId: '1ySd7wA4jf8' },
  { title: 'Kya Karu Main · Single, 2025', youtubeId: '_wfg9cuMZbk' },
  { title: 'Ye Raastein · Single', youtubeId: 'teuXH-YZhDM' },
]

/** Shown on the booking page for any lineup that has no clips of its own yet. */
export const poolVideos: Video[] = [
  { title: 'Flame University Fest — show reel', youtubeId: 'SW0GNz8VCAk' },
  { title: 'Ivy Lawns Flea Market', youtubeId: 'iVvomjWrHKM' },
  { title: 'Flame University Fest — full set', youtubeId: 'Gui4AgSkbFM' },
  { title: 'Ivy Lawns Flea Market — second set', youtubeId: 'ibD6qifIRyA' },
]

export type FormatId = 'solo' | 'duo' | 'trio' | 'band'

export type Format = {
  id: FormatId
  number: string
  name: string
  /** Short label for the selector tile. */
  who: string
  headline: string
  line: string
  tagline: string
  hours: string
  lineup: string[]
  /** True for the bespoke option: shown as "enquire" rather than a fixed format. */
  custom?: boolean
  videos: Video[]
  testimonials: Video[]
}

/** Replace `youtubeId` with the id from a YouTube link (youtube.com/watch?v=THIS_PART). No pricing is shown anywhere. */
export const formats: Format[] = [
  {
    id: 'solo',
    number: '01',
    name: 'Solo',
    who: 'Singer cum guitarist',
    headline: 'Just a voice and a guitar.',
    line: 'Singer cum guitarist',
    tagline: 'An intimate, unplugged evening with a light setup. Malhar sings and plays, and the room does the rest.',
    hours: '2 hours · one 20-min break',
    lineup: ['Vocals', 'Acoustic guitar'],
    videos: [],
    testimonials: [
      { title: 'Client story 1 · Solo' },
      { title: 'Client story 2 · Solo' },
      { title: 'Client story 3 · Solo' },
    ],
  },
  {
    id: 'duo',
    number: '02',
    name: 'Duo',
    who: 'Singer, guitarist & keyboard',
    headline: 'Two musicians, a fuller sound.',
    line: 'Singer-guitarist with keyboard',
    tagline: 'Keys add warmth and depth under the vocals, for longer, livelier evenings.',
    hours: '2 hours · one 20-min break',
    lineup: ['Vocals', 'Acoustic guitar', 'Keyboard'],
    videos: [],
    testimonials: [
      { title: 'Client story 1 · Duo' },
      { title: 'Client story 2 · Duo' },
      { title: 'Client story 3 · Duo' },
    ],
  },
  {
    id: 'trio',
    number: '03',
    name: 'Trio',
    who: 'Adds drums',
    headline: 'The band experience.',
    line: 'Singer-guitarist, keyboard and drums',
    tagline: 'Drums bring the energy up. A complete live sound for stages, celebrations and big nights.',
    hours: '2 hours · one 20-min break',
    lineup: ['Vocals', 'Acoustic guitar', 'Keyboard', 'Drums'],
    videos: [],
    testimonials: [
      { title: 'Client story 1 · Trio' },
      { title: 'Client story 2 · Trio' },
      { title: 'Client story 3 · Trio' },
    ],
  },
  {
    id: 'band',
    number: '04',
    name: 'Bigger Band',
    who: 'Four or more on stage',
    headline: 'Something bigger? Let us build it.',
    line: 'Custom lineup',
    tagline: 'Festivals, weddings and large stages. Tell us the occasion and we will shape a lineup around it.',
    hours: '2 hours · one 20-min break',
    lineup: ['Custom lineup', 'Added instruments', 'Sound planning'],
    custom: true,
    videos: [],
    testimonials: [
      { title: 'Client story 1 · Band' },
      { title: 'Client story 2 · Band' },
      { title: 'Client story 3 · Band' },
    ],
  },
]

/** Shown on the booking page under every lineup. No pricing anywhere. */
export const inclusions = {
  set: '2 hours of live music, including one 20-minute break.',
  notes: [
    'Sound, lights and stage are arranged by the host, not included in the performance.',
    'Artist hospitality — travel, refreshments and a green room — to be provided by the host.',
  ],
}

/**
 * Biographical facts, as Malhar gave them. Used by the /about page and by the
 * structured data search engines and AI assistants read.
 */
export const bio = {
  born: { year: '1996', place: 'Sangli, Maharashtra' },
  activeSince: '2016',
  genres: ['Bollywood', 'Sufi', 'Indie Pop', 'Bhajans', 'Indie'],
  instruments: ['Vocals', 'Acoustic guitar'],
  band: 'The Jolly Pipers',
  formats: ['Solo', 'Duo', 'Trio', 'Full band'],
  countries: ['India', 'Kuwait', 'Ghana'],
  education: ['B.Com, Commerce', 'Diploma in Sound Engineering', 'Music therapy course'],
  training: [
    'Indian classical vocals — seven years',
    'Acoustic guitar',
    'Western vocals — under Shannon Donald',
  ],
}

/** Durable achievements. Figures that date quickly are deliberately left out. */
export const achievements = [
  'Winner with Aviraj Chhetri and a Pune finalist at Times Fresh Face, The Times of India’s inter-collegiate talent hunt',
  'Best Band award at a musical play competition, presented by composers Ajay–Atul',
  'Finalist at Pune Idol',
  'Young artist award at the Kothrud Sanskrutik Mahotsav, Pune (2019)',
  'Performed before playback singer Mohammad Irfan',
  'Winner of several college-level music competitions',
  'Appeared in Harishchandrachi Factory, India’s official entry to the 82nd Academy Awards',
  'Performed at Purushottam Karandak, Pune’s prestigious inter-collegiate one-act play competition',
  'Acted in a state-level play',
]

/**
 * Press. The clipping names Malhar and Aviraj Chhetri as winners; confirm with
 * Malhar whether that was the campus round, the city final or the national one.
 */
export const press = {
  title: 'Times Fresh Face',
  org: 'The Times of India',
  note: 'Named a winner with Aviraj Chhetri, and a finalist',
  image: '/images/press-times-fresh-face.jpg',
  alt: 'Newspaper clippings covering Malhar Divekar at Times Fresh Face, The Times of India inter-collegiate talent hunt',
}

/** Recognition. Confirm the exact official wording of the award with Malhar. */
export const award = {
  title: 'Young Artist Award',
  event: 'Kothrud Sanskrutik Mahotsav',
  city: 'Pune',
  year: '2019',
  image: '/images/award-kothrud-2019.jpg',
  alt: 'Malhar Divekar receiving the Young Artist Award at the Kothrud Sanskrutik Mahotsav, Pune, 2019',
}

export type Show = { date: string; venue: string; city: string }

const SAMPLE_VENUES: [string, string][] = [
  ['The Acoustic Room (sample)', 'Pune'],
  ['Lakeside Terrace (sample)', 'Lonavala'],
  ['Sunset Deck (sample)', 'Mumbai'],
  ['The Garden Courtyard (sample)', 'Pune'],
  ['Hilltop Lounge (sample)', 'Mahabaleshwar'],
  ['Heritage Haveli (sample)', 'Udaipur'],
]

/**
 * Placeholder "catch us live" dates: the next six Saturdays with sample venues.
 * Replace with real dates by filling `liveShows` below; while it is empty these samples appear.
 */
export const liveShows: Show[] = []

export function sampleShows(from: Date): Show[] {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7))
  return SAMPLE_VENUES.map(([venue, city], i) => {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i * 7)
    const date = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
    return { date, venue, city }
  })
}

export type Photo = { src?: string; alt: string }

/** Replace with real photos: { src: '/images/photo-01.jpg', alt: 'Malhar live at …' } */
export const gallery: Photo[] = [
  { src: '/images/gallery/lake-01.jpg', alt: 'Malhar singing into the mic with his guitar beside a lake' },
  { src: '/images/gallery/live-01.jpg', alt: 'Malhar singing live under stage lights' },
  { src: '/images/gallery/denim-01.jpg', alt: 'Malhar playing acoustic guitar on a rooftop' },
  { src: '/images/gallery/lake-02.jpg', alt: 'Malhar playing guitar under a tree by the water' },
  { src: '/images/gallery/live-03.jpg', alt: 'Malhar singing with an acoustic guitar at Sky Stories' },
  { src: '/images/gallery/bw-01.jpg', alt: 'Black and white portrait of Malhar with his guitar' },
  { src: '/images/gallery/denim-02.jpg', alt: 'Malhar mid-song on acoustic guitar' },
  { src: '/images/gallery/lake-03.jpg', alt: 'Malhar singing outdoors by the lake' },
  { src: '/images/gallery/live-02.jpg', alt: 'Malhar performing with guitar at a live event' },
  { src: '/images/gallery/st-12.jpg', alt: 'Malhar singing with his eyes closed in the studio' },
  { src: '/images/gallery/denim-03.jpg', alt: 'Malhar photographed against a wall in daylight' },
  { src: '/images/gallery/studio-01.jpg', alt: 'Malhar laughing while playing a travel guitar' },
  { src: '/images/gallery/st-13.jpg', alt: 'Malhar looking upward in warm studio light' },
  { src: '/images/gallery/studio-02.jpg', alt: 'Malhar seated in warm studio light' },
  { src: '/images/gallery/st-14.jpg', alt: 'Close portrait of Malhar, arms crossed' },
  { src: '/images/gallery/studio-04.jpg', alt: 'Malhar in a printed hoodie, arms crossed' },
]


export type Destination = { name: string; country: string; lat: number; lng: number; home?: boolean }

export const destinations: Destination[] = [
  { name: 'Pune', country: 'India', lat: 18.5204, lng: 73.8567, home: true },
  { name: 'Mumbai', country: 'India', lat: 19.076, lng: 72.8777 },
  { name: 'Delhi', country: 'India', lat: 28.6139, lng: 77.209 },
  { name: 'Jim Corbett', country: 'India', lat: 29.5300, lng: 78.7747 },
  { name: 'Kuwait City', country: 'Kuwait', lat: 29.3759, lng: 47.9774 },
  { name: 'Accra', country: 'Ghana · West Africa', lat: 5.6037, lng: -0.187 },
]

export type Booking = { date: string; city: string }

/** Add confirmed dates as { date: '2026-12-12', city: 'Pune' }. They show on the diary and lock on the calendar. */
export const bookings: Booking[] = []

export const stats = [
  { value: '1600+', label: 'Live shows', note: 'Performed to date' },
  { value: '3', label: 'Countries', note: 'Pune, Kuwait & West Africa' },
  { value: 'Sufi to Pop', label: 'And his originals', note: 'Requests always welcome' },
]
