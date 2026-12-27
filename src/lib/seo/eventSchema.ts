// schema.org Event JSON-LD for the 4-night live class: an online event on Zoom, 8–10 PM IST on
// each of 4 nights. Dates come from the same batch rule as the page ("the next batch"), so the
// schema never names a batch that has already started. No price is stated: the fee is "Pay As
// You Wish", which has no honest single number.
import type { FourDayBatch } from '@/lib/fourDayBatch'
import { SITE_URL } from './siteUrl'

const pad = (n: number): string => String(n).padStart(2, '0')

function istIso(year: number, month: number, day: number, hour: number): string {
  return `${year}-${pad(month + 1)}-${pad(day)}T${pad(hour)}:00:00+05:30`
}

export function buildClassEventSchema(batch: FourDayBatch, lang: 'en' | 'hi'): string {
  const hi = lang === 'hi'
  const page = `${SITE_URL}/4-day-class`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: hi ? 'Overthinking से शांति तक: 4 Live रातें' : 'From Overthinking to Calm: 4 Live Nights',
    description: hi
      ? 'Dr. Kapil Dev Sharma के साथ 4 रातों की Live Zoom workshop, रात 8–10। ध्यान, Heart-Brain Coherence, Telepathy और Cosmic Fusion। Pay As You Wish.'
      : 'A 4-night live Zoom workshop with Dr. Kapil Dev Sharma, 8–10 PM IST: meditation, Heart-Brain Coherence, Telepathy and Cosmic Fusion. Pay As You Wish.',
    startDate: istIso(batch.year, batch.month, batch.startDay, 20),
    endDate: istIso(batch.year, batch.month, batch.endDay, 22),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: page },
    image: [`${SITE_URL}/gallery/workshop-2026-ws08.jpg`],
    inLanguage: hi ? 'hi' : 'en',
    url: hi ? `${SITE_URL}/hi` : SITE_URL,
    organizer: { '@type': 'Organization', name: 'Mind Ur Mind', url: SITE_URL },
    performer: { '@type': 'Person', name: 'Dr. Kapil Dev Sharma' },
  }
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

/** The Rishikesh residential retreat (14–19 March 2027): the one offline event with real dates and a fee on this site. */
export function buildRishikeshRetreatSchema(lang: 'en' | 'hi'): string {
  const hi = lang === 'hi'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: hi ? 'ऋषिकेश मेडिटेशन रिट्रीट' : 'Rishikesh Meditation Retreat',
    description: hi
      ? 'ऋषिकेश में गंगा किनारे 5 दिन का residential meditation retreat, Dr. Kapil Dev Sharma के साथ। रहना और खाना शामिल।'
      : 'A 5-day residential meditation retreat by the Ganga in Rishikesh, guided in person by Dr. Kapil Dev Sharma. Stay and food included.',
    startDate: '2027-03-14',
    endDate: '2027-03-19',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: 'Rishikesh', address: { '@type': 'PostalAddress', addressLocality: 'Rishikesh', addressRegion: 'Uttarakhand', addressCountry: 'IN' } },
    image: [`${SITE_URL}/gallery/workshop-2026-ws08.jpg`],
    inLanguage: hi ? 'hi' : 'en',
    url: `${SITE_URL}/rishikesh-retreat`,
    organizer: { '@type': 'Organization', name: 'Mind Ur Mind', url: SITE_URL },
    performer: { '@type': 'Person', name: 'Dr. Kapil Dev Sharma' },
    offers: { '@type': 'Offer', url: `${SITE_URL}/rishikesh-retreat`, price: '31000', priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  }
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}
