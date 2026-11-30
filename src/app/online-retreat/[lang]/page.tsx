import type { Metadata } from "next";
import { RetreatPage6 } from "@/components/v6/RetreatPage";
import { LANG_PARAMS, langOf, v4Metadata } from "@/components/v4/metadata";
import { RETREAT } from "@/content/copy/retreat";

// Pre-built English and Hindi copies of /online-retreat (middleware serves /online-retreat and /online-retreat?lang=hi from them).
export const dynamicParams = false;
export const generateStaticParams = LANG_PARAMS;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return v4Metadata({ path: "/online-retreat", lang, title: RETREAT.metaTitle, description: RETREAT.metaDesc });
}

export default async function Page({ params }: Props): Promise<React.JSX.Element> {
  return <RetreatPage6 lang={langOf((await params).lang)} />;
}
