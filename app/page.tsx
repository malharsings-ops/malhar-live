import Hero from '@/components/Hero'
import About from '@/components/About'
import Gallery from '@/components/Gallery'
import Watch from '@/components/Watch'
import Releases from '@/components/Releases'
import Artist from '@/components/Artist'
import Calendar from '@/components/Calendar'
import Globe from '@/components/Globe'
import Journal from '@/components/Journal'
import Contact from '@/components/Contact'
import { getShows } from '@/lib/shows'

// Re-reads the shows calendar at most every 10 minutes. Must be a literal.
export const revalidate = 600

export default async function Home() {
  const { shows, booked, fromCalendar } = await getShows()
  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Watch />
      <Releases />
      <Artist />
      <Calendar
        id="shows"
        shows={shows}
        bookedDates={booked}
        allowSamples={!fromCalendar}
        showLive
        eyebrow="Catch Malhar live"
        title="Where you can hear him next."
        lead="Upcoming shows below. Pick any date to see where it stands, then message Malhar about it."
      />
      <Globe />
      <Journal />
      <Contact />
    </>
  )
}
