import type { Metadata } from "next";
import { LabPage6 } from "@/components/v6/LabPage";
import { LANG_PARAMS, langOf, v4Metadata } from "@/components/v4/metadata";
import { LAB } from "@/content/copy/lab";

// Pre-built English and Hindi copies of /intuition-lab (middleware serves /intuition-lab and /intuition-lab?lang=hi from them).
export const dynamicParams = false;
export const generateStaticParams = LANG_PARAMS;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return v4Metadata({ path: "/intuition-lab", lang, title: LAB.metaTitle, description: LAB.metaDesc });
}

export default async function Page({ params }: Props): Promise<React.JSX.Element> {
  return <LabPage6 lang={langOf((await params).lang)} />;
}
