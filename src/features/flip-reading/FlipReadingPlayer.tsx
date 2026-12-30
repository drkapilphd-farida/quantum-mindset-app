'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { saveExerciseResult } from '@/features/exercise-core/actions/exerciseResults'
import { createChapterMap } from '@/features/memory-studio/chapterActions'
import type { ChapterIdea, ChapterQuestion } from '@/features/memory-studio/chapterBook'
import type { AppLang } from '@/lib/app-i18n/languages'
import type { FlipBook, LockedFlipBook } from './books'
import type { FlipDay } from './flipDays'
import { parseAiRequest, toExerciseResult } from './resultMessage'

/** The learner's own chapter, handed over ready-made (from Chapter & Book). */
export type GivenChapter = { title: string; text: string; ideas: ChapterIdea[]; questions: ChapterQuestion[] }

export type FlipReadingContent = {
  books: FlipBook[]
  locked: LockedFlipBook[]
  hasAccess: boolean
  best: Record<string, number>
  /** Keeps two learners' books apart on a shared phone. */
  learnerKey: string
}

type FlipReadingPlayerProps = FlipReadingContent & {
  lang: 'hi' | 'en'
  uiLang: AppLang
  plansHref: string
  notSavedText: string
  assign?: FlipDay | null
  given?: GivenChapter | null
  day?: { day: number; isReplay: boolean } | null
  onDone?: () => void
  className?: string
}

// Holds the player (public/flip-reading/index.html) in a frame of its own, so
// its styles and the app's styles never touch. It asks for the books when it
// is ready, asks for AI questions about the learner's own book (only after the
// learner has said yes inside the player), and reports each finished session.
export function FlipReadingPlayer({ books, locked, hasAccess, best, learnerKey, lang, uiLang, plansHref, notSavedText, assign = null, given = null, day = null, onDone, className }: FlipReadingPlayerProps): React.JSX.Element {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const router = useRouter()
  const [notSaved, setNotSaved] = useState(false)
  // The listener below is set up once; it always reads the newest values from here.
  const latest = useRef({ books, locked, hasAccess, best, lang, uiLang, plansHref, assign, given, day, onDone })
  latest.current = { books, locked, hasAccess, best, lang, uiLang, plansHref, assign, given, day, onDone }

  useEffect(() => {
    const onMessage = (event: MessageEvent<unknown>): void => {
      const frame = frameRef.current?.contentWindow
      if (event.origin !== window.location.origin || !frame || event.source !== frame) return
      const message = event.data as { source?: unknown; type?: unknown } | null
      if (message?.source !== 'flip-reading') return
      const now = latest.current
      const send = (data: Record<string, unknown>): void => frame.postMessage({ source: 'flip-reading-host', ...data }, window.location.origin)

      if (message.type === 'ready') {
        const assignment = now.assign === null && now.given === null ? null : { ...(now.assign ?? { book: 'own', mode: 'starter' }), ...(now.given === null ? {} : { given: true }) }
        send({ type: 'init', books: now.books, locked: now.locked, pro: now.hasAccess, ai: now.hasAccess, best: now.best, lang: now.lang, assign: assignment, given: now.given })
      } else if (message.type === 'plans') {
        router.push(now.plansHref)
      } else if (message.type === 'done') {
        now.onDone?.()
      } else if (message.type === 'ai') {
        const request = parseAiRequest(message)
        if (request === null) return
        createChapterMap({ title: request.title, text: request.text, source: 'upload', lang: now.uiLang })
          .then((res) => send(res.ok ? { type: 'ai', n: request.n, ok: true, ideas: res.map.ideas, questions: res.map.questions } : { type: 'ai', n: request.n, ok: false, error: res.error }))
          .catch(() => send({ type: 'ai', n: request.n, ok: false, error: 'unavailable' }))
      } else if (message.type === 'result') {
        const result = toExerciseResult(message, now.day)
        if (result === null) return
        saveExerciseResult(result)
          .then((response) => setNotSaved(!response.ok))
          .catch(() => setNotSaved(true))
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [router])

  return (
    <div className={className ?? 'flex min-h-0 flex-1 flex-col'}>
      {notSaved && (
        <p role="status" className="shrink-0 border-b px-4 py-2 text-sm text-muted-foreground">
          {notSavedText}
        </p>
      )}
      <iframe ref={frameRef} src={`/flip-reading/index.html?u=${encodeURIComponent(learnerKey)}`} title="Quantum Speed Reading: Flip Reading" className="min-h-0 w-full flex-1 border-0" />
    </div>
  )
}
