import { Apple, Mountain, Sunrise } from "lucide-react";
import { settings } from "@/content/settings";
import { fill, type Lang } from "@/content/copy/global";
import { RESIDENTIAL } from "@/content/copy/residential";
import type { FaqItem } from "@/content/copy/faq";
import { inr, waText } from "@/components/v4/links";
import { Eyebrow } from "@/components/ui";
import { Shell6 } from "./Shell";
import { Photo6 } from "./Photo";
import type { PhotoCode } from "@/content/workshopPhotos";
import { Guide6 } from "./Guide";
import { Faq6 } from "./blocks";
import { Btn, CARD, H2, Section } from "./ui";

// /residential-retreats (v7) — Lonavala and Rishikesh on one page, Lonavala
// first (it comes first). No hotel name or address; booking on WhatsApp.

type Place = "lonavala" | "rishikesh";
// COPY_v8 photos. One photo once per page: Midday uses P-041 because P-012 is the kitchen photo.
const PLACES: { key: Place; photo: PhotoCode; top: string; past: boolean }[] = [
  { key: "lonavala", photo: "052", top: "border-t-[#11a197]", past: true },
  { key: "rishikesh", photo: "058", top: "border-t-[#f2a33a]", past: false },
];
const DAY_PHOTOS: readonly (PhotoCode | null)[] = ["124", "055", "041", "072", "020", null];

export function ResidentialPage6({ lang }: { lang: Lang }): React.JSX.Element {
  const r = RESIDENTIAL.retreats;
  const faq: FaqItem[] = RESIDENTIAL.faq.map((item) => ({ id: "late", q: item.q, a: item.a }));
  const firstWa = waText(r.lonavala.whatsappText);

  return (
    <Shell6
      lang={lang}
      path="/residential-retreats"
      page="residential"
      cta={{ label: r.book[lang], href: firstWa, external: true }}
      sticky={{ price: inr(settings.lonavala.deposit), book: { label: r.book[lang], href: "#retreats", external: false }, whatsapp: { label: "WhatsApp", href: firstWa } }}
    >
      {/* Hero */}
      <section id="top" className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="relative mx-auto grid max-w-content grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-12">
          <div>
            <p className="inline-block rounded-sm border border-[#4fd1c5]/60 bg-[#11a197]/20 px-3 py-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]">{RESIDENTIAL.badge[lang]}</p>
            <h1 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[50px]">{RESIDENTIAL.h1[lang]}</h1>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-dim sm:text-[18px]">{RESIDENTIAL.sub[lang]}</p>
            <ul className="mt-6 space-y-2 text-[15.5px]">
              {PLACES.map(({ key }) => {
                const s = settings[key];
                return (
                  <li key={key} className="flex flex-wrap items-baseline gap-x-2">
                    <strong className="text-white">{r[key].name[lang]}</strong>
                    <span className="text-ink-dim">
                      {s.dates[lang]} · {fill(r.daysLabel[lang], { days: s.days })} · {inr(s.price)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <Btn href="#retreats">{RESIDENTIAL.heroCta[lang]}</Btn>
            </div>
          </div>
          <Photo6 code="019" lang={lang} priority sizes="(min-width: 1024px) 460px, 92vw" className="border border-white/15 lg:self-center" />
        </div>
      </section>

      {/* COPY_v8: why a retreat */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>{RESIDENTIAL.whyRetreat.heading[lang]}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink sm:text-[18px]">{RESIDENTIAL.whyRetreat.text[lang]}</p>
        </div>
      </Section>

      {/* The two retreats, one above the other */}
      <Section band="blue" id="retreats">
        <div className="flex flex-col gap-8">
          {PLACES.map(({ key, photo, top, past }) => {
            const s = settings[key];
            const wa = waText(r[key].whatsappText);
            return (
              <article key={key} className={`${CARD} overflow-hidden border-t-[6px] !p-0 ${top} lg:flex-row`} data-retreat={key}>
                <figure className="relative lg:w-[42%] lg:flex-none">
                  <Photo6 code={photo} lang={lang} aspect="aspect-[16/10] lg:aspect-auto lg:h-full" position={key === "rishikesh" ? "object-[center_40%]" : "object-center"} sizes="(min-width: 1024px) 480px, 92vw" rounded="rounded-none" />
                  {past && <figcaption className="absolute bottom-2 left-2 rounded-sm bg-black/55 px-2 py-1 text-[12.5px] font-semibold text-white">{r.pastCaption[lang]}</figcaption>}
                </figure>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <Eyebrow color="text-teal">{fill(r.daysLabel[lang], { days: s.days })} · {fill(r.seatsLabel[lang], { seats: s.seats })}</Eyebrow>
                  <h2 className="mt-3 text-[30px] font-extrabold leading-tight sm:text-[36px]">{r[key].name[lang]}</h2>
                  <p className="mt-1 text-[18px] font-semibold">{s.dates[lang]}</p>
                  <ul className="mt-4 space-y-1.5 text-[15.5px]">
                    {[s.checkIn[lang], s.checkOut[lang], r.included[lang]].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="font-bold text-teal" aria-hidden="true">✓</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-[34px] font-extrabold leading-none">{inr(s.price)}</span>
                    <span className="text-[15px] font-semibold text-[#0b7a74]">{fill(r.deposit[lang], { deposit: inr(s.deposit) })}</span>
                  </div>
                  <div className="mt-6 lg:mt-auto lg:pt-6">
                    <Btn href={wa} external>
                      {r.book[lang]} — {r[key].name[lang]}
                    </Btn>
                  </div>
                  <p className="mt-3 text-[13.5px] text-ink-dim">{r.venue[lang]}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* What you'll practise */}
      <Section>
        <Photo6 code="066" lang={lang} aspect="aspect-[16/7]" sizes="(min-width: 1120px) 1100px, 92vw" className="mb-8" />
        <h2 className={H2}>{RESIDENTIAL.practise.heading[lang]}</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {RESIDENTIAL.practise.main.map((item) => (
            <li key={item.en} className="rounded-xl bg-white px-5 py-4 text-[18px] font-extrabold shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)]">
              {item[lang]}
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap items-center gap-2 text-[15.5px]">
          <span className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{RESIDENTIAL.practise.withLabel[lang]}</span>
          {RESIDENTIAL.practise.with.map((item) => (
            <span key={item.en} className="rounded-full border border-teal/40 bg-teal-soft px-3 py-1 font-semibold text-teal">
              {item[lang]}
            </span>
          ))}
        </p>
      </Section>

      {/* A day at the retreat — timeline (shape only) */}
      <Section band="mint">
        <h2 className={H2}>{RESIDENTIAL.day.heading[lang]}</h2>
        <ol className="relative mt-8 space-y-5 border-l-2 border-teal/40 pl-6">
          {RESIDENTIAL.day.steps.map((step, i) => {
            const code = DAY_PHOTOS[i] ?? null;
            return (
              <li key={step.title.en} className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-teal" aria-hidden="true" />
                {code !== null && <Photo6 code={code} lang={lang} aspect="aspect-[4/3]" sizes="(min-width: 640px) 160px, 80vw" rounded="rounded-sm" className="sm:w-[160px] sm:flex-none" />}
                <div>
                  <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-teal">{step.title[lang]}</p>
                  <p className="mt-1 text-[16.5px]">{step.text[lang]}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-[14.5px] text-ink-dim">{RESIDENTIAL.day.note[lang]}</p>
      </Section>

      {/* The kitchen + who it's for */}
      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className={`${CARD} border-t-[6px] border-t-[#f2a33a]`}>
            <Photo6 code="012" lang={lang} sizes="(min-width: 1024px) 520px, 88vw" rounded="rounded-sm" className="mb-4" />
            <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft text-gold-dim">
              <Apple className="h-5 w-5" strokeWidth={2} />
            </span>
            <h2 className="mt-4 text-[24px] font-extrabold">{RESIDENTIAL.kitchen.heading[lang]}</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-dim">{RESIDENTIAL.kitchen.text[lang]}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {RESIDENTIAL.kitchen.items.map((item) => (
                <li key={item.en} className="rounded-full border border-line-strong bg-void px-3.5 py-1.5 text-[14.5px] font-semibold">
                  {item[lang]}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2}>{RESIDENTIAL.whoFor.heading[lang]}</h2>
            <ul className="mt-6 space-y-3 text-[16.5px] leading-relaxed">
              {RESIDENTIAL.whoFor.lines.map((line, i) => {
                const IconCmp = [Mountain, Sunrise, Mountain][i] ?? Mountain;
                return (
                  <li key={line.en} className="flex items-start gap-3">
                    <IconCmp className="mt-1 h-5 w-5 flex-none text-teal" strokeWidth={2} aria-hidden="true" />
                    {line[lang]}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 rounded-sm border-l-4 border-[#c2410c] bg-panel px-5 py-4 text-[15.5px] leading-relaxed" data-safety>
              {RESIDENTIAL.safety[lang]}
            </p>
          </div>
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
          <h2 className="text-[30px] font-extrabold leading-tight sm:text-[40px]">{RESIDENTIAL.final.heading[lang]}</h2>
          <p className="text-[16.5px] text-white/85">{fill(RESIDENTIAL.final.line[lang], { lonavala: settings.lonavala.dates[lang], rishikesh: settings.rishikesh.dates[lang] })}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {PLACES.map(({ key }) => (
              <Btn key={key} href={waText(r[key].whatsappText)} external look={key === "lonavala" ? "gold" : "ghostDark"}>
                {r.book[lang]} — {r[key].name[lang]}
              </Btn>
            ))}
          </div>
        </div>
      </section>
    </Shell6>
  );
}
