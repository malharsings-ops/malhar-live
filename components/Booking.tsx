'use client'

import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import Sparkles from './Sparkles'
import VideoGrid from './VideoGrid'
import TrackSlider from './TrackSlider'
import Calendar from './Calendar'
import MalharShowcase from './MalharShowcase'
import Contact from './Contact'
import { formats, inclusions, poolVideos, repertoire, site, type FormatId, type Show } from '@/lib/site'
import EnquireButton from './EnquireButton'

const TABS = [
  ['watch', 'Choose & watch'],
  ['listen', 'Listen'],
  ['live', 'Catch us live'],
  ['meet', 'Meet Malhar'],
  ['contact', 'Enquire'],
] as const

export default function Booking({
  shows = [],
  booked = [],
  allowSamples = true,
}: {
  shows?: Show[]
  booked?: string[]
  allowSamples?: boolean
}) {
  const [fid, setFid] = useState<FormatId>('solo')
  const [pickOpen, setPickOpen] = useState(false)
  const detail = useRef<HTMLDivElement>(null)

  // Allow a shareable link such as /book?f=duo
  useEffect(() => {
    try {
      const f = new URLSearchParams(window.location.search).get('f')
      if (f && formats.some((x) => x.id === f)) setFid(f as FormatId)
    } catch {
      /* ignore */
    }
  }, [])

  const choose = (id: FormatId) => {
    setFid(id)
    setPickOpen(false)
    try {
      window.history.replaceState(null, '', `/book?f=${id}`)
    } catch {
      /* ignore */
    }
    // On a phone the cards fill the screen, so without this the tap looks like nothing happened.
    detail.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const f = formats.find((x) => x.id === fid) ?? formats[0]
  // Until Malhar sends clips for each lineup, every lineup shows the same real shows.
  const ownVideos = f.videos.length > 0
  const videos = ownVideos ? f.videos : poolVideos
  // Twelve "coming soon" tiles read worse than no section at all.
  const hasStories = f.testimonials.some((t) => t.youtubeId)
  // Numbered live, so hiding the stories section never leaves a gap in the sequence.
  const listenStep = hasStories ? 4 : 3

  return (
    <>
      <section className="book-hero">
        {site.bookImage && (
          <div className="hero-bg" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.bookImage} alt="" fetchPriority="high" />
          </div>
        )}
        <Sparkles count={16} />
        <div className="container book-left" style={{ position: 'relative' }}>
          <p className="eyebrow">Book Malhar Live</p>
          <h1 className="h1 book-h1">Choose your evening.</h1>
          <p className="lead">
Pick the lineup that suits your evening, watch it live, hear the songs and check dates. Malhar replies to
            every enquiry personally.
          </p>

        </div>
      </section>

      <nav className="dash-tabs" aria-label="On this page">
        <div className="dash-tabs-in">
          {TABS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div key={f.id} className="fmt-panel">
        <section id="watch" className="section bg-ink">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Step 1 — choose the lineup</p>
              <h2 className="h2">How many on stage?</h2>
              <div className="fmt-grid" role="radiogroup" aria-label="Choose a lineup">
                {formats.map((x) => (
                  <button
                    key={x.id}
                    role="radio"
                    aria-checked={x.id === fid}
                    className={`fmt ${x.id === fid ? 'on' : ''}`}
                    onClick={() => choose(x.id)}
                  >
                    <span className="fmt-no">{x.number}</span>
                    <span className="fmt-name">{x.name}</span>
                    <span className="fmt-who">{x.who}</span>
                    <span className="fmt-tick" aria-hidden="true">
                      {x.id === fid ? '✦' : '○'}
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>
            <div className="fmt-detail" ref={detail} />
            <Reveal>
              <p className="eyebrow fmt-now">
                {f.number} — {f.name}
              </p>
              <h2 className="h2">{f.headline}</h2>
              <p className="lead">{f.tagline}</p>
              <div className="lineup" aria-label="Lineup">
                {f.lineup.map((l) => (
                  <span key={l}>{l}</span>
                ))}
                <span className="lineup-time">{f.hours}</span>
              </div>
              <div className="inclusions">
                <p>
                  <b>What he plays:</b> {repertoire.lead}
                </p>
                <div className="rep-tags">
                  {repertoire.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <p style={{ marginTop: 14 }}>
                  <b>Every evening:</b> {inclusions.set}
                </p>
                <ul>
                  {inclusions.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="sub-h">{ownVideos ? `Step 2 — watch the ${f.name} live` : 'Step 2 — watch Malhar live'}</h3>
              <p className="sub-lead">
                {ownVideos
                  ? 'Performances with this exact lineup. Tap any video to play it.'
                  : 'Clips of Malhar with his band, The Jolly Pipers. Tap any video to play it — footage of this exact lineup is on its way.'}
              </p>
              <VideoGrid videos={videos} />
              {f.custom && (
                <div className="band-cta">
                  <p>Planning something bigger? Tell us the occasion, the stage and the feel, and we will shape a lineup.</p>
                  <EnquireButton className="btn btn-gold" format={f.name}>
                    Enquire about a bigger band <span aria-hidden="true">↗</span>
                  </EnquireButton>
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {hasStories && (
        <section id="stories" className="section bg-deep">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Step 3 — kind words · {f.name}</p>
              <h2 className="h2">From the people who booked.</h2>
              <p className="lead">Short video messages from clients who had {f.name === 'Bigger Band' ? 'a band' : `a ${f.name}`} evening.</p>
            </Reveal>
            <Reveal delay={80}>
              <VideoGrid videos={f.testimonials} />
            </Reveal>
          </div>
        </section>
        )}
        <section id="listen" className="section bg-ink">
          <Sparkles count={20} />
          <div className="container center" style={{ position: 'relative' }}>
            <Reveal>
              <p className="eyebrow">Step {listenStep} — hear the songs</p>
              <h2 className="h2">The songs he wrote himself.</h2>
              <p className="lead">
                A live set leans on the Bollywood, Sufi, Indie Pop and Bhajans your guests already know. These are
                Malhar&rsquo;s own songs, and they travel with every lineup.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <TrackSlider />
            </Reveal>
          </div>
        </section>

      </div>

      <Calendar
        id="live"
        shows={shows}
        bookedDates={booked}
        allowSamples={allowSamples}
        showLive
        eyebrow="Catch us live"
        title="See Malhar on stage."
        lead="Find a show near you, or pick any open date to plan your own evening."
      />

      <MalharShowcase />

      <Contact />

      <div className="pick-bar" role="region" aria-label="Your selection">
        <button
          className="pick-current"
          aria-expanded={pickOpen}
          aria-haspopup="true"
          onClick={() => setPickOpen((o) => !o)}
        >
          <small>Your pick — tap to change</small>
          <b>
            {f.name}
            <i className={`pick-caret ${pickOpen ? 'up' : ''}`} aria-hidden="true" />
          </b>
        </button>
        <EnquireButton className="btn btn-gold" format={f.name}>
          Enquire <span aria-hidden="true">↗</span>
        </EnquireButton>

        {pickOpen && (
          <>
            <button className="pick-scrim" aria-label="Close lineup picker" onClick={() => setPickOpen(false)} />
            <div className="pick-menu" role="menu">
              {formats.map((x) => (
                <button
                  key={x.id}
                  role="menuitemradio"
                  aria-checked={x.id === fid}
                  className={x.id === fid ? 'on' : ''}
                  onClick={() => choose(x.id)}
                >
                  <span className="pick-no">{x.number}</span>
                  <span>
                    <b>{x.name}</b>
                    <small>{x.who}</small>
                  </span>
                  <span className="pick-tick" aria-hidden="true">
                    {x.id === fid ? '✦' : ''}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
