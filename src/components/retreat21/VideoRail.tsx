'use client'

import { VideoEmbed } from './ReviewVideo'

export type RailVideo = { id: string; short: boolean; title: string; thumb?: string }

// Video cards, each with its title in small text under it. Swipe sideways on
// phones, a 3-column grid on desktop. Used by /21-day-retreat ("What
// participants say") and the home page's reviews section.
export function VideoRail({ videos, playLabel }: { videos: ReadonlyArray<RailVideo>; playLabel: string }): React.JSX.Element {
  return (
    <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
      {videos.map((v) => (
        <li key={v.id} className="w-[78%] max-w-[320px] flex-none snap-center sm:w-[46%] lg:w-auto lg:max-w-none">
          <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white p-3">
            <div className="flex flex-1 items-center">
              <div className="w-full">
                <VideoEmbed id={v.id} short={v.short} label={v.title} playLabel={playLabel} showLabel={false} {...(v.thumb !== undefined ? { thumb: v.thumb } : {})} />
              </div>
            </div>
            <p className="px-1 pb-1 pt-3 text-[14px] leading-snug text-r21-ink">{v.title}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
