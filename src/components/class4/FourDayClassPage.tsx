import Link from 'next/link'
import { Check, MessageCircle, Phone } from 'lucide-react'
import { LivingBrainLogo } from '@/components/brand/LivingBrainLogo'
import { whatsappHref } from '@/config/retreat21'
import { DR_KAPIL_CALL, fourDay, fourDayHref, fourDayWaMessage, type FourDayCopy } from '@/content/fourDayClass'
import { fourDayEn } from '@/content/fourDayClassEn'
import { batchLabelEn, batchLabelHi, nextBatch } from '@/lib/fourDayBatch'
import { buildClassEventSchema } from '@/lib/seo/eventSchema'
import { H2, Reveal, Section } from '@/components/retreat21/ui'
import { BrainGraph } from './BrainGraph'
import { ClassStickyBar } from './ClassStickyBar'
import { AboutSection, ClassHero, FaqSection, NightsSection, PainSection, ReviewsSection } from './sections'
import { CtaBlock } from './CtaBlock'
import { LanguageOverride } from '@/context/LanguageContext'
import SeatSheet from '@/features/site-leads/client/SeatSheet'
import { ClassVisit } from './ClassVisit'

// /4-day-class: the 4-day live workshop, in Hindi (and English at /4-day-class/en), one purpose (a seat: every button opens the name + WhatsApp form).
// Order: hero (with photo) → 3 reviews → pain → brain graph → 4 nights → "not a demo" box → about →
// 3 more reviews → fee (and "speak to Dr. Kapil") → FAQ → closing.
// Same look as /21-day-retreat. No site menu and no program links: the header is
// the logo + WhatsApp, the footer only has contact and the legal pages.
export default function FourDayClassPage({ lang = 'hi' }: { lang?: 'en' | 'hi' }): React.JSX.Element {
  const c: FourDayCopy = lang === 'en' ? fourDayEn : fourDay
  const wa = whatsappHref(fourDayWaMessage(lang))
  const batch = (lang === 'en' ? batchLabelEn : batchLabelHi)(nextBatch(new Date()))
  const eventSchema = buildClassEventSchema(nextBatch(new Date()), lang)

  return (
    <LanguageOverride lang={lang}>
    <div lang={lang} className="r21 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: eventSchema }} />
      <a href="#c4-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-r21-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-r21-deep">
        {c.ui.skip}
      </a>

      <header className="relative z-30 border-b border-white/10 bg-r21-deep">
        <div className="px-5 sm:px-8">
          <div className="mx-auto flex h-[52px] max-w-[1120px] items-center justify-between gap-3 sm:h-[60px]">
            <div className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.08em] text-r21-cream">
              <LivingBrainLogo size={28} decorative={false} animated={false} colorMode="light" />
              <span>MIND UR MIND</span>
            </div>
            <div className="flex items-center gap-3">
              <nav aria-label="Language / भाषा" className="flex items-center rounded-full border border-white/20 p-0.5 text-[14px]">
                {(['en', 'hi'] as const).map((l) => (
                  <Link
                    key={l}
                    href={fourDayHref(l)}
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
              <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={c.ui.whatsappLabel} className="flex h-10 w-10 items-center justify-center rounded-full border border-r21-gold/60 text-r21-gold transition-colors hover:bg-r21-gold hover:text-r21-deep">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="c4-main">
        <ClassHero c={c} lang={lang} h1={c.hero.h1} batchInitial={batch} ctaHref={wa} seat />

        <ReviewsSection c={c} id="c4-reviews" title={c.reviews.title} videos={c.reviews.first} />

        <PainSection c={c} />

        {/* Graph */}
        <Section tone="sand" labelledBy="c4-graph">
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2 id="c4-graph">{c.graph.title}</H2>
            <p className="r21-body mt-3 text-[18px] font-semibold">{c.graph.lead}</p>
          </Reveal>
          <Reveal className="mt-8">
            <BrainGraph g={c.graph} />
          </Reveal>
          <Reveal className="mt-10">
            <CtaBlock href={wa} label={c.hero.cta} seat />
          </Reveal>
        </Section>

        <NightsSection c={c}>
          <Reveal className="mt-10">
            <CtaBlock href={wa} label={c.hero.cta} seat />
          </Reveal>
        </NightsSection>

        {/* Not a demo: the whole workshop */}
        <Section tone="sand" labelledBy="c4-whole">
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
              <p className="r21-h mt-6 rounded-2xl bg-r21-night px-5 py-4 text-center text-[19px] text-r21-cream sm:text-[21px]">{c.whole.doing}</p>
            </div>
          </Reveal>
        </Section>

        <AboutSection c={c} />

        <ReviewsSection c={c} id="c4-reviews-more" title={c.reviews.titleMore} videos={c.reviews.second}>
          <Reveal className="mt-10">
            <CtaBlock href={wa} label={c.hero.cta} tone="dark" seat />
          </Reveal>
        </ReviewsSection>

        {/* Fee */}
        <Section id="r21-fee" tone="ivory" labelledBy="c4-fee" className="text-center">
          <Reveal className="mx-auto max-w-2xl">
            <H2 id="c4-fee">{c.fee.title}</H2>
            <p className="r21-h mt-3 text-[46px] leading-none text-r21-night sm:text-[56px]" data-price>{c.fee.price}</p>
            <p className="r21-body mt-4 text-[19px] font-medium">{c.fee.text}</p>
            <CtaBlock href={wa} label={c.hero.cta} seat className="mt-7" />
          </Reveal>
          <Reveal className="mx-auto mt-10 max-w-xl">
            <div className="rounded-3xl border border-r21-night/10 bg-white p-6 shadow-sm sm:p-8" data-fee-help>
              <h3 className="r21-h text-[21px] sm:text-[24px]">{c.fee.helpTitle}</h3>
              <p className="r21-body mt-3">{c.fee.helpText}</p>
              <a href={DR_KAPIL_CALL.href} className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-2 border-r21-night/70 px-6 text-[16.5px] font-semibold text-r21-night transition-colors hover:bg-r21-night hover:text-r21-cream sm:w-auto">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {c.fee.helpCta}
              </a>
              <p className="mt-2 text-[15px] text-r21-muted">{DR_KAPIL_CALL.label}</p>
            </div>
          </Reveal>
        </Section>

        <FaqSection c={c} />

        {/* Final */}
        <Section id="r21-final" tone="night" labelledBy="c4-final" className="overflow-hidden text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,163,61,0.2),transparent_60%),radial-gradient(ellipse_at_80%_100%,rgba(200,87,122,0.14),transparent_55%)]" />
          <Reveal className="relative mx-auto max-w-[760px]">
            <h2 id="c4-final" className="r21-h text-[28px] sm:text-[40px]">{c.final.title}</h2>
            <CtaBlock href={wa} label={c.final.cta} tone="dark" seat className="mt-8" />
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

      <ClassStickyBar label={c.ui.stickyLabel} button={c.ui.stickyButton} href={wa} seat />
      <SeatSheet />
      <ClassVisit lang={lang} />
    </div>
    </LanguageOverride>
  )
}
