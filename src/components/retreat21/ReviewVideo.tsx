'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { REVIEW_VIDEO_IDS, REVIEW_VIDEO_NUMBER, type ReviewVideoKey } from '@/config/retreat21'

// Review video box (16:9). No video ID in src/config/retreat21.ts → a dashed
// placeholder with the label. With an ID → the YouTube thumbnail first; the
// player iframe loads only when the visitor taps it (privacy-friendly domain).
export function ReviewVideo({ videoKey, label, playLabel }: { videoKey: ReviewVideoKey; label: string; playLabel: string }): React.JSX.Element {
  const id = REVIEW_VIDEO_IDS[videoKey]
  const [playing, setPlaying] = useState(false)

  if (id === '') {
    return (
      <div
        role="img"
        aria-label={label}
        data-review-video-placeholder={videoKey}
        className="flex aspect-video w-full flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-r21-night/30 bg-white/60 px-4 text-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-r21-night/10 text-r21-night">
          <Play className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true" />
        </span>
        <span className="r21-h text-[26px] leading-none text-r21-night">#{REVIEW_VIDEO_NUMBER[videoKey]}</span>
        <span className="text-[14.5px] font-medium leading-snug text-r21-muted">{label}</span>
      </div>
    )
  }

  if (playing) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={label}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${playLabel}: ${label}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-r21-night"
    >
      <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 520px, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-r21-gold text-r21-deep shadow-xl transition-transform group-hover:scale-110">
        <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
      </span>
      <span className="absolute bottom-3 left-4 right-4 text-left text-[14px] font-medium text-white">{label}</span>
    </button>
  )
}
