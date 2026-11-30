import type { Metadata } from "next";
import { ThankYouPage6 } from "@/components/v6/ThankYouPage";
import { LANG_PARAMS, langOf, v4Metadata } from "@/components/v4/metadata";
import { THANK_YOU } from "@/content/copy/thankYou";

// Pre-built English and Hindi copies of /thank-you (middleware serves /thank-you and /thank-you?lang=hi from them).
export const dynamicParams = false;
export const generateStaticParams = LANG_PARAMS;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return v4Metadata({ path: "/thank-you", lang, title: THANK_YOU.h1, noindex: true });
}

export default async function Page({ params }: Props): Promise<React.JSX.Element> {
  return <ThankYouPage6 lang={langOf((await params).lang)} />;
}
