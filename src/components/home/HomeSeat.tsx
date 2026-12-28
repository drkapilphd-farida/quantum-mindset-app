import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar, Check } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { homeSeat } from '@/content/homeSeat'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { BatchLabel } from '@/components/class4/BatchLabel'
import { SeatButton } from '@/features/site-leads/client/SeatButton'

// Pieces of the home page that are not shared with /4-day-class: the hero, the "Meet Dr. Kapil"
// block and the plain "more" section at the bottom.

/** Hero: photo, headline, one line (dates · 8–10 PM · Zoom · Pay As You Wish) and ONE button. */
export function HomeHero({ lang, batchInitial }: { lang: Lang; batchInitial: string }): React.JSX.Element {
  const h = homeSeat.hero
  return (
    <section id="home-hero" className="relative overflow-hidden bg-r21-night px-5 pb-10 pt-5 text-r21-cream sm:px-8 sm:pb-20 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
        <div className="absolute -right-40 top-24 h-[460px] w-[620px] animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(200,87,122,0.16),transparent)]" />
      </div>
      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14">
        {/* The photo is shown whole (4:3, its own shape) so nobody's face is cut on a phone. */}
        <div className="relative lg:order-2">
          <div aria-hidden="true" className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
          <Image src={h.photo} alt={h.photoAlt[lang]} width={1440} height={1080} priority sizes="(min-width: 1024px) 520px, 92vw" className="relative aspect-[4/3] w-full rounded-[1.3rem] object-cover shadow-xl" data-hero-photo />
        </div>

        <div className="text-center lg:order-1 lg:text-left">
          <p className="r21-body mb-2 text-[16px] font-semibold text-r21-gold sm:text-[19px]" data-new-year>{homeSeat.hero.newYear[lang]}</p>
          <h1 className="r21-h text-[28px] text-r21-cream sm:text-[44px] lg:text-[50px]">{h.h1[lang]}</h1>
          <p className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full border border-r21-gold/50 bg-white/[0.07] px-4 py-1.5 text-[15px] font-semibold leading-snug sm:text-[16.5px] lg:mx-0" data-hero-line>
            <Calendar className="h-[17px] w-[17px] flex-none text-r21-gold" aria-hidden="true" />
            <span>
              <BatchLabel initial={batchInitial} lang={lang} /> · {h.time} · {h.zoom} · {h.fee}
            </span>
          </p>
          <div className="mt-5 flex justify-center sm:mt-7 lg:justify-start">
            <SeatButton source="hero" className="w-full sm:w-auto sm:min-w-[300px]" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** The teacher: a clear photo and three things that build trust. */
export function HomeAbout({ lang }: { lang: Lang }): React.JSX.Element {
  const a = homeSeat.about
  return (
    <Section tone="sand" labelledBy="home-about">
      <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[420px]">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
            <Image src="/dr-kapil-real.jpg" alt={a.photoAlt[lang]} width={1374} height={1145} sizes="(min-width: 768px) 420px, 90vw" className="relative aspect-[1374/1145] w-full rounded-[1.6rem] object-cover shadow-xl" />
          </div>
        </Reveal>
        <Reveal>
          <H2 id="home-about">{a.title[lang]}</H2>
          <ul className="mt-6 space-y-3">
            {a.points.map((p) => (
              <li key={p.en} className="flex items-start gap-3">
                <span className="mt-[5px] flex h-6 w-6 flex-none items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="r21-body text-[19px] font-semibold sm:text-[21px]">{p[lang]}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}

/** After the FAQ, kept plain: the Quantum Speed Reading card, then two small links. */
export function HomeMore({ lang }: { lang: Lang }): React.JSX.Element {
  const m = homeSeat.more
  return (
    <Section tone="ivory" labelledBy="home-more" id="more-ways">
      <Reveal>
        <H2 id="home-more" className="!text-[24px] sm:!text-[30px]">{m.title[lang]}</H2>
      </Reveal>
      <div className="mt-6 rounded-2xl border border-r21-night/10 bg-white p-5 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6" data-home-qsr>
        <div>
          <h3 className="r21-h text-[22px] sm:text-[24px]">{m.qsr.name}</h3>
          <p className="r21-body mt-1.5 text-r21-muted">{m.qsr.line[lang]}</p>
          <p className="r21-h mt-2 text-[22px]">{m.qsr.price}</p>
        </div>
        <Link href={lang === 'hi' ? `${m.qsr.href}?lang=hi` : m.qsr.href} className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-r21-night/70 px-6 text-[16px] font-semibold text-r21-night transition-colors hover:bg-r21-night hover:text-r21-cream sm:mt-0 sm:flex-none" data-home-qsr-link>
          {m.qsr.cta[lang]}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2" data-home-more>
        {m.links.map((item) => (
          <li key={item.id}>
            <Link href={lang === 'hi' && 'hiHref' in item ? item.hiHref : lang === 'hi' ? `${item.href}?lang=hi` : item.href} data-home-more-item={item.id} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-r21-night/10 bg-white px-5 py-4 shadow-sm transition-colors hover:border-r21-gold/60">
              <span>
                <span className="r21-h block text-[18px]">{item.title[lang]}</span>
                <span className="r21-body mt-0.5 block text-[15px] leading-snug text-r21-muted">{item.line[lang]}</span>
              </span>
              <span className="flex-none text-r21-gold transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
