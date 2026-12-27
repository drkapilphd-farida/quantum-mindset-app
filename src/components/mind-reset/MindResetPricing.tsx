"use client";

import { primaryCheckoutHref } from "@/config/site.config";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Eyebrow } from "../ui";
import { trackGaEvent } from "@/lib/analytics/ga4";

// Paid button link — read from the programs registry (site.config.ts).
const OVERTHINKING_CHECKOUT_HREF = primaryCheckoutHref('overthinkingReset');

// SECTION 10 — Pricing™. The single most important pricing-correction
// section: Card 1 (₹499) never lists live sessions; Card 2 (₹999) lists
// the same feature list PLUS a distinctly highlighted (bordered, icon,
// accent-colored) live-sessions line, not just another bullet in the
// same list. Both CTAs use the same real Classplus link — tier/price
// selection happens at Classplus checkout itself, same "all access
// lengths selected at checkout" pattern the old 3-tier courseLanding
// page already used (see OVERTHINKING_CHECKOUT_HREF's own doc
// comment).
export default function MindResetPricing(): React.JSX.Element {
  const { t } = useLanguage();
  const section = t.mindResetLanding.pricing;
  const { card1 } = section;

  return (
    <section id="pricing" className="border-b border-line px-6 py-20 sm:px-8">
      <div className="mx-auto max-w-content">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <div className="flex justify-center">
            <Eyebrow color="text-rose">{section.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-4 text-[26px] font-extrabold leading-tight sm:text-[32px]">{section.title}</h2>
        </div>

        <div className="mx-auto grid max-w-md grid-cols-1 gap-6">
          {/* Card 1 — primary, ₹499, no live sessions anywhere in this list */}
          <div className="flex flex-col rounded-sm border-2 border-rose bg-panel p-7 shadow-[0_16px_36px_rgba(166,97,107,0.14)] sm:p-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-rose">{card1.name}</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-[38px] font-extrabold text-ink">{card1.price}</span>
              <span className="text-[13px] text-ink-faint">{card1.period}</span>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-dim">{card1.desc}</p>

            <div className="mt-6 space-y-2.5">
              {card1.features.map((feature) => (
                <div key={feature} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-teal" aria-hidden="true" />
                  <p className="text-[13.5px] leading-relaxed text-ink-dim">{feature}</p>
                </div>
              ))}
            </div>

            <a
              href={OVERTHINKING_CHECKOUT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGaEvent("classplus_click", { location: "mind_reset_pricing_499" })}
              className="group mt-7 inline-flex items-center justify-center gap-2.5 rounded-sm bg-rose px-6 py-[14px] text-[14px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#b8757e]"
            >
              {card1.cta}
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
