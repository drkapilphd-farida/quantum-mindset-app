import type { Metadata } from 'next'
import { buildFaqPageSchema } from '@/lib/seo/faqSchema'
import { buildCourseSchema } from '@/lib/seo/courseSchema'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { absoluteUrl } from '@/lib/seo/siteUrl'
import { QSR_PATH, QSR_PATH_EN } from '@/content/qsrPage'
import { qsrEn, qsrMetaEn } from '@/content/qsrPage.en'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import QsrPage from '@/components/qsr-page/QsrPage'

export const metadata: Metadata = withLanguageAlternates(buildPageMetadata({
  path: QSR_PATH_EN,
  title: qsrMetaEn.title,
  description: qsrMetaEn.description,
  ownOgImage: true,
}), QSR_PATH_EN, QSR_PATH)

// The Quantum Speed Reading page in English. Same page and checkout as the Hindi one; wording: src/content/qsrPage.en.ts.
export const revalidate = 3600

export default function QuantumSpeedReadingEnglishPage(): React.JSX.Element {
  const faqSchema = buildFaqPageSchema(qsrEn.faq.items.map((f) => ({ question: f.q, answer: f.a })))
  const courseSchema = buildCourseSchema({
    name: 'Quantum Speed Reading: 30 days, 7 live classes',
    description: qsrMetaEn.description,
    url: absoluteUrl(QSR_PATH_EN),
    audienceType: 'Children (8+), students, working people and elders',
  })
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: courseSchema }} />
      <QsrPage lang="en" />
    </>
  )
}
