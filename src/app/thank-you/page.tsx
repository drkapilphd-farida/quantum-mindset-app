import type { Metadata } from "next";
import { ThankYouPage6 } from "@/components/v6/ThankYouPage";
import { v4Metadata } from "@/components/v4/metadata";
import { THANK_YOU } from "@/content/copy/thankYou";

// Normally never rendered: middleware serves the pre-built copy ([lang]).
export const metadata: Metadata = v4Metadata({ path: "/thank-you", lang: "en", title: THANK_YOU.h1, noindex: true });

export default function Page(): React.JSX.Element {
  return <ThankYouPage6 lang="en" />;
}
