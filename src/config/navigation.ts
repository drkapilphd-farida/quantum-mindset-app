import { programs, contact } from './site.config'
import { MIND_KUNDALI_PATH, mindKundali } from '@/content/mindKundali'
import { WHATSAPP_GENERAL_INQUIRY_LINK } from './whatsappSupportLink'

// Site-wide navigation (header + footer), built from the programs registry
// so URLs never drift from site.config.ts. Grouped by pillar, matching the
// tagline "Quantum Speed Reading. Calm Mind. Better Life.": Quantum Speed Reading · Calm Mind ·
// Meditation. Menu labels are deliberately shorter than the registry names.

type Lang = 'en' | 'hi'

export type NavLink = { label: string; href: string; external?: boolean; /** Shown as the highlighted (gold) item in the main menu. */ highlight?: boolean; /** A dropdown: the links under this item. */ children?: NavLink[] }
export type NavGroup = { heading: string; links: NavLink[] }

export const FREE_TEST_LINKS = {
  speedTest: '/reading-memory-test',
  overthinkingTest: '/mind-assessment',
} as const

/** The 14-Day Online Retreat landing page (Dec 2026): the main program, linked from the menu, footer and home page. */
export const RETREAT_21_HREF = '/14-day-retreat'
export const retreat21Href = (lang: Lang): string => (lang === 'hi' ? `${RETREAT_21_HREF}?lang=hi` : RETREAT_21_HREF)

export const ORGANISATIONS_HREF = '/corporate'
export const SCHOOLS_HREF = '/schools'
export const CONTACT_EMAIL = contact.email
export const TALK_TO_US_HREF = WHATSAPP_GENERAL_INQUIRY_LINK

/** Programs dropdown, grouped by pillar. */
export function programGroups(lang: Lang): NavGroup[] {
  const hi = lang === 'hi'
  return [
    {
      heading: 'Quantum Speed Reading',
      links: [
        { label: hi ? 'Quantum Speed Reading प्रोग्राम' : 'Quantum Speed Reading Program', href: programs.sharpBrain.url },
        { label: 'Executive Workshop', href: programs.executiveWorkshop.url },
      ],
    },
    {
      heading: hi ? 'शांत मन' : 'Calm Mind',
      links: [
        { label: hi ? '14 दिन का ऑनलाइन रिट्रीट' : '14-Day Online Retreat', href: retreat21Href(lang) },
        { label: hi ? 'पर्सनल सेशन (1-on-1)' : 'Personal Sessions (1-on-1)', href: programs.oneOnOneCoaching.url },
      ],
    },
    {
      heading: hi ? 'मेडिटेशन' : 'Meditation',
      links: [
        { label: hi ? 'ऋषिकेश रिट्रीट' : 'Rishikesh Retreat', href: programs.residentialRetreat.url },
      ],
    },
  ]
}

export function freeTestLinks(lang: Lang): NavLink[] {
  const hi = lang === 'hi'
  return [
    { label: hi ? 'मुफ़्त Reading और Memory Test' : 'Free Reading & Memory Test', href: FREE_TEST_LINKS.speedTest },
    { label: hi ? 'ओवरथिंकिंग टेस्ट' : 'Overthinking Test', href: FREE_TEST_LINKS.overthinkingTest },
  ]
}

export function navLabels(lang: Lang): {
  programs: string
  freeTests: string
  organisations: string
  about: string
  contact: string
  talkToUs: string
  openMenu: string
  closeMenu: string
} {
  const hi = lang === 'hi'
  return {
    programs: hi ? 'प्रोग्राम' : 'Programs',
    freeTests: hi ? 'फ्री टेस्ट' : 'Free Tests',
    organisations: hi ? 'संस्थाओं के लिए' : 'For Organisations',
    about: hi ? 'परिचय' : 'About',
    contact: hi ? 'संपर्क' : 'Contact',
    talkToUs: hi ? 'हमसे बात करें' : 'Talk to Us',
    openMenu: hi ? 'मेनू खोलें' : 'Open menu',
    closeMenu: hi ? 'मेनू बंद करें' : 'Close menu',
  }
}

// ── Positioning rework: header + footer from copy/header-footer.md ──────
// Hindi pages show the Hindi labels, English pages the English ones.
// Phase 4.3: the workshop pages open in English; Hindi pages link to their
// Hindi versions (?lang=hi).

// Owner (Nov 2026): the business focus is Quantum Speed Reading and Personal
// Sessions. The telepathy workshop is on hold (heldPages.ts) and is no
// longer linked from the header or footer.

/** Quantum Speed Reading in the visitor's language (its Hindi version is ?lang=hi). */
function sharpBrainUrl(lang: Lang, hash = ''): string {
  return lang === 'hi' ? `${programs.sharpBrain.url}?lang=hi${hash}` : `${programs.sharpBrain.url}${hash}`
}

/** /schools in the visitor's language (its Hindi version is ?lang=hi). */
function schoolsUrl(lang: Lang): string {
  return lang === 'hi' ? `${SCHOOLS_HREF}?lang=hi` : SCHOOLS_HREF
}

/** The 4-night live class: what every "Book your seat" button is for. */
const FOUR_DAY_HREF = '/4-day-class'
export const OFFLINE_HREF = '/offline'
/** The Lonavala residential retreat (19–23 January 2027): its own ads page, in English and Hindi. */
export const LONAVALA_HREF = '/retreats/lonavala'
export const lonavalaHref = (lang: Lang): string => (lang === 'hi' ? '/hi/retreats/lonavala' : LONAVALA_HREF)
export const offlineHref = (lang: Lang): string => (lang === 'hi' ? '/hi/offline' : OFFLINE_HREF)

/** A page of the personal-sessions family, in the visitor's language (Hindi is ?lang=hi). */
function programUrl(lang: Lang, path: string): string {
  return lang === 'hi' ? `${path}?lang=hi` : path
}

/**
 * Main menu (owner, Dec 2026): Online Retreat · Quantum Speed Reading · Offline · More Programs ▾ ·
 * Reviews · Contact · Personal Sessions. (Language link and "Book your seat" are added by SiteNav.)
 * For Organisations, Schools and Partner live in the footer only.
 */
export function siteNavLinks(lang: Lang): NavLink[] {
  const hi = lang === 'hi'
  return [
    { label: hi ? 'ऑनलाइन रिट्रीट' : 'Online Retreat', href: retreat21Href(lang) },
    { label: 'Quantum Speed Reading', href: sharpBrainUrl(lang) },
    { label: hi ? 'ऑफ़लाइन' : 'Offline', href: offlineHref(lang) },
    {
      label: hi ? 'और प्रोग्राम' : 'More Programs',
      href: '#',
      children: [
        { label: mindKundali.nav, href: MIND_KUNDALI_PATH[lang] },
        { label: hi ? '4 दिन की Live क्लास' : '4-Day Live Class', href: FOUR_DAY_HREF },
        { label: hi ? 'लोनावला रिट्रीट' : 'Lonavala Retreat', href: lonavalaHref(lang) },
        { label: 'Telepathy', href: programUrl(lang, '/telepathy') },
        { label: 'Cosmic Fusion', href: programUrl(lang, '/cosmic-fusion') },
        { label: hi ? 'Samadhi मेडिटेशन' : 'Samadhi Meditation', href: programUrl(lang, '/samadhi-meditation') },
      ],
    },
    { label: hi ? 'रिव्यू' : 'Reviews', href: '/reviews' },
    { label: hi ? 'संपर्क' : 'Contact', href: '/contact' },
    { label: hi ? 'पर्सनल सेशन' : 'Personal Sessions', href: programs.oneOnOneCoaching.url },
  ]
}

/** The one site-wide button name for reserving a seat in the 4-night class. */
export const BOOK_YOUR_SEAT_LABEL = 'Book your seat'

/** The primary (gold) nav button on pages that don't pass their own: "Book your seat" opens the seat form. */
export function siteNavCta(): NavLink & { seat: true } {
  return { label: BOOK_YOUR_SEAT_LABEL, href: FOUR_DAY_HREF, seat: true }
}

/** Footer column 1 (programs) and column 2 (more). Hindi column headings only — the English copy has none. */
export function footerColumns(lang: Lang): { heading: string | null; links: NavLink[] }[] {
  const hi = lang === 'hi'
  return [
    {
      heading: hi ? 'प्रोग्राम' : null,
      links: [
        { label: 'Quantum Speed Reading', href: sharpBrainUrl(lang) },
        { label: hi ? '14 दिन का ऑनलाइन रिट्रीट' : '14-Day Online Retreat', href: programs.onlineRetreat.url },
        { label: hi ? '4 दिन की Live क्लास' : '4-Day Live Class', href: FOUR_DAY_HREF },
        { label: hi ? 'ऑफ़लाइन वर्कशॉप और रिट्रीट' : 'Offline workshops & retreats', href: offlineHref(lang) },
        { label: hi ? 'पर्सनल सेशन' : 'Personal Sessions', href: programs.oneOnOneCoaching.url },
        { label: hi ? 'क्लैरिटी सेशन' : 'Clarity Session', href: '/clarity-session' },
        { label: hi ? 'लोनावला रिट्रीट' : 'Lonavala Retreat', href: lonavalaHref(lang) },
        { label: hi ? 'ऋषिकेश रिट्रीट' : 'Rishikesh Retreat', href: programs.residentialRetreat.url },
      ],
    },
    {
      heading: hi ? 'और' : null,
      links: [
        { label: mindKundali.nav, href: MIND_KUNDALI_PATH[lang] },
        { label: hi ? 'रिव्यू' : 'Reviews', href: '/reviews' },
        { label: hi ? 'गैलरी' : 'Gallery', href: '/gallery' },
        { label: hi ? 'मेरी कहानी' : 'My story', href: '/about' },
        { label: hi ? 'संस्थाओं के लिए' : 'For Organisations', href: ORGANISATIONS_HREF },
        { label: hi ? 'स्कूलों के लिए' : 'For Schools', href: schoolsUrl(lang) },
        { label: hi ? 'पार्टनर बनिए' : 'Become a Partner', href: programs.franchise.url },
        { label: hi ? 'संपर्क' : 'Contact', href: '/contact' },
      ],
    },
  ]
}

/** Footer column 3 (address) — copy/header-footer.md; English uses the existing English address. */
export function footerAddress(lang: Lang): { heading: string | null; address: string; whatsappSuffix: string; googleReviews: string } {
  const hi = lang === 'hi'
  return {
    heading: hi ? 'पता' : null,
    address: hi ? contact.address.hi : contact.address.en,
    whatsappSuffix: hi ? '(वॉट्सऐप)' : '(WhatsApp)',
    googleReviews: hi ? 'Google पर रिव्यू' : 'Reviews on Google',
  }
}

/** Footer bottom row. */
export function footerBottom(lang: Lang): { links: NavLink[]; copyright: string } {
  const hi = lang === 'hi'
  return {
    links: [
      { label: hi ? 'प्राइवेसी' : 'Privacy', href: '/privacy' },
      { label: hi ? 'शर्तें' : 'Terms', href: '/terms' },
      { label: hi ? 'रिफंड' : 'Refund', href: '/refund-policy' },
    ],
    copyright: hi ? '© मन उर मन 2014–2026' : '© Mind Ur Mind 2014–2026',
  }
}
