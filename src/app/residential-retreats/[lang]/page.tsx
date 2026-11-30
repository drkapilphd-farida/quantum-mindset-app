import type { Metadata } from "next";
import { ResidentialPage6 } from "@/components/v6/ResidentialPage";
import { LANG_PARAMS, langOf, v4Metadata } from "@/components/v4/metadata";
import { RESIDENTIAL } from "@/content/copy/residential";

// Pre-built English and Hindi copies of /residential-retreats (middleware serves /residential-retreats and /residential-retreats?lang=hi from them).
export const dynamicParams = false;
export const generateStaticParams = LANG_PARAMS;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return v4Metadata({ path: "/residential-retreats", lang, title: RESIDENTIAL.metaTitle, description: RESIDENTIAL.metaDesc });
}

export default async function Page({ params }: Props): Promise<React.JSX.Element> {
  return <ResidentialPage6 lang={langOf((await params).lang)} />;
}
