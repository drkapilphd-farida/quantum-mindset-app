import Image from 'next/image'
import type { Lang } from '@/lib/i18n'
import { LanguageOverride } from '@/context/LanguageContext'
import { lonavala } from '@/content/lonavala'
import { fourDay } from '@/content/fourDayClass'
import { classEn } from '@/content/fourDayClassEn'
import { homeSeat } from '@/content/homeSeat'
import { residentialDates } from '@/config/residentialRetreats'
import { buildOrganizationSchema } from '@/lib/seo/organizationSchema'
import { buildLonavalaRetreatSchema } from '@/lib/seo/eventSchema'
import { r21FontClasses } from '@/lib/r21Fonts'
import SiteNav from '@/components/site/SiteNav'
import Footer from '@/components/Footer'
import { ReviewsSection } from '@/components/class4/sections'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { Faq } from '@/components/retreat21/Faq'
import { HomeAbout } from '@/components/home/HomeSeat'
import { RetreatFeeText } from '@/features/events/RetreatFeeText'
import { Check } from 'lucide-react'
import { LonavalaForm, LonavalaHeroButton, LonavalaSticky, LonavalaVisit } from './LonavalaClient'

// /retreats/lonavala and /hi/retreats/lonavala: the ads page for the Lonavala residential retreat. Dates, fee,
// what is included, Dr. Kapil, video reviews, FAQ and a "Book your seat" form (name + WhatsApp, no payment).
// No venue name and no venue photo: none has been given.
export default function LonavalaPage({ lang }: { lang: Lang }): React.JSX.Element {
  const l = lonavala
  const c = lang === 'hi' ? fourDay : classEn
  const dates = residentialDates('lonavala', lang)
  const now = Date.now()
  const faq = l.faq.items.map((i) => ({ q: i.q[lang], a: i.a[lang] }))

  return (
    <LanguageOverride lang={lang}>
      <div className="warm-light min-h-screen font-sans antialiased" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildOrganizationSchema() }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildLonavalaRetreatSchema(lang) }} />
        <SiteNav cta={{ label: l.hero.cta[lang], href: '#r21-fee' }} />
        <LonavalaVisit lang={lang} />
        <div className={`r21 ${r21FontClasses}`} lang={lang}>
          <main id="top">
            <section id="r21-hero" className="relative overflow-hidden bg-r21-night px-5 pb-12 pt-6 text-r21-cream sm:px-8 sm:pb-20 sm:pt-14">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
              </div>
              <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14">
                <div className="relative mx-auto w-full max-w-[420px] lg:order-2">
                  <div aria-hidden="true" className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
                  <Image src={l.hero.photo} alt={l.hero.photoAlt[lang]} width={1374} height={1145} priority sizes="(min-width: 1024px) 460px, 80vw" className="relative aspect-[1374/1145] w-full rounded-[1.3rem] object-cover shadow-xl" />
                </div>
                <div className="text-center lg:order-1 lg:text-left">
                  <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1 text-[13px] font-semibold tracking-[0.06em] text-r21-gold ring-1 ring-white/20">{l.hero.pill[lang]}</span>
                  <h1 className="r21-h mt-4 text-[28px] sm:text-[42px] lg:text-[46px]">{l.hero.h1[lang]}</h1>
                  <p className="r21-body mt-3 text-[17px] text-r21-cream-dim sm:text-[19px]">{l.hero.sub[lang]}</p>
                  <p className="r21-body mt-3 text-[17px] font-semibold text-r21-cream sm:text-[19px]">
                    {l.dates.arriveLabel[lang]}: {dates.arrive} · {l.dates.trainingLabel[lang]}: {dates.training} {dates.year}
                  </p>
                  <p className="r21-body mt-1 text-[17px] text-r21-gold sm:text-[19px]">
                    <RetreatFeeText id="lonavala" lang={lang} variant="line" serverNowMs={now} />
                  </p>
                  <div className="mt-6 flex justify-center lg:justify-start">
                    <LonavalaHeroButton label={l.hero.cta[lang]} lang={lang} />
                  </div>
                </div>
              </div>
            </section>

            <Section tone="ivory" labelledBy="lon-details">
              <Reveal className="mx-auto max-w-3xl">
                <H2 id="lon-details" className="sr-only">{l.dates.title[lang]} · {l.fee.title[lang]} · {l.included.title[lang]}</H2>
                <div className="grid gap-4 sm:grid-cols-2" data-lonavala-facts>
                  <div className="rounded-2xl border border-r21-night/10 bg-white p-5">
                    <p className="r21-body text-r21-muted">{l.dates.title[lang]}</p>
                    <p className="r21-h mt-1 text-[24px]">{l.dates.arriveLabel[lang]}: {dates.arrive}</p>
                    <p className="r21-h text-[24px]">{l.dates.trainingLabel[lang]}: {dates.training}</p>
                    <p className="r21-body mt-1 text-r21-muted">{dates.year}</p>
                  </div>
                  <div className="rounded-2xl border-2 border-r21-gold/70 bg-white p-5">
                    <p className="r21-body text-r21-muted">{l.fee.title[lang]} · {l.fee.per[lang]}</p>
                    <p className="r21-h mt-1 text-[40px] leading-none"><RetreatFeeText id="lonavala" lang={lang} variant="amount" serverNowMs={now} /></p>
                    <p className="r21-body mt-2 font-semibold text-r21-teal"><RetreatFeeText id="lonavala" lang={lang} variant="early" serverNowMs={now} /></p>
                  </div>
                </div>
                <h3 className="r21-h mt-8 text-[24px]">{l.included.title[lang]}</h3>
                <ul className="mt-4 flex flex-wrap gap-3" data-lonavala-included>
                  {l.included.items.map((item) => (
                    <li key={item.en} className="inline-flex items-center gap-2 rounded-full border border-r21-night/15 bg-white px-5 py-2.5 text-[17px] font-semibold">
                      <Check className="h-4 w-4 text-r21-teal" strokeWidth={3} aria-hidden="true" />
                      {item[lang]}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Section>

            <HomeAbout lang={lang} />

            <ReviewsSection c={c} id="lon-reviews" title={l.reviewsTitle[lang]} videos={c.reviews.first} />

            <Section tone="sand" labelledBy="lon-faq">
              <Reveal className="mb-8 text-center">
                <H2 id="lon-faq">{l.faq.title[lang]}</H2>
              </Reveal>
              <Reveal>
                <Faq items={faq} />
              </Reveal>
            </Section>

            <Section id="r21-fee" tone="ivory" labelledBy="lon-form">
              <Reveal className="mx-auto max-w-xl">
                <H2 id="lon-form" className="text-center">{l.form.title[lang]}</H2>
                <div className="mt-6">
                  <LonavalaForm lang={lang} />
                </div>
              </Reveal>
            </Section>
          </main>
                  </div>
        <LonavalaSticky lang={lang} />
        <Footer />
      </div>
    </LanguageOverride>
  )
}
