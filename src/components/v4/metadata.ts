import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo/siteUrl";
import type { Bi, Lang } from "@/content/copy/global";

/** Title/description from COPY, canonical and the en/hi hreflang pair (?lang=hi). */
export function v4Metadata({ path, lang, title, description, noindex = false }: { path: string; lang: Lang; title: Bi; description?: Bi; noindex?: boolean }): Metadata {
  const en = `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;
  const hi = `${SITE_URL}${path}?lang=hi`;
  return {
    title: { absolute: title[lang] },
    ...(description !== undefined ? { description: description[lang] } : {}),
    alternates: { canonical: lang === "hi" ? hi : en, languages: { en, hi, "x-default": en } },
    openGraph: { title: title[lang], ...(description !== undefined ? { description: description[lang] } : {}), url: lang === "hi" ? hi : en, locale: lang === "hi" ? "hi_IN" : "en_IN" },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const LANG_PARAMS = (): { lang: Lang }[] => [{ lang: "en" }, { lang: "hi" }];

export function langOf(value: string): Lang {
  return value === "hi" ? "hi" : "en";
}
