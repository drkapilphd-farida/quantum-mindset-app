import { Brain, Compass, Moon, Sparkles, Sun, Users, type LucideIcon } from "lucide-react";
import { settings } from "@/content/settings";
import { fill, type Bi, type Lang } from "@/content/copy/global";
import { RETREAT } from "@/content/copy/retreat";
import { faqItems, type FaqItem } from "@/content/copy/faq";
import { inr, payLink, waLink } from "@/components/v4/links";
import { Eyebrow } from "@/components/ui";
import { Tilt } from "@/components/fx/Tilt";
import { Shell6 } from "./Shell";
import { Photo6 } from "./Photo";
import type { PhotoCode } from "@/content/workshopPhotos";
import { Guide6 } from "./Guide";
import { Faq6 } from "./blocks";
import { Btn, CARD, H2, Section } from "./ui";
import { VideoCard } from "@/components/v4/VideoCard";
import { RETREAT_VIDEO_REVIEWS } from "@/config/retreatVideoReviews";
import { reviewVideo } from "@/features/programs/reviewVideos";

// v7: real photos from the 27 Nov page's gallery (its AI images and EEG pictures are not used).
// COPY_v8 photos: week cards and the strip under the video stories.
const WEEK_PHOTOS: readonly PhotoCode[] = ["045", "052", "072"];
const STORY_PHOTOS: readonly PhotoCode[] = ["101", "040", "044"];

// /online-retreat — the 21-Day Online Retreat (PROMPT_v5 §3, content from
// COPY_v4 "पेज 3") in the old site's design. Three tiers in separate seat
// pools (10 / 10 / 20, settings.retreat21.tiers); a tier with no seats left
// shows "Full" and cannot be bought.

type TierKey = keyof typeof settings.retreat21.tiers;
const BENEFIT_ICONS: Record<string, LucideIcon> = { brain: Brain, moon: Moon, sparkles: Sparkles, compass: Compass, sun: Sun, users: Users };
const WEEK_COLORS = [
  { top: "border-t-[#2b57e8]", text: "text-[#2b57e8]", dot: "bg-[#2b57e8]" },
  { top: "border-t-[#11a197]", text: "text-[#0b7a74]", dot: "bg-[#11a197]" },
  { top: "border-t-[#7c3aed]", text: "text-[#6d28d9]", dot: "bg-[#7c3aed]" },
] as const;
const SEGMENT_COLORS = ["bg-[#2b57e8]", "bg-[#11a197]", "bg-[#f2a33a]", "bg-[#7c3aed]"] as const;

const isFull = (tier: TierKey): boolean => settings.retreat21.tiers[tier].left <= 0;

function TierButton({ tier, label, lang, look = "gold" }: { tier: TierKey; label: string; lang: Lang; look?: "gold" | "ghost" }): React.JSX.Element {
  if (isFull(tier)) {
    return (
      <span aria-disabled="true" className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-sm bg-line-strong px-6 py-3 text-[15.5px] font-semibold text-ink-faint" data-tier-full={tier}>
        {RETREAT.tiers.fullLabel[lang]}
      </span>
    );
  }
  const pay = payLink(tier, lang, "retreat");
  return (
    <Btn href={pay.href} external={pay.external} look={look} className="sm:w-full">
      {label}
    </Btn>
  );
}

/** "Week 1 · The noise — overthinking · stress · …" → the theme and its 4 bullets. */
function splitWeek(text: string): { theme: string; bullets: string[] } {
  const [theme = "", rest = ""] = text.split(" — ");
  return { theme, bullets: rest.replace(/[.।]\s*$/, "").split(" · ") };
}

/** "How a two-hour evening runs: 40 minutes understanding · … · 10 minutes next step. Camera optional." */
function splitEvening(text: string): { lead: string; segments: { minutes: number; label: string }[]; tail: string } {
  const [lead = "", rest = ""] = text.split(": ");
  const parts = rest.split(" · ");
  const last = parts.pop() ?? "";
  const [lastSegment = "", ...tailParts] = last.split(/(?<=[.।])\s/);
  const segments = [...parts, lastSegment.replace(/[.।]$/, "")].map((part) => ({ minutes: Number.parseInt(part, 10) || 0, label: part }));
  return { lead, segments, tail: tailParts.join(" ") };
}

export function RetreatPage6({ lang }: { lang: Lang }): React.JSX.Element {
  const r = settings.retreat21;
  const date = r.dates[lang];
  const seatsLeft = r.tiers.week1.left + r.tiers.twoWeeks.left + r.tiers.full.left;
  const fullPrice = inr(r.tiers.full.price);
  const fullPay = payLink("full", lang, "retreat");
  const wa = waLink(lang, "retreat");
  const evening = splitEvening(RETREAT.evening[lang]);
  const totalMinutes = evening.segments.reduce((sum, s) => sum + s.minutes, 0) || 1;

  const faq: FaqItem[] = RETREAT.faq.order.map((key) => {
    if (key === "miss" || key === "week3safe") return { id: "late", q: RETREAT.faq[key].q, a: RETREAT.faq[key].a } satisfies FaqItem;
    const [item] = faqItems([key]);
    if (item === undefined) throw new Error(`FAQ ${key} missing`);
    return item;
  });

  const tierCard = (key: TierKey, copy: { title: Bi; items: readonly Bi[] }, badge?: Bi): React.JSX.Element => {
    const t = r.tiers[key];
    const title = fill(copy.title[lang], { price: inr(t.price) });
    const highlight = key === "full";
    return (
      <Tilt key={key} className="h-full rounded-xl" max={highlight ? 5 : 4}>
        <article className={`${CARD} ${highlight ? "border-2 border-gold/70 border-t-[6px] border-t-[#f2a33a]" : "border border-line-strong border-t-[6px] border-t-[#11a197]"}`} data-tier={key}>
          {badge !== undefined && <span className="mb-3 self-start rounded-full bg-gold px-3 py-1 text-[12.5px] font-extrabold uppercase tracking-wide text-[#1B1508]">{badge[lang]}</span>}
          <h3 className="text-[21px] font-extrabold leading-snug">{title}</h3>
          <ul className="mt-4 space-y-2 text-[15.5px]">
            {copy.items.map((item) => (
              <li key={item.en} className="flex items-start gap-2.5">
                <span className="font-bold text-teal" aria-hidden="true">
                  ✓
                </span>
                {fill(item[lang], { seats: t.seats })}
              </li>
            ))}
          </ul>
          <div className="mt-6 lg:mt-auto lg:pt-6">
            <TierButton tier={key} label={title} lang={lang} look={highlight ? "gold" : "ghost"} />
          </div>
        </article>
      </Tilt>
    );
  };

  return (
    <Shell6
      lang={lang}
      path="/online-retreat"
      page="retreat"
      cta={{ label: fill(RETREAT.heroCta[lang], { price: fullPrice }), href: fullPay.href, external: fullPay.external }}
      sticky={isFull("full") ? null : { price: fullPrice, book: { label: fill(RETREAT.final.cta[lang], { price: "" }).replace(/\s*—\s*$/, ""), href: fullPay.href, external: fullPay.external }, whatsapp: { label: "WhatsApp", href: wa } }}
    >
      {/* ① Hero */}
      <section id="top" className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="relative mx-auto grid max-w-content grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
          <div>
            <p className="inline-block rounded-sm border border-[#4fd1c5]/60 bg-[#11a197]/20 px-3 py-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]" data-hero-badge>
              {fill(RETREAT.badge[lang], { dates: date })}
            </p>
            <h1 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[50px]">{RETREAT.h1[lang]}</h1>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-dim sm:text-[18px]">{RETREAT.sub[lang]}</p>
            <p className="mt-3 max-w-xl text-[15px] text-[#a9bcff]">{RETREAT.note[lang]}</p>
            <div className="mt-8 max-w-md">
              <TierButton tier="full" label={fill(RETREAT.heroCta[lang], { price: fullPrice })} lang={lang} />
            </div>
            <p className="mt-4 text-[15px] text-ink-dim" data-hero-line>
              {fill(RETREAT.heroLine[lang], { date, seats: seatsLeft })}
            </p>
          </div>
          <Photo6 code="046" lang={lang} aspect="aspect-[4/5]" position="object-[center_35%]" priority sizes="(min-width: 1024px) 420px, 92vw" className="border border-white/15 lg:self-center" />
        </div>
      </section>

      {/* v7 — Why people join (from the 27 Nov page) */}
      <Section>
        <Eyebrow color="text-teal">{RETREAT.whyJoin.eyebrow[lang]}</Eyebrow>
        <h2 className={`${H2} mt-3`}>{RETREAT.whyJoin.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {RETREAT.whyJoin.cards.map((card) => (
            <li key={card.title.en} className={`${CARD} border border-line-strong border-t-[6px] border-t-[#2b57e8]`}>
              <h3 className="text-[19px] font-extrabold leading-snug text-ink sm:text-[20px]">{card.title[lang]}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink">{card.text[lang]}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* COPY_v8 bridge — the page's pause */}
      <section className="hero-vivid px-4 py-14 text-center text-white sm:px-8 sm:py-16" data-bridge>
        <p className="mx-auto max-w-3xl text-[22px] font-extrabold leading-snug sm:text-[26px]">{RETREAT.bridge[lang]}</p>
      </section>

      {/* What changes in 21 days */}
      <Section band="blue">
        <h2 className={H2}>{RETREAT.benefits.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RETREAT.benefits.cards.map((card) => {
            const IconCmp = BENEFIT_ICONS[card.icon] ?? Sparkles;
            return (
              <li key={card.title.en}>
                <Tilt className="h-full rounded-xl" max={5}>
                  <div className={`${CARD} border-t-[6px] border-t-[#11a197]`}>
                    <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal">
                      <IconCmp className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-[20px] font-extrabold leading-snug">{card.title[lang]}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-ink-dim">{card.text[lang]}</p>
                  </div>
                </Tilt>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ② Three weeks */}
      <Section>
        <ol className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {RETREAT.weeks.map((week, i) => {
            const { theme, bullets } = splitWeek(week.text[lang]);
            const c = WEEK_COLORS[i] ?? WEEK_COLORS[0];
            return (
              <li key={week.label.en} className={`${CARD} border border-line-strong border-t-[6px] ${c.top}`}>
                <Photo6 code={WEEK_PHOTOS[i] ?? "045"} lang={lang} aspect="aspect-[16/10]" position={i === 0 ? "object-[center_30%]" : "object-center"} sizes="(min-width: 1024px) 360px, 88vw" rounded="rounded-sm" className="mb-4" />
                <p className={`font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] ${c.text}`}>{week.label[lang]}</p>
                <h3 className="mt-2 text-[22px] font-extrabold leading-snug">{theme}</h3>
                <ul className="mt-4 space-y-2 text-[15.5px]">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className={`mt-2 h-2 w-2 flex-none rounded-full ${c.dot}`} aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-sm bg-void px-4 py-3 text-[14.5px] leading-relaxed text-ink-dim lg:mt-auto">{week.weekend[lang]}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 max-w-3xl rounded-sm border border-[#7c3aed]/30 bg-[#7c3aed]/5 px-5 py-4 text-[15.5px] leading-relaxed">{RETREAT.week3Note[lang]}</p>
      </Section>

      {/* ③ One evening — timeline bar */}
      <Section band="mint">
        <h2 className="text-[22px] font-extrabold leading-tight sm:text-[28px]">{evening.lead}</h2>
        <div className="mt-6 flex h-14 w-full overflow-hidden rounded-sm" role="list" aria-label={evening.lead}>
          {evening.segments.map((segment, i) => (
            <span key={segment.label} role="listitem" className={`flex items-center justify-center text-[14px] font-extrabold text-white ${SEGMENT_COLORS[i] ?? ""}`} style={{ width: `${(segment.minutes / totalMinutes) * 100}%` }}>
              {segment.minutes}′
            </span>
          ))}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 text-[15px] sm:grid-cols-4">
          {evening.segments.map((segment, i) => (
            <li key={segment.label} className="flex items-center gap-2">
              <span className={`h-3 w-3 flex-none rounded-sm ${SEGMENT_COLORS[i] ?? ""}`} aria-hidden="true" />
              {segment.label}
            </li>
          ))}
        </ul>
        {evening.tail !== "" && <p className="mt-4 text-[15px] text-ink-dim">{evening.tail}</p>}
      </Section>

      {/* ④ Price — three tiers */}
      <Section id="tiers">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {tierCard("week1", RETREAT.tiers.week1)}
          {tierCard("twoWeeks", RETREAT.tiers.twoWeeks)}
          {tierCard("full", RETREAT.tiers.full, RETREAT.tiers.full.badge)}
        </div>
        <p className="mt-8 max-w-3xl rounded-sm border border-teal/40 bg-teal-soft px-5 py-4 text-[16px] font-semibold leading-relaxed" data-upgrade>{RETREAT.upgrade[lang]}</p>
        <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-ink-dim">{RETREAT.clearLine[lang]}</p>
        <p className="mt-3 max-w-3xl rounded-sm border border-gold/50 bg-gold-soft px-5 py-4 text-[16px] font-semibold leading-relaxed">{RETREAT.graduate[lang]}</p>
      </Section>

      {/* ⑤ Why people finish */}
      <Section band="blue">
        <h2 className={H2}>{RETREAT.finish.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RETREAT.finish.points.map((point) => (
            <li key={point.en} className="flex items-start gap-3 rounded-sm border border-line-strong bg-white px-5 py-4 text-[16px]">
              <span className="font-bold text-teal" aria-hidden="true">
                ✓
              </span>
              {point[lang]}
            </li>
          ))}
        </ul>
      </Section>

      {/* v7 — Participant video stories + real retreat photos (from the 27 Nov page) */}
      <Section band="panel" id="stories">
        <h2 className={H2}>{RETREAT.stories.heading[lang]}</h2>
        <p className="mb-8 mt-2 text-[16.5px] text-ink-dim">{RETREAT.stories.sub[lang]}</p>
        <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-3">
          {RETREAT_VIDEO_REVIEWS.map((review) => {
            const video = reviewVideo(review.videoId);
            const caption = video.caption[lang];
            return (
              <div key={review.videoId} className="rounded-xl bg-white p-3 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)]">
                <VideoCard id={review.videoId} vertical={video.type === "S"} alt={caption} caption={`“${caption}”`} lang={lang} sizes="(min-width: 768px) 360px, 45vw" {...(review.thumbnailSrc !== undefined ? { thumbSrc: review.thumbnailSrc } : {})} />
              </div>
            );
          })}
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3" data-photo-strip>
          {STORY_PHOTOS.map((code) => (
            <Photo6 key={code} code={code} lang={lang} sizes="(min-width: 640px) 360px, 92vw" />
          ))}
        </div>
      </Section>

      {/* ⑥ Who it's wrong for + ⑦ refund, safety + ⑧ cadence */}
      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className={H2}>{RETREAT.wrongFor.heading[lang]}</h2>
            <ul className="mt-6 space-y-3 text-[16.5px]">
              {RETREAT.wrongFor.lines.map((line) => (
                <li key={line.en} className="flex items-start gap-3">
                  <span className="font-bold text-[#c2410c]" aria-hidden="true">
                    ✕
                  </span>
                  {line[lang]}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-[16.5px] font-semibold leading-relaxed">{RETREAT.refund[lang]}</p>
            <p className="rounded-sm border-l-4 border-[#c2410c] bg-panel px-5 py-4 text-[15.5px] leading-relaxed" data-safety>
              {RETREAT.safety[lang]}
            </p>
            <p className="text-[15px] text-ink-dim">
              {RETREAT.cadence[lang]}
              {r.nextDates.length >= 2 && ` ${fill(RETREAT.cadenceDates[lang], { date1: r.nextDates[0] ?? "", date2: r.nextDates[1] ?? "" })}`}
            </p>
          </div>
        </div>
      </Section>

      {/* Guide — same as the Lab page */}
      <Guide6 lang={lang} />

      {/* ⑨ FAQ (7) */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>FAQ</h2>
          <div className="mt-6">
            <Faq6 items={faq} lang={lang} />
          </div>
        </div>
      </Section>

      {/* ⑩ Final CTA */}
      <section className="hero-vivid px-4 py-16 text-center text-white sm:px-8 sm:py-20" data-final-cta>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
          <Eyebrow color="text-[#7ee0d4]">21-Day Online Retreat</Eyebrow>
          <h2 className="text-[30px] font-extrabold leading-tight sm:text-[40px]">{fill(RETREAT.final.heading[lang], { date })}</h2>
          <div className="flex w-full flex-col items-center gap-4 sm:w-auto">
            <div className="w-full sm:w-auto">
              <TierButton tier="full" label={fill(RETREAT.final.cta[lang], { price: fullPrice })} lang={lang} />
            </div>
            {!isFull("week1") && (
              <a href={payLink("week1", lang, "retreat").href} {...(payLink("week1", lang, "retreat").external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-[15px] font-semibold text-white underline decoration-gold/70 underline-offset-4">
                {RETREAT.final.week1[lang]}
              </a>
            )}
          </div>
        </div>
      </section>
    </Shell6>
  );
}
