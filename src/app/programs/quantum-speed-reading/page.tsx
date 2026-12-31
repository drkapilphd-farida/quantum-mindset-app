import type { Metadata } from 'next'
import { buildFaqPageSchema } from '@/lib/seo/faqSchema'
import { buildCourseSchema } from '@/lib/seo/courseSchema'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { absoluteUrl } from '@/lib/seo/siteUrl'
import { qsr, qsrMeta, QSR_PATH, QSR_PATH_EN } from '@/content/qsrPage'
import { withLanguageAlternates } from '@/lib/seo/languageAlternates'
import QsrPage from '@/components/qsr-page/QsrPage'

export const metadata: Metadata = withLanguageAlternates(buildPageMetadata({
  path: QSR_PATH,
  title: qsrMeta.title,
  description: qsrMeta.description,
  ownOgImage: true,
}), QSR_PATH_EN, QSR_PATH)

// Rebuilt Dec 2026: one offer (₹9,999), Hindi, the /4-day-class look. Wording: src/content/qsrPage.ts.
// The enrol button opens a small email form, then the existing server checkout (one fixed batch,
// see sharpBrainEnrolment.fixedStarts); old buyers' access is not touched here.
export const revalidate = 3600

export default function QuantumSpeedReadingPage(): React.JSX.Element {
  const faqSchema = buildFaqPageSchema(qsr.faq.items.map((f) => ({ question: f.q, answer: f.a })))
  const courseSchema = buildCourseSchema({
    name: 'Quantum Speed Reading: 30 दिन, 7 Live classes',
    description: qsrMeta.description,
    url: absoluteUrl(QSR_PATH),
    audienceType: 'Children (8+), students, working people and elders',
  })
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: courseSchema }} />
      <QsrPage />
    </>
  )
}
