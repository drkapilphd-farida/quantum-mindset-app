"use client";

import { Check } from "lucide-react";
import { sharpBrainEnrolment } from "@/config/site.config";
import { enrolT, type EnrolKey } from "@/lib/app-i18n/enrol";
import { useUiLang } from "@/lib/app-i18n/client";
import { inr } from "../copy";
import { BatchCheckout, useNextBatch } from "./SharpBrainPricing";

// The app's one Quantum Speed Reading offer (Dec 2026): the live batch, one price, then the
// same checkout as the website page (sign-in email + name → Razorpay); the server decides
// the amount. Must sit inside SharpBrainPricingProvider.

const FEATURES: readonly EnrolKey[] = ["plans.live.f1", "plans.f3", "plans.f4"];

export function SharpBrainPlans({ location }: { location: string }): React.JSX.Element {
  const t = enrolT(useUiLang());
  const next = useNextBatch();
  const price = inr(next?.amountInr ?? sharpBrainEnrolment.regularInr);

  return (
    <div className="w-full text-left" data-sharp-brain-plans="true" data-plan-checkout="live">
      <p className="text-base font-bold text-foreground">
        {t("plans.live.name")} · <span data-plan-price="live">{price}</span>{" "}
        <span className="text-xs font-medium text-muted-foreground">· {t("plans.oneTime")}</span>
      </p>
      <ul className="mt-3 space-y-1.5">
        {FEATURES.map((key) => (
          <li key={key} className="flex items-start gap-2 text-[13px] leading-snug text-foreground">
            <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>{t(key)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <BatchCheckout location={`${location}_live`} tone="app" hidePicker hideRegularPrice plan="live" buttonLabel={t("plans.live.cta")} />
      </div>
    </div>
  );
}
