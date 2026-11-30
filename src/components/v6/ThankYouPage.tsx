import { Suspense } from "react";
import type { Lang } from "@/content/copy/global";
import { waLink } from "@/components/v4/links";
import { Shell6 } from "./Shell";
import { ThankYouBody, ThankYouByProgram } from "./ThankYouBody";

// /thank-you (noindex) in the old design. Razorpay Payment Pages return here
// with ?program= (lab, r21-week1, r21-two, r21-full, mumbai); the browser
// Purchase fires with that program's value and event_id = the payment id.
export function ThankYouPage6({ lang }: { lang: Lang }): React.JSX.Element {
  const wa = waLink(lang, "thankYou");
  return (
    <Shell6 lang={lang} path="/thank-you" page="thank-you" cta={{ label: "WhatsApp", href: wa, external: true }} sticky={null}>
      <Suspense fallback={<ThankYouBody lang={lang} program="lab" track={false} />}>
        <ThankYouByProgram lang={lang} />
      </Suspense>
    </Shell6>
  );
}
