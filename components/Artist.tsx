import Reveal from './Reveal'
import { award, site } from '@/lib/site'

export default function Artist() {
  return (
    <section id="artist" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">The artist behind the music</p>
          <h2 className="h2" style={{ maxWidth: 820 }}>
            Soulful melodies. Honest stories. A sound of his own.
          </h2>
        </Reveal>
        <div className="artist-grid">
          <Reveal delay={100}>
            <div className="prose">
              <p>
              {site.artist} is a {site.city}-based singer, songwriter and performer whose music blends emotion, melody
              and honest storytelling, creating a musical identity that is distinctly his own.
              </p>
              <p>Malhar Live brings together two sides of his musical journey.</p>
              <p>
              As a live performer, Malhar presents a versatile repertoire of Bollywood, Sufi, Indie Pop, Bhajans and
              interactive jamming sessions, bringing familiar favourites to life through vocals and acoustic guitar.
              </p>
              <p>
              As an independent artist, he writes, composes and performs his own original music, creating songs that
              reflect his personal sound, stories and musical influences.
              </p>
              <p>
              With over 1,600 live shows across Pune, Kuwait and West Africa, Malhar has performed at private
              celebrations, weddings, corporate events and intimate musical gatherings.
              </p>
              <p>
              From an intimate Solo performance with voice and guitar to a Duo with harmonies or a full Trio, every
              format brings its own character to the stage.
              </p>
              <p style={{ marginTop: 26 }}>
                <a className="btn btn-ghost" href="/about">
                  Read the full biography <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <figure className="award">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={award.image} alt={award.alt} loading="lazy" />
              <figcaption>
                <span className="award-tag">Recognition</span>
                <b>{award.title}</b>
                <small>
                  {award.event} · {award.city} · {award.year}
                </small>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
