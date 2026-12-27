"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import VideoReviewGrid from "@/components/VideoReviewGrid";
import {
  SHARP_BRAIN_PRICES,
  SITE_CONFIG_WHATSAPP_NUMBER,
  waLink,
} from "@/config/site.config";
import { buildWhatsAppLink } from "@/lib/analytics/utm";
import { SHARP_BRAIN_VIDEO_REVIEWS } from "@/config/sharpBrainVideoReviews";
import { reviewFrameSrc } from "@/lib/video/reviewFrames";
import { trackWhatsAppContact } from "@/lib/analytics/conversions";
import { BatchCheckout } from "@/features/sharp-brain-enrol/components/SharpBrainPricing";
import type { BuCopy } from "../copy";
import { reportChatText, type ReportFacts } from "../messages";
import type { BuSettings } from "../settings";
import { trackBu, type TrackContext } from "../tracking";
import { primaryBtn } from "./ui";

// The offer, on the SAME page right after the report: real reviews (privacy-
// enhanced embeds, IDs from admin), the real-numbers strip, both plans side
// by side with the existing Quantum Speed Reading checkout (UTM kept), the next batch
// (real values only, hidden when empty), WhatsApp with the user's own numbers,
// and a short FAQ. Must sit inside SharpBrainPricingProvider.

const inr = (n: number): string => `₹${n.toLocaleString("en-IN")}`;

function reviewCard(
  id: string,
  lang: "en" | "hi",
): {
  videoId: string;
  thumbnailSrc: string;
  frameShape: "S";
  caption?: string;
} {
  const known = SHARP_BRAIN_VIDEO_REVIEWS.find((v) => v.videoId === id);
  return {
    videoId: id,
    thumbnailSrc: reviewFrameSrc(id, known?.thumbFrame),
    frameShape: "S",
    ...(known !== undefined ? { caption: known.caption[lang] } : {}),
  };
}

export function OfferBlock({
  c,
  lang,
  settings,
  facts,
  track,
  initialPlan,
}: {
  c: BuCopy;
  lang: "en" | "hi";
  settings: BuSettings;
  facts: ReportFacts | null;
  track: TrackContext;
  initialPlan: "self" | "live" | null;
}): React.JSX.Element {
  // One plan only (Dec 2026): an old ?plan=self link opens the same live-batch checkout.
  const [chosen, setChosen] = useState<"live" | null>(initialPlan === null ? null : "live");
  const reviews = [
    settings.reviewVideoIds.parent,
    settings.reviewVideoIds.student,
  ]
    .filter((id) => id !== "")
    .map((id) => reviewCard(id, lang));
  const batchDate =
    settings.nextBatch.date === ""
      ? null
      : new Date(
          `${settings.nextBatch.date}T00:00:00+05:30`,
        ).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
          day: "numeric",
          month: "long",
          timeZone: "Asia/Kolkata",
        });
  const chatText =
    facts !== null
      ? reportChatText(facts, settings, lang)
      : lang === "hi"
        ? "नमस्ते Dr. Kapil, मुझे Quantum Speed Reading के बारे में जानना है।"
        : "Hi Dr. Kapil, I want to know about Quantum Speed Reading.";
  const choose = (plan: "live"): void => {
    setChosen(plan);
    trackBu("plan_clicked", track, { plan });
  };

  const planCard = (plan: "live"): React.JSX.Element => {
    return (
      <article
        className="flex flex-col rounded-3xl border-2 border-[#16a34a] bg-[#16a34a]/5 p-5"
        data-bu-plan={plan}
      >
        <h3 className="mt-2 text-xl text-foreground">{c.offer.liveName}</h3>
        <p className="text-sm text-muted-foreground">{c.offer.liveSub}</p>
        <p className="mt-3 font-heading text-[2rem] leading-none text-foreground tabular-nums">
          {inr(SHARP_BRAIN_PRICES.liveInr)}{" "}
          <span className="text-sm font-medium text-muted-foreground">
            · {c.offer.oneTime}
          </span>
        </p>
        {batchDate !== null && (
          <p
            className="mt-2 text-sm font-semibold text-foreground"
            data-bu-batch
          >
            {c.offer.batch(batchDate, settings.nextBatch.seatsLeft)}
          </p>
        )}
        <div className="mt-4">
          {chosen === plan ? (
            <BatchCheckout
              location={`brain_unlock_${plan}`}
              tone="app"
              hidePicker
              hideRegularPrice
              plan="live"
              buttonLabel={c.offer.liveCta}
            />
          ) : (
            <button
              type="button"
              className={primaryBtn}
              onClick={() => choose(plan)}
              data-bu-choose={plan}
            >
              {c.offer.liveCta}
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      id="plans"
      className="flex scroll-mt-20 flex-col gap-6 border-t-2 border-border pt-6"
      data-bu-offer
    >
      {reviews.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl text-foreground">{c.offer.reviewsTitle}</h2>
          <VideoReviewGrid
            videos={reviews}
            aspectRatioClassName="aspect-[9/16]"
            gridClassName="grid grid-cols-2 gap-3"
          />
        </div>
      )}

      {settings.numbersStrip.length > 0 && (
        <div className="play-card flex flex-col gap-2 p-4" data-bu-strip>
          <p className="text-sm font-semibold text-muted-foreground">
            {c.offer.stripTitle}
          </p>
          <ul className="flex flex-wrap gap-2">
            {settings.numbersStrip.map((n) => (
              <li
                key={n}
                className="rounded-full bg-[#c2410c] px-3 py-1 text-sm font-bold text-white tabular-nums"
              >
                {n}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <h2 className="text-2xl text-foreground">{c.offer.plansTitle}</h2>
        <div className="grid grid-cols-1 gap-4">{planCard("live")}</div>
        <p className="text-sm text-muted-foreground" data-bu-guarantee>
          {lang === "hi"
            ? "पहली 2 Live classes में शामिल होइए। ठीक न लगे तो तीसरी class से पहले WhatsApp कर दीजिए: पूरे पैसे वापस।"
            : "Join the first 2 live classes. If it isn’t right for you, WhatsApp us before the 3rd class for a full refund."}{" "}
          <Link
            href="/programs/quantum-speed-reading#guarantee"
            className="font-semibold text-foreground underline underline-offset-2"
          >
            {c.offer.guaranteeLink}
          </Link>
        </p>
      </div>

      <a
        href={waLink(chatText)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          // The visit's UTM tags go into the message (read at tap time, never during render).
          e.preventDefault();
          trackWhatsAppContact("Brain Unlock");
          window.open(
            buildWhatsAppLink(SITE_CONFIG_WHATSAPP_NUMBER, chatText),
            "_blank",
            "noopener,noreferrer",
          );
        }}
        className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#0b7a3e] px-5 text-lg font-bold text-white"
        data-bu-whatsapp
        data-contact-tracked
      >
        {c.offer.whatsapp}
      </a>

      <div className="flex flex-col gap-2">
        <h2 className="text-xl text-foreground">{c.offer.faqTitle}</h2>
        {c.offer.faq.map((f) => (
          <details key={f.q} className="play-card group p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-base font-bold text-foreground">
              {f.q}
              <span
                className="text-muted-foreground transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-2 flex gap-2 text-base text-foreground">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
