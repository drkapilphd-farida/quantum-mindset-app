import { FOUR_DAY_PATH, fourDayHref } from '@/content/fourDayClass'
import Image from 'next/image'
import Link from 'next/link'
import type { Lang } from '@/lib/i18n'
import { LanguageOverride } from '@/context/LanguageContext'
import { antaryatra, antaryatraReviews, practices } from '@/content/antaryatra'
import { buildOrganizationSchema } from '@/lib/seo/organizationSchema'
import { r21FontClasses } from '@/lib/r21Fonts'
import SiteNav from '@/components/site/SiteNav'
import Footer from '@/components/Footer'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { VideoRail } from '@/components/retreat21/VideoRail'

const card = 'rounded-3xl border border-r21-night/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)]'

export default function AntaryatraPage({ lang }: { lang: Lang }): React.JSX.Element {
  const a = antaryatra
  const href = (path: string): string => (path === FOUR_DAY_PATH ? fourDayHref(lang) : lang !== 'hi' ? path : path === '/offline' ? '/hi/offline' : `${path}?lang=hi`)
  return (
    <LanguageOverride lang={lang}>
      <div className="warm-light min-h-screen font-sans antialiased" lang={lang}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildOrganizationSchema() }} />
        <SiteNav />
        <div className={`r21 ${r21FontClasses}`} lang={lang}>
          <main id="top">
            <section className="bg-r21-night px-5 pb-14 pt-10 text-center text-r21-cream sm:px-8 sm:pt-16">
              <h1 className="r21-h text-[36px] sm:text-[52px]">{a.name[lang]}</h1>
              <p className="r21-body mt-2 text-[19px] text-r21-gold sm:text-[22px]">{a.sub[lang]}</p>
              <p className="r21-body mx-auto mt-4 max-w-2xl text-r21-cream-dim">{a.intro[lang]}</p>
              <Image src={a.hero.src} alt={a.hero.alt[lang]} width={1440} height={1080} priority sizes="(min-width: 1024px) 760px, 92vw" className="mx-auto mt-8 aspect-[4/3] w-full max-w-[760px] rounded-[1.3rem] object-cover shadow-xl" />
            </section>
            <Section tone="ivory">
              <ul className="grid gap-5 sm:grid-cols-2">
                {practices(lang).map((p) => (
                  <li key={p.id} id={p.id} className={`scroll-mt-24 ${card}`}>
                    <h2 className="r21-h text-[23px]">{p.title}</h2>
                    <p className="r21-body mt-2">{p.about}</p>
                    <p className="r21-body mt-4 font-semibold text-r21-teal">{a.practiseLabel[lang]}</p>
                    <ul className="r21-body mt-1 list-disc pl-5">
                      {p.practise.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <p className="r21-body mt-4 text-[15px] text-r21-muted">{a.whereLabel[lang]}: {p.where}</p>
                  </li>
                ))}
              </ul>
            </Section>
            <Section tone="sand" labelledBy="ay-photos">
              <Reveal>
                <H2 id="ay-photos">{a.gallery.title[lang]}</H2>
              </Reveal>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                {a.gallery.photos.map((p) => (
                  <li key={p.src}>
                    <Image src={p.src} alt={p.alt[lang]} width={900} height={1200} sizes="(min-width: 640px) 360px, 92vw" className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lg" />
                  </li>
                ))}
              </ul>
            </Section>
            <Section tone="night" labelledBy="ay-reviews">
              <Reveal className="text-center">
                <H2 id="ay-reviews">{a.reviews.title[lang]}</H2>
                <p className="r21-body mt-2 text-[15px] text-r21-cream-dim">{a.reviews.line[lang]}</p>
              </Reveal>
              <VideoRail videos={antaryatraReviews(lang)} playLabel={a.reviews.play[lang]} />
            </Section>
            <Section tone="ivory" labelledBy="ay-start">
              <Reveal>
                <H2 id="ay-start">{a.startTitle[lang]}</H2>
              </Reveal>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {a.doors.map((d) => (
                  <li key={d.href}>
                    <Link href={href(d.href)} className={`block h-full ${card}`}>
                      <span className="r21-h block text-[21px]">{d.title[lang]} →</span>
                      <span className="r21-body mt-1 block text-r21-muted">{d.line[lang]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="r21-body mt-8 text-[15px] text-r21-muted">{a.note[lang]}</p>
            </Section>
          </main>
        </div>
        <Footer />
      </div>
    </LanguageOverride>
  )
}
