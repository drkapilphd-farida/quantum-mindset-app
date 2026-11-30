import type { Lang } from "@/content/copy/global";
import { AGENDA } from "@/content/copy/shared";
import type { FaqItem } from "@/content/copy/faq";

/** COPY_v4 "पेज 1" ⑤ clock agenda, old look (used inside the "Full schedule" accordion). */
export function Agenda6({ lang }: { lang: Lang }): React.JSX.Element {
  return (
    <div>
      <p className="mb-5 text-[16px] leading-relaxed text-ink-dim">{AGENDA.intro[lang]}</p>
      <ol className="grid gap-4 md:grid-cols-3">
        {AGENDA.evenings.map((evening) => (
          <li key={evening.title.en} className="rounded-sm border border-line-strong bg-void p-5">
            <p className="mb-3 text-[16.5px] font-extrabold leading-snug">{evening.title[lang]}</p>
            <ul className="space-y-1.5">
              {evening.slots.map((slot) => (
                <li key={slot.time} className="flex gap-3 text-[15px]">
                  <span className="w-12 flex-none font-mono font-semibold text-gold-dim">{slot.time}</span>
                  <span>{slot.what[lang]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-line pt-3 text-[14.5px] italic text-ink-dim">{evening.taste[lang]}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[14.5px] text-ink-dim">{AGENDA.note[lang]}</p>
    </div>
  );
}

/** FAQ accordion in the old home's style. */
export function Faq6({ items, lang }: { items: readonly FaqItem[]; lang: Lang }): React.JSX.Element {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q.en} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[16.5px] font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            {item.q[lang]}
            <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-line-strong text-[13px] text-ink-faint transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-3 pr-8 text-[15.5px] leading-relaxed text-ink-dim">{item.a[lang]}</p>
        </details>
      ))}
    </div>
  );
}
