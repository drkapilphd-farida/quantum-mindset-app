"use client";

import { useState } from "react";
import Image from "next/image";
import type { Lang } from "@/content/copy/global";

// A YouTube review that costs nothing until tapped (Reviews v5 §3): only the
// thumbnail (i.ytimg.com/vi/<id>/hqdefault.jpg) loads with the page; a click
// puts the youtube-nocookie iframe in the same place, autoplaying.
// Shorts use the same embed in a 9:16 box.

const PLAY = { en: "Play video", hi: "वीडियो चलाएँ" };

export function VideoCard({ id, vertical, alt, caption, lang, sizes, priority = false, thumbSrc }: { id: string; vertical: boolean; alt: string; caption?: string | undefined; lang: Lang; sizes: string; priority?: boolean; thumbSrc?: string }): React.JSX.Element {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="flex flex-col" data-video={id}>
      <div className={`relative w-full overflow-hidden rounded-[8px] bg-[#12100E] ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={alt}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${PLAY[lang]}: ${alt}`}
            className="group absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 "
          >
            <Image src={thumbSrc ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={alt} fill sizes={sizes} priority={priority} className="object-cover opacity-90 transition-opacity group-hover:opacity-100" />
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2A93B] shadow-[0_6px_18px_rgba(14,27,44,0.35)] transition-transform group-hover:scale-105">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#0E1B2C">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      {caption !== undefined && <figcaption className="mt-2 text-[15px] font-semibold leading-[1.45] text-ink">{caption}</figcaption>}
    </figure>
  );
}
