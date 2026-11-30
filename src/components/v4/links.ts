import { settings, type PayKey } from "@/content/settings";
import { GLOBAL, fill, type Bi, type Lang } from "@/content/copy/global";

/** Page names used in the WhatsApp prefill ("Hi, I'm on the [page] page…"). */
export const PAGE_NAMES = {
  home: { en: "Home", hi: "होम" },
  lab: { en: "Intuition Lab", hi: "Intuition Lab" },
  retreat: { en: "21-day Retreat", hi: "21-दिन Retreat" },
  about: { en: "About", hi: "परिचय" },
  faq: { en: "FAQ", hi: "FAQ" },
  thankYou: { en: "Thank-you", hi: "Thank-you" },
} as const satisfies Record<string, Bi>;

export type PageName = keyof typeof PAGE_NAMES;

/** wa.me deep link with the COPY "ग्लोबल" prefill for this page. */
export function waLink(lang: Lang, page: PageName): string {
  const text = fill(GLOBAL.whatsappPrefill[lang], { page: PAGE_NAMES[page][lang] });
  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** wa.me link with a custom prefill (e.g. "LONAVALA"). */
export function waText(text: string): string {
  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Razorpay Payment Page for this product, or WhatsApp when its env var is empty. */
export function payLink(key: PayKey, lang: Lang, page: PageName): { href: string; external: boolean } {
  const url = settings.pay[key];
  if (typeof url === "string" && url.trim() !== "") return { href: url.trim(), external: false };
  return { href: waLink(lang, page), external: true };
}

/** Site path in a language: Hindi is the same path with ?lang=hi. */
export function langHref(path: string, lang: Lang): string {
  return lang === "hi" ? `${path}?lang=hi` : path;
}

export function inr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
