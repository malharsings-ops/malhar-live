import type { Metadata } from 'next'
import { achievements, award, bio, press, site, tracks } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Malhar Divekar | Biography — Malhar Live',
  description:
    'Biography of Malhar Divekar, the Pune singer, songwriter and performer behind Malhar Live. Born in Sangli in 1996, performing live since 2016 with over 1600 shows across India, Kuwait and West Africa.',
  alternates: { canonical: '/about' },
}

const FACTS: [string, string][] = [
  ['Born', `${bio.born.year}, ${bio.born.place}`],
  ['Based in', `${site.city}, India`],
  ['Occupation', 'Singer, songwriter, performer'],
  ['Years active', `${bio.activeSince} — present`],
  ['Genres', bio.genres.join(', ')],
  ['Instruments', bio.instruments.join(', ')],
  ['Band', bio.band],
  ['Line-ups', bio.formats.join(', ')],
  ['Live shows', '1600+'],
  ['Performed in', bio.countries.join(', ')],
  ['Education', bio.education.join('; ')],
  ['Awards', `${award.title}, ${award.event} (${award.year})`],
]

export default function About() {
  return (
    <div className="article bio">
      <p className="eyebrow">Biography</p>
      <h1 className="h1" style={{ fontSize: 'clamp(2.4rem,6vw,3.8rem)' }}>Malhar Divekar</h1>
      <p className="bio-lede">
        Malhar Divekar is a singer, songwriter and performer based in {site.city}, and the artist behind Malhar Live.
        He performs Bollywood, Sufi, Indie Pop and Bhajans with vocals and acoustic guitar, and writes and releases
        original music of his own.
      </p>

      <div className="bio-layout">
        <div className="bio-body">
          <h2>Early life</h2>
          <p>
            Malhar was born in {bio.born.place} in {bio.born.year}. Music was part of the household from the start —
            his mother works in the music field — and he began learning as a schoolboy. As academic demands grew,
            though, the lessons fell away, and for a few years music sat in the background of his life rather than at
            the centre of it.
          </p>

          <h2>A turning point</h2>
          <p>
            That changed after his eleventh standard, when he entered a singing competition and won first prize. He
            describes it as the beginning of his musical journey. Taking it seriously from that point, he returned to
            structured study — Indian classical vocals alongside the acoustic guitar — building the foundation that
            his live work still rests on.
          </p>

          <h2>Performing live</h2>
          <p>
            Malhar began performing live in {bio.activeSince}. In the years since he has played more than{' '}
            <strong>1600 shows</strong>, a figure built up through private celebrations, weddings, corporate events
            and intimate musical gatherings rather than any single headline run.
          </p>
          <p>
            That work has taken him well beyond {site.city}. He has performed in Kuwait and in Ghana, West Africa, and
            across Indian cities including Mumbai, Delhi and Jim Corbett. Depending on what an evening calls for, he
            performs solo with voice and guitar, as a duo with harmonies, as a three-piece, or with a larger band.
          </p>

          <h2>The Jolly Pipers</h2>
          <p>
            Alongside his own name, Malhar leads his band <strong>{bio.band}</strong>, which he formed and which
            played over 250 gigs in its first year alone. The band covers the same broad ground — Bollywood, Sufi and
            Indie Pop — scaled up for rooms and events that want a fuller sound.
          </p>

          <h2>Original music</h2>
          <p>
            As an independent singer-songwriter, Malhar writes, composes and performs his own material. He has{' '}
            {tracks.length} songs released on Spotify, written around love and the idea of a journey. These sit apart
            from the covers that make up most of a live set: they are the songs that carry his own voice as a writer.
          </p>

          <h2>Training and study</h2>
          <p>
            Malhar has continued to study well past the point most performers stop. He trained in Indian classical
            vocals for <strong>seven years</strong> alongside the guitar, took a degree in{' '}
            <strong>commerce</strong>, and went on to a <strong>diploma in sound engineering</strong> — which gives
            him a working understanding of the technical side of live and recorded sound, rare in a singer. More
            recently he completed a course in <strong>music therapy</strong>, which treats music as a tool for
            wellbeing rather than performance alone.
          </p>
          <p>
            He is currently studying Western vocals under the mentorship of <strong>Shannon Donald</strong>, a
            Mumbai-based vocal coach and singer.
          </p>

          <h2>Screen and stage</h2>
          <p>
            Before the music career took shape, Malhar appeared as a child actor in{' '}
            <strong>Harishchandrachi Factory</strong>, Paresh Mokashi&rsquo;s Marathi film about the making of
            India&rsquo;s first feature. The film was chosen as India&rsquo;s official entry to the 82nd Academy
            Awards for Best Foreign Language Film.
          </p>
          <p>
            He has also performed at <strong>Purushottam Karandak</strong>, the inter-collegiate one-act play
            competition that is among the most prestigious events on Pune&rsquo;s theatre calendar and a proving
            ground for generations of Marathi actors, as well as in a state-level play.
          </p>

          <h2>Recognition</h2>
          <ul className="bio-list">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <figure className="press">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={press.image} alt={press.alt} loading="lazy" />
            <figcaption>
              {press.title} · {press.org}
            </figcaption>
          </figure>

          <h2>Beyond the stage</h2>
          <p>
            Outside performing, Malhar works in content creation, and continues to build Malhar Live as the live
            project through which audiences meet both sides of his music: the familiar songs a room already loves, and
            the ones he wrote himself.
          </p>
        </div>

        <aside className="bio-facts" aria-label="Quick facts">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.heroImage} alt={`Portrait of ${site.artist}`} />
          <dl>
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="bio-cta">
        <a href="/#music" className="btn btn-gold">
          Hear the songs <span aria-hidden="true">▸</span>
        </a>
        <a href="/book" className="btn btn-ghost">
          Book Malhar <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}
