import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import { OFFLINE_PATH, offline } from '@/content/offline'
import OfflinePage from '@/components/offline/OfflinePage'

export const metadata: Metadata = withLanguageAlternates(
  buildPageMetadata({ path: OFFLINE_PATH.en, title: offline.meta.title.en, description: offline.meta.description.en }),
  OFFLINE_PATH.en,
  OFFLINE_PATH.hi,
)

export default function EnglishOfflinePage(): React.JSX.Element {
  return <OfflinePage lang="en" />
}
