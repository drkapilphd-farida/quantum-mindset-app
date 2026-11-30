import type { Metadata } from "next";
import { ResidentialPage6 } from "@/components/v6/ResidentialPage";
import { v4Metadata } from "@/components/v4/metadata";
import { RESIDENTIAL } from "@/content/copy/residential";

// Normally never rendered: middleware serves the pre-built copy ([lang]).
export const metadata: Metadata = v4Metadata({ path: "/residential-retreats", lang: "en", title: RESIDENTIAL.metaTitle, description: RESIDENTIAL.metaDesc });

export default function Page(): React.JSX.Element {
  return <ResidentialPage6 lang="en" />;
}
