import type { Metadata } from 'next'
import { retreat21 } from '@/content/retreat21'
import { RETREAT_PARTS, RETREAT_PRICE_INR } from '@/config/retreat21'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { absoluteUrl } from '@/lib/seo/siteUrl'
import Retreat21Page from '@/components/retreat21/Retreat21Page'

const en = retreat21.en

// The OG/Twitter image comes from ./opengraph-image.tsx (ownOgImage).
export const metadata: Metadata = buildPageMetadata({
  path: '/14-day-retreat',
  title: en.meta.title,
  description: en.meta.description,
  ownOgImage: true,
})

// The main online sales page for ads and the WhatsApp bot. Wording: src/content/retreat21.ts;
// links and YouTube IDs: src/config/retreat21.ts. Opens in English; Hindi on the toggle (or ?lang=hi).
// Two Events (one per part), each with its own offer; "both parts" is described on the page.
const PARTS = [
  { key: 'p1', name: '14-Day Online Retreat, Part 1: Peace of Mind' },
  { key: 'p2', name: '14-Day Online Retreat, Part 2: Deeper Experiences' },
] as const

export default function Retreat21Route(): React.JSX.Element {
  const events = PARTS.map((part) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${part.name} with Dr. Kapil Dev Sharma`,
    description: en.meta.description,
    startDate: RETREAT_PARTS[part.key].startDate,
    endDate: RETREAT_PARTS[part.key].endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: absoluteUrl('/14-day-retreat') },
    image: [absoluteUrl('/14-day-retreat/opengraph-image')],
    inLanguage: ['hi', 'en'],
    organizer: { '@type': 'Organization', name: 'Mind Ur Mind', url: absoluteUrl('/') },
    performer: { '@type': 'Person', name: 'Dr. Kapil Dev Sharma' },
    offers: {
      '@type': 'Offer',
      url: absoluteUrl('/14-day-retreat'),
      price: String(RETREAT_PRICE_INR[part.key]),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
  }))
  return (
    <>
      {events.map((event) => (
        <script key={event.name} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event) }} />
      ))}
      <Retreat21Page />
    </>
  )
}
