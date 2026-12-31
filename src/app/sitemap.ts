import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo/siteUrl'
import { retiredPageRedirect } from '@/config/retiredPages'
import { PROGRAM_SLUGS } from '@/features/programs/programs'
import { LEGACY_REDIRECTS } from '@/config/legacyRedirects'

// Regenerated hourly so date-retired pages drop out soon after their date.
export const revalidate = 3600

// Every real, indexable, public marketing/program page — everything
// auth-gated (dashboard/admin/preview/portals), mid-funnel/utility
// (welcome/*, discover-learning-potential's own sub-steps,
// assessments/*), or orphaned/legacy (the old Stripe `/courses`
// marketplace, `/reviews`, `/certificates/[token]`) is intentionally
// excluded here and carries its own `noindex` meta tag instead — see
// docs/site-inventory.md for the full page-by-page inventory this list
// was built from.
const STATIC_ROUTES: { path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }[] = [
  { path: '/', changeFrequency: 'daily', priority: 1 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/corporate', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/gallery', changeFrequency: 'monthly', priority: 0.4 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/refund-policy', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/partner', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/schools', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/executive-brain-workshop', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/prefrontal-power-mumbai', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/mind-assessment', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/reading-memory-test', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/mentoring/overthinking-course', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/assessments', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/discover-learning-potential', changeFrequency: 'monthly', priority: 0.6 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const staticUrls: MetadataRoute.Sitemap = STATIC_ROUTES.filter((route) => retiredPageRedirect(route.path) === null).map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  // Program pages (owner, Nov 2026): the hub, the 15 1-on-1 program pages
  // and the 21-Day Calm Mind batch, each with its Hindi version (?lang=hi) as
  // an alternate.
  const programUrls: MetadataRoute.Sitemap = ['/personal-sessions', ...PROGRAM_SLUGS.filter((slug) => !LEGACY_REDIRECTS.some((r) => r.source === `/${slug}`)).map((slug) => `/${slug}`), '/14-day-retreat'].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: path === '/personal-sessions' ? 0.9 : 0.8,
    alternates: { languages: { en: `${SITE_URL}${path}`, hi: `${SITE_URL}${path}?lang=hi` } },
  }))

  // Home and /offline, each with its Hindi page as the hreflang alternate (and the reverse).
  const hindiPairs: MetadataRoute.Sitemap = [
    { en: '/', hi: '/hi', priority: 1 },
    { en: '/offline', hi: '/hi/offline', priority: 0.8 },
    { en: '/mind-kundali', hi: '/hi/mind-kundali', priority: 0.9 },
    { en: '/programs/quantum-speed-reading/en', hi: '/programs/quantum-speed-reading', priority: 1 },
    { en: '/4-day-class/en', hi: '/4-day-class', priority: 0.9 },
    { en: '/antaryatra', hi: '/hi/antaryatra', priority: 0.9 },
  ].flatMap(({ en, hi, priority }) =>
    [en, hi].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority,
      alternates: { languages: { en: `${SITE_URL}${en}`, hi: `${SITE_URL}${hi}` } },
    })),
  )

  // The legacy course marketplace (/courses/*) is deliberately NOT
  // listed: it is noindex and disallowed in robots.ts, so listing it only
  // produced "submitted URL marked noindex" errors in Search Console.
  return [...staticUrls.filter((route) => route.url !== SITE_URL + '/'), ...hindiPairs, ...programUrls]
}
