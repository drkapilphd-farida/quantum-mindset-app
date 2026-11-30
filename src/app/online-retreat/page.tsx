import type { Metadata } from "next";
import { RetreatPage6 } from "@/components/v6/RetreatPage";
import { v4Metadata } from "@/components/v4/metadata";
import { RETREAT } from "@/content/copy/retreat";

// Normally never rendered: middleware serves the pre-built copy ([lang]).
export const metadata: Metadata = v4Metadata({ path: "/online-retreat", lang: "en", title: RETREAT.metaTitle, description: RETREAT.metaDesc });

export default function Page(): React.JSX.Element {
  return <RetreatPage6 lang="en" />;
}
