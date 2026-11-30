import { programs, contact } from './site.config'
import { WHATSAPP_GENERAL_INQUIRY_LINK } from './whatsappSupportLink'
import { settings } from '@/content/settings'

// Site-wide navigation (header + footer), built from the programs registry
// so URLs never drift from site.config.ts. Grouped by pillar, matching the
// tagline "Sharp Brain. Calm Mind. Better Life.": Sharp Brain · Calm Mind ·
// Meditation. Menu labels are deliberately shorter than the registry names.

type Lang = 'en' | 'hi'

export type NavLink = { label: string; href: string; external?: boolean }
export type NavGroup = { heading: string; links: NavLink[] }

export const FREE_TEST_LINKS = {
  speedTest: '/reading-memory-test',
  overthinkingTest: '/mind-assessment',
} as const

export const ORGANISATIONS_HREF = '/corporate'
export const SCHOOLS_HREF = '/schools'
export const CONTACT_EMAIL = contact.email
export const TALK_TO_US_HREF = WHATSAPP_GENERAL_INQUIRY_LINK

/** Programs dropdown, grouped by pillar. */
export function programGroups(lang: Lang): NavGroup[] {
  const hi = lang === 'hi'
  return [
    {
      heading: 'Sharp Brain',
      links: [
        { label: hi ? 'Sharp Brain™ प्रोग्राम' : 'Sharp Brain™ Program', href: programs.sharpBrain.url },
        { label: 'Executive Workshop', href: programs.executiveWorkshop.url },
      ],
    },
    {
      heading: hi ? 'शांत मन' : 'Calm Mind',
      links: [
        { label: hi ? '21 दिन का ऑनलाइन रिट्रीट' : '21-Day Online Retreat', href: programs.onlineRetreat.url },
        { label: hi ? 'पर्सनल सेशन (1-on-1)' : 'Personal Sessions (1-on-1)', href: programs.oneOnOneCoaching.url },
      ],
    },
    {
      heading: hi ? 'मेडिटेशन' : 'Meditation',
      links: [
        { label: hi ? 'टेलीपैथी और इनट्यूशन वर्कशॉप' : 'Telepathy & Intuition Workshop', href: '/telepathy-online-workshop' },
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

// Owner (Nov 2026): the business focus is Sharp Brain and Personal
// Sessions. The telepathy workshop is on hold (heldPages.ts) and is no
// longer linked from the header or footer.

/** /schools in the visitor's language (its Hindi version is ?lang=hi). */
function schoolsUrl(lang: Lang): string {
  return lang === 'hi' ? `${SCHOOLS_HREF}?lang=hi` : SCHOOLS_HREF
}

/** Main nav (owner's offer ladder, Nov 2026): the three main programs first, then trust and organisations. */
export function siteNavLinks(lang: Lang): NavLink[] {
  const hi = lang === 'hi'
  return [
    { label: 'Intuition Lab ₹999', href: hi ? '/intuition-lab?lang=hi' : '/intuition-lab' },
    { label: hi ? 'ऑनलाइन रिट्रीट' : 'Online Retreat', href: hi ? `${programs.onlineRetreat.url}?lang=hi` : programs.onlineRetreat.url },
    // v7: the Mumbai workshop and the residential retreats; Contact and For Organisations moved to the footer.
    { label: hi ? 'मुंबई वर्कशॉप' : 'Mumbai Workshop', href: hi ? '/mumbai-workshop?lang=hi' : '/mumbai-workshop' },
    { label: hi ? 'Residential रिट्रीट' : 'Residential Retreats', href: hi ? '/residential-retreats?lang=hi' : '/residential-retreats' },
    { label: hi ? 'पर्सनल सेशन' : 'Personal Sessions', href: programs.oneOnOneCoaching.url },
    { label: hi ? 'रिव्यू' : 'Reviews', href: '/reviews' },
  ]
}

/** The nav button on pages that don't pass their own: the Sharp Brain offers. */
export function siteNavCta(lang: Lang): NavLink {
  // v6 (30 Nov 2026): the Intuition Lab replaces Sharp Brain as the main offer.
  return { label: lang === 'hi' ? 'Intuition Lab बुक करें — ₹999' : 'Book Intuition Lab — ₹999', href: lang === 'hi' ? '/intuition-lab?lang=hi' : '/intuition-lab' }
}

/** Footer column 1 (programs) and column 2 (more). Hindi column headings only — the English copy has none. */
export function footerColumns(lang: Lang): { heading: string | null; links: NavLink[] }[] {
  const hi = lang === 'hi'
  return [
    {
      heading: hi ? 'प्रोग्राम' : null,
      links: [
        { label: 'Intuition Lab', href: hi ? '/intuition-lab?lang=hi' : '/intuition-lab' },
        { label: hi ? '21 दिन का ऑनलाइन रिट्रीट' : '21-Day Online Retreat', href: hi ? `${programs.onlineRetreat.url}?lang=hi` : programs.onlineRetreat.url },
        { label: hi ? 'मुंबई वर्कशॉप' : 'Mumbai Workshop', href: hi ? '/mumbai-workshop?lang=hi' : '/mumbai-workshop' },
        { label: hi ? 'Residential रिट्रीट' : 'Residential Retreats', href: hi ? '/residential-retreats?lang=hi' : '/residential-retreats' },
        // v7: the ₹499 course store page until /overthinking-course is rebuilt (step 4).
        { label: hi ? 'ओवरथिंकिंग कोर्स ₹499' : 'Overthinking Course ₹499', href: settings.pay.overthinkingCourse, external: true },
        { label: hi ? 'पर्सनल सेशन' : 'Personal Sessions', href: programs.oneOnOneCoaching.url },
        { label: hi ? 'क्लैरिटी सेशन' : 'Clarity Session', href: '/clarity-session' },
        { label: hi ? 'स्कूलों के लिए Sharp Brain' : 'Sharp Brain for schools', href: schoolsUrl(lang) },
      ],
    },
    {
      heading: hi ? 'और' : null,
      links: [
        { label: hi ? 'रिव्यू' : 'Reviews', href: '/reviews' },
        { label: hi ? 'गैलरी' : 'Gallery', href: '/gallery' },
        { label: hi ? 'मेरी कहानी' : 'My story', href: '/about' },
        { label: hi ? 'संस्थाओं के लिए' : 'For Organisations', href: ORGANISATIONS_HREF },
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
