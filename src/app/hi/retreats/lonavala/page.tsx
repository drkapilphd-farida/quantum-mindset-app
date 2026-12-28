import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import { LONAVALA_PATH, lonavala } from '@/content/lonavala'
import { lonavalaDescription } from '@/components/lonavala/description'
import LonavalaPage from '@/components/lonavala/LonavalaPage'

export const dynamic = 'force-dynamic'

export function generateMetadata(): Metadata {
  return withLanguageAlternates(
    buildPageMetadata({ path: LONAVALA_PATH.hi, title: lonavala.meta.title.hi, description: lonavalaDescription('hi', Date.now()) }),
    LONAVALA_PATH.en,
    LONAVALA_PATH.hi,
  )
}

export default function HindiLonavalaPage(): React.JSX.Element {
  return <LonavalaPage lang="hi" />
}
