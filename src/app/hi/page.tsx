import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import HomePageContent from '@/components/home/HomePageContent'

// /hi — the homepage in Hindi (Phase 4.3: the site opens in English at `/`;
// "हिंदी" in the nav leads here). Same page component as `/`.
export const metadata: Metadata = withLanguageAlternates(buildPageMetadata({ path: '/hi', title: 'Overthinking से शांति तक: 4 Live रातें | Dr. Kapil', description: 'Dr. Kapil Dev Sharma के साथ 4 रातों की Live Zoom workshop, रात 8–10। Overthinking से शांति, रिश्तों में जुड़ाव, Telepathy का अनुभव। Pay As You Wish.' }), '/', '/hi')

// Same as `/`: re-render at least hourly (date-bound sections).
export const revalidate = 3600

export default function HindiHomePage(): React.JSX.Element {
  return <HomePageContent lang="hi" />
}
