import type { Metadata } from 'next'
import { retreat21 } from '@/content/retreat21'
import { RETREAT_BATCH, RETREAT_PRICE_INR } from '@/config/retreat21'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { absoluteUrl } from '@/lib/seo/siteUrl'
import Retreat21Page from '@/components/retreat21/Retreat21Page'

const en = retreat21.en

// The OG/Twitter image comes from ./opengraph-image.tsx (ownOgImage).
export const metadata: Metadata = buildPageMetadata({
  path: '/21-day-retreat',
  title: en.meta.title,
  description: en.meta.description,
  ownOgImage: true,
})

// The main sales page for ads and the WhatsApp bot. Wording: src/content/retreat21.ts;
// links, payment placeholders and YouTube IDs: src/config/retreat21.ts.
// Opens in English; Hindi on the EN/हिंदी toggle (or ?lang=hi).
export default function Retreat21Route(): React.JSX.Element {
  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: '21-Day Online Retreat with Dr. Kapil Dev Sharma',
    description: en.meta.description,
    startDate: RETREAT_BATCH.startDate,
    endDate: RETREAT_BATCH.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: absoluteUrl('/21-day-retreat') },
    image: [absoluteUrl('/21-day-retreat/opengraph-image')],
    inLanguage: ['hi', 'en'],
    organizer: { '@type': 'Organization', name: 'Mind Ur Mind', url: absoluteUrl('/') },
    performer: { '@type': 'Person', name: 'Dr. Kapil Dev Sharma' },
    offers: {
      '@type': 'Offer',
      url: absoluteUrl('/21-day-retreat'),
      price: String(RETREAT_PRICE_INR),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      validFrom: '2026-12-01',
    },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <Retreat21Page />
    </>
  )
}
