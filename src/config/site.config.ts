import { LINKS } from '@/data/links'
import { CLASSPLUS_OVERTHINKING_COURSE_LINK } from './overthinkingCoursePaymentLink'

// Single source of truth for everything public-facing that used to be
// retyped by hand across pages: brand name and tagline, the trainer's
// name/bio/stats/photo, and every program's public name, price and
// checkout link (site-rebuild Phase 2). Components, i18n copy, metadata,
// OG images and WhatsApp pre-filled messages read from here, so a rename
// or a price change is one edit, not a codebase-wide search.
//
// Deliberately a leaf module: it only imports plain link constants, never
// whatsappSupportLink.ts or i18n.ts (both import *this* file).

// Widens literal types (from `as const`) back to string/number while
// keeping the object's shape, so values can be mixed into i18n copy whose
// en/hi variants must share one type.
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly Widen<U>[]
      : T extends object
        ? { readonly [K in keyof T]: Widen<T[K]> }
        : T

// Headline numbers — edit here only; bios, stats and trust lines are built from them.
// Owner (conversion brief, Nov 2026): the experience line everywhere is
// "PhD in English Literature · 15 years as a professor · 12+ years of mind coaching" (EXPERIENCE_LINE).
const YEARS_TOTAL = '12+'
const YEARS_PROFESSOR = 15
const SKILLS_TRAINING_SINCE = 2015
const FOUNDED = 2014
const LEARNERS = '10,000+'
const WORKSHOPS = '500+'

/** The one experience line, word for word (owner, Nov 2026). */
export const EXPERIENCE_LINE = {
  en: `PhD in English Literature · ${YEARS_PROFESSOR} years as a professor · ${YEARS_TOTAL} years of mind coaching`,
  hi: `अंग्रेज़ी साहित्य में PhD · ${YEARS_PROFESSOR} साल प्रोफ़ेसर · ${YEARS_TOTAL} साल माइंड कोचिंग`,
} as const

export const SITE_CONFIG_WHATSAPP_NUMBER = '919173943555'

/** wa.me click-to-chat link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${SITE_CONFIG_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/**
 * The Telepathy Workshop fee — the single source for /telepathy-workshop
 * (header, hero, batch cards, sticky button, final CTA, FAQ, SEO) and the
 * programs registry. `earlierInr` is shown struck through. A seat is
 * booked by paying `depositInr` online (TELEPATHY_SEAT_PAYMENT_LINK); the
 * balance (currentInr − depositInr) is paid at the venue.
 */
export const TELEPATHY_WORKSHOP_FEE = { earlierInr: 7999, currentInr: 5999, depositInr: 1000 } as const

/**
 * Razorpay Payment Link for the ₹1,000 seat booking (created in the
 * Razorpay Dashboard). Its "redirect after payment" is set there to
 * https://www.mindurmind.org.in/telepathy-workshop/booked. This payment never
 * grants app access: the Quantum Speed Reading webhook only acts on its own links
 * (see src/features/sharp-brain-enrol/programPayment.ts).
 */
export const TELEPATHY_SEAT_PAYMENT_LINK = 'https://rzp.io/rzp/elNaxRB'

const brandData = {
  name: 'Mind Ur Mind',
  positioning: 'Brain, Mind & Meditation Coach',
  tagline: 'Quantum Speed Reading. Calm Mind. Better Life.',
  taglineHi: 'तेज़ दिमाग। शांत मन। बेहतर जीवन।',
  appName: 'Mind Ur Mind App',
  /** Razorpay/legal account name — the only place "Mind Ur Mind Academy" may still appear. */
  legalAccountName: 'Mind Ur Mind Academy',
  foundedYear: FOUNDED,
  city: 'India',
} as const

export const brand: Widen<typeof brandData> = brandData

type TrainerStat = { value: string; label: string }

type TrainerCopy = {
  title: string
  shortBio: string
  longBio: string
  stats: readonly TrainerStat[]
}

const trainerData = {
  /** Full name — use everywhere. "Dr. Kapil" only in casual copy ("Ask Dr. Kapil"). */
  name: 'Dr. Kapil Dev Sharma',
  nameHi: 'डॉ. कपिल देव शर्मा',
  casualName: 'Dr. Kapil',
  // TODO(content): doctorate field/subject and awarding university not yet
  // confirmed — do not invent. Leave null until Dr. Kapil Dev Sharma
  // supplies the exact wording. Renderers must hide this when null
  // (TrainerBio does) — a TODO or empty value never reaches a page.
  doctorate: null as string | null,
  years: { total: YEARS_TOTAL, professor: YEARS_PROFESSOR },
  skillsTrainingSinceYear: SKILLS_TRAINING_SINCE,
  learners: LEARNERS,
  workshops: WORKSHOPS,
  photo: {
    src: '/assets/dr-kapil-dev-sharma-executive.jpg',
    width: 1374,
    height: 1145,
    webp: {
      480: '/assets/dr-kapil-dev-sharma-executive-480.webp',
      800: '/assets/dr-kapil-dev-sharma-executive-800.webp',
      1200: '/assets/dr-kapil-dev-sharma-executive-1200.webp',
    },
    alt: 'Dr. Kapil Dev Sharma, Brain, Mind & Meditation Coach',
  },
  en: {
    title: 'Brain, Mind & Meditation Coach',
    shortBio: `${YEARS_TOTAL} years of mind coaching · ${YEARS_PROFESSOR} years as a professor · Trainer in reading, focus and memory skills since ${SKILLS_TRAINING_SINCE} · ${LEARNERS} learners · ${WORKSHOPS} workshops`,
    longBio:
      `Dr. Kapil Dev Sharma has ${YEARS_TOTAL} years of mind coaching and ${YEARS_PROFESSOR} years as a professor and researcher in formal education, and works as a mind trainer, life coach and meditation teacher. He has trained learners in reading, focus and memory skills since ${SKILLS_TRAINING_SINCE}, and developed his own structured 30-day method, now called Quantum Speed Reading.`,
    stats: [
      { value: YEARS_TOTAL, label: 'Years of mind coaching' },
      { value: String(YEARS_PROFESSOR), label: 'Years as a professor' },
      { value: LEARNERS, label: 'Learners' },
      { value: WORKSHOPS, label: 'Workshops' },
    ],
  } satisfies TrainerCopy,
  hi: {
    title: 'ब्रेन, माइंड व मेडिटेशन कोच',
    shortBio: `${YEARS_TOTAL} साल माइंड कोचिंग · ${YEARS_PROFESSOR} साल प्रोफ़ेसर · ${SKILLS_TRAINING_SINCE} से रीडिंग, फोकस और मेमोरी स्किल्स के ट्रेनर · ${LEARNERS} विद्यार्थी · ${WORKSHOPS} वर्कशॉप्स`,
    longBio:
      `डॉ. कपिल देव शर्मा के पास ${YEARS_TOTAL} साल का माइंड कोचिंग का अनुभव है और वे ${YEARS_PROFESSOR} साल औपचारिक शिक्षा में प्रोफ़ेसर और शोधकर्ता रहे हैं; वे माइंड ट्रेनर, लाइफ कोच और मेडिटेशन शिक्षक हैं। वे ${SKILLS_TRAINING_SINCE} से विद्यार्थियों को रीडिंग, फोकस और मेमोरी स्किल्स सिखा रहे हैं, और उन्होंने अपनी खुद की संरचित 30-दिवसीय विधि विकसित की है, जिसे अब Quantum Speed Reading कहा जाता है।`,
    stats: [
      { value: YEARS_TOTAL, label: 'साल माइंड कोचिंग' },
      { value: String(YEARS_PROFESSOR), label: 'साल प्रोफ़ेसर' },
      { value: LEARNERS, label: 'विद्यार्थी' },
      { value: WORKSHOPS, label: 'वर्कशॉप्स' },
    ],
  } satisfies TrainerCopy,
} as const

export const trainer: Widen<typeof trainerData> = trainerData

/** `hidden` = kept in the registry but not sold or shown on any page. */
export type ProgramStatus = 'active' | 'upcoming' | 'closed' | 'hidden'
export type ProgramPillar = 'brain' | 'mind' | 'meditation' | 'business'

type ProgramPrice = { label: string; amountInr: number }
type ProgramCheckout = { label: string; href: string }

export type Program = {
  id: string
  /** Public name — menus, cards, headings, footer, FAQ, meta titles, WhatsApp. */
  name: string
  nameHi: string
  /** Only for tight UI (app sidebar, small buttons) where the full name can't fit. */
  shortName?: string
  shortNameHi?: string
  /**
   * In-app name, when it differs from the public marketing name — e.g. the
   * free starter's full 21-day in-app journey and its completion certificate.
   */
  appName?: string
  appNameHi?: string
  outcome: string
  audience: string
  format: string
  /**
   * Empty array = no published price (enrolment by application/enquiry).
   * Anything rendering prices must hide the price line when this is empty.
   */
  prices: readonly ProgramPrice[]
  checkout: readonly ProgramCheckout[]
  url: string
  status: ProgramStatus
  pillar: ProgramPillar
  /** Length of each session/retreat in days, when fixed. `null` = not published yet — hidden on the page. */
  durationDays?: number | null
  /** Fixed-length packages (e.g. 1-on-1 coaching). No prices — the fee is set per person after applying. */
  packages?: readonly { id: string; days: number }[]
  /** Dated live events only. Hidden everywhere once `endISO` has passed. */
  event?: {
    endISO: string
    dateDisplay: string
    dateDisplayHi: string
    city: string
    cityHi: string
  }
}

const programsData = {
  // Quantum Speed Reading — Focus · Memory · Smart Reading (formerly "Quantum Speed
  // Reading"; renamed in site-rebuild Phase 5B). Cognitive-skills program,
  // pillar: brain. Formats below share one landing page, /programs/quantum-speed-reading.
  sharpBrain: {
    id: 'sharpBrain',
    name: 'Quantum Speed Reading 30-Day Program',
    nameHi: 'Quantum Speed Reading 30-दिवसीय प्रोग्राम',
    shortName: 'Quantum Speed Reading',
    shortNameHi: 'Quantum Speed Reading',
    outcome: 'Read faster with understanding, focus longer, remember more — measured from your own Day 1 to Day 30.',
    audience: 'School and college students, competitive-exam aspirants, working professionals — and parents enrolling their child',
    format: 'Online · 7 live classes + 30 days of app practice',
    // Owner (Dec 2026): one offer, one price, everywhere — ₹9,999 (SHARP_BRAIN_PRICES below).
    prices: [{ label: '30 days · 7 live classes + app practice', amountInr: 9999 }],
    // Every "Enrol" button leads to the batch picker on the program page;
    // the price (early-bird / regular / test offer) and the Razorpay link
    // are decided on the server there — see sharpBrainEnrolment below and
    // src/features/sharp-brain-enrol.
    checkout: [{ label: 'Choose your batch', href: '/programs/quantum-speed-reading#enrol' }],
    url: '/programs/quantum-speed-reading',
    status: 'active',
    pillar: 'brain',
  },
  sharpBrainWorkshop: {
    id: 'sharpBrainWorkshop',
    name: 'Quantum Speed Reading Workshop',
    nameHi: 'Quantum Speed Reading वर्कशॉप',
    outcome: 'Two days of live, hands-on training in focus, memory and smart reading, online or in person.',
    audience: 'Students, parents with children, professionals',
    format: '2 days · online or offline (city batches)',
    // TODO(content): workshop price not published — shown once added here.
    prices: [] as ProgramPrice[],
    checkout: [{ label: 'Join the waitlist on WhatsApp', href: waLink('Hi Dr. Kapil, I want to know about the next Quantum Speed Reading Workshop.') }],
    url: '/programs/quantum-speed-reading',
    // Hidden (2026-10-01): the Quantum Speed Reading page sells one offer, the 30-Day Program.
    status: 'hidden',
    pillar: 'brain',
  },
  sharpBrainSelfLearning: {
    id: 'sharpBrainSelfLearning',
    name: 'Quantum Speed Reading Self-Learning',
    nameHi: 'Quantum Speed Reading सेल्फ-लर्निंग',
    outcome: 'Recorded lessons plus 30 days of app practice, at your own pace.',
    audience: 'Learners who prefer to study at their own pace',
    format: 'Recorded lessons + 30 days of app practice',
    // TODO(content): self-learning price and checkout link not provided yet.
    prices: [] as ProgramPrice[],
    checkout: [{ label: 'Ask on WhatsApp', href: waLink('Hi Dr. Kapil, I want to know about Quantum Speed Reading Self-Learning.') }],
    url: '/programs/quantum-speed-reading',
    // Hidden (2026-10-01): the Quantum Speed Reading page sells one offer, the 30-Day Program.
    status: 'hidden',
    pillar: 'brain',
  },
  sharpBrainSchools: {
    id: 'sharpBrainSchools',
    name: 'Quantum Speed Reading for Schools',
    nameHi: 'स्कूलों के लिए Quantum Speed Reading',
    outcome: 'Focus, memory, smart reading and mobile discipline for students, delivered in schools.',
    audience: 'Schools and institutions',
    format: 'In-school programs and talks',
    prices: [] as ProgramPrice[],
    checkout: [{ label: 'Enquire on WhatsApp', href: waLink('Hi Dr. Kapil, I want to bring Quantum Speed Reading to our school.') }],
    url: '/schools',
    status: 'active',
    pillar: 'brain',
  },

  focusStarter: {
    id: 'focusStarter',
    // Shown only to learners who already started it (see
    // hasStartedPracticeJourney). Never "Starter" or "₹99" in visible text.
    name: 'Quantum Speed Reading Practice Journey',
    nameHi: 'Quantum Speed Reading प्रैक्टिस जर्नी',
    appName: 'Quantum Speed Reading Practice Journey',
    appNameHi: 'Quantum Speed Reading प्रैक्टिस जर्नी',
    outcome: 'Build a daily focus and reading habit — start free for 7 days, continue to 21 days if it works for you.',
    audience: 'Anyone who wants an easy, low-commitment start',
    format: 'App-based · 10 minutes a day · Days 1–7 free, Days 8–21 optional',
    prices: [
      { label: 'Days 1–7', amountInr: 0 },
      { label: 'Days 8–21 (one-time)', amountInr: 99 },
    ],
    // Closed to new buyers (positioning decision, 2026-09-29): one program,
    // one price, one path — Quantum Speed Reading leads go to the ₹9,999 program or a
    // free live session. Existing Starter holders keep their app access.
    // /programs/habit-builder 301-redirects to /programs/quantum-speed-reading.
    checkout: [] as ProgramCheckout[],
    url: '/programs/habit-builder',
    status: 'closed',
    pillar: 'brain',
  },
  overthinkingReset: {
    id: 'overthinkingReset',
    name: '21-Day Overthinking Reset',
    nameHi: '21-दिवसीय ओवरथिंकिंग रीसेट',
    outcome: 'Understand your overthinking patterns and build mental clarity through 21 days of guided daily practice.',
    audience: 'Adults caught in overthinking, worry and stress loops (taught in Hindi)',
    format: 'Online, self-paced · 21 days · daily video, meditation and activity',
    prices: [
      { label: '1-month access', amountInr: 499 },
    ],
    checkout: [{ label: 'Classplus', href: CLASSPLUS_OVERTHINKING_COURSE_LINK }],
    url: '/mentoring/overthinking-course', // closed to new buyers on this page; the online retreat is /14-day-retreat
    status: 'closed',
    pillar: 'mind',
  },
  oneOnOneCoaching: {
    id: 'oneOnOneCoaching',
    name: 'Personal Sessions with Dr. Kapil',
    nameHi: 'डॉ. कपिल के साथ पर्सनल सेशन',
    outcome: 'Private coaching shaped entirely around your own situation — overthinking, focus or personal growth.',
    audience: 'Individuals who want personal, custom-paced guidance',
    format: 'Private sessions · online or in person · by application',
    prices: [],
    checkout: [{ label: 'Enquire on WhatsApp', href: waLink('Hi Dr. Kapil, I would like to know about Personal Sessions (1-on-1).') }],
    url: '/personal-sessions', // was /mentoring/personal-class (301)
    status: 'active',
    // Customised program — no fixed prices. The fee depends on the package
    // (7, 14 or 21 days) and session timing, shared after the application.
    packages: [
      { id: '7-day', days: 7 },
      { id: '14-day', days: 14 },
      { id: '21-day', days: 21 },
    ],
    pillar: 'mind',
  },
  onlineRetreat: {
    id: 'onlineRetreat',
    name: '14-Day Online Retreat',
    nameHi: '14 दिन का ऑनलाइन रिट्रीट',
    outcome: 'Live with Dr. Kapil every evening, in two parts: Peace of Mind (11–17 January 2027) and Deeper Experiences (28 January–3 February 2027).',
    audience: 'Adults dealing with stress, overthinking and restlessness, and those who want deeper meditation experiences',
    format: 'Online · live every day 7:30–10 PM · Part 1 (7 days) and Part 2 (7 days), each can be joined separately',
    prices: [
      { label: 'One part', amountInr: 4999 },
      { label: 'Both parts (Overthinking Course included)', amountInr: 8999 },
    ] as ProgramPrice[],
    checkout: [{ label: 'Book your seat', href: '/14-day-retreat#r21-fee' }],
    url: '/14-day-retreat',
    status: 'active',
    pillar: 'mind',
  },
  residentialRetreat: {
    id: 'residentialRetreat',
    name: 'Rishikesh Meditation Retreat',
    nameHi: 'ऋषिकेश मेडिटेशन रिट्रीट',
    outcome: '4 days of deep meditation by the Ganga, guided in person by Dr. Kapil Dev Sharma.',
    audience: 'Adults wanting a fully in-person meditation retreat',
    format: 'Residential · Rishikesh · arrive 14 March, training 15–18 March 2027 · stay, sattvic food and training included',
    // Fees live in src/config/residentialRetreats.ts (early bird ₹27,000 until 15 days before arrival, then ₹30,000).
    prices: [{ label: 'Per person (stay + sattvic food + training)', amountInr: 30000 }, { label: 'Early bird (until 15 days before arrival)', amountInr: 27000 }],
    checkout: [{ label: 'Reserve on WhatsApp', href: waLink('Hi Dr. Kapil, I want to reserve a place in the Rishikesh Retreat (arrive 14 March, training 15–18 March 2027).') }],
    url: '/rishikesh-retreat',
    status: 'active',
    durationDays: 4 as number | null,
    pillar: 'meditation',
  },
  executiveWorkshop: {
    id: 'executiveWorkshop',
    name: 'Executive Brain Performance Workshop',
    nameHi: 'Executive Brain Performance Workshop',
    outcome: 'Calm, focus and decision clarity for leaders — with a live EEG brain-state demo and 21 days of guided practice.',
    audience: 'Executives, founders and senior professionals',
    format: 'In person · Mumbai · one day (18 October 2026) + 21-day WhatsApp practice',
    // Prices/links are owned by executiveBrainWorkshopConfig.ts (the page's
    // operational config); mirrored here for the registry only.
    prices: [
      { label: 'Early Bird', amountInr: 4999 },
      { label: 'Standard', amountInr: 7999 },
      { label: 'Executive 1:1 Track', amountInr: 29999 },
    ],
    checkout: [{ label: 'Razorpay', href: 'https://razorpay.me/@mindurmindacademy' }],
    url: '/executive-brain-workshop',
    status: 'upcoming',
    // Mirrors executiveBrainWorkshopConfig.ts (the page's own config).
    event: {
      endISO: '2026-10-18T17:30:00+05:30',
      dateDisplay: 'Sun, 18 Oct 2026',
      dateDisplayHi: 'रवि, 18 अक्टूबर 2026',
      city: 'Mumbai',
      cityHi: 'मुंबई',
    },
    pillar: 'business',
  },
  prefrontalPower: {
    id: 'prefrontalPower',
    name: 'PREfrontal POWER Mumbai',
    nameHi: 'PREfrontal POWER मुंबई',
    outcome: 'A one-day, science-informed brain training workshop for focus, emotional regulation and decision-making.',
    audience: 'Adults and professionals in Mumbai',
    format: 'In person · Mumbai · one day (27 September 2026) · 40 seats',
    prices: [{ label: 'Per person', amountInr: 3500 }],
    checkout: [
      {
        label: 'Register on WhatsApp',
        href: waLink("Hi, I'm interested in attending PREfrontal POWER on 27 September in Mumbai. Please share the registration details."),
      },
    ],
    url: '/prefrontal-power-mumbai',
    status: 'upcoming',
    event: {
      endISO: '2026-09-27T23:59:59+05:30',
      dateDisplay: 'Sun, 27 Sep 2026',
      dateDisplayHi: 'रवि, 27 सितंबर 2026',
      city: 'Mumbai',
      cityHi: 'मुंबई',
    },
    pillar: 'brain',
  },
  // The Telepathy Workshop™ — 2-day offline workshop: seat booked with a
  // ₹1,000 Razorpay payment (balance at the venue), or on WhatsApp.
  // Fee: TELEPATHY_WORKSHOP_FEE (top of this file) is the one place to change it.
  // Dates, prices and venues are owned by telepathyWorkshopConfig.ts (the
  // page's own config). No `event` here on purpose: the page lists several
  // cities, so it stays out of the homepage's single-date "upcoming" strip.
  telepathyWorkshop: {
    id: 'telepathyWorkshop',
    name: 'The Telepathy Workshop',
    nameHi: 'The Telepathy Workshop',
    outcome: 'Telepathy, Intuition Development, Cosmic Fusion and Heart-Brain Coherence in a 2-day experiential workshop.',
    audience: 'Anyone drawn to meditation, energy and the power of the mind',
    format: 'In person · Mumbai, Ahmedabad, Pune · 2 days, 9:30 AM – 6:00 PM',
    prices: [{ label: 'Per person', amountInr: TELEPATHY_WORKSHOP_FEE.currentInr }],
    checkout: [
      { label: 'Book on WhatsApp', href: waLink('TELEPATHY - Hi Dr. Kapil, I want to know about the Telepathy Workshop.') },
      // Listed so the site-wide tracker names the Razorpay click "The Telepathy Workshop".
      { label: 'Book your seat', href: TELEPATHY_SEAT_PAYMENT_LINK },
    ],
    url: '/telepathy-workshop',
    status: 'active',
    pillar: 'meditation',
  },

  franchise: {
    id: 'franchise',
    name: 'Franchise & Trainer Partner Program',
    nameHi: 'फ्रैंचाइज़ व ट्रेनर पार्टनर प्रोग्राम',
    outcome: 'Run your own Quantum Speed Reading training business with a ready curriculum, platform and certification.',
    audience: 'Educators, graduates and entrepreneurs',
    format: 'Application · 7-day certification · ongoing partner support',
    prices: [],
    checkout: [{ label: 'Apply on WhatsApp', href: waLink('Hi Dr. Kapil, I want to apply to become a certified Quantum Speed Reading trainer partner.') }],
    url: '/partner', // was /franchise-individual (301, legacyRedirects.ts)
    status: 'active',
    pillar: 'business',
  },
  app: {
    id: 'app',
    name: 'Mind Ur Mind App',
    nameHi: 'Mind Ur Mind App',
    outcome: 'Daily reading, focus and memory practice with progress tracking.',
    audience: 'Program participants and families',
    format: 'Web app — included with the Quantum Speed Reading 30-Day Program',
    // App subscription plans (Starter / Family Pro) are not sold (2 Oct 2026);
    // /pricing 301-redirects to /programs/quantum-speed-reading. Existing subscriptions
    // are untouched.
    prices: [] as ProgramPrice[],
    checkout: [] as ProgramCheckout[],
    url: '/programs/quantum-speed-reading',
    status: 'hidden',
    pillar: 'brain',
  },
} as const satisfies Record<string, Program>

export const programs: Widen<typeof programsData> = programsData

export type ProgramId = keyof typeof programs

export const siteConfig = { brand, trainer, programs } as const

/** A program's checkout link by its label — throws at module load if missing. */
export function checkoutHref(id: ProgramId, label: string): string {
  const found = programs[id].checkout.find((c) => c.label === label)
  if (found === undefined) throw new Error(`site.config: program "${id}" has no checkout "${label}"`)
  return found.href
}

/** The program whose page is `pathname` (hash-only anchor entries excluded). */
export function programForPath(pathname: string): (typeof programs)[ProgramId] | null {
  const path = pathname.replace(/\/+$/, '') || '/'
  const all = Object.values(programs) as (typeof programs)[ProgramId][]
  return all.find((p) => !p.url.includes('#') && p.url === path) ?? null
}

/** The program a checkout link belongs to (first match in registry order). */
export function programForCheckoutHref(href: string): (typeof programs)[ProgramId] | null {
  const all = Object.values(programs) as (typeof programs)[ProgramId][]
  return all.find((p) => p.checkout.some((c) => c.href === href)) ?? null
}

/**
 * Analytics IDs — loaded site-wide only when set. Leave empty until the
 * real IDs are supplied; never put a placeholder here.
 * TODO(content): GA4 measurement ID (G-…) not provided yet.
 * Meta Pixel: the owner's own Pixel (business portfolio MIND UR MIND). Owner
 * (Nov 2026): this ID everywhere, set here only — no env override, so no
 * other Pixel ID can replace it.
 */
export const analytics: { readonly ga4MeasurementId: string; readonly metaPixelId: string } = {
  // Owner (conversion brief): set NEXT_PUBLIC_GA_MEASUREMENT_ID in Vercel (G-XXXXXXX); empty = GA4 off.
  ga4MeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '',
  metaPixelId: '2813779008994609',
}

/** The first checkout/enquiry link of a program — throws at module load if the registry entry has none. */
export function primaryCheckoutHref(id: ProgramId): string {
  const first = programs[id].checkout[0]
  if (first === undefined) throw new Error(`site.config: program "${id}" has no checkout link`)
  return first.href
}

/**
 * Testimonials shown on the site — exact names as they appear in
 * src/config/testimonials.ts. Only names listed here render anywhere;
 * every other testimonial stays in the data file, hidden.
 * TODO(content): waiting for the confirmed list of verified names.
 */
export const verifiedTestimonialNames: readonly string[] = []

const contactData = {
  email: 'info@mindurmind.org.in',
  /** Same number for calls and WhatsApp. */
  phoneDisplay: '+91 91739 43555',
  phoneHref: 'tel:+919173943555',
  address: {
    en: 'Online across India',
    hi: 'पूरे भारत में ऑनलाइन',
  },
  // TODO(content): working hours not provided yet — do not invent. Pages
  // hide this when null (a preview-only TODO marker shows instead).
  hours: null as { en: string; hi: string } | null,
  /** Official YouTube channel ("MindUrMind | Dr Kapil Dev Sharma"). */
  youtube: {
    handle: '@innershiftWithDrKapil',
    url: 'https://www.youtube.com/@innershiftWithDrKapil',
  },
} as const

export const contact: Widen<typeof contactData> = contactData

/**
 * Companies, schools and institutions Dr. Kapil Dev Sharma has worked
 * with — shown on /about and /corporate only when listed here.
 * TODO(content): waiting for the confirmed list; do not invent names.
 */
export const organisationsWorkedWith: readonly string[] = []

/**
 * Quantum Speed Reading formats that franchise / trainer partners may run — shown on
 * /franchise-individual when set (use the registry names, e.g.
 * programs.sharpBrainWorkshop.name).
 * TODO(content): not confirmed yet — do not guess.
 */
export const franchisePartnerFormats: readonly string[] | null = null

/**
 * Quantum Speed Reading Results Guarantee — the single wording used on the Quantum Speed Reading
 * page, the FAQs, the Refund & Cancellation Policy page and the test-offer
 * page, so the conditions can never differ between them (approved by the
 * founder, 8 Oct 2026). `conditions` + `retest` are the binding terms;
 * `statement` is the same terms as one paragraph for FAQ answers; `short` is
 * the line under the payment button (it must not add or drop a condition).
 * Never "100%". Retention = comprehension in the fair reading test.
 */
const GUARANTEE_EN = {
  intro: 'You get a full refund of your fee only if all of these are true:',
  conditions: [
    'You completed all 30 days of practice in the app.',
    'You completed all 7 classes, live or by watching a recording that Dr. Kapil approves.',
    'You took both the Day 1 and the Day 30 reading tests.',
    'You ask for the refund within 7 days of completing Day 30. After that, the guarantee no longer applies.',
    'On Day 30, both your effective reading speed and your retention (how much you remember from the test passage) show no improvement over Day 1.',
  ],
  retest: 'Before a refund, we may ask you to repeat the Day 30 test with Dr. Kapil on Zoom.',
} as const

const GUARANTEE_HI = {
  intro: 'आपको अपनी फ़ीस का पूरा रिफंड तभी मिलेगा जब ये सभी बातें सही हों:',
  conditions: [
    'आपने ऐप में 30 दिनों का पूरा अभ्यास किया हो।',
    'आपने सभी 7 क्लासेस पूरी की हों — लाइव, या ऐसी रिकॉर्डिंग देखकर जिसे डॉ. कपिल स्वीकार करें।',
    'आपने Day 1 और Day 30, दोनों रीडिंग टेस्ट दिए हों।',
    'आप Day 30 पूरा करने के 7 दिनों के भीतर रिफंड माँगें। इसके बाद गारंटी लागू नहीं होगी।',
    'Day 30 पर आपकी प्रभावी पढ़ने की गति और रिटेंशन (टेस्ट के पैराग्राफ़ से आपको कितना याद रहा), दोनों में Day 1 के मुकाबले कोई सुधार न हो।',
  ],
  retest: 'रिफंड से पहले, हम आपसे डॉ. कपिल के साथ Zoom पर Day 30 टेस्ट दोबारा देने के लिए कह सकते हैं।',
} as const

const asParagraph = (g: { intro: string; conditions: readonly string[]; retest: string }): string =>
  `${g.intro} ${g.conditions.map((c, i) => `(${i + 1}) ${c}`).join(' ')} ${g.retest}`

const qsrGuaranteeData = {
  en: {
    title: 'Results Guarantee',
    label: 'Results Guarantee',
    ...GUARANTEE_EN,
    statement: asParagraph(GUARANTEE_EN),
    short:
      'Results Guarantee: a full refund if you complete all 30 days and all 7 classes, take both reading tests, and on Day 30 neither your effective reading speed nor your retention has improved. Claim within 7 days of Day 30.',
    fullTerms: 'See full terms',
  },
  hi: {
    title: 'परिणाम गारंटी',
    label: 'परिणाम गारंटी',
    ...GUARANTEE_HI,
    statement: asParagraph(GUARANTEE_HI),
    short:
      'परिणाम गारंटी: अगर आप 30 दिन और सभी 7 क्लासेस पूरी करते हैं, दोनों रीडिंग टेस्ट देते हैं, और Day 30 पर न आपकी प्रभावी पढ़ने की गति सुधरी, न रिटेंशन — तो पूरा रिफंड। Day 30 के 7 दिनों के भीतर दावा करें।',
    fullTerms: 'पूरी शर्तें देखें',
  },
}

export const qsrGuarantee: Widen<typeof qsrGuaranteeData> = qsrGuaranteeData

/**
 * Quantum Speed Reading 30-Day Program — batches, early-bird and the Reading Speed
 * Test offer. All dates are IST and every price is decided on the server
 * (src/features/sharp-brain-enrol), never from the visitor's clock.
 *
 * - Two batches a month, starting on each day in `batchStartDays`.
 * - Early-bird for a batch ends `earlyBirdEndsDaysBefore` days before it
 *   starts, at 23:59 IST (15th → 10th, 25th → 20th).
 * - Test offer: `testOffer.discountInr` off the regular price for
 *   `testOffer.validHours`, one per WhatsApp number, ever.
 * - Offers never stack: the buyer pays the lowest available price, never
 *   below `floorInr`.
 * - `seatsPerBatch: null` = no seat limit is shown anywhere. Only set a
 *   real number.
 *
 * Checkout: with RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET set, each checkout
 * creates its own Razorpay Payment Link (amount, batch and offer in its
 * notes). Without them the fixed links below are used; a discounted price
 * is only offered on production once its fixed link is set.
 */
const sharpBrainEnrolmentData = {
  batchStartDays: [15, 25],
  // Owner (Dec 2026): one batch, Sat–Sun 11 AM — 9, 10, 16, 17, 23, 24, 30 January 2027.
  fixedStarts: ['2027-01-09'] as readonly string[],
  earlyBirdEndsDaysBefore: 5,
  // Owner (Dec 2026): the one offer is ₹9,999 — no early-bird or discount, no countdown.
  regularInr: 9999,
  earlyBirdInr: 9999,
  floorInr: 9999,
  testOffer: { discountInr: 1000, validHours: 48 },
  seatsPerBatch: null as number | null,
  fallbackLinks: {
    // Old ₹8,999 link — NOT sold any more (Dec 2026), kept only so the program
    // webhook still recognises and unlocks payments made through it earlier.
    regular: LINKS.rzpSharpBrainLive8999,
    discounted: null as string | null,
  },
} as const

export const sharpBrainEnrolment: Widen<typeof sharpBrainEnrolmentData> & {
  readonly fixedStarts: readonly string[]
  readonly seatsPerBatch: number | null
  readonly fallbackLinks: { readonly regular: string; readonly discounted: string | null }
} = sharpBrainEnrolmentData

/** Personal Sessions entry point (owner, Nov 2026): every booking starts here. */
export const CLARITY_SESSION = { priceInr: 1100, minutes: 60 } as const

/**
 * Page videos (owner, Nov 2026) — the one place these YouTube Shorts IDs are
 * written; every page reads its video from here. Played with the lite embed
 * (components/video/PageVideo.tsx): thumbnail first, youtube-nocookie.com
 * player only after a tap. `name` is what the VideoPlay event reports.
 * Thumbnails: the owner's own files (vN.webp), never i.ytimg.com.
 */
export type PageVideoKey = 'intro' | 'stress' | 'mindset' | 'trader' | 'kriyaYoga' | 'clarity' | 'welcome' | 'sharpBrain' | 'partner'
/** thumb: the owner's own 9:16 thumbnail in public/images/video-thumbs/ (720×1280 WebP); null = not received yet (a plain poster shows, never a YouTube image). */
export type PageVideoEntry = { readonly id: string; readonly name: string; readonly thumb: string | null; readonly caption: { readonly en: string; readonly hi: string } }
export const PAGE_VIDEOS: Readonly<Record<PageVideoKey, PageVideoEntry>> = {
  intro: { id: '9Uu37T9ceK8', name: 'Intro', thumb: '/images/video-thumbs/v1.webp', caption: { en: 'Dr. Kapil on how personal sessions work', hi: 'डॉ. कपिल बताते हैं कि पर्सनल सेशन कैसे होते हैं' } },
  stress: { id: 'TjDyV2y_f10', name: 'Stress', thumb: '/images/video-thumbs/v2.webp', caption: { en: 'Dr. Kapil on stress, anxiety and overthinking', hi: 'तनाव, एंग्ज़ायटी और ओवरथिंकिंग पर डॉ. कपिल' } },
  mindset: { id: 'NkMF-GgHBWo', name: 'Mindset', thumb: '/images/video-thumbs/v3.webp', caption: { en: 'Dr. Kapil on changing your mindset', hi: 'माइंडसेट बदलने पर डॉ. कपिल' } },
  // TODO(business): Dr. Kapil to send v4.webp
  trader: { id: '6BviF0upE94', name: 'Trader', thumb: null, caption: { en: 'Dr. Kapil on intuition for traders', hi: 'ट्रेडर्स के लिए इनट्यूशन पर डॉ. कपिल' } },
  // TODO(business): Dr. Kapil to send v5.webp
  kriyaYoga: { id: 'N4GN2wZ-h1k', name: 'Kriya Yoga', thumb: null, caption: { en: 'Dr. Kapil on Kriya Yoga practice', hi: 'क्रिया योग साधना पर डॉ. कपिल' } },
  // TODO(business): Dr. Kapil to send v6.webp
  clarity: { id: 'rBob7TyUt0Q', name: 'Clarity', thumb: null, caption: { en: 'What happens in your Clarity Session', hi: 'आपके क्लैरिटी सेशन में क्या होता है' } },
  // TODO(business): Dr. Kapil to send v7.webp
  welcome: { id: 'mgChcjYr7bo', name: 'Welcome', thumb: null, caption: { en: 'A welcome from Dr. Kapil', hi: 'डॉ. कपिल का स्वागत संदेश' } },
  // TODO(business): Dr. Kapil to send v8.webp
  sharpBrain: { id: 'LPrime0Nl-s', name: 'Quantum Speed Reading', thumb: null, caption: { en: 'Dr. Kapil on Quantum Speed Reading', hi: 'Quantum Speed Reading के बारे में डॉ. कपिल' } },
  // TODO(business): Dr. Kapil to send v9.webp
  partner: { id: 'HV2ytS0oyds', name: 'Partner', thumb: null, caption: { en: 'Dr. Kapil on the Quantum Speed Reading Partner Program', hi: 'Quantum Speed Reading पार्टनर प्रोग्राम के बारे में डॉ. कपिल' } },
}

/**
 * 21-Day Online Retreat (owner, 23 Nov 2026) — runs on the former 21-Day
 * Calm Mind batch system (same page /calm-mind-batch, seats, payment,
 * WhatsApp group and calendar). The one place its price, seats and dates
 * live. Early-bird ₹3,999 until `earlyBirdUntil` (23:59 IST), then ₹4,999 —
 * decided on the server at checkout time (calmBatchPriceInr). Seats left =
 * seatsTotal minus verified paid registrations (never faked). The WhatsApp
 * and Zoom links are server-only env vars, shown only after payment.
 */
export const calmMindBatch = {
  slug: 'calm-mind-batch',
  /** Early-bird price (charged until earlyBirdUntil). */
  price: 3999,
  earlyBirdPrice: 3999,
  regularPrice: 4999,
  earlyBirdUntil: '2026-12-20',
  seatsTotal: 50,
  nextBatch: {
    startDate: '2027-01-01',
    endDate: '2027-01-21',
    // 7 live evening classes: opening (Fri 1 Jan), Sun & Wed, closing (Thu 21 Jan).
    classDates: ['2027-01-01', '2027-01-03', '2027-01-06', '2027-01-10', '2027-01-13', '2027-01-17', '2027-01-21'],
    days: { en: 'Sun & Wed + opening and closing', hi: 'रवि और बुध + शुरुआत और समापन' },
    time: { en: '8:00–9:15 PM IST', hi: 'रात 8:00–9:15 बजे (IST)' },
    morning: { en: 'Daily live meditation 6:30–7:00 AM IST', hi: 'रोज़ सुबह 6:30–7:00 बजे लाइव मेडिटेशन (IST)' },
  },
  /** Fee adjusted in a 1-on-1 plan within 14 days of the retreat ending. */
  upgradeAdjust: true,
  /** Shown ONLY after payment. */
  whatsappGroupLink: process.env.CALM_BATCH_WHATSAPP_LINK,
  /** Shown ONLY after payment + in the email. */
  zoomLink: process.env.CALM_BATCH_ZOOM_LINK,
} as const

/** The 21-Day Online Retreat price right now: early-bird until 23:59 IST on earlyBirdUntil, then regular. */
export function calmBatchPriceInr(nowMs: number): number {
  const ends = Date.parse(`${calmMindBatch.earlyBirdUntil}T23:59:59+05:30`)
  return nowMs <= ends ? calmMindBatch.earlyBirdPrice : calmMindBatch.regularPrice
}

/**
 * Clarity Session pay-and-book flow (owner's conversion brief, Nov 2026).
 * Payment: with RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET set in Vercel, Razorpay
 * Checkout opens on the page; otherwise `paymentLink` (a Razorpay Payment
 * Page set to redirect to /clarity-session/booked). Booking: the Cal.com
 * event shown on /clarity-session/booked.
 */
export const CLARITY_BOOKING: { readonly paymentLink: string | null; readonly calcomEventLink: string | null } = {
  // TODO(business): Dr. Kapil to send [CLARITY_PAYMENT_LINK] (Razorpay Payment Page, ₹1,100).
  paymentLink: null,
  // Owner (Nov 2026): "Clarity Session (60 min)" — Google Calendar + Zoom, required WhatsApp number question.
  calcomEventLink: 'https://cal.com/kapil-dev-sharma-n0zfwk/clarity-session',
}

/**
 * Personal Sessions plans (owner's plans brief, Nov 2026) — the one place
 * these fees are written. `perSessionInr` is the owner's own figure (shown
 * as given, not recalculated). The Clarity Session fee comes from
 * CLARITY_SESSION above.
 */
export type SessionPlanId = 'clarity' | 'starter' | 'core' | 'transformation' | 'mastery' | 'mentorship'
export const SESSION_PLAN_PRICES: Record<SessionPlanId, { feeInr: number; perSessionInr: number }> = {
  clarity: { feeInr: CLARITY_SESSION.priceInr, perSessionInr: CLARITY_SESSION.priceInr },
  starter: { feeInr: 3999, perSessionInr: 2000 },
  core: { feeInr: 13999, perSessionInr: 2000 },
  transformation: { feeInr: 21999, perSessionInr: 1833 },
  mastery: { feeInr: 39999, perSessionInr: 1666 },
  mentorship: { feeInr: 69999, perSessionInr: 1458 },
}

/** Quantum Speed Reading's two offers — the one place these prices are written. */
/**
 * The ₹1,000-off offer after a valid Reading & Memory Test. Turned off by
 * the owner (Nov 2026): the Live batch is one flat price. Offers already
 * sent keep their page, which now shows the normal price.
 */
export const READING_TEST_OFFER_ENABLED = false

export const SHARP_BRAIN_PRICES = {
  liveInr: sharpBrainEnrolmentData.regularInr,
} as const

export type UpcomingEvent = {
  id: string
  name: string
  nameHi: string
  url: string
  prices: readonly { label: string; amountInr: number }[]
  event: NonNullable<Program['event']>
}

/** Upcoming dated events that haven't ended yet (at `now`), soonest first. */
export function upcomingEvents(now: Date = new Date()): UpcomingEvent[] {
  const all = Object.values(programs) as readonly (Omit<UpcomingEvent, 'event'> & { status: string; event?: Program['event'] })[]
  return all
    .filter((p): p is typeof p & { event: NonNullable<Program['event']> } => p.status === 'upcoming' && p.event !== undefined)
    .filter((p) => new Date(p.event.endISO).getTime() > now.getTime())
    .sort((a, b) => new Date(a.event.endISO).getTime() - new Date(b.event.endISO).getTime())
    .map((p) => ({ id: p.id, name: p.name, nameHi: p.nameHi, url: p.url, prices: p.prices, event: p.event }))
}

/**
 * Memory Studio limits (founder decision, 12 Oct 2026): a learner can turn at
 * most this many new chapters a day into a Chapter & Book map (each one is an
 * AI call; reopening a saved chapter, or the same text again, is free).
 */
/**
 * Feature switches. Upload & Learn (Document Studio) is hidden (founder, 12 Oct
 * 2026): own material lives inside the plan's Chapter & Book step instead.
 * Off = the page sends learners to the dashboard, and the dashboard card and
 * the welcome-screen choice are not shown.
 */
export const features = {
  uploadAndLearn: false,
} as const

export const memoryStudio = {
  chapterMapsPerDay: 3,
  /** Characters of a chapter sent to the AI (a long chapter is cut here, at a paragraph). */
  maxChapterChars: 24_000,
  /** Upload size limit, same as Upload & Learn. */
  maxUploadBytes: 4 * 1024 * 1024,
} as const
