import type { Lang } from '@/lib/i18n'
import { LanguageOverride } from '@/context/LanguageContext'
import { buildOrganizationSchema } from '@/lib/seo/organizationSchema'
import { buildPersonSchema } from '@/lib/seo/personSchema'
import { buildFaqPageSchema } from '@/lib/seo/faqSchema'
import { buildClassEventSchema } from '@/lib/seo/eventSchema'
import { classEn } from '@/content/fourDayClassEn'
import { fourDay, type ClassCopy } from '@/content/fourDayClass'
import { homeSeat } from '@/content/homeSeat'
import { batchLabelEn, batchLabelHi, nextBatch } from '@/lib/fourDayBatch'
import { r21FontClasses } from '@/lib/r21Fonts'
import SiteNav from '@/components/site/SiteNav'
import { FaqSection, NightsSection, PainSection, ReviewsSection } from '@/components/class4/sections'
import { Reveal } from '@/components/retreat21/ui'
import { SeatButton } from '@/features/site-leads/client/SeatButton'
import { MindKundaliBand } from '@/components/mind-kundali/MindKundaliBand'
import { HomeAbout, HomeHero, HomeMore } from './HomeSeat'
import { HomeStickyBar, HomeVisit } from './HomeClient'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import Footer from '@/components/Footer'

// The homepage, shared by `/` (English) and `/hi` (Hindi). ONE purpose: a seat in the 4-night live
// class. Order: hero (photo, headline, one line, ONE button) → "does this sound like you?" (the 2 AM
// night) → what 4 nights give you → 3 video reviews → the Mind Kundali band → Dr. Kapil → FAQ → (button after each of
// nights / reviews / FAQ) → below, plainly: the Quantum Speed Reading card, Online Retreat and
// Offline links. Every button opens the seat form (name + WhatsApp number). LanguageOverride fixes
// the page's language whatever language is stored.
export default function HomePageContent({ lang }: { lang: Lang }): React.JSX.Element {
  const hi = lang === 'hi'
  const c: ClassCopy = hi ? fourDay : classEn
  const organizationSchema = buildOrganizationSchema()
  const personSchema = buildPersonSchema()
  const faqSchema = buildFaqPageSchema(classEn.faq.items.map((i) => ({ question: i.q, answer: i.a })))
  const batch = nextBatch(new Date())
  const eventSchema = buildClassEventSchema(batch, lang)

  return (
    <LanguageOverride lang={lang}>
      <div className="warm-light min-h-screen font-sans antialiased" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: eventSchema }} />
        <SiteNav />
        <HomeVisit lang={lang} />
        <div className={`r21 ${r21FontClasses}`} lang={lang}>
          <main id="top">
            <HomeHero lang={lang} batchInitial={hi ? batchLabelHi(batch) : batchLabelEn(batch)} />
            <PainSection c={c} heading={homeSeat.pain.heading[lang]} />
            <NightsSection c={c}>
              <Reveal className="mt-10 flex justify-center">
                <SeatButton source="nights" className="w-full sm:w-auto sm:min-w-[300px]" />
              </Reveal>
            </NightsSection>
            <ReviewsSection c={c} id="c4-reviews" title={c.reviews.title} videos={c.reviews.first}>
              <Reveal className="mt-10 flex justify-center">
                <SeatButton source="reviews" className="w-full sm:w-auto sm:min-w-[300px]" />
              </Reveal>
            </ReviewsSection>
            <MindKundaliBand lang={lang} placement="home" />
            <HomeAbout lang={lang} />
            <FaqSection c={c}>
              <Reveal className="mt-10 flex justify-center">
                <SeatButton source="faq" className="w-full sm:w-auto sm:min-w-[300px]" />
              </Reveal>
            </FaqSection>
            <HomeMore lang={lang} />
          </main>
        </div>
        <Footer />
        <HomeStickyBar lang={lang} />
        <WhatsAppWidget bottomClassName="bottom-24 sm:bottom-7" autoDismissBubbleMs={6000} revealAfterElementId="top" />
      </div>
    </LanguageOverride>
  )
}
