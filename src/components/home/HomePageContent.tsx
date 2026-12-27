import type { Lang } from '@/lib/i18n'
import { LanguageOverride } from '@/context/LanguageContext'
import { buildOrganizationSchema } from '@/lib/seo/organizationSchema'
import { buildPersonSchema } from '@/lib/seo/personSchema'
import { buildFaqPageSchema } from '@/lib/seo/faqSchema'
import { homeCopy } from '@/lib/homeCopy'
import SiteNav from '@/components/site/SiteNav'
import HomeAnnouncementStrip from '@/components/HomeAnnouncementStrip'
import HomeFourDayHero from '@/components/home/HomeFourDayHero'
import HomeFaq from '@/components/home/HomeFaq'
import { HomeMeetKapil } from '@/components/home/HomeTrustMeet'
import { HomeFinalRetreatCta, HomeMoreWays, HomeParticipants, HomeProblems, HomeTransformations, HomeWhy21 } from '@/components/home/HomeRetreatSections'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import Footer from '@/components/Footer'
import { FOUR_DAY_PATH } from '@/content/fourDayClass'

// The 4-night live class (/4-day-class) is the first thing on the page and the
// header's "Book your seat" button goes there; the 21-Day Online Retreat is a
// small card under "More ways to join".
// The homepage, shared by `/` (English) and `/hi` (Hindi), built around the
// 21-Day Online Retreat (Dec 2026). LanguageOverride fixes the page's language
// whatever language is stored (the stored choice, shared with the app, is left
// alone). Order: hero → problems → 21 days, three transformations → why 21
// days → participant reviews → meet Dr. Kapil → more ways to join → FAQ →
// final call to action → footer.
export default function HomePageContent({ lang }: { lang: Lang }): React.JSX.Element {
  const organizationSchema = buildOrganizationSchema()
  const personSchema = buildPersonSchema()
  const faqSchema = buildFaqPageSchema(homeCopy.en.faq.items)

  return (
    <LanguageOverride lang={lang}>
      <div className="warm-light min-h-screen font-sans antialiased" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
        <HomeAnnouncementStrip lang={lang} />
        <SiteNav cta={{ label: lang === 'hi' ? 'अपनी seat book करें' : 'Book your seat', href: FOUR_DAY_PATH }} />
        <main>
          <HomeFourDayHero />
          <HomeProblems />
          <HomeTransformations />
          <HomeWhy21 />
          <HomeParticipants />
          <HomeMeetKapil />
          <HomeMoreWays />
          <HomeFaq />
          <HomeFinalRetreatCta />
        </main>
        <Footer />
        <WhatsAppWidget bottomClassName="bottom-24 sm:bottom-7" autoDismissBubbleMs={6000} revealAfterElementId="top" />
      </div>
    </LanguageOverride>
  )
}
