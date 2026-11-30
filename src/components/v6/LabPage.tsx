import Image from "next/image";
import { Brain, MessageCircleQuestion, Snowflake, Sparkles, TrendingDown, Users, type LucideIcon } from "lucide-react";
import { settings } from "@/content/settings";
import { fill, type Lang } from "@/content/copy/global";
import { LAB } from "@/content/copy/lab";
import { faqItems } from "@/content/copy/faq";
import { payLink, waLink } from "@/components/v4/links";
import { ViewContentEvent } from "@/components/v4/PixelEvents";
import { Eyebrow } from "@/components/ui";
import { Tilt } from "@/components/fx/Tilt";
import { Shell6 } from "./Shell";
import { Photo6 } from "./Photo";
import { Guide6 } from "./Guide";
import { Agenda6, Faq6 } from "./blocks";
import { LabReviews6, LiveShorts6 } from "./Reviews";
import { Btn, CARD, H2, Section } from "./ui";

// /intuition-lab — LAB_PAGE_v5 content and structure (12 sections, reviews,
// live shorts, price card, FAQ) in the old site's design (v6).

const PROBLEM_ICONS: LucideIcon[] = [Brain, Snowflake, TrendingDown, Users, Sparkles, MessageCircleQuestion];
const WHO_ICONS: LucideIcon[] = [TrendingDown, Users, Sparkles, Snowflake];
const NUMBER_COLORS = ["bg-[#2b57e8]", "bg-[#11a197]", "bg-[#f2a33a]"] as const;
const TOP_COLORS = ["border-t-[#2b57e8]", "border-t-[#11a197]", "border-t-[#f2a33a]"] as const;

function Icon({ icon: IconCmp, tone = "gold" }: { icon: LucideIcon | undefined; tone?: "gold" | "teal" }): React.JSX.Element | null {
  if (IconCmp === undefined) return null;
  return (
    <span aria-hidden="true" className={`flex h-11 w-11 flex-none items-center justify-center rounded-full ${tone === "gold" ? "bg-gold-soft text-gold-dim" : "bg-teal-soft text-teal"}`}>
      <IconCmp className="h-5 w-5" strokeWidth={2} />
    </span>
  );
}

export function LabPage6({ lang }: { lang: Lang }): React.JSX.Element {
  const book = payLink("labFull", lang, "lab");
  // v7: two-part payment goes through WhatsApp until there is a ₹500 link.
  const split = payLink("labSplit", lang, "lab");
  const wa = waLink(lang, "lab");
  const v = {
    date: settings.lab.dates[lang],
    dates: settings.lab.datesShort[lang],
    days: settings.lab.dayList[lang],
    seats: settings.lab.seatsLeft,
    total: settings.lab.seatsTotal,
    start: settings.retreat21.startShort[lang],
  };
  const bookCta = (label: string, look: "gold" | "ghostDark" = "gold"): React.JSX.Element => (
    <Btn href={book.href} external={book.external} look={look}>
      {label}
    </Btn>
  );

  return (
    <Shell6
      lang={lang}
      path="/intuition-lab"
      page="lab"
      cta={{ label: LAB.cta[lang], href: book.href, external: book.external }}
      sticky={{ price: "₹999", book: { label: LAB.card.cta[lang], href: book.href, external: book.external }, whatsapp: { label: "WhatsApp", href: wa } }}
    >
      <ViewContentEvent params={{ content_name: "Intuition Lab", value: 999, currency: "INR" }} />

      {/* ① Hero — dark band: text left; photo + price card right (price card under the text on phones) */}
      <section id="top" className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="relative mx-auto grid max-w-content grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <p className="inline-block rounded-sm border border-[#4fd1c5]/60 bg-[#11a197]/20 px-3 py-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]" data-hero-badge>
              {fill(LAB.badge[lang], v)}
            </p>
            <h1 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[50px]">{LAB.h1[lang]}</h1>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-dim sm:text-[18px]">{LAB.sub[lang]}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {LAB.chips.map((chip) => (
                <li key={chip.en} className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[14px] font-semibold text-white">
                  {chip[lang]}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {bookCta(LAB.cta[lang])}
              <Btn href="#reviews" look="ghostDark">
                {LAB.ctaReviews[lang]}
              </Btn>
            </div>
            <p className="mt-5 font-mono text-[12.5px] uppercase tracking-[0.06em] text-[#a9bcff]">{LAB.trust[lang]}</p>
          </div>
          <div className="flex flex-col gap-5">
            <Photo6 code="147" lang={lang} aspect="aspect-[4/5] lg:aspect-square" position="object-top" priority sizes="(min-width: 1024px) 380px, 92vw" className="order-2 border border-white/15 lg:order-1" />
            <div className="order-1 rounded-xl border-2 border-gold/70 bg-white p-6 text-[#13203b] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] lg:order-2" data-price-card>
              <p className="text-[40px] font-extrabold leading-none">{LAB.card.price[lang]}</p>
              <ul className="mt-4 space-y-1.5 text-[15.5px]">
                {LAB.card.items.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5">
                    <span className="font-bold text-[#0b7a74]" aria-hidden="true">
                      ✓
                    </span>
                    {fill(item[lang], v)}
                  </li>
                ))}
              </ul>
              <a href={book.href} {...(book.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-gold px-6 py-3 text-[15.5px] font-semibold text-[#1B1508] transition-transform hover:-translate-y-0.5">
                {LAB.card.cta[lang]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ② Pain — COPY_v8: big bold headings, readable lines */}
      <Section band="blue">
        <h2 className={H2}>{LAB.problem.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAB.problem.cards.map((card, i) => (
            <li key={card.title.en} className={`${CARD} flex-row items-start gap-4`}>
              <Icon icon={PROBLEM_ICONS[i]} tone="teal" />
              <div>
                <h3 className="text-[19px] font-extrabold leading-snug text-ink sm:text-[20px]">{card.title[lang]}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink">{card.text[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Bridge — the page's pause */}
      <section className="hero-vivid px-4 py-14 text-center text-white sm:px-8 sm:py-16" data-bridge>
        <p className="mx-auto max-w-3xl text-[22px] font-extrabold leading-snug sm:text-[26px]">{LAB.problem.bridge[lang]}</p>
      </section>

      {/* ③ Before → after */}
      <Section>
        <h2 className={H2}>{LAB.benefits.heading[lang]}</h2>
        <ol className="mt-8 space-y-4" data-before-after>
          {LAB.benefits.rows.map((row) => (
            <li key={row.before.en} className="grid grid-cols-1 items-stretch gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-4">
              <div className="rounded-sm border border-line-strong bg-void px-5 py-4">
                <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{LAB.benefits.beforeLabel[lang]}</p>
                <p className="mt-1 text-[16.5px] text-ink-dim">{row.before[lang]}</p>
              </div>
              <span className="flex items-center justify-center text-[22px] font-extrabold text-teal" aria-hidden="true">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
              <div className="rounded-sm border-2 border-teal/50 bg-teal-soft px-5 py-4">
                <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-teal">{LAB.benefits.afterLabel[lang]}</p>
                <p className="mt-1 text-[16.5px] font-semibold text-ink">{row.after[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10">{bookCta(LAB.cta[lang])}</div>
      </Section>

      {/* ④ The 3 evenings — coloured numbered cards; live shorts right under Evening 2; clock agenda in an accordion */}
      <Section band="mint" id="evenings">
        <h2 className={H2}>{LAB.evenings.heading[lang]}</h2>
        <ol className="mt-8 flex flex-col gap-5">
          {LAB.evenings.cards.map((card, i) => (
            <li key={card.title.en} className="flex flex-col gap-5">
              <div className={`${CARD} gap-5 border-t-[6px] md:flex-row ${TOP_COLORS[i] ?? ""}`}>
                <span aria-hidden="true" className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-[22px] font-extrabold text-white ${NUMBER_COLORS[i] ?? ""}`}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-[21px] font-extrabold leading-snug">{card.title[lang]}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink-dim">{card.text[lang]}</p>
                  <p className="mt-3 text-[16px] leading-relaxed">
                    <strong className="text-teal">{LAB.evenings.feelLabel[lang]}</strong> {card.feel[lang]}
                  </p>
                </div>
                {card.photo !== null && <Photo6 code={card.photo} lang={lang} sizes="(min-width: 768px) 300px, 88vw" className="md:w-[300px] md:flex-none" />}
              </div>
              {i === 1 && (
                <div className="rounded-xl border border-teal/35 bg-white/70 p-5 sm:p-7" data-live-strip>
                  <Eyebrow color="text-teal">{LAB.evenings.live.heading[lang]}</Eyebrow>
                  <p className="mb-4 mt-2 text-[14.5px] text-ink-dim">{LAB.evenings.live.caption[lang]}</p>
                  <LiveShorts6 lang={lang} />
                </div>
              )}
            </li>
          ))}
        </ol>
        <details className="group mt-6 rounded-xl bg-white p-1 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)]">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-[16.5px] font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
            {LAB.evenings.fullSchedule[lang]}
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line-strong text-[13px] text-ink-faint transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="px-5 pb-6 pt-2">
            <Agenda6 lang={lang} />
          </div>
        </details>
      </Section>

      {/* ⑤ Who it's for */}
      <Section>
        <h2 className={H2}>{LAB.whoFor.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {LAB.whoFor.cards.map((card, i) => (
            <li key={card.title.en} className={`${CARD} flex-row items-start gap-4 border border-line-strong`}>
              <Icon icon={WHO_ICONS[i]} tone="teal" />
              <p className="text-[16px] leading-relaxed">
                <strong className="block text-[18px] font-extrabold">{card.title[lang]}</strong>
                <span className="text-ink-dim">{card.text[lang]}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">{bookCta(LAB.cta[lang])}</div>
      </Section>

      {/* ⑥ Reviews */}
      <Section band="panel" id="reviews">
        <h2 className={H2}>{LAB.reviews.heading[lang]}</h2>
        <p className="mb-8 mt-2 text-[16.5px] text-ink-dim">{LAB.reviews.sub[lang]}</p>
        <LabReviews6 lang={lang} />
      </Section>

      {/* ⑦ Your guide */}
      <Guide6 lang={lang} />

      {/* ⑧ Everything you get */}
      <Section>
        <h2 className={H2}>{LAB.get.heading[lang]}</h2>
        <ul className="mt-6 grid max-w-3xl gap-3 text-[16.5px] leading-relaxed">
          {LAB.get.items.map((item) => (
            <li key={item.en} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-teal-soft text-[13px] font-bold text-teal" aria-hidden="true">
                ✓
              </span>
              {item[lang]}
            </li>
          ))}
        </ul>
      </Section>

      {/* ⑨ Price + guarantee */}
      <Section band="mint" id="price">
        <div className={`${CARD} mx-auto max-w-2xl border-2 border-gold/60 border-t-[6px] border-t-[#f2a33a] text-center`}>
          <p className="text-[54px] font-extrabold leading-none">{LAB.price.price[lang]}</p>
          <p className="mt-4 text-[16.5px] leading-relaxed">{fill(LAB.price.line[lang], v)}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-dim">
            {LAB.price.payFull[lang]}{" "}
            <a href={split.href} {...(split.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-semibold text-ink underline decoration-gold/60 underline-offset-4">
              {LAB.price.paySplit[lang]}
            </a>
          </p>
          <p className="mt-5 rounded-sm border border-teal/35 bg-teal-soft px-4 py-3 text-[15.5px] leading-relaxed">
            <strong>{LAB.price.guaranteeLabel[lang]}</strong> {LAB.price.guarantee[lang]}
          </p>
          <div className="mt-6 flex justify-center">{bookCta(LAB.price.cta[lang])}</div>
        </div>
      </Section>

      {/* ⑩ Want to go deeper? */}
      <Section>
        <div className="rounded-sm border border-teal/30 bg-panel p-6 sm:p-8">
          <Eyebrow color="text-teal">{LAB.deeper.heading[lang]}</Eyebrow>
          <p className="mt-4 max-w-3xl text-[16.5px] leading-relaxed">
            {LAB.deeper.before[lang]} <strong>{LAB.deeper.name[lang]}</strong> {fill(LAB.deeper.after[lang], v)}
          </p>
          <a href={lang === "hi" ? "/online-retreat?lang=hi" : "/online-retreat"} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-sm bg-teal px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-light">
            {LAB.deeper.link[lang]}
          </a>
        </div>
      </Section>

      {/* ⑪ FAQ (7) */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>FAQ</h2>
          <div className="mt-6">
            <Faq6 items={faqItems(LAB.faqIds)} lang={lang} />
          </div>
        </div>
      </Section>

      {/* ⑫ Final CTA — dark band with Dr. Kapil's photo */}
      <section className="hero-vivid px-4 py-16 text-white sm:px-8 sm:py-20" data-final-cta>
        <div className="mx-auto grid max-w-content items-center gap-8 md:grid-cols-[1fr_260px]">
          <div>
            <h2 className="text-[30px] font-extrabold leading-tight sm:text-[40px]">{LAB.final.heading[lang]}</h2>
            <p className="mt-4 text-[16.5px] text-white/85">{fill(LAB.final.line[lang], v)}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {bookCta(LAB.final.cta[lang])}
              <Btn href={wa} external look="ghostDark">
                {LAB.final.whatsapp[lang]}
              </Btn>
            </div>
          </div>
          <div className="relative hidden aspect-square w-full overflow-hidden rounded-full border-4 border-white/20 md:block">
            <Image src="/images/telepathy-workshop/dr-kapil-cta.jpg" alt={LAB.guide.portraitAlt[lang]} fill sizes="260px" className="object-cover object-top" />
          </div>
        </div>
      </section>
    </Shell6>
  );
}
