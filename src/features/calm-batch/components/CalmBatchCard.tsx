"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { retreat21 } from "@/content/retreat21";
import { retreat21Href } from "@/config/navigation";
import { CALM_COPY } from "../copy";
import type { Lang } from "../batch";

// "Prefer learning in a group?" card: hub (above the plans), the stress page
// (after "What you get") and the overthinking course page. It promotes the
// 14-Day Online Retreat with the same wording as /14-day-retreat
// (src/content/retreat21.ts).

/** lang: the page's language; omitted on pages that follow the site language (e.g. the overthinking course). */
export function CalmBatchCard({ lang: pageLang, className = "" }: { lang?: Lang; className?: string }): React.JSX.Element {
  const siteLang = useLanguage().lang;
  const lang = pageLang ?? siteLang;
  const c = CALM_COPY.card;
  const r = retreat21[lang];
  const detail = `${r.hero.from} · ${r.hero.time} · ${r.ui.stickyLabel}`;
  return (
    <div className={`flex flex-col gap-4 rounded-[14px] border-2 border-[#F2A93B] bg-[#FFF8EC] p-5 text-[#0E1B2C] sm:flex-row sm:items-center sm:justify-between sm:p-6 ${className}`} data-calm-card>
      <div className="min-w-0">
        <p className="text-[15px] font-semibold text-[#4A5568]">{c.lead[lang]}</p>
        <p className="mt-0.5 text-[19px] font-extrabold leading-snug sm:text-[21px]">{c.name[lang]}</p>
        <p className="mt-1 text-[15px] text-[#33415C]">{detail}</p>
      </div>
      <Link href={retreat21Href(lang)} className="inline-flex min-h-12 flex-none items-center justify-center rounded-[10px] bg-[#F2A93B] px-6 py-3 text-[16px] font-extrabold text-[#0E1B2C] hover:bg-[#E39A2A]" data-calm-card-link>
        {c.button[lang]} →
      </Link>
    </div>
  );
}
