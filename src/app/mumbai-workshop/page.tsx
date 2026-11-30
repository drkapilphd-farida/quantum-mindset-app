import type { Metadata } from "next";
import { MumbaiPage6 } from "@/components/v6/MumbaiPage";
import { v4Metadata } from "@/components/v4/metadata";
import { MUMBAI } from "@/content/copy/mumbai";

// Normally never rendered: middleware serves the pre-built copy ([lang]).
export const metadata: Metadata = v4Metadata({ path: "/mumbai-workshop", lang: "en", title: MUMBAI.metaTitle, description: MUMBAI.metaDesc });

export default function Page(): React.JSX.Element {
  return <MumbaiPage6 lang="en" />;
}
