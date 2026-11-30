"use client";

import { useState } from "react";
import Image from "next/image";
import type { Lang } from "@/content/copy/global";

// Dr. Kapil on Solomon Daniel's podcast (same video as the old home page). The
// player loads only when tapped.
const PODCAST_VIDEO_ID = "rVCdV4xGlYc";
const THUMB = "/podcast-videos/rVCdV4xGlYc-thumb.jpg";

export function PodcastEmbed({ title, lang }: { title: string; lang: Lang }): React.JSX.Element {
  const [play, setPlay] = useState(false);
  return (
    <figure className="max-w-[860px]">
      <div className="relative aspect-video w-full overflow-hidden rounded-[8px] bg-[#12100E]">
        {play ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${PODCAST_VIDEO_ID}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
        ) : (
          <button type="button" onClick={() => setPlay(true)} aria-label={lang === "hi" ? `वीडियो चलाएँ: ${title}` : `Play video: ${title}`} className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]">
            <Image src={THUMB} alt="" fill sizes="(min-width: 900px) 860px, 92vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FBF8F3]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#0F3D33">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[16px] font-semibold">{title}</figcaption>
    </figure>
  );
}
