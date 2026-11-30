import type { Metadata } from "next";
import { CoursePage6 } from "@/components/v6/CoursePage";
import { v4Metadata } from "@/components/v4/metadata";
import { COURSE } from "@/content/copy/course";

// Normally never rendered: middleware serves the pre-built copy ([lang]).
export const metadata: Metadata = v4Metadata({ path: "/overthinking-course", lang: "en", title: COURSE.metaTitle, description: COURSE.metaDesc });

export default function Page(): React.JSX.Element {
  return <CoursePage6 lang="en" />;
}
