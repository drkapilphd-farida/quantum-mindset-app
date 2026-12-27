'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { REVIEW_VIDEOS, type ReviewVideoKey } from '@/config/retreat21'

// Lightweight YouTube embed: thumbnail + play button first; the player iframe
// (privacy-friendly domain) loads only when the visitor taps it.
// The thumbnail is YouTube's own mid-video frame (hq2), so no custom thumbnail text shows.
// Shorts → vertical 9:16 box (max 300px, centered). Normal videos → 16:9.
export function VideoEmbed({ id, short, label, playLabel, showLabel = true, thumb, maxWidthClass = 'max-w-[300px]', zoomTop = false }: { id: string; short: boolean; label: string; playLabel: string; showLabel?: boolean; thumb?: string; maxWidthClass?: string; zoomTop?: boolean }): React.JSX.Element {
  const [playing, setPlaying] = useState(false)
  const box = short ? `mx-auto aspect-[9/16] w-full ${maxWidthClass}` : 'aspect-video w-full'

  if (playing) {
    return (
      <div className={`${box} overflow-hidden rounded-2xl bg-black`}>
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
      className={`group relative block ${box} overflow-hidden rounded-2xl bg-r21-night`}
    >
      <Image src={thumb ?? `https://img.youtube.com/vi/${id}/hq2.jpg`} alt={label} fill sizes={short ? '300px' : '(min-width: 1024px) 520px, 92vw'} className={zoomTop ? "origin-top scale-[1.7] object-cover" : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"} loading="lazy" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-r21-gold text-r21-deep shadow-xl transition-transform group-hover:scale-110">
        <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
      </span>
      {showLabel && <span className="absolute bottom-3 left-4 right-4 text-left text-[14px] font-medium text-white">{label}</span>}
    </button>
  )
}

// Skill-box video. An empty ID in src/config/retreat21.ts hides the box
// completely; adding the ID later shows it again.
export function ReviewVideo({ videoKey, label, playLabel }: { videoKey: ReviewVideoKey; label: string; playLabel: string }): React.JSX.Element | null {
  const { id, short } = REVIEW_VIDEOS[videoKey]
  if (id === '') return null
  return <VideoEmbed id={id} short={short} label={label} playLabel={playLabel} />
}
