import type { Lang } from '@/lib/i18n'
import { MIND_KUNDALI_PATH, mindKundali, type MindKundaliPlacement } from '@/content/mindKundali'
import { MindKundaliLink } from './MindKundaliLink'

const PLANETS = [
  { x: 118, y: 78, r: 7, c: '#ffd23f' },
  { x: 72, y: 104, r: 9, c: '#fdfdff' },
  { x: 146, y: 122, r: 5, c: '#ff5a3c' },
  { x: 96, y: 146, r: 5, c: '#8ff0a4' },
  { x: 128, y: 160, r: 6, c: '#ffb35c' },
] as const

const STARS = [[60, 70], [84, 58], [104, 50], [140, 64], [160, 90], [52, 128], [66, 150], [84, 170], [150, 146], [166, 116], [110, 108], [122, 134], [92, 84], [134, 96], [78, 126], [112, 178]] as const

/** The birth sky that turns into a kundali: a still picture of what the app shows. */
function SkyDrawing(): React.JSX.Element {
  return (
    <svg viewBox="0 0 220 220" className="mx-auto w-[190px] sm:w-[250px]" aria-hidden="true">
      <circle cx="110" cy="110" r="92" fill="#0b1147" />
      {STARS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#fff" opacity="0.8" />
      ))}
      <path d="M110 18L202 110L110 202L18 110ZM45 45L175 175M175 45L45 175" fill="none" stroke="#ff7d61" strokeWidth="2.5" opacity="0.85" />
      {PLANETS.map((p) => (
        <circle key={p.c} cx={p.x} cy={p.y} r={p.r} fill={p.c} stroke="#0b1147" strokeWidth="1.5" />
      ))}
      <circle cx="110" cy="110" r="92" fill="none" stroke="#a6f0dc" strokeWidth="4" />
    </svg>
  )
}

/** One band that leads to Mind Kundali. Used where the visitor is already asking "why am I like this?". */
export function MindKundaliBand({ lang, placement }: { lang: Lang; placement: MindKundaliPlacement }): React.JSX.Element {
  const copy = mindKundali.band[placement]
  return (
    <section aria-labelledby={`mk-band-${placement}`} className="bg-[#1b2673] px-5 py-12 text-white sm:px-8 sm:py-16" data-mind-kundali-band={placement}>
      <div className="mx-auto grid max-w-[1040px] items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-14">
        <SkyDrawing />
        <div className="text-center sm:text-left">
          <h2 id={`mk-band-${placement}`} className="text-[28px] font-bold leading-tight sm:text-[38px]">{copy.title[lang]}</h2>
          <p className="mx-auto mt-3 max-w-[34em] text-[17px] leading-relaxed text-white/90 sm:mx-0 sm:text-[19px]">{copy.text[lang]}</p>
          <MindKundaliLink href={MIND_KUNDALI_PATH[lang]} placement={placement} lang={lang}>{mindKundali.band.cta[lang]}</MindKundaliLink>
        </div>
      </div>
    </section>
  )
}
