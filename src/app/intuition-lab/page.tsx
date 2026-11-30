import type { Metadata } from "next";
import { LabPage6 } from "@/components/v6/LabPage";
import { v4Metadata } from "@/components/v4/metadata";
import { LAB } from "@/content/copy/lab";

// Normally never rendered: middleware serves the pre-built copy ([lang]).
export const metadata: Metadata = v4Metadata({ path: "/intuition-lab", lang: "en", title: LAB.metaTitle, description: LAB.metaDesc });

export default function Page(): React.JSX.Element {
  return <LabPage6 lang="en" />;
}
