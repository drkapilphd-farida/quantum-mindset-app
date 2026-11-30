import type { Metadata } from "next";
import { CoursePage6 } from "@/components/v6/CoursePage";
import { LANG_PARAMS, langOf, v4Metadata } from "@/components/v4/metadata";
import { COURSE } from "@/content/copy/course";

// Pre-built English and Hindi copies of /overthinking-course (middleware serves /overthinking-course and ?lang=hi from them).
export const dynamicParams = false;
export const generateStaticParams = LANG_PARAMS;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return v4Metadata({ path: "/overthinking-course", lang, title: COURSE.metaTitle, description: COURSE.metaDesc });
}

export default async function Page({ params }: Props): Promise<React.JSX.Element> {
  return <CoursePage6 lang={langOf((await params).lang)} />;
}
