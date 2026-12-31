import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown, Eye, ImageIcon, Layers, MessageCircle, Mic, Repeat, Sparkles } from 'lucide-react'
import { LivingBrainLogo } from '@/components/brand/LivingBrainLogo'
import { whatsappHref } from '@/config/retreat21'
import { qsrHref, QSR_WA_MESSAGE, type QsrLang, type QsrVideo } from '@/content/qsrPage'
import { qsrText } from '@/content/qsrText'
import { Faq } from '@/components/retreat21/Faq'
import { VideoEmbed } from '@/components/retreat21/ReviewVideo'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { FlipBook } from './FlipBook'
import { FlipDemo } from './FlipDemo'
import { JoinBlock, QsrJoinProvider, QsrStickyBar } from './QsrJoin'

// /programs/quantum-speed-reading, redesigned: "wow" first screen, then trust, then join.
// Order: hero (Harry Potter video + headline) → see for yourself → try it yourself (demo) → Flip Reading → daily practice →
// pain → 30-day goal → app → trainer + EEG demo + podcast → 7 classes → offer → 2-class refund → FAQ → button.
// The /4-day-class look (deep blue + gold, same fonts). Wording: src/content/qsrPage.ts (Hindi) and qsrPage.en.ts (English).

/** YouTube's own mid-video frame (hq2): no title text; the box crops it to the picture itself. */
const thumb = (id: string, frame: 1 | 2 | 3 = 2): string => `https://i.ytimg.com/vi/${id}/hq${frame}.jpg`

const ICONS = { eye: Eye, image: ImageIcon, mic: Mic, sparkles: Sparkles, layers: Layers, repeat: Repeat } as const
type IconKey = keyof typeof ICONS

function Icon({ name, className = 'h-6 w-6' }: { name: IconKey; className?: string }): React.JSX.Element {
  const C = ICONS[name]
  return <C className={className} aria-hidden="true" />
}

/** A video that fills its whole box (no white card, no empty bars), title in small text under it. */
function Clip({ v, play, maxWidthClass, className = '' }: { v: QsrVideo; play: string; maxWidthClass?: string; className?: string }): React.JSX.Element {
  return (
    <figure className={className}>
      <VideoEmbed id={v.id} short={v.short} label={v.title} playLabel={play} showLabel={false} thumb={thumb(v.id, v.frame)} zoomTop={v.zoomTop === true} {...(maxWidthClass !== undefined ? { maxWidthClass } : {})} />
      <figcaption className="mx-auto mt-3 max-w-[300px] text-center text-[14px] leading-snug text-r21-cream-dim">{v.title}</figcaption>
    </figure>
  )
}

/** A dark phone frame around one real app screen. */
function Phone({ src, alt, caption }: { src: string; alt: string; caption: string }): React.JSX.Element {
  return (
    <figure data-phone className="mx-auto w-full max-w-[210px]">
      <div className="rounded-[2.1rem] border border-white/15 bg-[#0B0D2A] p-[9px] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] ring-1 ring-r21-gold/30">
        <div className="relative overflow-hidden rounded-[1.6rem] bg-white">
          <Image src={src} alt={alt} width={540} height={960} sizes="210px" className="aspect-[9/16] w-full object-cover" />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[14px] font-semibold text-r21-cream">{caption}</figcaption>
    </figure>
  )
}

export default function QsrPage({ lang = 'hi' }: { lang?: QsrLang }): React.JSX.Element {
  const qsr = qsrText(lang)
  const wa = whatsappHref(QSR_WA_MESSAGE)
  const refundWa = whatsappHref(qsr.guarantee.waMessage)

  return (
    <QsrJoinProvider lang={lang}>
      <div lang={lang} className="r21 min-h-screen">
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
              <div className="flex items-center gap-3">
                <nav aria-label="Language / भाषा" className="flex items-center rounded-full border border-white/20 p-0.5 text-[14px]">
                  {(['en', 'hi'] as const).map((l) => (
                    <Link
                      key={l}
                      href={qsrHref(l)}
                      lang={l}
                      hrefLang={l}
                      {...(l === lang ? { 'aria-current': 'page' as const } : {})}
                      className={`flex min-h-[36px] items-center rounded-full px-3 font-semibold transition-colors ${l === lang ? 'bg-r21-gold text-r21-deep' : 'text-r21-cream hover:text-r21-gold'}`}
                      data-lang-link={l}
                    >
                      {l === 'en' ? 'EN' : 'हिंदी'}
                    </Link>
                  ))}
                </nav>
                <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={qsr.ui.whatsappLabel} className="flex h-10 w-10 items-center justify-center rounded-full border border-r21-gold/60 text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </header>

        <main id="qsr-main">
          {/* 1. Hero: the Harry Potter video, big, with the headline */}
          <section id="r21-hero" className="relative overflow-hidden bg-r21-night px-5 pb-10 pt-5 text-r21-cream sm:px-8 sm:pb-20 sm:pt-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.26),transparent)]" />
              <div className="absolute -right-40 top-24 h-[460px] w-[620px] animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(200,87,122,0.18),transparent)]" />
            </div>
            <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-14">
              <div className="text-center lg:text-left">
                <h1 className="r21-h text-[28px] text-r21-cream sm:text-[44px] lg:text-[52px]">{qsr.hero.h1}</h1>
              </div>
              <div className="relative lg:col-start-2 lg:row-span-3 lg:row-start-1">
                <div aria-hidden="true" className="absolute -inset-2 mx-auto max-w-[280px] rounded-[1.8rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-md lg:max-w-[380px]" />
                <div className="relative" data-hero-video>
                  <VideoEmbed id={qsr.hero.video.id} short label={qsr.hero.video.title} playLabel={qsr.ui.play} showLabel={false} thumb={thumb(qsr.hero.video.id)} maxWidthClass="max-w-[250px] lg:max-w-[370px]" />
                </div>
              </div>
              <div className="text-center lg:text-left">
                <p className="r21-h text-[16px] text-r21-gold sm:text-[22px]" data-hero-line>{qsr.hero.line}</p>
                <div className="mt-4 sm:mt-6">
                  <JoinBlock location="hero" tone="dark" className="lg:items-start" />
                  <a href="#qsr-demo" className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[16px] font-semibold text-r21-gold underline decoration-r21-gold/50 underline-offset-[6px] hover:decoration-r21-gold" data-demo-link>
                    {qsr.demo.heroLink}
                    <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. See for yourself */}
          <Section tone="night" labelledBy="qsr-watch">
            <Reveal className="mx-auto max-w-2xl text-center">
              <H2 id="qsr-watch">{qsr.watch.title}</H2>
              <p className="r21-body mt-3 text-r21-cream-dim">{qsr.watch.lead}</p>
            </Reveal>
            <ul className="-mx-5 mt-8 flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0" data-watch-rail>
              {[qsr.watch.wide, ...qsr.watch.items].map((v) => (
                <li key={v.id} className={`flex-none snap-center ${v.short ? 'w-[58%] max-w-[230px] sm:w-[230px]' : 'w-[88%] max-w-[420px] sm:w-[420px]'}`}>
                  <Clip play={qsr.ui.play} v={v} maxWidthClass="max-w-[230px]" />
                </li>
              ))}
            </ul>
            <p className="r21-body mt-8 text-center font-semibold text-r21-gold">{qsr.watch.note}</p>
          </Section>

          {/* Try it yourself: a one-minute flip of a small book, then the join button */}
          <Section id="qsr-demo" tone="deep" labelledBy="qsr-demo-title" className="overflow-hidden">
            <FlipDemo />
          </Section>

          {/* 3. Flip Reading */}
          <Section tone="ivory" labelledBy="qsr-flip">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <FlipBook />
              </Reveal>
              <Reveal>
                <H2 id="qsr-flip" className="!text-[34px] sm:!text-[48px]">{qsr.flip.title}</H2>
                <p className="r21-body mt-4 text-[18px]">{qsr.flip.lead}</p>
                <ol className="mt-6 space-y-3">
                  {qsr.flip.steps.map((st) => (
                    <li key={st.n} className="flex items-start gap-4 rounded-2xl border border-r21-night/10 bg-white p-4 shadow-sm">
                      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-r21-night text-r21-gold">
                        <Icon name={st.icon as IconKey} />
                      </span>
                      <span>
                        <span className="r21-h block text-[20px]">
                          {st.n}. {st.title}
                        </span>
                        <span className="r21-body block text-[16px] text-r21-muted">{st.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="r21-body mt-4 text-[15px] text-r21-muted">{qsr.flip.note}</p>
              </Reveal>
            </div>
            <Reveal className="mt-12">
              <JoinBlock location="flip" />
            </Reveal>
          </Section>

          {/* 4. Daily practice behind the "miracle" */}
          <Section tone="sand" labelledBy="qsr-practice">
            <Reveal className="mx-auto max-w-3xl text-center">
              <H2 id="qsr-practice">{qsr.practice.title}</H2>
              <p className="r21-body mt-3 text-r21-muted">{qsr.practice.lead}</p>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {qsr.practice.items.map((it, i) => (
                <Reveal key={it.title} delayMs={i * 70}>
                  <article className="h-full rounded-3xl border border-r21-night/10 bg-white p-6 shadow-sm">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-r21-gold/20 text-r21-night">
                      <Icon name={it.icon as IconKey} />
                    </span>
                    <h3 className="r21-h mt-4 text-[20px]">{it.title}</h3>
                    <p className="r21-body mt-2 text-[16px] text-r21-muted">{it.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Section>

          {/* 5. Pain → 30-day goal */}
          <Section tone="ivory" labelledBy="qsr-journey">
            <Reveal className="text-center">
              <H2 id="qsr-journey">{qsr.journey.title}</H2>
            </Reveal>
            <div className="mx-auto mt-10 max-w-4xl space-y-4">
              <div className="hidden grid-cols-[1fr_auto_1fr] gap-4 px-2 text-[14px] font-semibold text-r21-muted md:grid">
                <span>{qsr.journey.from}</span>
                <span aria-hidden="true" />
                <span>{qsr.journey.to}</span>
              </div>
              {qsr.journey.rows.map((r, i) => (
                <Reveal key={r.pain} delayMs={i * 70}>
                  <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
                    <p className="r21-body flex items-center rounded-2xl border border-r21-night/10 bg-white p-4 font-medium shadow-sm">
                      <span className="mr-3 h-2.5 w-2.5 flex-none rounded-full bg-r21-rose" aria-hidden="true" />
                      {r.pain}
                    </p>
                    <span className="flex items-center justify-center text-r21-gold" aria-hidden="true">
                      <ArrowRight className="h-6 w-6 rotate-90 md:rotate-0" />
                    </span>
                    <p className="r21-body flex items-center rounded-2xl bg-r21-night p-4 font-medium text-r21-cream">
                      <Check className="mr-3 h-5 w-5 flex-none text-r21-gold" strokeWidth={3} aria-hidden="true" />
                      {r.goal}
                    </p>
                  </div>
                </Reveal>
              ))}
              <p className="r21-body pt-2 text-center text-[15px] text-r21-muted">{qsr.journey.note}</p>
            </div>
          </Section>

          {/* 6. App: phone frames, Day 1 → Day 30 */}
          <Section tone="night" labelledBy="qsr-app">
            <Reveal className="mx-auto max-w-3xl text-center">
              <H2 id="qsr-app">{qsr.app.title}</H2>
            </Reveal>
            <ol className="relative mx-auto mt-8 grid max-w-3xl grid-cols-4" data-timeline>
              <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[13px] h-px bg-r21-gold/60" />
              {qsr.app.steps.map((st, i) => (
                <li key={st.title} className="relative list-none px-1 text-center">
                  <span className="relative mx-auto flex h-[26px] w-[26px] items-center justify-center rounded-full bg-r21-gold text-[13px] font-bold leading-none text-r21-deep">{i + 1}</span>
                  <span className="mt-2 block text-[12.5px] leading-tight text-r21-cream-dim sm:text-[14px]">{st.n}</span>
                  <span className="block text-[13.5px] font-semibold leading-tight text-r21-cream sm:text-[15px]">{st.title}</span>
                </li>
              ))}
            </ol>
            <Reveal className="mt-10">
              <h3 className="r21-h text-center text-[19px] sm:text-[22px]">{qsr.app.screensTitle}</h3>
              <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
                {qsr.app.screens.map((s) => (
                  <li key={s.src} className="w-[56%] max-w-[220px] flex-none snap-center sm:w-[30%] lg:w-auto lg:max-w-none">
                    <Phone {...s} />
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mt-12">
              <JoinBlock location="app" tone="dark" />
            </Reveal>
          </Section>

          {/* 7. Trainer, EEG demo, podcast */}
          <Section tone="sand" labelledBy="qsr-trainer">
            <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <Reveal>
                <div className="relative mx-auto w-full max-w-[420px]">
                  <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
                  <Image src="/dr-kapil-real.jpg" alt={qsr.trainer.photoAlt} width={1374} height={1145} sizes="(min-width: 768px) 420px, 90vw" className="relative aspect-[1374/1145] w-full rounded-[1.6rem] object-cover shadow-xl" />
                </div>
              </Reveal>
              <Reveal>
                <H2 id="qsr-trainer">{qsr.trainer.title}</H2>
                <p className="r21-h mt-3 text-[24px] text-r21-night">{qsr.trainer.name}</p>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {qsr.trainer.points.map((p) => (
                    <li key={p} className="rounded-full bg-r21-night px-5 py-2.5 text-[17px] font-semibold text-r21-cream">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Section>

          <Section tone="night" labelledBy="qsr-eeg">
            <div className="grid items-start gap-8 md:grid-cols-2">
              <Reveal>
                <h2 id="qsr-eeg" className="r21-h text-center text-[24px] sm:text-[30px]">{qsr.eeg.title}</h2>
                <div className="mt-6">
                  <Clip play={qsr.ui.play} v={{ id: qsr.eeg.id, title: qsr.eeg.videoTitle, short: qsr.eeg.short }} maxWidthClass="max-w-[280px]" />
                </div>
                <p className="r21-body mt-3 text-center font-semibold text-r21-gold">{qsr.eeg.note}</p>
              </Reveal>
              <Reveal>
                <h2 className="r21-h text-center text-[24px] sm:text-[30px]">{qsr.podcast.title}</h2>
                <div className="mt-6">
                  <Clip play={qsr.ui.play} v={{ id: qsr.podcast.id, title: qsr.podcast.videoTitle, short: qsr.podcast.short }} />
                </div>
              </Reveal>
            </div>
          </Section>

          {/* 8. 7 classes, small and collapsible */}
          <Section tone="ivory" labelledBy="qsr-classes">
            <Reveal className="text-center">
              <H2 id="qsr-classes">{qsr.classes.title}</H2>
              <p className="r21-body mt-3 text-r21-muted">{qsr.classes.note}</p>
            </Reveal>
            <Reveal className="mx-auto mt-8 max-w-[780px] space-y-2.5">
              {qsr.classes.items.map((c, i) => (
                <details key={c.date} className="group rounded-2xl border border-r21-night/10 bg-white shadow-sm open:shadow-md" data-class-row>
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="text-r21-muted">{qsr.ui.classWord} {i + 1} · {c.date}, {c.day}</span>
                      <span className="block r21-h text-[18px]">{c.title}</span>
                    </span>
                    <ChevronDown className="h-5 w-5 flex-none transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="r21-body px-4 pb-4 text-[16px] text-r21-muted">{c.text} · {qsr.ui.classTime}</p>
                </details>
              ))}
            </Reveal>
          </Section>

          {/* 9. Offer → refund → FAQ → button */}
          <Section id="enrol" tone="sand" labelledBy="qsr-offer">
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

          <Section id="guarantee" tone="ivory" labelledBy="qsr-guarantee" className="text-center">
            <Reveal className="mx-auto max-w-2xl">
              <H2 id="qsr-guarantee">{qsr.guarantee.title}</H2>
              <p className="r21-body mt-4 text-[18px] font-medium">{qsr.guarantee.text}</p>
              <a href={refundWa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-r21-night/70 px-6 text-[16px] font-semibold text-r21-night transition-colors hover:bg-r21-night hover:text-r21-cream">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {qsr.guarantee.wa}
              </a>
            </Reveal>
          </Section>

          <Section tone="sand" labelledBy="qsr-faq">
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
