// Permanent 301 redirects for renamed URLs — loaded by next.config.ts.
//
// site-rebuild Phase 5B: the program was renamed (Sharp Brain in Oct 2026, back to Quantum Speed Reading in Dec 2026),
// and the word "Quantum" was removed from every visible URL. Old links
// (bookmarks, ads, WhatsApp messages, emails, app deep links built from
// saved exercise IDs) keep working through these redirects. Specific paths
// come before the catch-all prefixes.

type Redirect = { source: string; destination: string; statusCode: 301; has?: { type: 'query'; key: string; value: string }[] }

const EXERCISE_SLUG_RENAMES: readonly [oldSlug: string, newSlug: string][] = [
  ['quantum-hidden-target-grid', 'hidden-target-grid'],
  ['quantum-mental-rotation', 'mental-rotation'],
  ['esp-zener-telepathy', 'zener-intuition'],
  ['photographic-memory', 'visual-memory'],
  ['photographic-reading', 'visual-reading'],
  ['hemispheric-color-sync', 'color-word-sync'],
]

function exerciseRedirects(base: string): Redirect[] {
  return EXERCISE_SLUG_RENAMES.flatMap(([oldSlug, newSlug]) => [
    { source: `${base}/${oldSlug}`, destination: `/labs/sharp-brain/${newSlug}`, statusCode: 301 },
    { source: `${base}/${oldSlug}/:path*`, destination: `/labs/sharp-brain/${newSlug}/:path*`, statusCode: 301 },
  ])
}

const WORDPRESS_REDIRECTS: Redirect[] = [
  ['/faq', '/#faq'],
  ['/testimonials', '/#proof'],
  // Program pages (owner, Nov 2026): every program is 1-on-1 and has its own
  // page; old URLs go straight to the matching page (one hop).
  ['/personalclass', '/personal-sessions'],
  ['/workshops', '/personal-sessions'],
  ['/anxiety', '/stress-anxiety-support'],
  ['/telepathycourse', '/antaryatra#telepathy'],
  ['/telepathy-mind-reading-offline', '/antaryatra#telepathy'],
  ['/about-us-telepathy', '/antaryatra#telepathy'],
  ['/free', '/'],
  ['/elementor-landing-page-1483', '/'],
].map(([source, destination]) => ({ source: source as string, destination: destination as string, statusCode: 301 as const }))

// Dec 2026 (owner): the separate practice pages became one page, /antaryatra, and the two
// residential retreats live on one page, /offline. Old ?lang=hi links go to the Hindi page.
const PRACTICE_PAGES: readonly [oldSlug: string, anchor: string][] = [
  ['telepathy', 'telepathy'],
  ['heart-brain-coherence', 'coherence'],
  ['manifestation', 'cosmic'],
  ['cosmic-fusion', 'cosmic'],
  ['aura-reading', 'aura'],
  ['chakra-activation', 'chakra'],
  ['samadhi-meditation', 'samadhi'],
  ['kundalini-meditation', 'kundalini'],
  ['astral-projection', 'astral'],
]

const HINDI = [{ type: 'query' as const, key: 'lang', value: 'hi' }]

/** The ?lang=hi rule must come first: the first match wins. */
function onePage(source: string, en: string, hi: string): Redirect[] {
  return [
    { source, has: HINDI, destination: hi, statusCode: 301 },
    { source, destination: en, statusCode: 301 },
  ]
}

const ONE_PAGE_REDIRECTS: Redirect[] = [
  ...PRACTICE_PAGES.flatMap(([slug, anchor]) => onePage(`/${slug}`, `/antaryatra#${anchor}`, `/hi/antaryatra#${anchor}`)),
  ...onePage('/rishikesh-retreat', '/offline#rishikesh', '/hi/offline#rishikesh'),
  ...onePage('/retreats/lonavala', '/offline#lonavala', '/hi/offline#lonavala'),
  { source: '/hi/retreats/lonavala', destination: '/hi/offline#lonavala', statusCode: 301 },
]

export const LEGACY_REDIRECTS: Redirect[] = [
  ...ONE_PAGE_REDIRECTS,
  // The 21-day retreat was replaced by the 14-Day Online Retreat (Dec 2026): old ads, WhatsApp links and shares land on the new page (?lang=hi is kept by Next).
  { source: '/21-day-retreat', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/21-day-retreat/:path*', destination: '/14-day-retreat/:path*', statusCode: 301 },
  { source: '/telepathy-online-workshop', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/telepathy-online-workshop/:path*', destination: '/14-day-retreat', statusCode: 301 },
  // The ₹99 Starter / Habit Builder is closed to new buyers (2026-09-29):
  // its landing page now leads to the one Quantum Speed Reading program.
  { source: '/programs/habit-builder', destination: '/programs/quantum-speed-reading', statusCode: 301 },
  { source: '/programs/habit-builder/:path*', destination: '/programs/quantum-speed-reading', statusCode: 301 },
  // Marketing: the program page (and its sub-pages such as the speed test)
  // /pricing retired (2 Oct 2026): app subscription plans (Starter / Family Pro) are not sold.
  { source: '/pricing', destination: '/programs/quantum-speed-reading', statusCode: 301 },
  { source: '/programs/quantum-speed-reading-mumbai', destination: '/programs/quantum-speed-reading', statusCode: 301 },
  // Renamed from Sharp Brain: the old URL (and every sub-path, e.g. /speed-test, /offer/<id>) → the new one.
  { source: '/programs/sharp-brain', destination: '/programs/quantum-speed-reading', statusCode: 301 },
  { source: '/programs/sharp-brain/:path*', destination: '/programs/quantum-speed-reading/:path*', statusCode: 301 },
  // App: exercises whose slug itself changed (old base and new base)
  ...exerciseRedirects('/labs/quantum-speed-reading'),
  ...exerciseRedirects('/labs/sharp-brain'),
  // Eye-movement and staring drills removed from Quantum Speed Reading (Oct 2026):
  // old links land on the current Focus Warm-ups menu.
  ...['saccadic-eye-jump', 'peripheral-expanding-circle', 'after-image-gazing', 'brain-gym-circuit'].map((slug) => ({
    source: `/labs/sharp-brain/${slug}`,
    destination: '/labs/sharp-brain/brain-gym',
    statusCode: 301 as const,
  })),
  // The old Eye Foundation module ("Reading Preparation") removed in Phase 2
  // (Oct 2026): each page goes to its current replacement.
  ...[
    ['eye-warm-up', 'calm-breathing'],
    ['eye-stretch', 'brain-gym'],
    ['eye-span', 'visual-span'],
    ['regression-control', 'guided-paragraph-reading-mode'],
    ['reading-speed', 'thirty-day-curriculum'],
    ['rsvp', 'thirty-day-curriculum'],
    ['preparation', 'thirty-day-curriculum'],
    // Sensory Imagery Builder became Memory Palace (Phase 2, Deploy 5).
    ['sensory-hologram-builder', 'memory-palace'],
  ].map(([oldSlug, newSlug]) => ({
    source: `/labs/sharp-brain/${oldSlug}`,
    destination: `/labs/sharp-brain/${newSlug}`,
    statusCode: 301 as const,
  })),
  // App: everything else under the old base
  { source: '/labs/quantum-speed-reading', destination: '/labs/sharp-brain', statusCode: 301 },
  { source: '/labs/quantum-speed-reading/:path*', destination: '/labs/sharp-brain/:path*', statusCode: 301 },
  { source: '/unified-quantum-session-preview', destination: '/unified-session-preview', statusCode: 301 },
  { source: '/unified-quantum-session-preview/:path*', destination: '/unified-session-preview/:path*', statusCode: 301 },
  {
    source: '/discover-learning-potential/reading/quantum-speed-reading-intro',
    destination: '/discover-learning-potential/reading/sharp-brain-intro',
    statusCode: 301,
  },
  { source: '/preview/learning-projects/:id/quantum-journey', destination: '/preview/learning-projects/:id/learning-journey', statusCode: 301 },
  // Old WordPress site (still in Google's index, 28 Sep 2026): each URL to
  // the closest current page; the old telepathy URLs go to
  // /telepathy-workshop. (/courses: see below — Phase 5.) With or without a trailing slash: Next.js
  // first strips the slash (308), then this 301 applies.
  ...WORDPRESS_REDIRECTS,
  // Phase 4.3: the site opens in English at `/`; the short-lived /en homepage
  // points there (Hindi is /hi).
  { source: '/en', destination: '/', statusCode: 301 },
  // Phase 5: the empty /courses catalog page was removed.
  { source: '/courses', destination: '/', statusCode: 301 },
  // Partner page (Nov 2026): the old franchise page is replaced by /partner.
  { source: '/franchise-individual', destination: '/partner', statusCode: 301 },
  // Personal Sessions (Nov 2026): the 1-on-1 page moved to /personal-sessions.
  { source: '/mentoring/personal-class', destination: '/personal-sessions', statusCode: 301 },
  // Program pages (owner, Nov 2026): the workshop and retreat pages are
  // replaced by 1-on-1 program pages — permanent redirects to the matching page.
  ...onePage('/telepathy-workshop', '/antaryatra#telepathy', '/hi/antaryatra#telepathy'),
  { source: '/telepathy-workshop/en', destination: '/antaryatra#telepathy', statusCode: 301 },
  { source: '/telepathy-workshop/hi', destination: '/hi/antaryatra#telepathy', statusCode: 301 },
  // The ₹999 online Telepathy & Intuition workshop was retired (Dec 2026): the 21-Day Online Retreat is the one main program.
  { source: '/telepathy-workshop/online', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/telepathy-workshop/booked', destination: '/antaryatra#telepathy', statusCode: 301 },
  { source: '/telepathy-workshop/traders', destination: '/intuition-for-traders', statusCode: 301 },
  { source: '/vadodara', destination: '/', statusCode: 301 },
  // Offer ladder (owner, 23 Nov 2026): one name per program. The 21-Day
  // Online Retreat replaces the Calm Mind batch and the Mind Reset course;
  // Rishikesh is the residential retreat.
  { source: '/online-retreat', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/calm-mind-batch', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/calm-mind-batch/en', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/calm-mind-batch/hi', destination: '/14-day-retreat?lang=hi', statusCode: 301 },
  { source: '/retreats', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/retreats/online-11-day', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/retreats/residential', destination: '/offline#rishikesh', statusCode: 301 },
  { source: '/mentoring/mind-reset-system', destination: '/14-day-retreat', statusCode: 301 },
  { source: '/calm-mind', destination: '/14-day-retreat', statusCode: 301 },
]
