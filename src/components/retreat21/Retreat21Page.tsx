'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Aperture, BookOpen, Brain, Calendar, Check, Clock, Compass, Eye, Flame, Flower2, Gift, Leaf, MessageCircle, Moon, PlayCircle, Radio, Sparkles, Sun, Users, Video, Wind, Zap,
} from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import LanguageToggle from '@/components/LanguageToggle'
import { LivingBrainLogo } from '@/components/brand/LivingBrainLogo'
import { translations } from '@/lib/i18n'
import { retreat21, type SkillCopy } from '@/content/retreat21'
import {
  PARTICIPANT_VIDEOS, REFER_FRIEND_MESSAGE, RETREAT_YOUTUBE_CHANNEL, WHATSAPP_GENERAL_MESSAGE, OVERTHINKING_499_LINK, paymentHref, whatsappHref, type ReviewVideoKey,
} from '@/config/retreat21'
import { ACCENT, ArrowList, CheckList, GoldButton, H2, OutlineButton, Pill, Reveal, Section, type Accent } from './ui'
import { ReviewVideo, VideoEmbed } from './ReviewVideo'
import { GuaranteeSeal } from './GuaranteeSeal'
import { StickyBar } from './StickyBar'
import { Faq } from './Faq'

type IconType = typeof Brain

const SKILL_ICON: Record<ReviewVideoKey, IconType> = {
  overthinking: Brain, chakra: Sparkles, aura: Aperture, cosmic: Sun, telepathy: Radio, mindReading: Eye, intuition: Compass, samadhi: Flower2, kundalini: Flame, astral: Moon,
}
const OVERVIEW_ICON: IconType[] = [Leaf, Zap, Sparkles]
const OVERVIEW_ACCENT: Accent[] = ['teal', 'gold', 'rose']
const GET_ICON: IconType[] = [Video, Brain, Wind, Users, BookOpen, PlayCircle]

function IconBadge({ Icon, accent, size = 'md' }: { Icon: IconType; accent: Accent; size?: 'md' | 'lg' }): React.JSX.Element {
  const dim = size === 'lg' ? 'h-14 w-14' : 'h-11 w-11'
  return (
    <span className={`flex flex-none items-center justify-center rounded-full ${dim} ${ACCENT[accent].icon}`}>
      <Icon className={size === 'lg' ? 'h-7 w-7' : 'h-5 w-5'} aria-hidden="true" />
    </span>
  )
}

function PartIntro({ eyebrow, title, whyLabel, why, accent, id }: { eyebrow: string; title: string; whyLabel: string; why: string; accent: Accent; id: string }): React.JSX.Element {
  return (
    <Reveal className="max-w-3xl">
      <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[14px] font-semibold ${ACCENT[accent].soft} ${ACCENT[accent].border} border`}>
        <span className={`h-2 w-2 rounded-full ${ACCENT[accent].bar}`} aria-hidden="true" />
        {eyebrow}
      </span>
      <H2 id={id} className="mt-4">
        {title}
      </H2>
      <p className="mt-4">
        <strong className="font-semibold">{whyLabel}</strong> {why}
      </p>
    </Reveal>
  )
}

function SkillCard({ skill, accent, playLabel, wide = false }: { skill: SkillCopy; accent: Accent; playLabel: string; wide?: boolean }): React.JSX.Element {
  const Icon = SKILL_ICON[skill.id]
  return (
    <Reveal className={wide ? 'lg:col-span-2' : ''}>
      <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-r21-night/10 bg-white shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)]">
        <div className={`h-1.5 ${ACCENT[accent].bar}`} aria-hidden="true" />
        <div className={`flex h-full flex-col gap-5 p-6 sm:p-7 ${wide ? 'lg:grid lg:grid-cols-2 lg:gap-8' : ''}`}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3.5">
              <IconBadge Icon={Icon} accent={accent} />
              <h3 className="r21-h text-[22px] sm:text-[24px]">{skill.title}</h3>
            </div>
            {skill.description !== undefined && <p className="text-r21-muted">{skill.description}</p>}
            <ArrowList items={skill.benefits} accent={accent} />
          </div>
          <div className="mt-auto flex flex-col gap-2.5">
            <ReviewVideo videoKey={skill.id} label={skill.videoLabel} playLabel={playLabel} />
            {skill.footnote !== undefined && <p className="text-[14px] leading-snug text-r21-muted">{skill.footnote}</p>}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Disclaimer({ tone, text }: { tone: 'light' | 'dark'; text: string }): React.JSX.Element {
  return (
    <p className={`mx-auto max-w-[640px] text-center text-[13.5px] leading-relaxed ${tone === 'dark' ? 'text-r21-cream-dim' : 'text-r21-muted'}`}>{text}</p>
  )
}

export default function Retreat21Page(): React.JSX.Element {
  const { lang, setLang } = useLanguage()
  const c = retreat21[lang]
  const book = paymentHref(lang)
  const friendHref = whatsappHref(REFER_FRIEND_MESSAGE[lang])
  const disclaimer = translations[lang].wellnessDisclaimer.line

  // Ad links can pick the language: /21-day-retreat?lang=hi
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('lang')
    if (requested === 'hi' || requested === 'en') setLang(requested)
  }, [setLang])

  return (
    <div lang={lang} className="r21 min-h-screen">
      <a href="#r21-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-r21-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-r21-deep">
        {c.ui.skipToContent}
      </a>

      {/* Header: logo · language toggle · WhatsApp. Nothing else to click away to. */}
      <header className="relative z-30 border-b border-white/10 bg-r21-deep">
        <div className="px-5 sm:px-8"><div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.08em] text-r21-cream">
            <LivingBrainLogo size={28} decorative={false} animated={false} colorMode="light" />
            <span>MIND UR MIND</span>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle variant="dark" />
            <a
              href={whatsappHref(WHATSAPP_GENERAL_MESSAGE[lang])}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={c.ui.whatsappLabel}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-r21-gold/60 text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div></div>
      </header>

      <main id="r21-main">
        {/* 1 · Hero */}
        <section id="r21-hero" className="relative overflow-hidden bg-r21-night px-5 pb-10 pt-6 text-r21-cream sm:px-8 sm:pb-20 sm:pt-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.22),transparent)]" />
            <div className="absolute -right-40 top-24 h-[460px] w-[620px] animate-r21-glow rounded-full bg-[radial-gradient(closest-side,rgba(200,87,122,0.16),transparent)]" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-r21-deep/70 to-transparent" />
          </div>
          <div className="relative mx-auto grid max-w-[1120px] gap-6 sm:gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14">
            <div>
              <h1 className="r21-h text-[30px] text-r21-cream sm:text-[46px] lg:text-[54px]">{c.hero.h1}</h1>
              <p className="mt-3 max-w-xl text-[15.5px] leading-[1.6] text-r21-cream-dim sm:mt-6 sm:text-[18px] sm:leading-[1.7]">{c.hero.intro}</p>
              <p className="mt-1.5 max-w-xl text-[15.5px] font-semibold leading-[1.6] text-r21-cream sm:mt-2 sm:text-[18px] sm:leading-[1.7]">{c.hero.introBold}</p>
              <p className="r21-h mt-4 max-w-xl text-[18px] text-r21-gold sm:mt-8 sm:text-[24px]">{c.hero.program}</p>
              <p className="mt-1 max-w-xl text-[15.5px] leading-[1.6] text-r21-cream-dim sm:mt-1.5 sm:text-[18px] sm:leading-[1.7]">{c.hero.sub}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex flex-wrap gap-2.5">
                <Pill icon={<Calendar className="h-[18px] w-[18px]" />}>{c.hero.from}</Pill>
                <Pill icon={<Clock className="h-[18px] w-[18px]" />}>{c.hero.time}</Pill>
              </div>
              <ul className="mt-3.5 space-y-2 text-[15.5px] leading-[1.5] sm:mt-5 sm:space-y-2.5 sm:text-[17px] sm:leading-[1.7]">
                {c.hero.trust.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-[5px] flex h-5 w-5 flex-none items-center justify-center rounded-full bg-r21-gold text-r21-deep">
                      <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <GoldButton href={book} trackCheckout className="mt-4 w-full sm:mt-6">
                {c.hero.cta}
              </GoldButton>
            </div>
          </div>
        </section>

        {/* 2 · Is this for you? */}
        <Section tone="ivory" labelledBy="r21-foryou">
          <Reveal className="max-w-3xl">
            <H2 id="r21-foryou">{c.forYou.title}</H2>
            <p className="mt-3 text-r21-muted">{c.forYou.lead}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.forYou.items.map((item, i) => (
              <Reveal key={item} delayMs={(i % 3) * 80}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-r21-night/10 bg-white p-5 shadow-sm">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
                    <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <p className="font-medium">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="r21-h mt-9 rounded-2xl bg-r21-night px-6 py-5 text-center text-[19px] text-r21-cream sm:text-[22px]">{c.forYou.note}</p>
          </Reveal>
        </Section>

        {/* 3 · One program, three parts */}
        <Section tone="sand" labelledBy="r21-overview">
          <Reveal className="text-center">
            <H2 id="r21-overview">{c.overview.title}</H2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.overview.rows.map((row, i) => {
              const accent = OVERVIEW_ACCENT[i] ?? 'teal'
              const Icon = OVERVIEW_ICON[i] ?? Leaf
              return (
                <Reveal key={row.title} delayMs={i * 100}>
                  <div className="relative h-full overflow-hidden rounded-3xl border border-r21-night/10 bg-white p-7 shadow-[0_12px_40px_-20px_rgba(27,31,74,0.3)]">
                    <div className={`absolute inset-x-0 top-0 h-1.5 ${ACCENT[accent].bar}`} aria-hidden="true" />
                    <IconBadge Icon={Icon} accent={accent} size="lg" />
                    <p className="mt-5 text-[14px] font-semibold uppercase tracking-wider text-r21-muted">
                      {c.overview.colPart} {row.n}
                    </p>
                    <h3 className="r21-h mt-1 text-[24px]">{row.title}</h3>
                    <p className="mt-4 text-[13.5px] font-semibold uppercase tracking-wider text-r21-muted">{c.overview.colFor}</p>
                    <p className="mt-1 font-medium">{row.who}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <Reveal>
            <p className="r21-h mt-10 text-center text-[20px] sm:text-[24px]">{c.overview.note}</p>
          </Reveal>
        </Section>

        {/* 4 · Part 1 */}
        <Section tone="ivory" labelledBy="r21-part1">
          <PartIntro id="r21-part1" accent="teal" eyebrow={c.part1.eyebrow} title={c.part1.title} whyLabel={c.part1.whyLabel} why={c.part1.why} />
          <Reveal className="mt-8">
            <article className="overflow-hidden rounded-3xl border border-r21-night/10 bg-white shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)]">
              <div className={`h-1.5 ${ACCENT.teal.bar}`} aria-hidden="true" />
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
                <div className="space-y-6">
                  <div>
                    <h3 className="r21-h text-[21px]">{c.part1.learnLabel}</h3>
                    <ul className="mt-3 space-y-3">
                      {c.part1.learn.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-[5px] flex h-6 w-6 flex-none items-center justify-center rounded-full bg-r21-teal text-white">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="r21-h text-[21px]">{c.part1.getLabel}</h3>
                    <div className="mt-3">
                      <ArrowList items={c.part1.get} accent="teal" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-full">
                    <ReviewVideo videoKey="overthinking" label={c.part1.videoLabel} playLabel={c.ui.reviewVideoPlay} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </Section>

        {/* 5 · Part 2 */}
        <Section tone="sand" labelledBy="r21-part2">
          <PartIntro id="r21-part2" accent="gold" eyebrow={c.part2.eyebrow} title={c.part2.title} whyLabel={c.part2.whyLabel} why={c.part2.why} />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {c.part2.skills.map((skill, i) => (
              <SkillCard key={skill.id} skill={skill} accent="gold" playLabel={c.ui.reviewVideoPlay} wide={i === c.part2.skills.length - 1 && c.part2.skills.length % 2 === 1} />
            ))}
          </div>
        </Section>

        {/* 6 · Part 3 */}
        <Section tone="ivory" labelledBy="r21-part3">
          <PartIntro id="r21-part3" accent="rose" eyebrow={c.part3.eyebrow} title={c.part3.title} whyLabel={c.part3.whyLabel} why={c.part3.why} />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {c.part3.skills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} accent="rose" playLabel={c.ui.reviewVideoPlay} />
            ))}
          </div>
        </Section>

        {/* 6b · What participants say */}
        <Section tone="night" labelledBy="r21-participants">
          <Reveal className="text-center">
            <H2 id="r21-participants">{c.participants.title}</H2>
          </Reveal>
          <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
            {PARTICIPANT_VIDEOS.map((v, i) => {
              const title = c.participants.items[i] ?? ''
              return (
                <li key={v.id} className="w-[78%] max-w-[320px] flex-none snap-center sm:w-[46%] lg:w-auto lg:max-w-none">
                  <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white p-3">
                    <div className="flex flex-1 items-center">
                      <div className="w-full">
                        <VideoEmbed id={v.id} short={v.short} label={title} playLabel={c.ui.reviewVideoPlay} showLabel={false} />
                      </div>
                    </div>
                    <p className="px-1 pb-1 pt-3 text-[14px] leading-snug text-r21-ink">{title}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Section>

        {/* 7 · How the 21 days work */}
        <Section tone="sand" labelledBy="r21-plan">
          <Reveal>
            <H2 id="r21-plan">{c.plan.title}</H2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Pill tone="light" icon={<Calendar className="h-5 w-5" />}>
                {c.plan.dates}
              </Pill>
              <Pill tone="light" icon={<Clock className="h-5 w-5" />}>
                {c.plan.time}
              </Pill>
            </div>
          </Reveal>
          <ol className="relative mt-10 space-y-8 pl-14 sm:pl-16">
            <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-gradient-to-b from-r21-teal via-r21-gold to-r21-rose sm:left-[25px]" />
            {c.plan.weeks.map((week, i) => {
              const accent = OVERVIEW_ACCENT[i] ?? 'teal'
              return (
                <li key={week.label} className="relative">
                  <Reveal delayMs={i * 90}>
                    <span className={`absolute -left-14 top-3 flex h-11 w-11 items-center justify-center rounded-full text-[17px] font-bold shadow-md ring-4 ring-r21-sand sm:-left-16 sm:h-[52px] sm:w-[52px] ${ACCENT[accent].icon}`}>{i + 1}</span>
                    <div className="rounded-3xl border border-r21-night/10 bg-white p-6 shadow-sm">
                      <p className="text-[14px] font-semibold uppercase tracking-wider text-r21-muted">{week.label}</p>
                      <h3 className="r21-h mt-1 text-[23px]">{week.title}</h3>
                      <p className="mt-2 text-r21-muted">{week.text}</p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
          <Reveal>
            <div className="mt-10 flex items-start gap-4 rounded-3xl border border-r21-gold/50 bg-r21-gold/15 p-6">
              <Video className="mt-1 h-6 w-6 flex-none text-r21-night" aria-hidden="true" />
              <p>
                <strong className="font-semibold">{c.plan.missed.bold}</strong> {c.plan.missed.text}
              </p>
            </div>
          </Reveal>
        </Section>

        {/* 8 · What you get */}
        <Section tone="ivory" labelledBy="r21-get">
          <Reveal>
            <H2 id="r21-get">{c.get.title}</H2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.get.items.map((item, i) => {
              const Icon = GET_ICON[i] ?? Check
              return (
                <li key={item}>
                  <Reveal delayMs={(i % 2) * 80}>
                    <div className="flex h-full items-center gap-4 rounded-2xl border border-r21-night/10 bg-white p-5 shadow-sm">
                      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-r21-night text-r21-gold">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-medium">{item}</span>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </Section>

        {/* 9 · About Dr. Kapil */}
        <Section tone="sand" labelledBy="r21-about">
          <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="relative mx-auto w-full max-w-[460px]">
                <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-r21-gold/60 to-r21-rose/40 blur-sm" />
                <Image
                  src="/dr-kapil-real.jpg"
                  alt={c.about.photoAlt}
                  width={1374}
                  height={1145}
                  sizes="(min-width: 768px) 460px, 90vw"
                  className="relative aspect-[1374/1145] w-full rounded-[1.6rem] object-cover shadow-xl"
                />
              </div>
            </Reveal>
            <Reveal>
              <H2 id="r21-about">{c.about.title}</H2>
              <ul className="mt-6 space-y-3.5">
                {c.about.points.map((point) => {
                  const at = point.indexOf(c.about.handle)
                  return (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-[5px] flex h-6 w-6 flex-none items-center justify-center rounded-full bg-r21-night text-r21-gold">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>
                        {at === -1 ? (
                          point
                        ) : (
                          <>
                            {point.slice(0, at)}
                            <a href={RETREAT_YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="inline-block max-w-full font-semibold [overflow-wrap:anywhere] underline decoration-r21-gold decoration-2 underline-offset-4">
                              {c.about.handle}
                            </a>
                          </>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* 10 · Guarantee */}
        <Section tone="deep" labelledBy="r21-guarantee" className="overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(232,163,61,0.14),transparent_60%)]" />
          <Reveal className="relative grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
            <div className="mx-auto w-[210px] sm:w-[250px]">
              <GuaranteeSeal label={c.guarantee.badge} />
            </div>
            <div>
              <H2 id="r21-guarantee" className="text-r21-gold">
                {c.guarantee.title}
              </H2>
              <p className="r21-h mt-5 text-[22px] text-r21-cream sm:text-[28px]">{c.guarantee.text}</p>
              <p className="mt-5 text-[19px] font-semibold text-r21-gold">{c.guarantee.sub}</p>
            </div>
          </Reveal>
        </Section>

        {/* 11 · Fee (+ the quieter ₹499 card below it) */}
        <Section id="r21-fee" tone="ivory" labelledBy="r21-fee-title">
          <Reveal>
            <div className="mx-auto max-w-[680px] overflow-hidden rounded-[2rem] border border-r21-gold/40 bg-white shadow-[0_30px_80px_-30px_rgba(27,31,74,0.45)]">
              <div className="bg-r21-night px-6 py-8 text-center text-r21-cream sm:px-10">
                <h2 id="r21-fee-title" className="sr-only">
                  {c.fee.amount} {c.fee.line}
                </h2>
                <p aria-hidden="true" className="r21-h text-[58px] leading-none text-r21-gold sm:text-[72px]">
                  {c.fee.amount}
                </p>
                <p aria-hidden="true" className="r21-h mt-3 text-[20px] sm:text-[24px]">
                  {c.fee.line}
                </p>
              </div>
              <div className="space-y-7 p-6 sm:p-10">
                <div>
                  <p className="mb-4 text-[14px] font-semibold uppercase tracking-wider text-r21-muted">{c.fee.includedLabel}</p>
                  <CheckList items={c.get.items} />
                </div>
                <div className="rounded-2xl border border-r21-gold/60 bg-r21-gold/15 p-5">
                  <div className="flex items-start gap-3.5">
                    <Gift className="mt-1 h-6 w-6 flex-none text-r21-night" aria-hidden="true" />
                    <div>
                      <h3 className="r21-h text-[19px] sm:text-[21px]">{c.fee.friendTitle}</h3>
                      <p className="mt-1.5 text-r21-muted">{c.fee.friendText}</p>
                    </div>
                  </div>
                  <OutlineButton href={friendHref} icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} className="mt-4 w-full sm:w-auto">
                    {c.fee.friendButton}
                  </OutlineButton>
                </div>
                <GoldButton href={book} trackCheckout className="w-full !text-[18px]">
                  {c.fee.cta}
                </GoldButton>
                <Disclaimer tone="light" text={disclaimer} />
              </div>
            </div>
          </Reveal>

          {/* ₹499: deliberately small and quiet */}
          <Reveal>
            <div className="mx-auto mt-8 max-w-[680px] rounded-2xl border border-dashed border-r21-night/25 bg-r21-sand/70 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
              <div>
                <h3 className="text-[17px] font-semibold leading-snug">{c.starter.title}</h3>
                <p className="mt-1 text-[15.5px] text-r21-muted">{c.starter.text}</p>
              </div>
              <OutlineButton href={OVERTHINKING_499_LINK} className="mt-4 w-full flex-none sm:mt-0 sm:w-auto">
                {c.starter.cta}
              </OutlineButton>
            </div>
          </Reveal>
        </Section>

        {/* 13 · FAQ */}
        <Section tone="sand" labelledBy="r21-faq">
          <Reveal className="mb-8 text-center">
            <H2 id="r21-faq">{c.faq.title}</H2>
          </Reveal>
          <Reveal>
            <Faq items={c.faq.items} />
          </Reveal>
        </Section>

        {/* 14 · Final CTA */}
        <Section id="r21-final" tone="night" labelledBy="r21-final-title" className="overflow-hidden text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,163,61,0.2),transparent_60%),radial-gradient(ellipse_at_80%_100%,rgba(200,87,122,0.14),transparent_55%)]" />
          <Reveal className="relative mx-auto max-w-[760px]">
            <h2 id="r21-final-title" className="r21-h text-[30px] sm:text-[44px]">
              {c.final.title}
            </h2>
            <p className="mt-5 text-[19px] text-r21-cream-dim">{c.final.line}</p>
            <p className="mt-1 text-[19px] font-semibold text-r21-gold">{c.final.guarantee}</p>
            <GoldButton href={book} trackCheckout className="mt-8 w-full sm:w-auto sm:min-w-[340px] !text-[18px]">
              {c.final.cta}
            </GoldButton>
            <div className="mt-8">
              <Disclaimer tone="dark" text={disclaimer} />
            </div>
          </Reveal>
        </Section>
      </main>

      {/* Minimal footer */}
      <footer id="r21-footer" className="bg-r21-deep px-5 pb-10 pt-10 text-r21-cream-dim sm:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.08em] text-r21-cream">
            <LivingBrainLogo size={26} decorative={false} animated={false} colorMode="light" />
            <span>MIND UR MIND</span>
          </div>
          <a
            href={whatsappHref(WHATSAPP_GENERAL_MESSAGE[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-r21-gold/60 px-5 text-[15px] font-semibold text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            +91 91739 43555
          </a>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[14.5px]">
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">
              {c.legal.privacy}
            </Link>
            <Link href="/refund-policy" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">
              {c.legal.refund}
            </Link>
            <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-r21-cream">
              {c.legal.terms}
            </Link>
          </nav>
        </div>
        <p className="mt-6 text-center text-[13.5px] md:text-left">{c.legal.copyright}</p>
      </footer>

      <StickyBar label={c.ui.stickyLabel} button={c.ui.stickyButton} href={book} />
    </div>
  )
}
