import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Check, MessageCircle } from 'lucide-react'
import { LivingBrainLogo } from '@/components/brand/LivingBrainLogo'
import { whatsappHref } from '@/config/retreat21'
import { CLASS_HERO_PHOTO } from '@/content/fourDayClass'
import { qsr, QSR_WA_MESSAGE, type QsrVideo } from '@/content/qsrPage'
import { Faq } from '@/components/retreat21/Faq'
import { VideoEmbed } from '@/components/retreat21/ReviewVideo'
import { VideoRail } from '@/components/retreat21/VideoRail'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { JoinBlock, QsrJoinProvider, QsrStickyBar } from './QsrJoin'

// /programs/quantum-speed-reading: one offer (₹9,999), Hindi, the /4-day-class look
// (deep blue + gold, same fonts). Order: hero → 3 student videos → recognition → 4 strengths →
// the app → 7 classes → who it is for → more videos + EEG demo + podcast → trainer → offer → guarantee →
// FAQ → closing button. Wording: src/content/qsrPage.ts.

/** YouTube's own mid-video frame (hq2): no title text; the 16:9 box shows its middle, so the blurry bars are cropped away. */
const thumb = (id: string): string => `https://i.ytimg.com/vi/${id}/hq2.jpg`

function Videos({ items }: { items: ReadonlyArray<QsrVideo> }): React.JSX.Element {
  return (
    <ul className="mx-auto mt-8 grid max-w-[1000px] grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4">
      {items.map((v) => (
        <li key={v.id} className="rounded-3xl border border-white/10 bg-white p-3">
          <VideoEmbed id={v.id} short={v.short} label={v.title} playLabel={qsr.ui.play} showLabel={false} thumb={thumb(v.id)} />
          <p className="px-1 pb-1 pt-3 text-[14px] leading-snug text-r21-ink">{v.title}</p>
        </li>
      ))}
    </ul>
  )
}

export default function QsrPage(): React.JSX.Element {
  const wa = whatsappHref(QSR_WA_MESSAGE)
  const refundWa = whatsappHref(qsr.guarantee.waMessage)

  return (
    <QsrJoinProvider>
      <div lang="hi" className="r21 min-h-screen">
        <a href="#qsr-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-r21-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-r21-deep">
          {qsr.ui.skip}
        </a>

        <header className="relative z-30 border-b border-white/10 bg-r21-deep">
          <div className="px-5 sm:px-8">
            <div className="mx-auto flex h-[52px] max-w-[1120px] items-center justify-between gap-3 sm:h-[60px]">
              <Link href="/" className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.08em] text-r21-cream">
                <LivingBrainLogo size={28} decorative={false} animated={false} colorMode="light" />
                <span>MIND UR MIND</span>
              </Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={qsr.ui.whatsappLabel} className="flex h-10 w-10 items-center justify-center rounded-full border border-r21-gold/60 text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <main id="qsr-main">
          {/* 1. Hero */}
          <section id="r21-hero" className="relative overflow-hidden bg-r21-night px-5 pb-10 pt-5 text-r21-cream sm:px-8 sm:pb-20 sm:pt-14">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
              <div className="absolute -right-40 top-24 h-[460px] w-[620px] animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(200,87,122,0.16),transparent)]" />
            </div>
            <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14 lg:gap-y-6">
              <p className="mx-auto inline-flex items-center gap-2 self-start rounded-full border border-r21-gold/50 bg-white/[0.07] px-4 py-1.5 text-[14.5px] font-semibold leading-snug sm:text-[15.5px] lg:col-start-1 lg:row-start-1 lg:mx-0 lg:self-end" data-hero-line>
                <Calendar className="h-[17px] w-[17px] flex-none text-r21-gold" aria-hidden="true" />
                <span>{qsr.hero.batch}</span>
              </p>
              <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                <div aria-hidden="true" className="absolute -inset-2 rounded-[1.6rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
                <Image
                  src={CLASS_HERO_PHOTO}
                  alt={qsr.hero.photoAlt}
                  width={1600}
                  height={1200}
                  priority
                  sizes="(min-width: 1024px) 520px, 92vw"
                  className="relative aspect-[16/9] w-full rounded-[1.3rem] object-cover object-[40%_58%] shadow-xl lg:aspect-[4/3]"
                  data-hero-photo
                />
              </div>
              <div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
                <h1 className="r21-h text-[27px] text-r21-cream sm:text-[44px] lg:text-[48px]">{qsr.hero.h1}</h1>
                <p className="r21-h mt-2 text-[18px] text-r21-gold sm:mt-4 sm:text-[24px]">{qsr.hero.ages}</p>
                <div className="mt-4 sm:mt-6">
                  <JoinBlock location="hero" tone="dark" className="lg:items-start" />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Three student videos */}
          <Section tone="night" labelledBy="qsr-videos">
            <Reveal className="text-center">
              <H2 id="qsr-videos">{qsr.videosFirst.title}</H2>
            </Reveal>
            <VideoRail videos={qsr.videosFirst.items.map((v) => ({ id: v.id, short: v.short, title: v.title, thumb: thumb(v.id) }))} playLabel={qsr.ui.play} />
          </Section>

          {/* 3. Recognition */}
          <Section tone="ivory" labelledBy="qsr-pain">
            <Reveal className="mx-auto max-w-3xl">
              <H2 id="qsr-pain">{qsr.pain.title}</H2>
              <ul className="mt-6 space-y-3">
                {qsr.pain.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-r21-night/10 bg-white p-4 shadow-sm">
                    <span className="mt-[9px] h-2.5 w-2.5 flex-none rounded-full bg-r21-rose" aria-hidden="true" />
                    <span className="r21-body font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="r21-h mt-8 rounded-2xl bg-r21-night px-6 py-5 text-center text-[19px] text-r21-cream sm:text-[22px]">{qsr.pain.note}</p>
            </Reveal>
          </Section>

          {/* 4. Four strengths */}
          <Section tone="sand" labelledBy="qsr-strengths">
            <Reveal className="text-center">
              <H2 id="qsr-strengths">{qsr.strengths.title}</H2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {qsr.strengths.items.map((item, i) => (
                <Reveal key={item.title} delayMs={(i % 2) * 90}>
                  <article className="flex h-full flex-col rounded-3xl border border-r21-night/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)] sm:p-7">
                    <span className="text-[34px] leading-none" aria-hidden="true">{item.icon}</span>
                    <h3 className="r21-h mt-3 text-[22px] sm:text-[24px]">{item.title}</h3>
                    <p className="r21-body mt-3 text-r21-muted">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10">
              <JoinBlock location="strengths" />
            </Reveal>
          </Section>

          {/* 5. The app */}
          <Section tone="ivory" labelledBy="qsr-app">
            <Reveal className="mx-auto max-w-3xl text-center">
              <H2 id="qsr-app">{qsr.app.title}</H2>
              <p className="r21-body mt-3 text-[18px] font-semibold">{qsr.app.lead}</p>
            </Reveal>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {qsr.app.steps.map((s, i) => (
                <Reveal key={s.title} delayMs={i * 70}>
                  <li className="relative h-full list-none rounded-3xl border border-r21-night/10 bg-white p-5 shadow-sm">
                    <span className="inline-flex rounded-full bg-r21-gold/20 px-3 py-1 text-[14px] font-bold text-r21-night">{s.n}</span>
                    <h3 className="r21-h mt-3 text-[21px]">{s.title}</h3>
                    <p className="r21-body mt-2 text-[16px] text-r21-muted">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-12">
              <h3 className="r21-h text-center text-[21px] sm:text-[24px]">{qsr.app.screensTitle}</h3>
              <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
                {qsr.app.screens.map((s) => (
                  <li key={s.src} className="w-[52%] max-w-[240px] flex-none snap-center sm:w-[30%] lg:w-auto lg:max-w-none">
                    <figure className="overflow-hidden rounded-2xl border border-r21-night/10 bg-white shadow-sm">
                      <Image src={s.src} alt={s.alt} width={540} height={960} sizes="(min-width: 1024px) 200px, 52vw" className="aspect-[9/16] w-full object-cover" />
                      <figcaption className="px-3 py-2 text-center text-[14px] font-semibold">{s.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Section>

          {/* 6. Timeline of the 7 classes */}
          <Section tone="sand" labelledBy="qsr-classes">
            <Reveal className="text-center">
              <H2 id="qsr-classes">{qsr.classes.title}</H2>
              <p className="r21-body mt-3 text-r21-muted">{qsr.classes.note}</p>
            </Reveal>
            <ol className="relative mx-auto mt-10 max-w-3xl space-y-4 border-l-2 border-r21-gold/60 pl-6 sm:pl-8">
              {qsr.classes.items.map((c, i) => (
                <Reveal key={c.date} delayMs={(i % 3) * 60}>
                  <li className="relative list-none rounded-2xl border border-r21-night/10 bg-white p-4 shadow-sm sm:p-5">
                    <span aria-hidden="true" className="absolute -left-[34px] top-5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-r21-gold ring-4 ring-r21-sand sm:-left-[42px]" />
                    <p className="text-[14.5px] font-semibold text-r21-muted">
                      क्लास {i + 1} · {c.date}, {c.day} · सुबह 11 बजे
                    </p>
                    <h3 className="r21-h mt-1 text-[20px] sm:text-[22px]">{c.title}</h3>
                    <p className="r21-body mt-1 text-[16px]">{c.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-10">
              <JoinBlock location="classes" />
            </Reveal>
          </Section>

          {/* 7. Who it is for */}
          <Section tone="ivory" labelledBy="qsr-who">
            <Reveal className="text-center">
              <H2 id="qsr-who">{qsr.who.title}</H2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {qsr.who.items.map((item, i) => (
                <Reveal key={item.title} delayMs={(i % 2) * 90}>
                  <article className="flex h-full items-start gap-4 rounded-3xl border border-r21-night/10 bg-white p-6 shadow-sm">
                    <span className="text-[34px] leading-none" aria-hidden="true">{item.icon}</span>
                    <div>
                      <h3 className="r21-h text-[21px]">{item.title}</h3>
                      <p className="r21-body mt-2 text-r21-muted">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Section>

          {/* 8. More videos, EEG demo, podcast */}
          <Section tone="night" labelledBy="qsr-more">
            <Reveal className="text-center">
              <H2 id="qsr-more">{qsr.videosMore.title}</H2>
            </Reveal>
            <Videos items={qsr.videosMore.items} />

            <Reveal className="mx-auto mt-14 max-w-3xl">
              <h3 className="r21-h text-center text-[24px] sm:text-[30px]">{qsr.eeg.title}</h3>
              <div className="mt-6 rounded-3xl border border-white/10 bg-white p-3">
                <VideoEmbed id={qsr.eeg.id} short={qsr.eeg.short} label={qsr.eeg.videoTitle} playLabel={qsr.ui.play} showLabel={false} thumb={thumb(qsr.eeg.id)} />
              </div>
              <p className="r21-body mt-4 text-center font-semibold text-r21-gold">{qsr.eeg.note}</p>
            </Reveal>

            <Reveal className="mx-auto mt-14 max-w-3xl">
              <h3 className="r21-h text-center text-[24px] sm:text-[30px]">{qsr.podcast.title}</h3>
              <div className="mt-6 rounded-3xl border border-white/10 bg-white p-3">
                <VideoEmbed id={qsr.podcast.id} short={qsr.podcast.short} label={qsr.podcast.videoTitle} playLabel={qsr.ui.play} showLabel={false} thumb={thumb(qsr.podcast.id)} />
              </div>
            </Reveal>
          </Section>

          {/* 9. Trainer → offer → guarantee → FAQ → button */}
          <Section tone="sand" labelledBy="qsr-trainer">
            <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <div className="relative mx-auto w-full max-w-[460px]">
                  <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
                  <Image src="/dr-kapil-real.jpg" alt={qsr.trainer.photoAlt} width={1374} height={1145} sizes="(min-width: 768px) 460px, 90vw" className="relative aspect-[1374/1145] w-full rounded-[1.6rem] object-cover shadow-xl" />
                </div>
              </Reveal>
              <Reveal>
                <H2 id="qsr-trainer">{qsr.trainer.title}</H2>
                <p className="r21-body mt-5">{qsr.trainer.text}</p>
              </Reveal>
            </div>
          </Section>

          <Section id="enrol" tone="ivory" labelledBy="qsr-offer">
            <Reveal className="mx-auto max-w-xl">
              <div className="rounded-3xl border-2 border-r21-gold/60 bg-white p-6 text-center shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)] sm:p-8">
                <h2 id="qsr-offer" className="r21-h text-[26px] sm:text-[32px]">{qsr.offer.title}</h2>
                <p className="r21-h mt-2 text-[44px] text-r21-night" data-price>{qsr.offer.price}</p>
                <p className="r21-body mt-1 font-semibold">{qsr.offer.line}</p>
                <ul className="mt-5 space-y-3 text-left">
                  {qsr.offer.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-[5px] flex h-6 w-6 flex-none items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="r21-body font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="r21-body mt-5 rounded-2xl bg-r21-gold/15 px-4 py-3 font-medium">{qsr.offer.batch}</p>
                <JoinBlock location="offer" className="mt-6" />
              </div>
            </Reveal>
          </Section>

          <Section id="guarantee" tone="sand" labelledBy="qsr-guarantee" className="text-center">
            <Reveal className="mx-auto max-w-2xl">
              <H2 id="qsr-guarantee">{qsr.guarantee.title}</H2>
              <p className="r21-body mt-4 text-[18px] font-medium">{qsr.guarantee.text}</p>
              <a href={refundWa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-r21-night/70 px-6 text-[16px] font-semibold text-r21-night transition-colors hover:bg-r21-night hover:text-r21-cream">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {qsr.guarantee.wa}
              </a>
            </Reveal>
          </Section>

          <Section tone="ivory" labelledBy="qsr-faq">
            <Reveal className="text-center">
              <H2 id="qsr-faq">{qsr.faq.title}</H2>
            </Reveal>
            <Reveal className="mt-8">
              <Faq items={qsr.faq.items.map((f) => ({ q: f.q, a: f.a }))} />
            </Reveal>
          </Section>

          <Section id="r21-final" tone="night" labelledBy="qsr-final" className="overflow-hidden text-center">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,163,61,0.2),transparent_60%),radial-gradient(ellipse_at_80%_100%,rgba(200,87,122,0.14),transparent_55%)]" />
            <Reveal className="relative mx-auto max-w-[760px]">
              <h2 id="qsr-final" className="r21-h text-[28px] sm:text-[40px]">{qsr.final.title}</h2>
              <JoinBlock location="final" tone="dark" className="mt-8" />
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
              <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">{qsr.legal.privacy}</Link>
              <Link href="/refund-policy" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">{qsr.legal.refund}</Link>
              <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">{qsr.legal.terms}</Link>
            </nav>
          </div>
          <p className="mt-6 text-center text-[13.5px] md:text-left">{qsr.legal.copyright}</p>
        </footer>

        <QsrStickyBar />
      </div>
    </QsrJoinProvider>
  )
}
