import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import { LONAVALA_PATH, lonavala } from '@/content/lonavala'
import { lonavalaDescription } from '@/components/lonavala/description'
import LonavalaPage from '@/components/lonavala/LonavalaPage'

// Worked out on every request: the early-bird text in the description must be right today.
export const dynamic = 'force-dynamic'

export function generateMetadata(): Metadata {
  return withLanguageAlternates(
    buildPageMetadata({ path: LONAVALA_PATH.en, title: lonavala.meta.title.en, description: lonavalaDescription('en', Date.now()) }),
    LONAVALA_PATH.en,
    LONAVALA_PATH.hi,
  )
}

export default function EnglishLonavalaPage(): React.JSX.Element {
  return <LonavalaPage lang="en" />
}
