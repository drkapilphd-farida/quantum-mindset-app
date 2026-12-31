// Home page (/ in English, /hi in Hindi): every word that is specific to the home page.
// One purpose: the visitor books a seat in the 4-night live class. The class itself (the 2 AM
// pain, the 4 nights, the reviews, the FAQ) is read from fourDayClass.ts / fourDayClassEn.ts.
// Rules (guarded by homeSeat.test.ts): no "free" / "मुफ़्त" / "निःशुल्क"; the only prices on the
// page are this workshop's ₹2,499 and Quantum Speed Reading's ₹9,999; no other program's price; no invented numbers.

type Bi<T = string> = { en: T; hi: T }

export const homeSeat = {
  hero: {
    h1: { en: 'From Overthinking to Calm: a 4-Day Live Workshop', hi: 'Overthinking से शांति तक: 4 दिन की Live Workshop' } satisfies Bi,
    newYear: { en: 'New year, a new you: start with your mind.', hi: 'नए साल में ख़ुद को बदलिए, शुरुआत मन से।' } satisfies Bi,
    time: '8–10 PM',
    zoom: 'Zoom',
    fee: '₹2,499',
    photo: '/gallery/workshop-2026-ws08.jpg',
    photoAlt: {
      en: "Participants meditating together in Dr. Kapil Dev Sharma's live workshop",
      hi: 'Dr. Kapil Dev Sharma की workshop में साथ ध्यान करते प्रतिभागी',
    } satisfies Bi,
  },
  pain: {
    heading: { en: 'Does this sound like you?', hi: 'क्या आपके साथ भी?' } satisfies Bi,
  },
  about: {
    title: { en: 'Meet Dr. Kapil', hi: 'मिलिए Dr. Kapil से' } satisfies Bi,
    photoAlt: { en: 'Dr. Kapil Dev Sharma, meditation and mind-training teacher', hi: 'Dr. Kapil Dev Sharma, meditation और mind training के शिक्षक' } satisfies Bi,
    points: [
      { en: 'PhD · 15 years a professor', hi: 'PhD · 15 साल प्रोफ़ेसर' },
      { en: '500+ live workshops', hi: '500+ Live workshops' },
      { en: '10,000+ people since 2014', hi: '2014 से 10,000+ लोग' },
    ] satisfies Bi[],
  },
  more: {
    title: { en: 'More from Mind Ur Mind', hi: 'Mind Ur Mind के और प्रोग्राम' } satisfies Bi,
    qsr: {
      name: 'Quantum Speed Reading',
      line: {
        en: 'Flip Reading, 7 live classes and 30 days of daily app practice. From age 8 to any age.',
        hi: 'Flip Reading, 7 Live classes और 30 दिन का रोज़ का app अभ्यास। 8 साल से हर उम्र।',
      } satisfies Bi,
      price: '₹9,999',
      cta: { en: 'See the program', hi: 'प्रोग्राम देखिए' } satisfies Bi,
      href: '/programs/quantum-speed-reading/en',
      hiHref: '/programs/quantum-speed-reading',
    },
    links: [
      { id: 'retreat', href: '/14-day-retreat', title: { en: 'Online Retreat', hi: 'ऑनलाइन रिट्रीट' } satisfies Bi, line: { en: '14 days live, in two parts, from home', hi: 'घर बैठे 14 दिन Live, दो part में' } satisfies Bi },
      { id: 'offline', href: '/offline', hiHref: '/hi/offline', title: { en: 'Offline', hi: 'ऑफ़लाइन' } satisfies Bi, line: { en: 'Workshops in your city, and retreats', hi: 'आपके शहर में workshop, और retreats' } satisfies Bi },
    ],
  },
  sticky: { label: { en: '4 days · ₹2,499', hi: '4 दिन · ₹2,499' } satisfies Bi },
} as const
