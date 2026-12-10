import Reveal from './Reveal'
import { site, stats } from '@/lib/site'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <p className="eyebrow">Discover Malhar Live</p>
          <h2 className="h2">Where every song feels like a conversation.</h2>
          <p className="lead">
            Malhar Live is the live performance project of {site.city}-based singer, songwriter and performer{' '}
            {site.artist}.
          </p>
          <p className="lead">
            Blending Bollywood, Sufi, Indie Pop and devotional music with soulful Bhajans and interactive jamming
            sessions, Malhar brings a versatile live music experience to every stage. Performing with vocals and
            acoustic guitar, his repertoire spans familiar favourites that audiences love, delivered with his own
            musical touch.
          </p>
          <p className="lead">
            Alongside his live performances, Malhar writes, composes and performs original music, expressing his own
            sound and artistic identity through original releases.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="stat-row">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <p className="fineprint">{stats.map((s) => s.note).join(' · ')}</p>
        </Reveal>
      </div>
    </section>
  )
}
