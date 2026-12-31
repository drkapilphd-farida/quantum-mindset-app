'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, Check, ChevronLeft, ChevronRight, Hand, RotateCcw, Volume2, VolumeX, X } from 'lucide-react'
import { QSR_DEMO, type Demo } from '@/content/qsrDemoBook'
import { trackGaEvent } from '@/lib/analytics/ga4'
import { JoinButton, useJoin } from './QsrJoin'

// "Try it yourself": the learner flips a whole small book (eyes on one soft light at a time), picks the
// words that kept returning, then finds one answer by flipping. About a minute, no login, nothing stored.
// The numbers at the end are only what the visitor really did. Wording: src/content/qsrPage.ts and qsrPage.en.ts (demo).

type Stage = 'cover' | 'flip' | 'words' | 'question' | 'find' | 'answer' | 'done'

/** Both books have the same number of pages (see the test). The thin book is stacked, so one flip feels like a whole book going by. */
const PAGE_COUNT = QSR_DEMO.hi.book.pages.length
const SHEETS = PAGE_COUNT * 3
const FLIPS_PER_POINT = 2
const POINTS = [
  { x: 25, y: 26 },
  { x: 50, y: 52 },
  { x: 72, y: 76 },
] as const
const SHOW_PAGE_AFTER_MS = 9_000

const GOLD_BUTTON =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-r21-gold px-7 py-3 text-[17px] font-semibold text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-r21-cream focus-visible:ring-offset-2 focus-visible:ring-offset-r21-deep disabled:opacity-40'
const QUIET_BUTTON =
  'inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-r21-cream/35 px-4 text-[15px] font-semibold text-r21-cream transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-r21-gold disabled:opacity-35'

function step(name: string, lang: string, extra: Record<string, string | number> = {}): void {
  trackGaEvent('qsr_flip_demo', { step: name, lang, ...extra })
}

/** A page as a plain DOM node: pages are swapped many times a second, outside React. */
function pageNode({ book, question }: Demo, index: number, lit: boolean): HTMLElement {
  const page = book.pages[index]!
  const root = document.createElement('div')
  root.className = 'fd-page'
  const title = document.createElement('h4')
  title.textContent = page.title
  const text = document.createElement('p')
  const at = lit ? page.text.indexOf(question.mark) : -1
  if (at >= 0) {
    const mark = document.createElement('mark')
    mark.textContent = question.mark
    text.append(page.text.slice(0, at), mark, page.text.slice(at + question.mark.length))
  } else {
    text.textContent = page.text
  }
  const number = document.createElement('span')
  number.textContent = String(index + 1)
  const key = document.createElement('b')
  key.textContent = page.key
  root.append(title, text, key, number)
  return root
}

function shuffled<T>(items: readonly T[]): T[] {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j]!, list[i]!]
  }
  return list
}

export function FlipDemo(): React.JSX.Element {
  const { qsr, lang } = useJoin()
  const c = qsr.demo
  const demo = QSR_DEMO[lang]
  const { book: small, words: wordList, question } = demo
  const [stage, setStage] = useState<Stage>('cover')
  const [point, setPoint] = useState(0)
  const [flips, setFlips] = useState(0)
  const [totalFlips, setTotalFlips] = useState(0)
  const [between, setBetween] = useState(false)
  const [running, setRunning] = useState(false)
  const [holding, setHolding] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [canShow, setCanShow] = useState(false)
  /** They asked to be shown the page: then we do not say they found it themselves. */
  const [helped, setHelped] = useState(false)
  const [sound, setSound] = useState(false)
  const [words, setWords] = useState<string[]>([])
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set())
  const [checked, setChecked] = useState(false)
  const [wrong, setWrong] = useState<ReadonlySet<number>>(new Set())

  const under = useRef<HTMLDivElement>(null)
  const leaves = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const sheet = useRef(0)
  const holdStart = useRef(0)
  /** Keep going at the next point: the finger is still down, or a tap started it. */
  const keepGoing = useRef(false)
  const soundOn = useRef(false)
  const audio = useRef<AudioContext | null>(null)
  soundOn.current = sound

  const options = useMemo(() => question.options.map((label, index) => ({ label, index })), [question])

  const draw = useCallback((lit = false) => {
    under.current?.replaceChildren(pageNode(demo, sheet.current % PAGE_COUNT, lit))
    stackRef.current?.style.setProperty('--left', String(1 - (sheet.current % SHEETS) / SHEETS))
  }, [demo])

  const rustle = useCallback(() => {
    if (!soundOn.current) return
    try {
      const ctx = (audio.current ??= new AudioContext())
      const length = Math.floor(ctx.sampleRate * 0.035)
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2 * 0.12
      const source = ctx.createBufferSource()
      const filter = ctx.createBiquadFilter()
      source.buffer = buffer
      source.playbackRate.value = 0.8 + Math.random() * 0.5
      filter.type = 'highpass'
      filter.frequency.value = 1400
      source.connect(filter).connect(ctx.destination)
      source.start()
    } catch {
      // No sound is fine.
    }
  }, [])

  // The riffle: sheets go by, never at an even speed (slow, fast, slow), while `running`.
  useEffect(() => {
    if (!running || (stage !== 'flip' && stage !== 'find')) return undefined
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const base = stage === 'find' ? 3.4 : 9.5
    let frame = 0
    let last = performance.now()
    let owed = 0
    const tick = (now: number): void => {
      frame = requestAnimationFrame(tick)
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const speed = calm ? 3 : base * (1 + (stage === 'find' ? 0.15 : 0.45) * Math.sin(now / 620) + 0.15 * Math.sin(now / 240))
      owed += speed * dt
      if (owed < 1) return
      owed -= 1
      if (!calm && leaves.current) {
        const leaf = document.createElement('div')
        leaf.className = 'fd-leaf'
        leaf.append(pageNode(demo, sheet.current % PAGE_COUNT, false))
        leaves.current.append(leaf)
        const turn = leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-60deg) skewY(-2deg)', offset: 0.45 }, { transform: 'rotateY(-168deg)' }], { duration: stage === 'find' ? 300 : 230, easing: 'ease-in' })
        turn.onfinish = () => leaf.remove()
      }
      sheet.current += 1
      rustle()
      draw()
      if (stage === 'flip' && sheet.current % SHEETS === 0) {
        setFlips((n) => n + 1)
        setTotalFlips((n) => n + 1)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, stage, draw, rustle, demo])

  // Enough flips here: rest a moment, then the light moves to the next point (or the book closes).
  useEffect(() => {
    if (stage !== 'flip' || flips < FLIPS_PER_POINT) return undefined
    setRunning(false)
    setBetween(true)
    const id = window.setTimeout(() => {
      setBetween(false)
      setFlips(0)
      if (point + 1 < POINTS.length) {
        setPoint(point + 1)
        setRunning(keepGoing.current)
        return
      }
      setWords(shuffled([...wordList.real, ...wordList.decoy]))
      setStage('words')
      step('flipped', lang)
    }, 1_100)
    return () => window.clearTimeout(id)
  }, [flips, point, stage, lang, wordList])

  useEffect(() => {
    if (stage === 'flip' || stage === 'find') draw()
    if (stage !== 'find') return undefined
    const id = window.setTimeout(() => setCanShow(true), SHOW_PAGE_AFTER_MS)
    return () => window.clearTimeout(id)
  }, [stage, draw])

  // On a phone each step fits one screen: bring its top into view when the step changes.
  const toTop = useCallback(() => {
    const top = root.current?.getBoundingClientRect().top ?? 0
    if (top < 0 || top > 90) window.scrollBy({ top: top - 28, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [])
  useEffect(() => {
    if (stage !== 'cover' && window.innerWidth < 768) toTop()
  }, [stage, toTop])

  // Each new screen is announced and reachable by keyboard; the cover is left alone on page load.
  useEffect(() => {
    if (stage !== 'cover' && stage !== 'flip' && stage !== 'find') panel.current?.focus({ preventScroll: true })
  }, [stage])

  function open(): void {
    sheet.current = 0
    setPoint(0)
    setFlips(0)
    setTotalFlips(0)
    setPicked(new Set())
    setChecked(false)
    setWrong(new Set())
    setStopped(false)
    setCanShow(false)
    setHelped(false)
    setStage('flip')
    step('open', lang)
  }

  // Press and hold to flip, like a thumb on the edge of a book. A quick tap keeps it going by itself.
  function press(): void {
    const start = !running && !between
    holdStart.current = start ? performance.now() : 0
    keepGoing.current = start
    setHolding(start)
    setRunning(start)
  }
  function release(): void {
    if (holdStart.current !== 0 && performance.now() - holdStart.current > 350) {
      keepGoing.current = false
      setRunning(false)
    }
    holdStart.current = 0
    setHolding(false)
  }

  function goFind(): void {
    sheet.current = Math.floor(Math.random() * 3)
    setStopped(false)
    setStage('find')
    setRunning(true)
  }
  function stop(): void {
    setRunning(false)
    setStopped(true)
    leaves.current?.replaceChildren()
    draw(sheet.current % PAGE_COUNT === question.page)
  }
  function turn(by: number): void {
    sheet.current = (sheet.current + by + SHEETS) % SHEETS
    draw(sheet.current % PAGE_COUNT === question.page)
  }
  function showPage(): void {
    sheet.current = question.page
    setHelped(true)
    stop()
    toTop()
  }

  function choose(index: number): void {
    if (index === question.answer) {
      setStage('done')
      step('done', lang, { words: caught })
      return
    }
    setWrong((prev) => new Set(prev).add(index))
  }

  const real = wordList.real
  const caught = [...picked].filter((word) => real.includes(word)).length
  const light = POINTS[point]!
  const bookOpen = stage === 'flip' || stage === 'find'

  const book = (
    <div className="fd-scene" ref={stackRef}>
      <style>{CSS}</style>
      <div className={`fd-book ${bookOpen ? 'is-open' : ''}`}>
        <div className="fd-edges" aria-hidden="true" />
        <div className="fd-face" ref={under} aria-live={stopped ? 'polite' : 'off'} />
        <div className="fd-leaves" ref={leaves} aria-hidden="true" />
        {stage === 'flip' && <div className="fd-light" style={{ left: `${light.x}%`, top: `${light.y}%` }} aria-hidden="true" />}
        <div className="fd-cover" aria-hidden="true">
          <span className="fd-rule" />
          <strong className="r21-h px-[8%]">{small.title}</strong>
          <span className="fd-rule" />
          <small>{small.author}</small>
        </div>
        {/* The whole book is the button: open it, flip it, or stop it. */}
        {stage === 'cover' && <button type="button" className="fd-hit" onClick={open} aria-label={c.open} />}
        {stage === 'flip' && (
          <button
            type="button"
            className="fd-hit"
            aria-label={running ? c.pause : c.hold}
            aria-pressed={running}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              press()
            }}
            onPointerUp={release}
            onPointerCancel={() => {
              holdStart.current = 1
              release()
            }}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => {
              if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                e.preventDefault()
                press()
                holdStart.current = 0
                setHolding(false)
              }
            }}
          />
        )}
        {stage === 'find' && !stopped && <button type="button" className="fd-hit" onClick={stop} aria-label={c.findHint} />}
      </div>
    </div>
  )

  return (
    <div ref={root} data-hide-sticky data-flip-demo={stage} className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(232,163,61,0.2),transparent)]" />
      <div className={`relative mx-auto max-w-2xl text-center ${stage === 'cover' ? '' : 'max-md:hidden'}`}>
        <h2 id="qsr-demo-title" className="r21-h text-[27px] leading-tight text-r21-cream sm:text-[40px]">
          {c.title}
        </h2>
        <p className="r21-body mt-3 text-r21-cream-dim">{c.lead}</p>
      </div>

      <div className="relative mx-auto mt-7 grid max-w-[940px] items-center gap-6 md:grid-cols-[380px_1fr] md:gap-14">
        <div className={stage === 'words' || stage === 'question' || stage === 'answer' || stage === 'done' ? 'hidden md:block' : ''}>{book}</div>

        <div ref={panel} tabIndex={-1} className="relative z-10 mx-auto flex w-full max-w-[460px] flex-col items-center gap-4 text-center outline-none md:min-h-[400px] md:justify-center">
          {stage === 'cover' && (
            <>
              <button type="button" onClick={open} className={`${GOLD_BUTTON} w-full sm:w-auto sm:min-w-[280px]`} data-demo-open>
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                {c.open}
              </button>
              <p className="text-[14.5px] leading-relaxed text-r21-cream-dim">{c.warn}</p>
            </>
          )}

          {stage === 'flip' && (
            <>
              <div>
                <p className="r21-h text-[21px] text-r21-gold sm:text-[26px]" aria-live="polite">
                  {point + 1}/{POINTS.length} · {c.points[point]}
                </p>
                <p className="mt-1 text-[16px] text-r21-cream">{c.gaze}</p>
                <p className="text-[14.5px] text-r21-cream-dim">{c.dontRead}</p>
              </div>
              <div className="flex w-full max-w-[280px] gap-1.5" aria-hidden="true">
                {POINTS.map((_, i) => (
                  <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                    <span className="block h-full rounded-full bg-r21-gold transition-[width] duration-300" style={{ width: i < point ? '100%' : i > point ? '0%' : `${Math.min(1, flips / FLIPS_PER_POINT) * 100}%` }} />
                  </span>
                ))}
              </div>
              <p className="flex min-h-[48px] items-center gap-2 text-[17px] font-semibold text-r21-cream" data-demo-hold={running}>
                <Hand className="h-5 w-5 flex-none text-r21-gold" aria-hidden="true" />
                {holding ? c.holding : running || (between && keepGoing.current) ? c.pause : c.hold}
              </p>
              {!running && !between && <p className="-mt-3 text-[14px] text-r21-cream-dim">{c.tapHint}</p>}
              <button type="button" onClick={() => setSound((s) => !s)} aria-pressed={sound} className={QUIET_BUTTON}>
                {sound ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />}
                {sound ? c.soundOff : c.soundOn}
              </button>
            </>
          )}

          {stage === 'words' && (
            <>
              <h3 className="r21-h text-[23px] text-r21-cream sm:text-[28px]">{c.wordsTitle}</h3>
              <div className="grid w-full grid-cols-2 gap-3" role="group" aria-label={c.wordsTitle}>
                {words.map((word) => {
                  const on = picked.has(word)
                  const isReal = real.includes(word)
                  const look = checked ? (isReal ? 'border-r21-teal bg-r21-teal text-white' : on ? 'border-r21-rose bg-r21-rose/25 text-r21-cream' : 'border-white/10 text-r21-cream-dim') : on ? 'border-r21-gold bg-r21-gold text-r21-deep' : 'border-r21-cream/30 bg-white/5 text-r21-cream'
                  return (
                    <button
                      key={word}
                      type="button"
                      disabled={checked}
                      aria-pressed={on}
                      onClick={() =>
                        setPicked((prev) => {
                          const next = new Set(prev)
                          if (next.has(word)) next.delete(word)
                          else if (next.size < 4) next.add(word)
                          return next
                        })
                      }
                      className={`flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border-2 px-3 text-[19px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-r21-gold ${look}`}
                      data-demo-word={isReal ? 'real' : 'decoy'}
                    >
                      {checked && isReal && <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />}
                      {checked && !isReal && on && <X className="h-5 w-5" strokeWidth={3} aria-hidden="true" />}
                      {word}
                    </button>
                  )
                })}
              </div>
              {checked ? (
                <>
                  <p className="r21-h text-[22px] text-r21-gold" role="status">
                    {caught}/4 · {c.wordsDone[caught]}
                  </p>
                  <button type="button" onClick={() => setStage('question')} className={`${GOLD_BUTTON} w-full`} data-demo-next>
                    {c.next}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={picked.size < 4}
                  onClick={() => {
                    setChecked(true)
                    step('words', lang, { words: caught })
                  }}
                  className={`${GOLD_BUTTON} w-full`}
                  data-demo-check
                >
                  {c.wordsButton}
                </button>
              )}
            </>
          )}

          {stage === 'question' && (
            <div className="flex w-full flex-col items-center justify-center gap-5 max-md:min-h-[62svh]">
              <p className="text-[16px] text-r21-cream-dim">{c.findTitle}</p>
              <h3 className="r21-h text-[25px] leading-snug text-r21-cream sm:text-[30px]">{question.q}</h3>
              <button type="button" onClick={goFind} className={`${GOLD_BUTTON} w-full`} data-demo-find>
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                {c.findStart}
              </button>
            </div>
          )}

          {stage === 'find' && (
            <>
              <h3 className="r21-h text-[20px] leading-snug text-r21-gold sm:text-[25px]">{question.q}</h3>
              <p className="text-[16px] text-r21-cream" role="status">
                {stopped ? c.findStopped : c.findHint}
              </p>
              {stopped ? (
                <>
                  <button type="button" onClick={() => setStage('answer')} className={`${GOLD_BUTTON} w-full`} data-demo-got>
                    {c.got}
                  </button>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button type="button" onClick={() => turn(-1)} className={QUIET_BUTTON} aria-label={c.prev}>
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStopped(false)
                        setRunning(true)
                      }}
                      className={QUIET_BUTTON}
                    >
                      {c.again}
                    </button>
                    <button type="button" onClick={() => turn(1)} className={QUIET_BUTTON} aria-label={c.fwd}>
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </>
              ) : null}
              {canShow && (
                <button type="button" onClick={showPage} className="min-h-[44px] px-3 text-[15px] font-semibold text-r21-cream-dim underline underline-offset-4" data-demo-show>
                  {c.show}
                </button>
              )}
            </>
          )}

          {stage === 'answer' && (
            <>
              <h3 className="r21-h text-[23px] leading-snug text-r21-cream sm:text-[28px]">{question.q}</h3>
              <div className="flex w-full flex-col gap-2.5">
                {options.map(({ label, index }) => (
                  <button
                    key={label}
                    type="button"
                    disabled={wrong.has(index)}
                    onClick={() => choose(index)}
                    className={`min-h-[54px] rounded-2xl border-2 px-4 py-2 text-left text-[17px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-r21-gold ${wrong.has(index) ? 'border-white/10 text-r21-cream-dim line-through' : 'border-r21-cream/30 bg-white/5 text-r21-cream hover:border-r21-gold'}`}
                    data-demo-option={index}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {wrong.size > 0 && (
                <>
                  <p className="text-[16px] font-semibold text-r21-gold" role="status">
                    {c.wrong}
                  </p>
                  <button type="button" onClick={goFind} className={QUIET_BUTTON}>
                    {c.findStart}
                  </button>
                </>
              )}
            </>
          )}

          {stage === 'done' && (
            <>
              <p className="flex items-center gap-2 text-[17px] font-semibold text-r21-cream" role="status">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-r21-teal text-white">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                </span>
                {helped || wrong.size > 0 ? c.right : c.rightOwn}
              </p>
              <h3 className="r21-h text-[26px] text-r21-cream sm:text-[32px]">{c.doneTitle}</h3>
              <ul className="grid w-full grid-cols-3 gap-2.5" data-demo-result={`${totalFlips}/${caught}`}>
                {[
                  [String(totalFlips), c.doneFlips],
                  [`${caught}/4`, c.doneWords],
                  ['1', c.doneAnswer],
                ].map(([value, label]) => (
                  <li key={label} className="rounded-2xl border border-r21-gold/40 bg-white/5 px-2 py-4">
                    <span className="r21-h block text-[30px] leading-none text-r21-gold">{value}</span>
                    <span className="mt-2 block text-[13.5px] leading-snug text-r21-cream">{label}</span>
                  </li>
                ))}
              </ul>
              <p className="r21-body text-[16.5px] text-r21-cream">{c.bridge}</p>
              <JoinButton location="demo" className="w-full" />
              <p className="-mt-1 text-[14.5px] text-r21-cream-dim">{c.refund}</p>
              <button type="button" onClick={open} className="inline-flex min-h-[44px] items-center gap-2 px-3 text-[15px] font-semibold text-r21-cream underline underline-offset-4" data-demo-replay>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {c.replay}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

const CSS = `
.fd-scene{--left:1;perspective:1500px;width:min(76vw,310px,37svh);margin:0 auto;padding:6px 0 18px}
@media(min-width:768px){.fd-scene{width:360px}}
.fd-book{position:relative;aspect-ratio:3/4;transform:rotateX(8deg) rotateZ(-.6deg);transform-style:preserve-3d;container-type:inline-size;filter:drop-shadow(0 34px 34px rgba(0,0,0,.5))}
.fd-face,.fd-leaf,.fd-cover{position:absolute;inset:0;border-radius:3px 10px 10px 3px}
.fd-face,.fd-leaf{background:linear-gradient(90deg,#e6dcc3 0,#fbf6ea 9%,#fffdf6 60%,#f7f0de 100%);color:#2a2538;overflow:hidden}
.fd-leaves{position:absolute;inset:0;transform-style:preserve-3d;pointer-events:none}
.fd-leaf{transform-origin:left center;backface-visibility:hidden;box-shadow:0 0 22px rgba(20,16,40,.28);will-change:transform}
.fd-edges{position:absolute;inset:3px calc(-4px - 11px*var(--left)) calc(-4px - 9px*var(--left)) 5px;border-radius:3px 11px 11px 4px;background:repeating-linear-gradient(90deg,#efe5cd 0 1.5px,#cdbf9e 1.5px 3px);box-shadow:0 0 0 1px #b8a77f}
.fd-page{position:absolute;inset:0;padding:9% 8% 9% 12%;text-align:left}
.fd-page h4{font-size:8.4cqw;line-height:1.25;font-weight:700;margin:0 0 3.5cqw;color:#1b1f4a}
.fd-page p{font-size:7cqw;line-height:1.66;margin:0}
.fd-page b{position:absolute;left:12%;right:8%;top:70%;padding-top:3.5cqw;border-top:1px solid #d9c9a0;text-align:center;font-size:8.6cqw;line-height:1.3;font-weight:700;color:#1b1f4a}
.r21[lang='en'] .fd-page h4{font-size:7.7cqw}
.r21[lang='en'] .fd-page p{font-size:6.2cqw;line-height:1.52}
.r21[lang='en'] .fd-page b{font-size:7.8cqw;top:72%}
.fd-page span{position:absolute;bottom:4%;right:8%;font-size:4cqw;color:#7b7263}
.fd-page mark{background:#f6cf7c;color:inherit;border-radius:3px;padding:0 1px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.fd-light{position:absolute;width:46%;aspect-ratio:1.5;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(246,186,72,.62),rgba(246,186,72,.26) 62%,transparent);transition:left .7s ease,top .7s ease;pointer-events:none;mix-blend-mode:multiply}
.fd-cover{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;transform-origin:left center;backface-visibility:hidden;transition:transform .9s cubic-bezier(.4,.1,.2,1),opacity .2s .7s;background:linear-gradient(90deg,#0d1036 0,#262b6b 7%,#1f2460 12%,#2f3585 100%);color:#f7ecd4;box-shadow:inset 0 0 0 2px rgba(232,163,61,.55),inset 0 0 0 9px rgba(13,16,54,.25)}
.fd-cover strong{font-size:14cqw;line-height:1.15;color:#f3c472;text-align:center}
.fd-cover small{font-size:4.6cqw;letter-spacing:.08em}
.fd-rule{width:38%;height:1px;background:#e8a33d}
.fd-book.is-open .fd-cover{transform:rotateY(-165deg);opacity:0}
.fd-hit{position:absolute;inset:0 -14px -14px 0;border-radius:10px;background:transparent;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;outline:none}
.fd-hit:focus-visible{box-shadow:0 0 0 3px #e8a33d}
@media(prefers-reduced-motion:reduce){.fd-cover,.fd-light{transition:none}}
`
