'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { saveExerciseResult } from '@/features/exercise-core/actions/exerciseResults'
import type { FlipBook, LockedFlipBook } from './books'
import { toExerciseResult } from './resultMessage'

type FlipReadingPlayerProps = {
  books: FlipBook[]
  locked: LockedFlipBook[]
  hasAccess: boolean
  best: Record<string, number>
  lang: 'hi' | 'en'
  backLabel: string
  notSavedText: string
  plansHref: string
}

// Holds the player (public/flip-reading/index.html) in a frame of its own, so
// its styles and the app's styles never touch. It asks for the books when it
// is ready, and reports each finished session.
export function FlipReadingPlayer({ books, locked, hasAccess, best, lang, backLabel, notSavedText, plansHref }: FlipReadingPlayerProps): React.JSX.Element {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const router = useRouter()
  const [notSaved, setNotSaved] = useState(false)

  useEffect(() => {
    const onMessage = (event: MessageEvent<unknown>): void => {
      const frame = frameRef.current?.contentWindow
      if (event.origin !== window.location.origin || !frame || event.source !== frame) return
      const message = event.data as { source?: unknown; type?: unknown } | null
      if (message?.source !== 'flip-reading') return
      if (message.type === 'ready') {
        frame.postMessage({ source: 'flip-reading-host', type: 'init', books, locked, pro: hasAccess, best, lang }, window.location.origin)
      } else if (message.type === 'plans') {
        router.push(plansHref)
      } else if (message.type === 'result') {
        const result = toExerciseResult(message)
        if (result === null) return
        saveExerciseResult(result)
          .then((response) => setNotSaved(!response.ok))
          .catch(() => setNotSaved(true))
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [books, locked, hasAccess, best, lang, plansHref, router])

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-background">
      <div className="flex min-h-12 shrink-0 items-center gap-3 border-b px-2">
        <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel}
        </Link>
        {notSaved && (
          <p role="status" className="text-sm text-muted-foreground">
            {notSavedText}
          </p>
        )}
      </div>
      <iframe ref={frameRef} src="/flip-reading/index.html" title="Quantum Speed Reading: Flip Reading" className="w-full flex-1 border-0" />
    </div>
  )
}
