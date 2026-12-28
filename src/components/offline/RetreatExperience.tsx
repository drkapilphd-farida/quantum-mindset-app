import { Check } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { experience as x } from '@/content/retreatExperience'
import { H2, Reveal, Section } from '@/components/retreat21/ui'

const card = 'rounded-3xl border border-r21-night/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)]'

function Ticks({ items }: { items: readonly string[] }): React.JSX.Element {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="r21-body flex gap-3 rounded-2xl border border-r21-night/10 bg-white px-5 py-4">
          <Check className="mt-1 h-4 w-4 flex-none text-r21-teal" strokeWidth={3} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export function RetreatExperience({ lang }: { lang: Lang }): React.JSX.Element {
  return (
    <>
      <Section tone="ivory" labelledBy="rx-why">
        <Reveal>
          <H2 id="rx-why">{x.why.title[lang]}</H2>
          <p className="r21-body mt-3 max-w-3xl">{x.why.lead[lang]}</p>
        </Reveal>
        <Ticks items={x.why.forYou[lang]} />
      </Section>
      <Section tone="sand" labelledBy="rx-days">
        <Reveal>
          <H2 id="rx-days">{x.days.title[lang]}</H2>
        </Reveal>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2" data-retreat-days>
          {x.days.items.map((d) => (
            <li key={d.n.en} className={card}>
              <p className="r21-body font-semibold text-r21-teal">{d.n[lang]}</p>
              <h3 className="r21-h mt-1 text-[22px]">{d.title[lang]}</h3>
              <p className="r21-body mt-2">{d.text[lang]}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="ivory" labelledBy="rx-food">
        <Reveal>
          <H2 id="rx-food">{x.food.title[lang]}</H2>
          <p className="r21-body mt-3 max-w-3xl">{x.food.lead[lang]}</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {x.food.items[lang].map((f) => (
              <li key={f} className="rounded-full border border-r21-night/15 bg-white px-5 py-2.5 text-[17px] font-semibold">{f}</li>
            ))}
          </ul>
        </Reveal>
      </Section>
      <Section tone="sand" labelledBy="rx-home">
        <Reveal>
          <H2 id="rx-home">{x.takeHome.title[lang]}</H2>
        </Reveal>
        <Ticks items={x.takeHome.items[lang]} />
        <p className="r21-body mt-6 text-[15px] text-r21-muted">{x.takeHome.note[lang]}</p>
      </Section>
    </>
  )
}
