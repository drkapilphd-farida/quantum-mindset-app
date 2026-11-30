import Image from "next/image";
import type { Lang } from "@/content/copy/global";
import { reviewAlt, reviewCaption, reviewThumb, reviewsByTag, YOUTUBE_CHANNEL, type Review } from "@/content/reviews";
import { VideoCard } from "@/components/v4/VideoCard";

// Telepathy workshop reviews (Reviews v5) in the old site's look.

const GROUP_CAPTION = { en: "Many voices, one workshop", hi: "एक वर्कशॉप, कई आवाज़ें" };
const MORE = { en: "Watch more reviews on YouTube →", hi: "YouTube पर और रिव्यू देखें →" };
const PHOTOS = [
  "/gallery/retreats/telepathy-card-circle.jpg",
  "/gallery/retreats/pair-practice-closeup.jpg",
  "/gallery/workshop-2026-ws03.jpg",
  "/gallery/retreats/pair-practice-silence.jpg",
  "/gallery/workshop-2026-ws07.jpg",
  "/gallery/workshop-2026-ws01.jpg",
] as const;
const PHOTO_ALT = { en: "Participants at a Mind Ur Mind workshop", hi: "Mind Ur Mind वर्कशॉप में प्रतिभागी" };

function Card({ review, lang }: { review: Review; lang: Lang }): React.JSX.Element {
  const vertical = review.kind === "short";
  return (
    <div className={`rounded-xl bg-white p-3 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)] ${vertical ? "mx-auto w-full max-w-[300px]" : "w-full"}`}>
      <VideoCard id={review.id} vertical={vertical} alt={reviewAlt(review)} caption={reviewCaption(review, lang)} thumbSrc={reviewThumb(review)} lang={lang} sizes={vertical ? "300px" : "(min-width: 768px) 360px, 92vw"} />
    </div>
  );
}

function Group({ lang }: { lang: Lang }): React.JSX.Element | null {
  const [group] = reviewsByTag("group");
  if (group === undefined) return null;
  return (
    <div className="rounded-xl bg-white p-3 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)]">
      <VideoCard id={group.id} vertical={false} alt={reviewAlt(group)} caption={GROUP_CAPTION[lang]} lang={lang} sizes="(min-width: 1120px) 1100px, 92vw" />
    </div>
  );
}

export function LabReviews6({ lang }: { lang: Lang }): React.JSX.Element {
  return (
    <div className="flex flex-col gap-8">
      <Group lang={lang} />
      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-3">
        {reviewsByTag("review").map((review) => (
          <Card key={review.id} review={review} lang={lang} />
        ))}
      </div>
      <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-ink underline decoration-gold/60 underline-offset-4">
        {MORE[lang]}
      </a>
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" data-photo-strip>
        {PHOTOS.map((src) => (
          <div key={src} className="relative aspect-[4/3] w-[260px] flex-none snap-start overflow-hidden rounded-xl md:w-[300px]">
            <Image src={src} alt={PHOTO_ALT[lang]} fill sizes="300px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomeReviews6({ lang }: { lang: Lang }): React.JSX.Element {
  const named = reviewsByTag("review").filter((r) => r.name !== undefined && r.kind === "video").slice(0, 3);
  return (
    <div className="flex flex-col gap-6">
      <Group lang={lang} />
      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-3">
        {named.map((review) => (
          <Card key={review.id} review={review} lang={lang} />
        ))}
      </div>
    </div>
  );
}

export function LiveShorts6({ lang }: { lang: Lang }): React.JSX.Element {
  return (
    <div className="grid max-w-[560px] grid-cols-2 gap-3">
      {reviewsByTag("live").map((review) => (
        <VideoCard key={review.id} id={review.id} vertical alt={reviewAlt(review)} lang={lang} sizes="(min-width: 768px) 270px, 45vw" />
      ))}
    </div>
  );
}

/** Any list of reviews in the 3-column grid (Mumbai: the two Mumbai names first). */
export function ReviewGrid6({ reviews, lang }: { reviews: readonly Review[]; lang: Lang }): React.JSX.Element {
  return (
    <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-3">
      {reviews.map((review) => (
        <Card key={review.id} review={review} lang={lang} />
      ))}
    </div>
  );
}
