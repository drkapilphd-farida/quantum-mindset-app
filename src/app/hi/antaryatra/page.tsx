import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import { ANTARYATRA_PATH, antaryatra } from '@/content/antaryatra'
import AntaryatraPage from '@/components/antaryatra/AntaryatraPage'

export const metadata: Metadata = withLanguageAlternates(
  buildPageMetadata({ path: ANTARYATRA_PATH.hi, title: antaryatra.meta.title.hi, description: antaryatra.meta.description.hi }),
  ANTARYATRA_PATH.en,
  ANTARYATRA_PATH.hi,
)

export default function Page(): React.JSX.Element {
  return <AntaryatraPage lang="hi" />
}
