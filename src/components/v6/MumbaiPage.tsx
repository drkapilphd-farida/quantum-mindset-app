import Image from "next/image";
import { Compass, Coffee, Ear, HeartPulse, Link2, Sparkles, Sun, Users, type LucideIcon } from "lucide-react";
import { settings } from "@/content/settings";
import { fill, type Lang } from "@/content/copy/global";
import { MUMBAI } from "@/content/copy/mumbai";
import { reviewsByTag } from "@/content/reviews";
import type { FaqItem } from "@/content/copy/faq";
import { inr, waText } from "@/components/v4/links";
import { Eyebrow } from "@/components/ui";
import { Tilt } from "@/components/fx/Tilt";
import { Shell6 } from "./Shell";
import { Guide6 } from "./Guide";
import { Faq6 } from "./blocks";
import { LiveShorts6, ReviewGrid6 } from "./Reviews";
import { Btn, CARD, H2, Section } from "./ui";

// /mumbai-workshop (v7) — the 2-day offline workshop, in the old design.
// Venue is never shown on the page; booking is a WhatsApp deep link until the
// ₹1,000 Razorpay link exists (settings.mumbai.payDeposit).

const ICONS: Record<string, LucideIcon> = { users: Users, ear: Ear, sun: Sun, heart: HeartPulse, compass: Compass, link: Link2, sparkles: Sparkles };

export function MumbaiPage6({ lang }: { lang: Lang }): React.JSX.Element {
  const m = settings.mumbai;
  const v = { date: m.dates[lang], dates: m.datesShort[lang], time: m.time[lang], seats: m.seats };
  const deposit = typeof m.payDeposit === "string" && m.payDeposit.trim() !== "" ? m.payDeposit.trim() : null;
  const book = deposit !== null ? { href: deposit, external: false } : { href: waText(MUMBAI.whatsappText), external: true };
  const wa = waText(MUMBAI.whatsappText);
  const named = reviewsByTag("review");
  const mumbaiFirst = [...named.filter((r) => r.city === "Mumbai"), ...named.filter((r) => r.city !== "Mumbai")];
  const faq: FaqItem[] = MUMBAI.faq.map((item) => ({ id: "late", q: { en: fill(item.q.en, v), hi: fill(item.q.hi, v) }, a: { en: fill(item.a.en, v), hi: fill(item.a.hi, v) } }));
  const bookBtn = (look: "gold" | "ghostDark" = "gold"): React.JSX.Element => (
    <Btn href={book.href} external={book.external} look={look}>
      {MUMBAI.cta[lang]}
    </Btn>
  );

  return (
    <Shell6
      lang={lang}
      path="/mumbai-workshop"
      page="mumbai"
      cta={{ label: MUMBAI.cta[lang], href: book.href, external: book.external }}
      sticky={{ price: "₹1,000", book: { label: lang === "hi" ? "सीट बुक करें" : "Book my seat", href: book.href, external: book.external }, whatsapp: { label: "WhatsApp", href: wa } }}
    >
      {/* Hero */}
      <section id="top" className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="relative mx-auto grid max-w-content grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
          <div>
            <p className="inline-block rounded-sm border border-[#4fd1c5]/60 bg-[#11a197]/20 px-3 py-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]" data-hero-badge>
              {fill(MUMBAI.badge[lang], v)}
            </p>
            <h1 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[50px]">{fill(MUMBAI.h1[lang], v)}</h1>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-dim sm:text-[18px]">{MUMBAI.sub[lang]}</p>
            <div className="mt-8">{bookBtn()}</div>
            <p className="mt-4 text-[15px] text-ink-dim">{MUMBAI.card.venue[lang]}</p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15">
              <Image src="/gallery/retreats/telepathy-card-circle.jpg" alt={lang === "hi" ? "डॉ. कपिल की वर्कशॉप में प्रतिभागी" : "Participants at a workshop with Dr. Kapil"} fill priority sizes="(min-width: 1024px) 420px, 92vw" className="object-cover" />
            </div>
            <div className="rounded-xl border-2 border-gold/70 bg-white p-6 text-[#13203b] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]" data-price-card>
              <p className="text-[40px] font-extrabold leading-none">{inr(m.fee)}</p>
              <p className="mt-2 text-[14.5px] font-semibold text-[#0b7a74]">{MUMBAI.card.feeLine[lang]}</p>
              <ul className="mt-4 space-y-1.5 text-[15.5px]">
                {MUMBAI.card.items.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5">
                    <span className="font-bold text-[#0b7a74]" aria-hidden="true">✓</span>
                    {fill(item[lang], v)}
                  </li>
                ))}
              </ul>
              <a href={book.href} {...(book.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-gold px-6 py-3 text-[15.5px] font-semibold text-[#1B1508] transition-transform hover:-translate-y-0.5">
                {MUMBAI.cta[lang]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why offline is different */}
      <Section band="blue">
        <h2 className={H2}>{MUMBAI.why.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {MUMBAI.why.cards.map((card) => {
            const IconCmp = ICONS[card.icon] ?? Sparkles;
            return (
              <li key={card.title.en} className={`${CARD} border-t-[6px] border-t-[#11a197]`}>
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal">
                  <IconCmp className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="mt-4 text-[20px] font-extrabold leading-snug">{card.title[lang]}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-dim">{card.text[lang]}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* What you'll practise */}
      <Section>
        <h2 className={H2}>{MUMBAI.practise.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MUMBAI.practise.cards.map((card) => {
            const IconCmp = ICONS[card.icon] ?? Sparkles;
            return (
              <li key={card.title.en}>
                <Tilt className="h-full rounded-xl" max={5}>
                  <div className={`${CARD} border-t-[6px] border-t-[#f2a33a]`}>
                    <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft text-gold-dim">
                      <IconCmp className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-[19px] font-extrabold leading-snug">{card.title[lang]}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-dim">{card.text[lang]}</p>
                  </div>
                </Tilt>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Day 1 / Day 2 + Included */}
      <Section band="mint">
        <h2 className={H2}>{MUMBAI.days.heading[lang]}</h2>
        <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {MUMBAI.days.cards.map((day, i) => (
            <li key={day.label.en} className={`${CARD} border-t-[6px] ${i === 0 ? "border-t-[#2b57e8]" : "border-t-[#11a197]"}`}>
              <span className={`self-start rounded-full px-3 py-1 text-[13px] font-extrabold text-white ${i === 0 ? "bg-[#2b57e8]" : "bg-[#11a197]"}`}>{day.label[lang]}</span>
              <h3 className="mt-3 text-[22px] font-extrabold leading-snug">{day.title[lang]}</h3>
              <ul className="mt-4 space-y-2 text-[15.5px]">
                {day.points.map((point) => (
                  <li key={point.en} className="flex items-start gap-2.5">
                    <span className="font-bold text-teal" aria-hidden="true">✓</span>
                    {point[lang]}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-3 rounded-xl bg-white p-6 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)] sm:flex-row sm:items-center sm:gap-6" data-included>
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft text-gold-dim">
              <Coffee className="h-5 w-5" strokeWidth={2} />
            </span>
            <strong className="text-[18px] font-extrabold">{MUMBAI.included.heading[lang]}</strong>
          </span>
          <ul className="flex flex-wrap gap-2">
            {MUMBAI.included.items.map((item) => (
              <li key={item.en} className="rounded-full border border-line-strong bg-void px-3.5 py-1.5 text-[14.5px] font-semibold">
                {item[lang]}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">{bookBtn()}</div>
      </Section>

      {/* Reviews (Mumbai names first) + live shorts */}
      <Section band="panel" id="reviews">
        <h2 className={H2}>{MUMBAI.reviews.heading[lang]}</h2>
        <p className="mb-8 mt-2 text-[16.5px] text-ink-dim">{MUMBAI.reviews.sub[lang]}</p>
        <ReviewGrid6 reviews={mumbaiFirst} lang={lang} />
        <div className="mt-10 rounded-xl border border-teal/35 bg-white/70 p-5 sm:p-7">
          <Eyebrow color="text-teal">{MUMBAI.reviews.live[lang]}</Eyebrow>
          <p className="mb-4 mt-2 text-[14.5px] text-ink-dim">{MUMBAI.reviews.liveCaption[lang]}</p>
          <LiveShorts6 lang={lang} />
        </div>
      </Section>

      <Guide6 lang={lang} />

      {/* FAQ */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>FAQ</h2>
          <div className="mt-6">
            <Faq6 items={faq} lang={lang} />
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="hero-vivid px-4 py-16 text-center text-white sm:px-8 sm:py-20" data-final-cta>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
          <h2 className="text-[30px] font-extrabold leading-tight sm:text-[40px]">{MUMBAI.final.heading[lang]}</h2>
          <p className="text-[16.5px] text-white/85">{fill(MUMBAI.final.line[lang], v)}</p>
          <div className="w-full sm:w-auto">{bookBtn()}</div>
          <p className="text-[14.5px] text-white/75">{MUMBAI.card.venue[lang]}</p>
        </div>
      </section>
    </Shell6>
  );
}
