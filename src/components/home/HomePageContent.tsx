import type { Lang } from '@/lib/i18n'
import { LanguageOverride } from '@/context/LanguageContext'
import { buildOrganizationSchema } from '@/lib/seo/organizationSchema'
import { buildPersonSchema } from '@/lib/seo/personSchema'
import { buildFaqPageSchema } from '@/lib/seo/faqSchema'
import { homeRetreat } from '@/content/homeRetreat'
import { classEn, HOME_H1 } from '@/content/fourDayClassEn'
import { FOUR_DAY_PATH, fourDay, type ClassCopy } from '@/content/fourDayClass'
import { batchLabelEn, batchLabelHi, nextBatch } from '@/lib/fourDayBatch'
import { r21FontClasses } from '@/lib/r21Fonts'
import SiteNav from '@/components/site/SiteNav'
import HomeAnnouncementStrip from '@/components/HomeAnnouncementStrip'
import { AboutSection, ClassHero, FaqSection, NightsSection, PainSection, ProgramCards, ReviewsSection } from '@/components/class4/sections'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import Footer from '@/components/Footer'

// The homepage, shared by `/` (English) and `/hi` (Hindi). It is the 4-night live class
// (/4-day-class), in the same deep-blue + gold look as that page: hero with the workshop photo →
// pain → 4 nights → reviews → about → the other programs as small cards → FAQ. Every button
// opens /4-day-class (the header's "Book your seat" too). LanguageOverride fixes the page's
// language whatever language is stored (the stored choice, shared with the app, is left alone).
export default function HomePageContent({ lang }: { lang: Lang }): React.JSX.Element {
  const hi = lang === 'hi'
  const c: ClassCopy = hi ? fourDay : classEn
  const organizationSchema = buildOrganizationSchema()
  const personSchema = buildPersonSchema()
  const faqSchema = buildFaqPageSchema(classEn.faq.items.map((i) => ({ question: i.q, answer: i.a })))
  const batch = nextBatch(new Date())
  const cards = homeRetreat.more.items.map((item) => ({
    id: item.id,
    href: hi ? `${item.href}?lang=hi` : item.href,
    title: item.title[lang],
    line: item.line === null ? null : item.line[lang],
  }))

  return (
    <LanguageOverride lang={lang}>
      <div className="warm-light min-h-screen font-sans antialiased" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
        <HomeAnnouncementStrip lang={lang} />
        <SiteNav cta={{ label: hi ? 'अपनी seat book करें' : 'Book your seat', href: FOUR_DAY_PATH }} />
        <div className={`r21 ${r21FontClasses}`} lang={lang}>
          <main id="top">
            <ClassHero c={c} lang={hi ? 'hi' : 'en'} h1={HOME_H1[lang]} batchInitial={hi ? batchLabelHi(batch) : batchLabelEn(batch)} ctaHref={FOUR_DAY_PATH} ctaNewTab={false} />
            <PainSection c={c} />
            <NightsSection c={c} />
            <ReviewsSection c={c} id="c4-reviews" title={c.reviews.title} videos={[...c.reviews.first, ...c.reviews.second]} />
            <AboutSection c={c} />
            <ProgramCards title={homeRetreat.more.title[lang]} items={cards} />
            <FaqSection c={c} />
          </main>
        </div>
        <Footer />
        <WhatsAppWidget bottomClassName="bottom-24 sm:bottom-7" autoDismissBubbleMs={6000} revealAfterElementId="top" />
      </div>
    </LanguageOverride>
  )
}
