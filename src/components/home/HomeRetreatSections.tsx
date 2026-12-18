"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { retreat21Href } from "@/config/navigation";
import { retreat21 } from "@/content/retreat21";
import { PARTICIPANT_VIDEOS } from "@/config/retreat21";
import { homeRetreat } from "@/content/homeRetreat";
import { reviewVideo } from "@/features/programs/reviewVideos";
import { VideoRail, type RailVideo } from "../retreat21/VideoRail";

// Home page sections around the 21-Day Online Retreat (Dec 2026). Wording lives
// in src/content/homeRetreat.ts. The site's own section look, with the retreat
// page's teal / gold / rose accents on the three transformation cards.

const SECTION = "border-b border-line px-4 py-16 sm:px-8 sm:py-20";
const H2 = "text-[26px] font-extrabold leading-tight sm:text-[34px]";
const GOLD = "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-[17px] font-semibold text-[#1B1508] transition-colors hover:bg-gold-dim";
const ACCENT = { teal: "border-t-r21-teal", gold: "border-t-r21-gold", rose: "border-t-r21-rose" } as const;

// 2. Problems
export function HomeProblems(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = homeRetreat.problems;
  return (
    <section className={`${SECTION} band-blue`} aria-labelledby="home-problems" data-home-problems>
      <div className="mx-auto max-w-3xl">
        <h2 id="home-problems" className={H2}>{c.title[lang]}</h2>
        <ul className="mt-8 space-y-3">
          {c.items.map((item) => (
            <li key={item.en} className="flex items-start gap-3 rounded-xl border border-line-strong bg-white px-5 py-4 text-[17px] leading-relaxed">
              <span className="mt-[9px] h-2.5 w-2.5 flex-none rounded-full bg-gold" aria-hidden="true" />
              <span>{item[lang]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 3. 21 days, three transformations
export function HomeTransformations(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = homeRetreat.transformations;
  const base = retreat21Href(lang);
  return (
    <section className={SECTION} aria-labelledby="home-transform" data-home-transformations>
      <div className="mx-auto max-w-content">
        <h2 id="home-transform" className={H2}>{c.title[lang]}</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {c.cards.map((card) => (
            <article key={card.id} className={`flex h-full flex-col rounded-xl border border-line-strong border-t-[6px] bg-white p-6 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)] sm:p-7 ${ACCENT[card.accent]}`} data-home-transform={card.id}>
              <h3 className="text-[22px] font-extrabold leading-snug">{card.title[lang]}</h3>
              <p className="mt-3 text-[16.5px] leading-relaxed text-ink-dim">{card.topics[lang]}</p>
              <p className="mt-3 text-[16.5px] leading-relaxed">
                <strong className="font-extrabold">{card.getLabel[lang]}</strong> {card.get[lang]}
              </p>
              <Link href={`${base}${card.anchor}`} className="mt-5 inline-flex min-h-11 items-center text-[15.5px] font-semibold text-ink underline decoration-gold/60 underline-offset-4 lg:mt-auto lg:pt-5">
                {c.link[lang]}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href={base} className={`${GOLD} w-full sm:w-auto`} data-home-book>
            {c.cta[lang]}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// 4. Why 21 days?
export function HomeWhy21(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = homeRetreat.why21;
  return (
    <section className={`${SECTION} bg-panel`} aria-labelledby="home-why21" data-home-why21>
      <div className="mx-auto max-w-3xl">
        <h2 id="home-why21" className={H2}>{c.title[lang]}</h2>
        <ul className="mt-6 space-y-4 text-[17px] leading-relaxed">
          {c.points.map((point) => (
            <li key={point.en} className="flex items-start gap-3">
              <span className="mt-0.5 font-bold text-gold" aria-hidden="true">✓</span>
              {point[lang]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 5. Reviews: the retreat page's participant videos + 3 Personal Sessions reviews.
export function HomeParticipants(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = homeRetreat.reviews;
  const r = retreat21[lang];
  const participants: RailVideo[] = PARTICIPANT_VIDEOS.map((v, i) => ({ ...v, title: r.participants.items[i] ?? "" }));
  const sessions: RailVideo[] = c.sessionIds.map((id) => {
    const video = reviewVideo(id);
    return { id, short: video.type === "S", title: video.caption[lang] };
  });
  return (
    <section id="proof" className="border-b border-line bg-r21-night px-5 py-16 text-r21-cream sm:px-8 sm:py-20" aria-labelledby="home-participants" data-home-participants>
      <div className="mx-auto max-w-content">
        <h2 id="home-participants" className={`${H2} text-center`}>{c.title[lang]}</h2>
        <VideoRail videos={[...participants, ...sessions]} playLabel={r.ui.reviewVideoPlay} />
        <div className="mt-6 text-center">
          <Link href="/reviews" className="inline-flex min-h-11 items-center text-[15.5px] font-semibold text-r21-cream underline decoration-r21-gold/70 underline-offset-4">
            {c.more[lang]}
          </Link>
        </div>
      </div>
    </section>
  );
}

// 7. More ways to join — small cards, lighter than the retreat.
export function HomeMoreWays(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = homeRetreat.more;
  const hiQ = (href: string): string => (lang === "hi" ? `${href}?lang=hi` : href);
  return (
    <section className="border-b border-line px-4 py-12 sm:px-8 sm:py-14" aria-labelledby="home-more" data-home-more>
      <div className="mx-auto max-w-content">
        <h2 id="home-more" className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-ink-faint">{c.title[lang]}</h2>
        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((item) => (
            <li key={item.id}>
              <Link href={hiQ(item.href)} className="group flex h-full items-center justify-between gap-3 rounded-sm border border-line-strong bg-void px-5 py-4 transition-colors hover:border-teal/50 hover:bg-panel" data-home-more-item={item.id}>
                <span>
                  <span className="block text-[16px] font-extrabold text-ink">{item.title[lang]}</span>
                  {item.line !== null && <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-dim">{item.line[lang]}</span>}
                </span>
                <span className="flex-none text-teal transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 9. Final CTA — one big gold button.
export function HomeFinalRetreatCta(): React.JSX.Element {
  const { lang } = useLanguage();
  return (
    <section className="hero-vivid px-4 py-16 text-center text-white sm:px-8 sm:py-20" data-home-final-cta>
      <div className="mx-auto flex max-w-2xl justify-center">
        <Link href={retreat21Href(lang)} className={`${GOLD} w-full px-10 py-5 text-[19px] sm:w-auto`}>
          {homeRetreat.finalCta[lang]}
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
