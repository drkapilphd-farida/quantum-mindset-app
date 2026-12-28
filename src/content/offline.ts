// /offline (English) and /hi/offline (Hindi): in-person retreats and workshops. Owner's rules (Dec 2026):
// retreat dates and fees come from src/config/residentialRetreats.ts; the offline workshop is
// ₹8,999 with an early-bird 10% off = ₹8,099 up to 15 days before the workshop, and NO lower discount;
// Vadodara is not shown; the form takes no payment. Nothing is invented.

import { programs } from '@/config/site.config'

type Bi = { en: string; hi: string }

export const OFFLINE_PATH = { en: '/offline', hi: '/hi/offline' } as const

export const WORKSHOP_FEE_INR = 8999
/** Early bird: 10% off, booked up to 15 days before the workshop. 8,999 × 0.9 = 8,099 (to the rupee). */
export const WORKSHOP_EARLY_BIRD_INR = 8099
export const EARLY_BIRD_DAYS_BEFORE = 15

export const CITIES = ['Mumbai', 'Ahmedabad', 'Delhi NCR', 'Pune', 'Bangalore', 'Hyderabad'] as const

const inr = (n: number): string => `₹${n.toLocaleString('en-IN')}`

export const offline = {
  meta: {
    title: { en: 'Offline Workshops & Retreats | Dr. Kapil Dev Sharma', hi: 'ऑफ़लाइन Workshop और Retreat | Dr. Kapil Dev Sharma' } satisfies Bi,
    description: {
      en: 'In-person meditation retreats in Rishikesh and Lonavala, and offline workshops in Mumbai, Ahmedabad, Delhi NCR, Pune, Bangalore and Hyderabad, with Dr. Kapil Dev Sharma.',
      hi: 'ऋषिकेश और लोनावला में आमने-सामने meditation retreat, और मुंबई, अहमदाबाद, दिल्ली NCR, पुणे, बेंगलुरु और हैदराबाद में offline workshop, Dr. Kapil Dev Sharma के साथ।',
    } satisfies Bi,
  },
  hero: {
    h1: { en: 'Offline workshops and retreats, in person with Dr. Kapil', hi: 'ऑफ़लाइन Workshop और Retreat, Dr. Kapil के साथ आमने-सामने' } satisfies Bi,
    sub: { en: 'Retreats in Rishikesh and Lonavala. Workshops in your city.', hi: 'ऋषिकेश और लोनावला में retreats। आपके शहर में workshop।' } satisfies Bi,
    cta: { en: 'Tell us your city', hi: 'अपना शहर बताइए' } satisfies Bi,
    photo: '/gallery/workshop-2026-ws08.jpg',
    photoAlt: { en: 'An in-person meditation workshop with Dr. Kapil Dev Sharma', hi: 'Dr. Kapil Dev Sharma की आमने-सामने meditation workshop' } satisfies Bi,
  },
  retreats: {
    title: { en: 'Retreats', hi: 'Retreats' } satisfies Bi,
    items: [
      {
        id: 'rishikesh',
        name: { en: 'Rishikesh', hi: 'ऋषिकेश' } satisfies Bi,
        dates: { en: 'Arrive 14 March · training 15–18 March 2027 · 4 days', hi: '14 मार्च को पहुँचना · training 15–18 मार्च 2027 · 4 दिन' } satisfies Bi,
        /** The fee is worked out from the clock (early bird, then regular): see RetreatFeeText. */
        fee: null as Bi | null,
        retreatId: 'rishikesh' as 'rishikesh' | 'lonavala' | null,
        href: programs.residentialRetreat.url as string | null,
        hiHref: null as string | null,
        more: { en: 'See Rishikesh details', hi: 'ऋषिकेश की जानकारी देखिए' } satisfies Bi as Bi | null,
      },
      {
        id: 'lonavala',
        name: { en: 'Lonavala', hi: 'लोनावला' } satisfies Bi,
        dates: { en: 'Arrive 19 January · training 20–23 January 2027 · 4 days', hi: '19 जनवरी को पहुँचना · training 20–23 जनवरी 2027 · 4 दिन' } satisfies Bi,
        fee: null as Bi | null,
        retreatId: 'lonavala' as 'rishikesh' | 'lonavala' | null,
        href: '/retreats/lonavala' as string | null,
        hiHref: '/hi/retreats/lonavala' as string | null,
        more: { en: 'See Lonavala details', hi: 'लोनावला की जानकारी देखिए' } satisfies Bi as Bi | null,
      },
    ],
  },
  workshop: {
    title: { en: 'Offline workshop', hi: 'Offline workshop' } satisfies Bi,
    line: { en: "A live, in-person workshop with Dr. Kapil in your city.", hi: 'आपके शहर में Dr. Kapil के साथ आमने-सामने की Live workshop।' } satisfies Bi,
    fee: inr(WORKSHOP_FEE_INR),
    earlyLabel: { en: 'Early bird, 10% off', hi: 'Early bird, 10% की छूट' } satisfies Bi,
    early: inr(WORKSHOP_EARLY_BIRD_INR),
    earlyNote: { en: `Book up to ${EARLY_BIRD_DAYS_BEFORE} days before the workshop.`, hi: `Workshop से ${EARLY_BIRD_DAYS_BEFORE} दिन पहले तक book कीजिए।` } satisfies Bi,
  },
  cities: {
    title: { en: 'Which city should we come to?', hi: 'किस शहर में आएँ?' } satisfies Bi,
    other: { en: 'Write your city', hi: 'आपका शहर लिखें' } satisfies Bi,
  },
  form: {
    title: { en: 'Tell us your city', hi: 'अपना शहर बताइए' } satisfies Bi,
    sub: { en: 'No payment now. We will WhatsApp you when a workshop or retreat is planned for you.', hi: 'अभी कोई payment नहीं। आपके लिए workshop या retreat तय होते ही हम WhatsApp करेंगे।' } satisfies Bi,
    name: { en: 'Your name', hi: 'आपका नाम' } satisfies Bi,
    phone: { en: 'WhatsApp number', hi: 'WhatsApp नंबर' } satisfies Bi,
    city: { en: 'Your city', hi: 'आपका शहर' } satisfies Bi,
    chooseCity: { en: 'Choose your city', hi: 'शहर चुनिए' } satisfies Bi,
    otherPlaceholder: { en: 'Type your city', hi: 'अपना शहर लिखिए' } satisfies Bi,
    consent: {
      en: "I agree that Dr. Kapil's team may contact me on WhatsApp about offline workshops and retreats.",
      hi: 'मैं सहमत हूँ कि Dr. Kapil की टीम offline workshop और retreats के बारे में मुझसे WhatsApp पर संपर्क कर सकती है।',
    } satisfies Bi,
    submit: { en: 'Send my interest', hi: 'मेरी रुचि भेजें' } satisfies Bi,
    sending: { en: 'Sending…', hi: 'भेज रहे हैं…' } satisfies Bi,
    doneTitle: { en: 'Thank you.', hi: 'धन्यवाद।' } satisfies Bi,
    doneText: { en: 'We will contact you on WhatsApp about workshops and retreats for your city.', hi: 'आपके शहर के workshop और retreats के बारे में हम WhatsApp पर संपर्क करेंगे।' } satisfies Bi,
    errors: {
      name: { en: 'Please enter your name.', hi: 'कृपया अपना नाम लिखिए।' } satisfies Bi,
      phone: { en: 'Please enter a valid 10-digit WhatsApp number.', hi: 'कृपया 10 अंकों का सही WhatsApp नंबर लिखिए।' } satisfies Bi,
      city: { en: 'Please choose or write your city.', hi: 'कृपया अपना शहर चुनिए या लिखिए।' } satisfies Bi,
      consent: { en: 'Please tick the box so we may contact you.', hi: 'कृपया संपर्क की सहमति वाला box टिक कीजिए।' } satisfies Bi,
      generic: { en: 'Something went wrong. Please try again.', hi: 'कुछ गड़बड़ हो गई। कृपया फिर से कोशिश कीजिए।' } satisfies Bi,
    },
  },
}
