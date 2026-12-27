import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Check, Clock, MessageCircle, Video } from 'lucide-react'
import { LivingBrainLogo } from '@/components/brand/LivingBrainLogo'
import { whatsappHref } from '@/config/retreat21'
import { fourDay, FOUR_DAY_WA_MESSAGE } from '@/content/fourDayClass'
import { batchLabelHi, nextBatch } from '@/lib/fourDayBatch'
import { H2, Pill, Reveal, Section } from '@/components/retreat21/ui'
import { VideoRail } from '@/components/retreat21/VideoRail'
import { StickyBar } from '@/components/retreat21/StickyBar'
import { Faq } from '@/components/retreat21/Faq'
import { BrainGraph } from './BrainGraph'
import { BatchLabel } from './BatchLabel'
import { CtaBlock } from './CtaBlock'

// /4-day-class: the 4-night live class, Hindi, one purpose (a WhatsApp message).
// Same look as /21-day-retreat. No site menu and no program links: the header is
// the logo + WhatsApp, the footer only has contact and the legal pages.
export default function FourDayClassPage(): React.JSX.Element {
  const c = fourDay
  const wa = whatsappHref(FOUR_DAY_WA_MESSAGE)
  const batch = batchLabelHi(nextBatch(new Date()))

  return (
    <div lang="hi" className="r21 min-h-screen">
      <a href="#c4-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-r21-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-r21-deep">
        {c.ui.skip}
      </a>

      <header className="relative z-30 border-b border-white/10 bg-r21-deep">
        <div className="px-5 sm:px-8">
          <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.08em] text-r21-cream">
              <LivingBrainLogo size={28} decorative={false} animated={false} colorMode="light" />
              <span>MIND UR MIND</span>
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={c.ui.whatsappLabel} className="flex h-11 w-11 items-center justify-center rounded-full border border-r21-gold/60 text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="c4-main">
        {/* Hero */}
        <section id="r21-hero" className="relative overflow-hidden bg-r21-night px-5 pb-12 pt-8 text-r21-cream sm:px-8 sm:pb-20 sm:pt-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
            <div className="absolute -right-40 top-24 h-[460px] w-[620px] animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(200,87,122,0.16),transparent)]" />
          </div>
          <div className="relative mx-auto max-w-[820px] text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Pill icon={<Video className="h-[18px] w-[18px]" />}>{c.hero.live}</Pill>
              <Pill icon={<Calendar className="h-[18px] w-[18px]" />}>
                {c.hero.nextBatch}: <BatchLabel initial={batch} />
              </Pill>
              <Pill icon={<Clock className="h-[18px] w-[18px]" />}>{c.hero.time}</Pill>
            </div>
            <h1 className="r21-h mt-6 text-[30px] text-r21-cream sm:text-[46px] lg:text-[52px]">{c.hero.h1}</h1>
            <p className="r21-h mt-5 text-[20px] text-r21-gold sm:text-[24px]">{c.hero.workshop}</p>
            <p className="r21-body mx-auto mt-3 max-w-2xl text-[17px] leading-[1.8] text-r21-cream-dim sm:text-[19px]">{c.hero.sub}</p>
            <p className="mx-auto mt-5 flex max-w-xl items-start justify-center gap-2 text-left text-[16px] font-semibold text-r21-gold">
              <Check className="mt-[5px] h-4 w-4 flex-none" strokeWidth={3} aria-hidden="true" />
              <span>{c.hero.trust}</span>
            </p>
            <div className="mt-7">
              <CtaBlock href={wa} label={c.hero.cta} tone="dark" />
              <p className="mt-3 text-[15.5px] text-r21-cream-dim">{c.hero.small}</p>
            </div>
          </div>
        </section>

        {/* Not a demo: the whole workshop */}
        <Section tone="ivory" labelledBy="c4-whole" className="!pb-0 !pt-10 sm:!pt-14">
          <Reveal className="mx-auto max-w-3xl">
            <div className="rounded-3xl border-2 border-r21-gold/60 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)] sm:p-8">
              <H2 id="c4-whole" className="!text-[24px] sm:!text-[30px]">{c.whole.title}</H2>
              <ul className="mt-5 space-y-3">
                {c.whole.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[6px] flex h-6 w-6 flex-none items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="r21-body font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>

        {/* Pain */}
        <Section tone="ivory" labelledBy="c4-pain">
          <Reveal className="mx-auto max-w-3xl">
            <H2 id="c4-pain">{c.pain.title}</H2>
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

        {/* Graph */}
        <Section tone="sand" labelledBy="c4-graph">
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2 id="c4-graph">{c.graph.title}</H2>
            <p className="r21-body mt-3 text-[18px] font-semibold">{c.graph.lead}</p>
          </Reveal>
          <Reveal className="mt-8">
            <BrainGraph />
          </Reveal>
          <Reveal className="mt-10">
            <CtaBlock href={wa} label={c.hero.cta} />
          </Reveal>
        </Section>

        {/* 4 nights */}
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
          <Reveal className="mt-10">
            <CtaBlock href={wa} label={c.hero.cta} />
          </Reveal>
        </Section>

        {/* Full class */}
        <Section tone="deep" labelledBy="c4-full">
          <Reveal className="mx-auto max-w-2xl text-center">
            <H2 id="c4-full">{c.full.title}</H2>
            <p className="r21-body mt-4 text-[19px] text-r21-cream-dim">{c.full.text}</p>
          </Reveal>
        </Section>

        {/* About */}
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

        {/* Reviews */}
        <Section tone="night" labelledBy="c4-reviews">
          <Reveal className="text-center">
            <H2 id="c4-reviews">{c.reviews.title}</H2>
          </Reveal>
          <VideoRail videos={c.reviews.items.map((v) => ({ ...v }))} playLabel={c.ui.play} />
          <Reveal className="mt-10">
            <CtaBlock href={wa} label={c.hero.cta} tone="dark" />
          </Reveal>
        </Section>

        {/* Fee */}
        <Section id="r21-fee" tone="ivory" labelledBy="c4-fee" className="text-center">
          <Reveal className="mx-auto max-w-2xl">
            <H2 id="c4-fee">{c.fee.title}</H2>
            <p className="r21-body mt-4 text-[19px] font-medium">{c.fee.text}</p>
            <p className="r21-body mt-2 text-r21-muted">{c.fee.note}</p>
            <CtaBlock href={wa} label={c.hero.cta} className="mt-7" />
          </Reveal>
        </Section>

        {/* FAQ */}
        <Section tone="sand" labelledBy="c4-faq">
          <Reveal className="mb-8 text-center">
            <H2 id="c4-faq">{c.faq.title}</H2>
          </Reveal>
          <Reveal>
            <Faq items={c.faq.items.map((i) => ({ ...i }))} />
          </Reveal>
        </Section>

        {/* Final */}
        <Section id="r21-final" tone="night" labelledBy="c4-final" className="overflow-hidden text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,163,61,0.2),transparent_60%),radial-gradient(ellipse_at_80%_100%,rgba(200,87,122,0.14),transparent_55%)]" />
          <Reveal className="relative mx-auto max-w-[760px]">
            <h2 id="c4-final" className="r21-h text-[28px] sm:text-[40px]">{c.final.title}</h2>
            <CtaBlock href={wa} label={c.final.cta} tone="dark" className="mt-8" />
          </Reveal>
        </Section>
      </main>

      <footer id="r21-footer" className="bg-r21-deep px-5 pb-24 pt-10 text-r21-cream-dim sm:px-8 md:pb-10">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.08em] text-r21-cream">
            <LivingBrainLogo size={26} decorative={false} animated={false} colorMode="light" />
            <span>MIND UR MIND</span>
          </div>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-r21-gold/60 px-5 text-[15px] font-semibold text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            +91 91739 43555
          </a>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[14.5px]">
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">{c.legal.privacy}</Link>
            <Link href="/refund-policy" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">{c.legal.refund}</Link>
            <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">{c.legal.terms}</Link>
          </nav>
        </div>
        <p className="mt-6 text-center text-[13.5px] md:text-left">{c.legal.copyright}</p>
      </footer>

      <StickyBar label={c.ui.stickyLabel} button={c.ui.stickyButton} href={wa} note={c.ui.waNote} />
    </div>
  )
}
