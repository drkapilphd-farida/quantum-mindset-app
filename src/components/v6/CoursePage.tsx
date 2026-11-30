import Image from "next/image";
import { Brain, Hand, PlayCircle, type LucideIcon } from "lucide-react";
import { settings } from "@/content/settings";
import type { Lang } from "@/content/copy/global";
import { COURSE } from "@/content/copy/course";
import type { FaqItem } from "@/content/copy/faq";
import { waLink } from "@/components/v4/links";
import { Shell6 } from "./Shell";
import { Photo6 } from "./Photo";
import { Guide6 } from "./Guide";
import { Faq6 } from "./blocks";
import { Btn, CARD, H2, Section } from "./ui";

// /overthinking-course (v7) — the ₹499 "21-Day Mind Reset", self-paced, in
// the old design. Buttons go to the course store.

const ICONS: Record<string, LucideIcon> = { play: PlayCircle, brain: Brain, hand: Hand };

export function CoursePage6({ lang }: { lang: Lang }): React.JSX.Element {
  const store = settings.pay.overthinkingCourse;
  const testHref = lang === "hi" ? "/mind-assessment?lang=hi" : "/mind-assessment";
  const faq: FaqItem[] = COURSE.faq.map((item) => ({ id: "late", q: item.q, a: item.a }));
  const buy = (): React.JSX.Element => (
    <Btn href={store} external>
      {COURSE.cta[lang]}
    </Btn>
  );

  return (
    <Shell6
      lang={lang}
      path="/overthinking-course"
      page="course"
      cta={{ label: COURSE.cta[lang], href: store, external: true }}
      sticky={{ price: "₹499", book: { label: lang === "hi" ? "कोर्स शुरू करें" : "Start the course", href: store, external: true }, whatsapp: { label: "WhatsApp", href: waLink(lang, "home") } }}
    >
      {/* Hero */}
      <section id="top" className="warm-dark hero-vivid relative overflow-hidden border-b border-line px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="relative mx-auto grid max-w-content grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <p className="inline-block rounded-sm border border-[#4fd1c5]/60 bg-[#11a197]/20 px-3 py-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#7ee0d4]">{COURSE.badge[lang]}</p>
            <h1 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[50px]">{COURSE.h1[lang]}</h1>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-dim sm:text-[18px]">{COURSE.sub[lang]}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {buy()}
              <Btn href={testHref} look="ghostDark">
                {COURSE.testCta[lang]} →
              </Btn>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <div className="relative order-2 aspect-[6/5] w-full overflow-hidden rounded-xl border border-white/15 lg:order-1">
              <Image src="/images/telepathy-workshop/dr-kapil-cta.jpg" alt={lang === "hi" ? "डॉ. कपिल देव शर्मा" : "Dr. Kapil Dev Sharma"} fill priority sizes="(min-width: 1024px) 380px, 92vw" className="object-cover object-top" />
            </div>
            <div className="order-1 rounded-xl border-2 border-gold/70 bg-white p-6 text-[#13203b] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] lg:order-2" data-price-card>
              <p className="text-[40px] font-extrabold leading-none">{COURSE.card.price}</p>
              <ul className="mt-4 space-y-1.5 text-[15.5px]">
                {COURSE.card.items.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5">
                    <span className="font-bold text-[#0b7a74]" aria-hidden="true">✓</span>
                    {item[lang]}
                  </li>
                ))}
              </ul>
              <a href={store} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-gold px-6 py-3 text-[15.5px] font-semibold text-[#1B1508] transition-transform hover:-translate-y-0.5">
                {COURSE.cta[lang]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What you do each day */}
      <Section band="blue">
        <Photo6 code="045" lang={lang} aspect="aspect-[16/9] md:aspect-[21/9]" position="object-[center_30%]" sizes="(min-width: 1120px) 1100px, 92vw" className="mb-8" />
        <h2 className={H2}>{COURSE.inside.heading[lang]}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COURSE.inside.cards.map((card) => {
            const IconCmp = ICONS[card.icon] ?? Brain;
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

      {/* How it works */}
      <Section>
        <h2 className={H2}>{COURSE.how.heading[lang]}</h2>
        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {COURSE.how.steps.map((step, i) => (
            <li key={step.en} className="flex gap-4 rounded-sm border border-line-strong bg-panel p-6">
              <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gold text-[17px] font-extrabold text-[#1B1508]">
                {i + 1}
              </span>
              <p className="text-[16px] leading-relaxed">{step[lang]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">{buy()}</div>
      </Section>

      {/* Prefer live? */}
      <Section band="mint">
        <div className="flex flex-col gap-5 rounded-sm border border-t-4 border-line-strong border-t-[#2b57e8] bg-panel p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[22px] font-extrabold leading-snug sm:text-[26px]">{COURSE.live.heading[lang]}</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed text-ink-dim">{COURSE.live.text[lang]}</p>
          </div>
          <Btn href={lang === "hi" ? "/intuition-lab?lang=hi" : "/intuition-lab"}>{COURSE.live.button[lang]}</Btn>
        </div>
      </Section>

      <Guide6 lang={lang} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className={H2}>FAQ</h2>
          <div className="mt-6">
            <Faq6 items={faq} lang={lang} />
          </div>
        </div>
      </Section>

      <section className="hero-vivid px-4 py-16 text-center text-white sm:px-8 sm:py-20" data-final-cta>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
          <h2 className="text-[30px] font-extrabold leading-tight sm:text-[40px]">{COURSE.final.heading[lang]}</h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {buy()}
            <Btn href={testHref} look="ghostDark">
              {COURSE.testCta[lang]} →
            </Btn>
          </div>
        </div>
      </section>
    </Shell6>
  );
}
