'use client'

import { useState } from 'react'
import type { FourDayCopy } from '@/content/fourDayClass'

// Interactive diagram for /4-day-class: the brain and heart in two states, plus
// the three numbered cards under it, which change with the button.
// "When the mind runs": Amygdala red and pulsing, Prefrontal cortex grey,
// Vagus nerve slow, SNS dominant, heart RED and fast.
// "When the mind is calm": Amygdala quiet, Prefrontal cortex and Vagus nerve
// green, PNS dominant, heart GREEN and slow.
// Plain SVG + CSS; motion stops for people who ask for reduced motion (the
// page-wide .r21 rule). Every label sits in its own empty margin and its line
// ends on the edge of the part it names, so no line crosses a name or the heart.

type Mode = 'running' | 'calm'

const RED = '#d6453d'
const GREEN = '#2f8f83'
const GREY = '#a3a3b3'

export function BrainGraph({ g }: { g: FourDayCopy['graph'] }): React.JSX.Element {
  const [mode, setMode] = useState<Mode>('running')
  const running = mode === 'running'
  const caption = running ? g.captionRunning : g.captionCalm
  const steps = running ? g.stepsRunning : g.stepsCalm

  const tab = (value: Mode, label: string): React.JSX.Element => (
    <button
      type="button"
      aria-pressed={mode === value}
      onClick={() => setMode(value)}
      className={`min-h-[48px] flex-1 rounded-full border-2 px-4 py-2.5 text-[16px] font-semibold leading-snug transition-colors ${
        mode === value ? (value === 'running' ? 'border-[#d6453d] bg-[#d6453d] text-white' : 'border-r21-teal bg-r21-teal text-white') : 'border-r21-night/25 bg-white text-r21-night hover:border-r21-night/60'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div>
      <div className="mx-auto max-w-[560px]">
        <div role="group" aria-label={g.toggleLabel} className="flex gap-3">
          {tab('running', g.running)}
          {tab('calm', g.calm)}
        </div>

        <div className="mt-5 rounded-3xl border border-r21-night/10 bg-white p-3 shadow-sm sm:p-5">
          <svg viewBox="0 0 360 372" role="img" aria-label={caption} className="h-auto w-full" data-mode={mode}>
            <style>{`
              @keyframes c4-beat { 0%,100% { transform: scale(1) } 45% { transform: scale(1.14) } }
              @keyframes c4-alarm { 0%,100% { opacity: .35; transform: scale(1) } 50% { opacity: .75; transform: scale(1.5) } }
              .c4-heart { transform-box: fill-box; transform-origin: center; animation: c4-beat var(--beat) ease-in-out infinite; }
              .c4-ring { transform-box: fill-box; transform-origin: center; animation: c4-alarm .9s ease-in-out infinite; }
              .c4-fill { transition: fill .5s ease, stroke .5s ease; }
              .c4-bar { transition: width .6s ease, x .6s ease; }
            `}</style>

            {/* brain silhouette: front (forehead) on the left */}
            <path d="M70 120c-4-46 34-78 78-74 24-18 70-16 94 6 36-2 66 28 60 66 14 20 6 52-18 62-6 22-34 34-56 24-18 14-44 12-58-4-22 8-48-2-56-20-26-6-40-34-44-60z" fill="#f3ebdd" stroke="#1b1f4a" strokeWidth="2" strokeLinejoin="round" />
            {/* cerebellum + brain stem */}
            <ellipse cx="248" cy="196" rx="38" ry="19" fill="#ece1cc" stroke="#1b1f4a" strokeWidth="2" />
            <path d="M196 188v34c0 6 4 10 10 10s10-4 10-10v-34z" fill="#ece1cc" stroke="#1b1f4a" strokeWidth="2" />

            {/* Prefrontal cortex: front of the brain */}
            <path className="c4-fill" d="M72 118c-3-40 28-70 66-70 4 26 2 60-8 86-14 6-34 2-46-4-8-2-11-6-12-12z" fill={running ? GREY : GREEN} fillOpacity={running ? 0.75 : 0.85} stroke={running ? '#7d7d90' : '#1f6b61'} strokeWidth="2" />
            {/* Amygdala: deep in the middle */}
            {running && <circle className="c4-ring" cx="180" cy="142" r="15" fill={RED} />}
            <circle className="c4-fill" cx="180" cy="142" r="12" fill={running ? RED : '#bfe1db'} stroke={running ? '#a22f29' : GREEN} strokeWidth="2" />

            {/* Vagus nerve: brain stem to heart */}
            <path className="c4-fill" d="M206 232c-26 20 24 36 4 62" fill="none" stroke={running ? GREY : GREEN} strokeWidth={running ? 3 : 5} strokeDasharray={running ? '5 6' : undefined} strokeLinecap="round" />

            {/* Heart: red and fast when the mind runs, green and slow when calm */}
            <g className="c4-heart" style={{ ['--beat' as string]: running ? '0.55s' : '1.9s' }}>
              <path className="c4-fill" d="M208 338c-34-22-46-36-46-52 0-14 11-24 23-24 10 0 19 6 23 15 4-9 13-15 23-15 12 0 23 10 23 24 0 16-12 30-46 52z" transform="translate(0 -4)" fill={running ? RED : GREEN} stroke={running ? '#a22f29' : '#1f6b61'} strokeWidth="2" />
            </g>

            {/* Labels. Each one sits in an empty margin; its line starts a little past the text and
                stops on the edge of the part it names (never over a name, never across the heart). */}
            <g fontSize="14" fontWeight="600" fill="#1e1e2a">
              <text x="6" y="22">{g.labels.pfc}</text>
              <path d="M70 29L104 80" stroke="#1b1f4a" strokeWidth="1.2" fill="none" />
              <circle cx="104" cy="80" r="2.6" fill="#1b1f4a" />

              <text x="354" y="86" textAnchor="end">{g.labels.amygdala}</text>
              <path d="M276 84L195 135" stroke="#1b1f4a" strokeWidth="1.2" fill="none" />
              <circle cx="195" cy="134" r="2.6" fill="#1b1f4a" />

              <text x="6" y="246">{g.labels.vagus}</text>
              <path d="M92 242L197 246" stroke="#1b1f4a" strokeWidth="1.2" fill="none" />
              <circle cx="197" cy="246" r="2.6" fill="#1b1f4a" />

              <text x="354" y="322" textAnchor="end">{g.labels.heart}</text>
              <path d="M312 314L266 303" stroke="#1b1f4a" strokeWidth="1.2" fill="none" />
              <circle cx="266" cy="303" r="2.6" fill="#1b1f4a" />
            </g>

            {/* SNS / PNS balance */}
            <g>
              <rect x="20" y="350" width="320" height="14" rx="7" fill="#ece8f5" />
              <rect className="c4-bar" x="20" y="350" width={running ? 256 : 80} height="14" rx="7" fill={RED} />
              <rect className="c4-bar" x={running ? 276 : 100} y="350" width={running ? 64 : 240} height="14" rx="7" fill={GREEN} />
              <text x="20" y="344" fontSize="13" fontWeight="700" fill="#a22f29">{g.labels.sns}</text>
              <text x="340" y="344" fontSize="13" fontWeight="700" fill="#1f6b61" textAnchor="end">{g.labels.pns}</text>
            </g>
          </svg>
        </div>
        <p aria-live="polite" className="r21-body mt-4 text-center text-[16px] font-medium text-r21-muted">{caption}</p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <ol className="space-y-3" data-graph-steps={mode}>
          {steps.map((s) => (
            <li key={`${mode}-${s.n}`} className="flex items-start gap-4 rounded-2xl border border-r21-night/10 bg-white p-4 shadow-sm">
              <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-[16px] font-bold text-white ${running ? 'bg-[#d6453d]' : 'bg-r21-teal'}`}>{s.n}</span>
              <span className="r21-body font-medium">{s.text}</span>
            </li>
          ))}
        </ol>
        <p className="r21-body mt-6 rounded-2xl border border-r21-teal/30 bg-r21-teal/10 p-5 font-medium">{g.way}</p>
      </div>
    </div>
  )
}
