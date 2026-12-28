import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Check } from 'lucide-react'
import { CLASS_HERO_PHOTO, type ClassCopy } from '@/content/fourDayClass'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { VideoRail } from '@/components/retreat21/VideoRail'
import { Faq } from '@/components/retreat21/Faq'
import { BatchLabel } from './BatchLabel'
import { CtaBlock } from './CtaBlock'

// Sections shared by /4-day-class (Hindi) and the home page (English at "/", Hindi at "/hi"):
// the same blocks in the same deep-blue + gold look.

type Props = { c: ClassCopy; lang: 'hi' | 'en' }

/** Hero: one clean line (batch · time · Zoom Live), the photo, the headline and the button, all on the first phone screen. */
export function ClassHero({ c, lang, h1, batchInitial, ctaHref, ctaNote, ctaNewTab = true, seat = false }: Props & { h1: string; batchInitial: string; ctaHref: string; ctaNote?: string | undefined; ctaNewTab?: boolean; seat?: boolean }): React.JSX.Element {
  return (
    <section id="r21-hero" className="relative overflow-hidden bg-r21-night px-5 pb-10 pt-5 text-r21-cream sm:px-8 sm:pb-20 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
        <div className="absolute -right-40 top-24 h-[460px] w-[620px] animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(200,87,122,0.16),transparent)]" />
      </div>
      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14 lg:gap-y-6">
        <p className="mx-auto inline-flex items-center gap-2 self-start rounded-full border border-r21-gold/50 bg-white/[0.07] px-4 py-1.5 text-[14.5px] font-semibold leading-snug sm:text-[15.5px] lg:col-start-1 lg:row-start-1 lg:mx-0 lg:self-end" data-hero-line>
          <Calendar className="h-[17px] w-[17px] flex-none text-r21-gold" aria-hidden="true" />
          <span>
            <BatchLabel initial={batchInitial} lang={lang} /> · {c.hero.time} · {c.hero.zoom}
          </span>
        </p>

        <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div aria-hidden="true" className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
          <Image
            src={CLASS_HERO_PHOTO}
            alt={c.hero.photoAlt}
            width={1600}
            height={1200}
            priority
            sizes="(min-width: 1024px) 520px, 92vw"
            className="relative aspect-[16/9] w-full rounded-[1.3rem] object-cover object-[40%_58%] shadow-xl lg:aspect-[4/3]"
            data-hero-photo
          />
        </div>

        <div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
          <h1 className="r21-h text-[27px] text-r21-cream sm:text-[44px] lg:text-[48px]">{h1}</h1>
          <p className="r21-h mt-2 text-[18px] text-r21-gold sm:mt-4 sm:text-[24px]">{c.hero.workshop}</p>
          <p className="r21-body mt-2 text-[15.5px] leading-[1.65] text-r21-cream-dim sm:mt-4 sm:text-[18px]">{c.hero.sub}</p>
          <div className="mt-4 sm:mt-6">
            <CtaBlock href={ctaHref} label={c.hero.cta} note={ctaNote} tone="dark" newTab={ctaNewTab} seat={seat} className="lg:items-start" />
            <p className="mt-2 text-[15px] text-r21-cream-dim">{c.hero.small}</p>
          </div>
          <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-left text-[15.5px] font-semibold text-r21-gold lg:mx-0 lg:justify-start">
            <Check className="mt-[5px] h-4 w-4 flex-none" strokeWidth={3} aria-hidden="true" />
            <span>{c.hero.trust}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

/** `heading` (home page): a question above the 2 AM line, which then reads as the opening of the story. */
export function PainSection({ c, heading }: Pick<Props, 'c'> & { heading?: string }): React.JSX.Element {
  return (
    <Section tone="ivory" labelledBy="c4-pain">
      <Reveal className="mx-auto max-w-3xl">
        {heading !== undefined && <H2 id="c4-pain">{heading}</H2>}
        {heading !== undefined ? <p className="r21-h mt-4 text-[21px] leading-snug sm:text-[25px]">{c.pain.title}</p> : <H2 id="c4-pain">{c.pain.title}</H2>}
        <p className="r21-body mt-4 text-r21-muted">{c.pain.lead}</p>
        <ul className="mt-6 space-y-3">
          {c.pain.items.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-2xl border border-r21-night/10 bg-white p-4 shadow-sm">
              <span className="mt-[9px] h-2.5 w-2.5 flex-none rounded-full bg-r21-rose" aria-hidden="true" />
              <span className="r21-body font-medium">{item}</span>
            </li>
          ))}
        </ul>
        <p className="r21-h mt-8 rounded-2xl bg-r21-night px-6 py-5 text-center text-[19px] text-r21-cream sm:text-[22px]">{c.pain.note}</p>
      </Reveal>
    </Section>
  )
}

export function NightsSection({ c, children }: Pick<Props, 'c'> & { children?: React.ReactNode }): React.JSX.Element {
  return (
    <Section tone="ivory" labelledBy="c4-nights">
      <Reveal className="text-center">
        <H2 id="c4-nights">{c.nights.title}</H2>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {c.nights.items.map((item, i) => (
          <Reveal key={item.title} delayMs={(i % 2) * 90}>
            <article className="flex h-full flex-col rounded-3xl border border-r21-night/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)] sm:p-7">
              <span className="text-[34px] leading-none" aria-hidden="true">{item.icon}</span>
              <h3 className="r21-h mt-3 text-[22px] sm:text-[24px]">{item.title}</h3>
              <p className="r21-body mt-3 text-r21-muted">{item.text}</p>
              <p className="r21-body mt-4 rounded-2xl bg-r21-gold/15 px-4 py-3 font-medium">
                <strong className="font-semibold">{c.nights.carry}</strong> {item.carry}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      {children}
    </Section>
  )
}

/** A rail of review videos (3 on /4-day-class, in two groups; all 6 on the home page). */
export function ReviewsSection({ c, title, videos, id, children }: Pick<Props, 'c'> & { title: string; videos: ReadonlyArray<{ id: string; short: boolean; title: string }>; id: string; children?: React.ReactNode }): React.JSX.Element {
  return (
    <Section tone="night" labelledBy={id}>
      <Reveal className="text-center">
        <H2 id={id}>{title}</H2>
      </Reveal>
      <VideoRail videos={videos.map((v) => ({ ...v }))} playLabel={c.ui.play} />
      {children}
    </Section>
  )
}

export function AboutSection({ c }: Pick<Props, 'c'>): React.JSX.Element {
  return (
    <Section tone="sand" labelledBy="c4-about">
      <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[460px]">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
            <Image src="/dr-kapil-real.jpg" alt={c.about.photoAlt} width={1374} height={1145} sizes="(min-width: 768px) 460px, 90vw" className="relative aspect-[1374/1145] w-full rounded-[1.6rem] object-cover shadow-xl" />
          </div>
        </Reveal>
        <Reveal>
          <H2 id="c4-about">{c.about.title}</H2>
          <p className="r21-body mt-5">{c.about.text}</p>
        </Reveal>
      </div>
    </Section>
  )
}

export function FaqSection({ c, children }: Pick<Props, 'c'> & { children?: React.ReactNode }): React.JSX.Element {
  return (
    <Section tone="sand" labelledBy="c4-faq">
      <Reveal className="mb-8 text-center">
        <H2 id="c4-faq">{c.faq.title}</H2>
      </Reveal>
      <Reveal>
        <Faq items={c.faq.items.map((i) => ({ ...i }))} />
      </Reveal>
      {children}
    </Section>
  )
}

/** Small cards for the other programs (home page). */
export function ProgramCards({ title, items }: { title: string; items: ReadonlyArray<{ id: string; href: string; title: string; line: string | null }> }): React.JSX.Element {
  return (
    <Section tone="ivory" labelledBy="c4-more" id="more-ways">
      <Reveal>
        <H2 id="c4-more" className="!text-[24px] sm:!text-[30px]">{title}</H2>
      </Reveal>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-home-more>
        {items.map((item) => (
          <li key={item.id}>
            <Link href={item.href} data-home-more-item={item.id} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-r21-night/10 bg-white px-5 py-4 shadow-sm transition-colors hover:border-r21-gold/60">
              <span>
                <span className="r21-h block text-[18px]">{item.title}</span>
                {item.line !== null && <span className="r21-body mt-0.5 block text-[15px] leading-snug text-r21-muted">{item.line}</span>}
              </span>
              <span className="flex-none text-r21-gold transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
