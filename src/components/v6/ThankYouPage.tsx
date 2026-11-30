import { settings } from "@/content/settings";
import { fill, type Lang } from "@/content/copy/global";
import { THANK_YOU } from "@/content/copy/thankYou";
import { reviewAlt, telepathyReviews } from "@/content/reviews";
import { waLink } from "@/components/v4/links";
import { LabPurchaseEvent } from "@/components/v4/PixelEvents";
import { VideoCard } from "@/components/v4/VideoCard";
import { Shell6 } from "./Shell";
import { Btn, H2, Section } from "./ui";

// /thank-you (noindex) — COPY_v4 "पेज 6" in the old design. Razorpay's
// Payment Page returns here; the browser Purchase (999 INR) fires here,
// with event_id = the Razorpay payment id.

const CLIP_IDS = ["6ug_qgbx47w", "zAqVF7Z37DI", "AQP2r2GNuME"] as const;

export function ThankYouPage6({ lang }: { lang: Lang }): React.JSX.Element {
  const wa = waLink(lang, "thankYou");
  return (
    <Shell6 lang={lang} path="/thank-you" page="thank-you" cta={{ label: lang === "hi" ? "WhatsApp" : "WhatsApp", href: wa, external: true }} sticky={null}>
      <LabPurchaseEvent value={999} />
      <section className="warm-dark hero-vivid border-b border-line px-4 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-content">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[28px] font-extrabold text-[#1B1508]" aria-hidden="true">
            ✓
          </span>
          <h1 className="mt-5 text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[48px]">{THANK_YOU.h1[lang]}</h1>
          <p className="mt-4 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]">{fill(THANK_YOU.batch[lang], { date: settings.lab.dates[lang] })}</p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-dim">{THANK_YOU.zoom[lang]}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Btn href={wa} external>
              {THANK_YOU.batchList[lang]}
            </Btn>
            <Btn href="/thank-you/calendar.ics" look="ghostDark">
              {THANK_YOU.calendar[lang]}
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
        <p className="max-w-2xl text-[17px] leading-relaxed">{THANK_YOU.prepare[lang]}</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-[15.5px] font-semibold text-ink underline decoration-gold/60 underline-offset-4">
          {THANK_YOU.refund[lang]}
        </a>
      </Section>
    </Shell6>
  );
}
