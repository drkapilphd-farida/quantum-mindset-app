// schema.org Event JSON-LD for the 4-night live class: an online event on Zoom, 8–10 PM IST on
// each of 4 nights. Dates come from the same batch rule as the page ("the next batch"), so the
// schema never names a batch that has already started. The fee is ₹2,499
// (src/content/fourDayClass.ts).
import type { FourDayBatch } from '@/lib/fourDayBatch'
import { FOUR_DAY_FEE_INR, fourDayHref } from '@/content/fourDayClass'
import { SITE_URL } from './siteUrl'

const pad = (n: number): string => String(n).padStart(2, '0')

function istIso(year: number, month: number, day: number, hour: number): string {
  return `${year}-${pad(month + 1)}-${pad(day)}T${pad(hour)}:00:00+05:30`
}

export function buildClassEventSchema(batch: FourDayBatch, lang: 'en' | 'hi'): string {
  const hi = lang === 'hi'
  const page = `${SITE_URL}${fourDayHref(lang)}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: hi ? 'Overthinking से शांति तक: 4 दिन की Live Workshop' : 'From Overthinking to Calm: 4-Day Live Workshop',
    description: hi
      ? 'Dr. Kapil Dev Sharma के साथ 4 दिन की Live Zoom workshop, रात 8–10। ध्यान, Heart-Brain Coherence, Telepathy और Cosmic Fusion। Fee ₹2,499।'
      : 'A 4-day live Zoom workshop with Dr. Kapil Dev Sharma, 8–10 PM IST: meditation, Heart-Brain Coherence, Telepathy and Cosmic Fusion. Fee ₹2,499.',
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
    offers: { '@type': 'Offer', url: page, price: String(FOUR_DAY_FEE_INR), priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  }
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

/** The Rishikesh residential retreat (arrive 14 March, training 15–18 March 2027). Offer price is the regular ₹30,000; the early bird (₹27,000 until 27 Feb) is in the description. */
export function buildRishikeshRetreatSchema(lang: 'en' | 'hi'): string {
  const hi = lang === 'hi'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: hi ? 'ऋषिकेश मेडिटेशन रिट्रीट' : 'Rishikesh Meditation Retreat',
    description: hi
      ? 'ऋषिकेश में गंगा किनारे 4 दिन का residential meditation retreat, Dr. Kapil Dev Sharma के साथ। रहना, सात्विक भोजन और training शामिल। Early bird ₹27,000, 27 फ़रवरी तक।'
      : 'A 4-day residential meditation retreat by the Ganga in Rishikesh, guided in person by Dr. Kapil Dev Sharma. Stay, sattvic food and training included. Early bird ₹27,000 until 27 February.',
    startDate: '2027-03-14',
    endDate: '2027-03-18',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: 'Rishikesh', address: { '@type': 'PostalAddress', addressLocality: 'Rishikesh', addressRegion: 'Uttarakhand', addressCountry: 'IN' } },
    image: [`${SITE_URL}/gallery/workshop-2026-ws08.jpg`],
    inLanguage: hi ? 'hi' : 'en',
    url: `${SITE_URL}/rishikesh-retreat`,
    organizer: { '@type': 'Organization', name: 'Mind Ur Mind', url: SITE_URL },
    performer: { '@type': 'Person', name: 'Dr. Kapil Dev Sharma' },
    offers: { '@type': 'Offer', url: `${SITE_URL}/rishikesh-retreat`, price: '30000', priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  }
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

/** The Lonavala residential retreat (arrive 19 January, training 20–23 January 2027). No venue name is given, so the place is the town only. */
export function buildLonavalaRetreatSchema(lang: 'en' | 'hi'): string {
  const hi = lang === 'hi'
  const path = hi ? '/hi/retreats/lonavala' : '/retreats/lonavala'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: hi ? 'लोनावला मेडिटेशन रिट्रीट' : 'Lonavala Meditation Retreat',
    description: hi
      ? 'लोनावला में 4 दिन का residential meditation retreat, Dr. Kapil Dev Sharma के साथ। 19 जनवरी को पहुँचना, training 20–23 जनवरी 2027। रहना, सात्विक भोजन और training शामिल।'
      : 'A 4-day residential meditation retreat in Lonavala with Dr. Kapil Dev Sharma. Arrive 19 January, training 20–23 January 2027. Stay, sattvic food and training included.',
    startDate: '2027-01-19',
    endDate: '2027-01-23',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: 'Lonavala', address: { '@type': 'PostalAddress', addressLocality: 'Lonavala', addressRegion: 'Maharashtra', addressCountry: 'IN' } },
    image: [`${SITE_URL}/dr-kapil-real.jpg`],
    inLanguage: hi ? 'hi' : 'en',
    url: `${SITE_URL}${path}`,
    organizer: { '@type': 'Organization', name: 'Mind Ur Mind', url: SITE_URL },
    performer: { '@type': 'Person', name: 'Dr. Kapil Dev Sharma' },
    offers: { '@type': 'Offer', url: `${SITE_URL}${path}`, price: '30000', priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  }
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}
