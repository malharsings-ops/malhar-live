import { achievements, award, bio, destinations, gallery, site, tracks } from '@/lib/site'

const base = 'https://malhar-live.vercel.app'

/**
 * Tells Google (and the AI assistants that read the same markup) that this is a
 * musician, not a generic business — the basis of an artist knowledge panel.
 */
export default function StructuredData() {
  const sameAs = [site.instagram, site.spotifyArtist].filter(Boolean)

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MusicGroup',
        '@id': `${base}/#act`,
        name: site.name,
        alternateName: site.artist,
        url: base,
        image: `${base}/images/gallery/live-01.jpg`,
        logo: `${base}/brand/malhar-full-copper.svg`,
        description:
          'Live performance project of Pune singer, songwriter and performer Malhar Divekar: Bollywood, Sufi, Indie Pop and Bhajans sung live with vocals and acoustic guitar, plus his own original music.',
        foundingLocation: { '@type': 'Place', name: `${site.city}, India` },
        member: { '@id': `${base}/#artist` },
        genre: bio.genres,
        sameAs,
        award: `${award.title} — ${award.event}, ${award.city} (${award.year})`,
        email: site.email,
        telephone: site.phone,
        areaServed: destinations.map((d) => ({ '@type': 'Place', name: `${d.name}, ${d.country}` })),
      },
      {
        '@type': 'Person',
        '@id': `${base}/#artist`,
        name: site.artist,
        givenName: 'Malhar',
        familyName: 'Divekar',
        jobTitle: ['Singer', 'Songwriter', 'Performer'],
        description:
          'Indian singer, songwriter and performer based in Pune. Performs Bollywood, Sufi, Indie Pop and Bhajans live with vocals and acoustic guitar, and releases his own original music. Over 1600 live shows since 2016 across India, Kuwait and Ghana.',
        url: `${base}/about`,
        mainEntityOfPage: `${base}/about`,
        image: gallery[0]?.src ? `${base}${gallery[0].src}` : undefined,
        birthDate: bio.born.year,
        birthPlace: { '@type': 'Place', name: bio.born.place },
        nationality: { '@type': 'Country', name: 'India' },
        homeLocation: { '@type': 'Place', name: `${site.city}, India` },
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
        knowsAbout: [...bio.genres, 'Live performance', 'Songwriting', 'Sound engineering', 'Music therapy'],
        hasCredential: bio.education.map((e) => ({
          '@type': 'EducationalOccupationalCredential',
          name: e,
        })),
        memberOf: { '@type': 'MusicGroup', name: bio.band },
        performerIn: { '@id': `${base}/#act` },
        award: achievements,
        sameAs,
      },
      {
        '@type': 'ProfilePage',
        '@id': `${base}/about#page`,
        url: `${base}/about`,
        name: `About ${site.artist}`,
        mainEntity: { '@id': `${base}/#artist` },
        isPartOf: { '@id': `${base}/#site` },
      },
      ...tracks.map((t) => ({
        '@type': 'MusicRecording',
        name: t.title,
        byArtist: { '@id': `${base}/#act` },
        url: `https://open.spotify.com/track/${t.id}`,
      })),
      {
        '@type': 'WebSite',
        '@id': `${base}/#site`,
        url: base,
        name: site.name,
        publisher: { '@id': `${base}/#act` },
        inLanguage: 'en-IN',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // Static, hand-built object — no user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
