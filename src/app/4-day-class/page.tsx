import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { FOUR_DAY_PATH, fourDayMeta } from '@/content/fourDayClass'
import FourDayClassPage from '@/components/class4/FourDayClassPage'

export const metadata: Metadata = buildPageMetadata({
  path: FOUR_DAY_PATH,
  title: fourDayMeta.title,
  description: fourDayMeta.description,
  ownOgImage: true,
})

// Re-render hourly so the "next batch" dates never go stale (the browser also
// recomputes them). Wording: src/content/fourDayClass.ts.
export const revalidate = 3600

export default function FourDayClassRoute(): React.JSX.Element {
  return <FourDayClassPage />
}
