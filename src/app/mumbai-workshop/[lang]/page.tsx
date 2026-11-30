import type { Metadata } from "next";
import { MumbaiPage6 } from "@/components/v6/MumbaiPage";
import { LANG_PARAMS, langOf, v4Metadata } from "@/components/v4/metadata";
import { MUMBAI } from "@/content/copy/mumbai";

// Pre-built English and Hindi copies of /mumbai-workshop (middleware serves /mumbai-workshop and /mumbai-workshop?lang=hi from them).
export const dynamicParams = false;
export const generateStaticParams = LANG_PARAMS;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return v4Metadata({ path: "/mumbai-workshop", lang, title: MUMBAI.metaTitle, description: MUMBAI.metaDesc });
}

export default async function Page({ params }: Props): Promise<React.JSX.Element> {
  return <MumbaiPage6 lang={langOf((await params).lang)} />;
}
