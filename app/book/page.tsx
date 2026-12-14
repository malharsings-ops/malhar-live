import type { Metadata } from 'next'
import Booking from '@/components/Booking'
import { getShows } from '@/lib/shows'

export const metadata: Metadata = {
  title: 'Book Malhar Live | Solo, Duo, Trio & Band',
  description:
    'Choose your evening with Malhar Live: Solo singer-guitarist, Duo with keyboard, Trio with drums, or a bigger band. Watch live videos, listen, check dates and enquire.',
}

// Re-reads the shows calendar at most every 10 minutes. Must be a literal.
export const revalidate = 600

export default async function BookPage() {
  const { shows, booked, fromCalendar } = await getShows()
  return <Booking shows={shows} booked={booked} allowSamples={!fromCalendar} />
}
