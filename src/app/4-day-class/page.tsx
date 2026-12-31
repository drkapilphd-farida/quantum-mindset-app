import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import { FOUR_DAY_PATH, FOUR_DAY_PATH_EN, fourDayMeta } from '@/content/fourDayClass'
import FourDayClassPage from '@/components/class4/FourDayClassPage'

export const metadata: Metadata = withLanguageAlternates(buildPageMetadata({
  path: FOUR_DAY_PATH,
  title: fourDayMeta.title,
  description: fourDayMeta.description,
  ownOgImage: true,
}), FOUR_DAY_PATH_EN, FOUR_DAY_PATH)

// Re-render hourly so the "next batch" dates never go stale (the browser also
// recomputes them). Wording: src/content/fourDayClass.ts.
export const revalidate = 3600

export default function FourDayClassRoute(): React.JSX.Element {
  return <FourDayClassPage />
}
