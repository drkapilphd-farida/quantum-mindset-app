"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Check, Clock, Video } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BatchLabel } from "@/components/class4/BatchLabel";
import { batchLabelEn, batchLabelHi, nextBatch } from "@/lib/fourDayBatch";
import { FOUR_DAY_PATH } from "@/content/fourDayClass";

// 0. The 4-night live class: first thing on the home page (Dec 2026). One
// headline, the next batch, one button to /4-day-class. The page's only <h1>;
// the retreat hero below it is an <h2>.
const COPY = {
  en: {
    h1: "From overthinking to calm: 4 live nights. Pay As You Wish.",
    live: "LIVE on Zoom",
    next: "Next batch",
    time: "8–10 PM",
    trust: "10,000+ people since 2014 · 300+ video reviews",
    cta: "Reserve my seat",
    small: "Pay As You Wish: after the class, whatever feels right.",
  },
  hi: {
    h1: "Overthinking से शांति तक: 4 Live रातें। Pay As You Wish.",
    live: "LIVE on Zoom",
    next: "अगला batch",
    time: "रात 8–10",
    trust: "2014 से 10,000+ लोग · 300+ video reviews",
    cta: "मेरी जगह रखें",
    small: "Pay As You Wish: क्लास के बाद, जितना मन कहे।",
  },
} as const;

export default function HomeFourDayHero(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const batch = nextBatch(new Date());
  const initial = lang === "en" ? batchLabelEn(batch) : batchLabelHi(batch);

  return (
    <section className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16" aria-labelledby="home-four-day" data-home-four-day>
      <div className="relative mx-auto max-w-content text-center">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-2 text-[15px] font-semibold">
            <Video className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
            {c.live}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-2 text-[15px] font-semibold">
            <Calendar className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
            {c.next}: <BatchLabel initial={initial} lang={lang} />
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-2 text-[15px] font-semibold">
            <Clock className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
            {c.time}
          </span>
        </div>
        <h1 id="home-four-day" className="mx-auto mt-6 max-w-3xl text-balance text-[34px] font-extrabold leading-[1.15] tracking-tight sm:text-[50px]" data-home-h1>
          {c.h1}
        </h1>
        <p className="mx-auto mt-5 flex max-w-xl items-start justify-center gap-2 text-left text-[16.5px] font-semibold sm:text-[18px]">
          <Check className="mt-[5px] h-4 w-4 flex-none text-gold" strokeWidth={3} aria-hidden="true" />
          <span>{c.trust}</span>
        </p>
        <div className="mt-7">
          <Link
            href={FOUR_DAY_PATH}
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-[17px] font-semibold text-[#1B1508] transition-colors hover:bg-gold-dim sm:w-auto"
            data-home-four-day-cta
          >
            {c.cta}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <p className="mt-3 text-[15.5px] opacity-90">{c.small}</p>
        </div>
      </div>
    </section>
  );
}
