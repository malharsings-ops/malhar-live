import Reveal from './Reveal'
import Sparkles from './Sparkles'
import TrackSlider from './TrackSlider'
import VideoGrid from './VideoGrid'
import { musicVideos, site, tracks } from '@/lib/site'

export default function Releases() {
  if (!tracks.length) return null

  return (
    <section id="music" className="section bg-ink">
      <Sparkles count={22} />
      <div className="container center" style={{ position: 'relative' }}>
        <Reveal>
          <p className="eyebrow">Malhar Divekar · Original Songs</p>
          <h2 className="h2">Songs from the heart.</h2>
          <p className="lead">
            Alongside the live sets, Malhar writes, composes and performs his own original music — songs that
            reflect his personal sound, stories and musical influences.
          </p>
          {site.spotifyArtist && (
            <a className="btn btn-ghost spotify-follow" href={site.spotifyArtist} target="_blank" rel="noopener noreferrer">
              Follow on Spotify <span aria-hidden="true">↗</span>
            </a>
          )}
        </Reveal>
        <Reveal delay={100}>
          <TrackSlider />
        </Reveal>
        {musicVideos.length > 0 && (
          <Reveal delay={120}>
            <div className="music-videos">
              <p className="eyebrow">Music videos</p>
              <VideoGrid videos={musicVideos} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
