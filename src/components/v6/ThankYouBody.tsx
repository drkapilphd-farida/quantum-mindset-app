"use client";

import { useSearchParams } from "next/navigation";
import { settings } from "@/content/settings";
import { fill, type Lang } from "@/content/copy/global";
import { THANK_YOU, THANK_YOU_PROGRAMS, type ThankYouProgram } from "@/content/copy/thankYou";
import { reviewAlt, telepathyReviews } from "@/content/reviews";
import { inr, waLink } from "@/components/v4/links";
import { PurchaseEvent } from "@/components/v4/PixelEvents";
import { VideoCard } from "@/components/v4/VideoCard";
import { Btn, H2, Section } from "./ui";

// /thank-you?program= (v7): one version per program — heading, dates, the
// program's .ics, its refund rule and its Purchase value. No program (or
// "lab") = the Intuition Lab.

const CLIP_IDS = ["6ug_qgbx47w", "zAqVF7Z37DI", "AQP2r2GNuME"] as const;
const PROGRAMS: readonly ThankYouProgram[] = ["lab", "r21-week1", "r21-two", "r21-full", "mumbai"];

export function programOf(value: string | null): ThankYouProgram {
  return PROGRAMS.find((p) => p === value) ?? "lab";
}

function purchaseOf(program: ThankYouProgram): { value: number; name: string } {
  const t = settings.retreat21.tiers;
  switch (program) {
    case "r21-week1":
      return { value: t.week1.price, name: "21-day Retreat — Week 1" };
    case "r21-two":
      return { value: t.twoWeeks.price, name: "21-day Retreat — Two weeks" };
    case "r21-full":
      return { value: t.full.price, name: "21-day Retreat — Full 21 days" };
    case "mumbai":
      return { value: settings.mumbai.deposit, name: "Mumbai workshop — seat" };
    default:
      return { value: 999, name: "Intuition Lab" };
  }
}

export function ThankYouBody({ lang, program, track }: { lang: Lang; program: ThankYouProgram; track: boolean }): React.JSX.Element {
  const wa = waLink(lang, "thankYou");
  const purchase = purchaseOf(program);
  const isRetreat = program.startsWith("r21-");
  const R = THANK_YOU_PROGRAMS.retreat;
  const M = THANK_YOU_PROGRAMS.mumbai;

  let h1: string = THANK_YOU.h1[lang];
  let lines: string[] = [fill(THANK_YOU.batch[lang], { date: settings.lab.dates[lang] }), THANK_YOU.zoom[lang]];
  let ics: { href: string; label: string } = { href: "/thank-you/calendar.ics", label: THANK_YOU.calendar[lang] };
  let refund: string = THANK_YOU.refund[lang];
  if (isRetreat) {
    const plan = R.plans[program as keyof typeof R.plans][lang];
    h1 = R.h1[lang];
    lines = [fill(R.batch[lang], { plan, dates: settings.retreat21.dates[lang] }), R.zoom[lang]];
    ics = { href: "/thank-you/retreat.ics", label: R.calendar[lang] };
    refund = R.refund[lang];
  } else if (program === "mumbai") {
    h1 = M.h1[lang];
    lines = [fill(M.batch[lang], { dates: settings.mumbai.dates[lang], time: settings.mumbai.time[lang] }), M.venue[lang], fill(M.balance[lang], { balance: inr(settings.mumbai.fee - settings.mumbai.deposit) })];
    ics = { href: "/thank-you/mumbai.ics", label: M.calendar[lang] };
    refund = M.refund[lang];
  }

  return (
    <div data-thank-you={program}>
      {track && <PurchaseEvent value={purchase.value} contentName={purchase.name} />}
      <section className="warm-dark hero-vivid border-b border-line px-4 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-content">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[28px] font-extrabold text-[#1B1508]" aria-hidden="true">
            ✓
          </span>
          <h1 className="mt-5 text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[48px]">{h1}</h1>
          <p className="mt-4 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]">{lines[0]}</p>
          {lines.slice(1).map((line) => (
            <p key={line} className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-dim">
              {line}
            </p>
          ))}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href={wa} external>
              {THANK_YOU.batchList[lang]}
            </Btn>
            <Btn href={ics.href} look="ghostDark">
              {ics.label}
            </Btn>
          </div>
        </div>
      </section>
      <Section band="panel">
        <h2 className={H2}>{THANK_YOU.clips[lang]}</h2>
        <div className="mt-8 grid max-w-[860px] grid-cols-2 gap-3 md:grid-cols-3">
          {CLIP_IDS.map((id) => telepathyReviews.find((r) => r.id === id)).map((r) =>
            r === undefined ? null : <VideoCard key={r.id} id={r.id} vertical={r.kind === "short"} alt={reviewAlt(r)} lang={lang} sizes="(min-width: 768px) 280px, 45vw" />,
          )}
        </div>
      </Section>
      <Section>
        {program !== "mumbai" && <p className="max-w-2xl text-[17px] leading-relaxed">{THANK_YOU.prepare[lang]}</p>}
        <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-[15.5px] font-semibold text-ink underline decoration-gold/60 underline-offset-4" data-refund-line>
          {refund}
        </a>
      </Section>
    </div>
  );
}

/** Reads ?program= in the browser (the page itself is pre-built). */
export function ThankYouByProgram({ lang }: { lang: Lang }): React.JSX.Element {
  const program = programOf(useSearchParams().get("program"));
  return <ThankYouBody lang={lang} program={program} track />;
}
