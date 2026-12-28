import Image from 'next/image'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { LanguageOverride } from '@/context/LanguageContext'
import { CITIES, offline } from '@/content/offline'
import { buildRishikeshRetreatSchema } from '@/lib/seo/eventSchema'
import { buildOrganizationSchema } from '@/lib/seo/organizationSchema'
import { r21FontClasses } from '@/lib/r21Fonts'
import SiteNav from '@/components/site/SiteNav'
import Footer from '@/components/Footer'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { OfflineVisit, OfflineHeroButton } from './OfflineClient'
import { RetreatFeeText } from '@/features/events/RetreatFeeText'
import { OfflineForm } from './OfflineForm'

// /offline (English) and /hi/offline (Hindi): in-person retreats and workshops, and one form
// (name, WhatsApp number, city, consent). No payment.
export default function OfflinePage({ lang }: { lang: Lang }): React.JSX.Element {
  const o = offline
  return (
    <LanguageOverride lang={lang}>
      <div className="warm-light min-h-screen font-sans antialiased" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildOrganizationSchema() }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildRishikeshRetreatSchema(lang) }} />
        <SiteNav />
        <OfflineVisit lang={lang} />
        <div className={`r21 ${r21FontClasses}`} lang={lang}>
          <main id="top">
            <section className="relative overflow-hidden bg-r21-night px-5 pb-12 pt-6 text-r21-cream sm:px-8 sm:pb-20 sm:pt-14">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
              </div>
              <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14">
                <div className="relative lg:order-2">
                  <div aria-hidden="true" className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
                  <Image src={o.hero.photo} alt={o.hero.photoAlt[lang]} width={1440} height={1080} priority sizes="(min-width: 1024px) 520px, 92vw" className="relative aspect-[4/3] w-full rounded-[1.3rem] object-cover shadow-xl" />
                </div>
                <div className="text-center lg:order-1 lg:text-left">
                  <h1 className="r21-h text-[28px] sm:text-[42px] lg:text-[46px]">{o.hero.h1[lang]}</h1>
                  <p className="r21-body mt-3 text-[17px] text-r21-cream-dim sm:text-[19px]">{o.hero.sub[lang]}</p>
                  <div className="mt-6 flex justify-center lg:justify-start">
                    <OfflineHeroButton label={o.hero.cta[lang]} lang={lang} />
                  </div>
                </div>
              </div>
            </section>

            <Section tone="ivory" labelledBy="off-retreats">
              <Reveal>
                <H2 id="off-retreats">{o.retreats.title[lang]}</H2>
              </Reveal>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2" data-offline-retreats>
                {o.retreats.items.map((r) => (
                  <li key={r.id} className="flex flex-col rounded-3xl border border-r21-night/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)]" data-retreat={r.id}>
                    <h3 className="r21-h flex items-center gap-2 text-[24px]">
                      <MapPin className="h-5 w-5 text-r21-gold" aria-hidden="true" />
                      {r.name[lang]}
                    </h3>
                    <p className="r21-body mt-3 text-[19px] font-semibold">{r.dates[lang]}</p>
                    {r.retreatId !== null && <p className="r21-body mt-1 text-r21-muted"><RetreatFeeText id={r.retreatId} lang={lang} variant="line" serverNowMs={Date.now()} /></p>}
                    {r.retreatId !== null && <p className="r21-body mt-1 font-semibold text-r21-teal"><RetreatFeeText id={r.retreatId} lang={lang} variant="early" serverNowMs={Date.now()} /></p>}
                    {r.href !== null && r.more !== null && (
                      <Link href={lang === 'hi' ? (r.hiHref ?? `${r.href}?lang=hi`) : r.href} className="mt-4 inline-flex min-h-[44px] items-center font-semibold text-r21-night underline underline-offset-4">
                        {r.more[lang]} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </Section>

            <Section tone="sand" labelledBy="off-workshop">
              <Reveal className="mx-auto max-w-3xl">
                <H2 id="off-workshop">{o.workshop.title[lang]}</H2>
                <p className="r21-body mt-3">{o.workshop.line[lang]}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2" data-offline-fee>
                  <div className="rounded-2xl border border-r21-night/10 bg-white p-5">
                    <p className="r21-body text-r21-muted">{lang === 'hi' ? 'Workshop fee' : 'Workshop fee'}</p>
                    <p className="r21-h mt-1 text-[32px]">{o.workshop.fee}</p>
                  </div>
                  <div className="rounded-2xl border-2 border-r21-gold/70 bg-white p-5">
                    <p className="r21-body font-semibold text-r21-teal">{o.workshop.earlyLabel[lang]}</p>
                    <p className="r21-h mt-1 text-[32px]">{o.workshop.early}</p>
                    <p className="r21-body mt-1 text-r21-muted">{o.workshop.earlyNote[lang]}</p>
                  </div>
                </div>
              </Reveal>
            </Section>

            <Section tone="ivory" labelledBy="off-cities">
              <Reveal>
                <H2 id="off-cities">{o.cities.title[lang]}</H2>
                <ul className="mt-6 flex flex-wrap gap-3" data-offline-cities>
                  {CITIES.map((c) => (
                    <li key={c} className="rounded-full border border-r21-night/15 bg-white px-5 py-2.5 text-[17px] font-semibold">{c}</li>
                  ))}
                  <li className="rounded-full border-2 border-dashed border-r21-gold px-5 py-2.5 text-[17px] font-semibold">{o.cities.other[lang]}</li>
                </ul>
              </Reveal>
            </Section>

            <Section id="interest" tone="sand" labelledBy="off-form">
              <Reveal className="mx-auto max-w-xl">
                <H2 id="off-form" className="text-center">{o.form.title[lang]}</H2>
                <div className="mt-6">
                  <OfflineForm lang={lang} />
                </div>
              </Reveal>
            </Section>
          </main>
        </div>
        <Footer />
      </div>
    </LanguageOverride>
  )
}
