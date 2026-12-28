import type { Metadata, Viewport } from 'next'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import { MIND_KUNDALI_PATH, mindKundali } from '@/content/mindKundali'
import MindKundaliPage from '@/components/mind-kundali/MindKundaliPage'

export const metadata: Metadata = {
  ...withLanguageAlternates(
    buildPageMetadata({ path: MIND_KUNDALI_PATH.en, title: mindKundali.meta.title.en, description: mindKundali.meta.description.en, ownOgImage: true }),
    MIND_KUNDALI_PATH.en,
    MIND_KUNDALI_PATH.hi,
  ),
  // "Add to Home Screen" from this page keeps Mind Kundali itself, not the learning app.
  manifest: '/mind-kundali/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Mind Kundali' },
  icons: { apple: '/mind-kundali/icon-192.png' },
}

export const viewport: Viewport = { themeColor: '#1b2673' }

export default function MindKundaliRoute(): React.JSX.Element {
  return <MindKundaliPage lang="en" />
}
