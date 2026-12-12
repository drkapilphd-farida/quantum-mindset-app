"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Check, Clock } from "lucide-react";
import { PAGE_VIDEOS } from "@/config/site.config";
import { PageVideo } from "@/components/video/PageVideo";
import { useLanguage } from "@/context/LanguageContext";
import { retreat21Href } from "@/config/navigation";
import { retreat21 } from "@/content/retreat21";

// 1. Hero (Dec 2026): the 21-Day Online Retreat is the main program. Headline,
// date line, three trust points and one button to /21-day-retreat. Wording
// comes from src/content/retreat21.ts so it never drifts from that page. The
// page's only <h1>. The intro video stays: under the text on phones, beside it
// on desktop.
/** Owner (Nov 2026): the homepage caption, the same in both languages. */
const HERO_VIDEO_CAPTION = "डॉ. कपिल से मिलिए · Meet Dr. Kapil";

export default function HomeHero(): React.JSX.Element {
  const { lang } = useLanguage();
  const c = retreat21[lang];

  return (
    <section id="top" className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16" data-home-hero>
      <div className="relative mx-auto grid max-w-content grid-cols-1 items-center gap-y-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-x-14">
        <div>
          <h1 className="text-balance text-[34px] font-extrabold leading-[1.15] tracking-tight sm:text-[50px]" data-home-h1>
            {c.hero.h1}
          </h1>
          <div className="mt-6 flex flex-wrap gap-2.5" data-home-dateline>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-2 text-[15px] font-semibold">
              <Calendar className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
              {c.hero.from}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 px-4 py-2 text-[15px] font-semibold">
              <Clock className="h-[18px] w-[18px] text-gold" aria-hidden="true" />
              {c.hero.time}
            </span>
          </div>
          <ul className="mt-6 max-w-xl space-y-2.5 text-[16.5px] sm:text-[18px]" data-home-trust>
            {c.hero.trust.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-[6px] flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gold text-[#1B1508]">
                  <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link
            href={retreat21Href(lang)}
            className="group mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-[17px] font-semibold text-[#1B1508] transition-colors hover:bg-gold-dim sm:w-auto"
            data-home-retreat-cta
          >
            {c.ui.homeHeroCta}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
        <PageVideo video={PAGE_VIDEOS.intro} lang={lang} tone="dark" priority caption={HERO_VIDEO_CAPTION} className="lg:!max-w-[280px]" />
      </div>
    </section>
  );
}
