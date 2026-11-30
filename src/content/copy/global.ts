// COPY_v4 "ग्लोबल" — word for word. [date] / [seats] / [page] are filled from settings at render.
export type Lang = "en" | "hi";
export type Bi = { en: string; hi: string };

export const say = (text: Bi, lang: Lang): string => text[lang];

/** Replace [date], [seats], [page] … in a COPY line. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\[(\w+)\]/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

export const GLOBAL = {
  topBar: {
    en: "Next batch [date] · [seats] of 30 left · Book my seat →",
    hi: "अगला बैच [date] · 30 में से [seats] सीट बाकी · सीट बुक करें →",
  },
  nav: {
    lab: { en: "Intuition Lab ₹999", hi: "Intuition Lab ₹999" },
    retreat: { en: "21-day Retreat", hi: "21-दिन Retreat" },
    about: { en: "About", hi: "परिचय" },
    faq: { en: "FAQ", hi: "FAQ" },
    book: { en: "Book my seat", hi: "सीट बुक करें" },
  },
  sticky: {
    price: { en: "₹999", hi: "₹999" },
    book: { en: "Book my seat", hi: "सीट बुक करें" },
    whatsapp: { en: "WhatsApp", hi: "WhatsApp" },
  },
  badge: { en: "No free webinar. The door is ₹999.", hi: "कोई फ्री वेबिनार नहीं। दरवाज़ा ₹999 से है।" },
  footer: {
    programs: [
      { en: "Intuition Lab", hi: "Intuition Lab" },
      { en: "21-day Retreat", hi: "21-दिन Retreat" },
    ],
    site: [
      { en: "About", hi: "परिचय" },
      { en: "FAQ", hi: "FAQ" },
      { en: "Privacy", hi: "Privacy" },
      { en: "Terms", hi: "Terms" },
    ],
    whatsapp: { en: "WhatsApp +91 91739 43555", hi: "WhatsApp +91 91739 43555" },
    email: { en: "info@mindurmind.org.in", hi: "info@mindurmind.org.in" },
    schools: { en: "Sharp Brain for schools →", hi: "स्कूलों के लिए Sharp Brain →" },
    bottom: {
      en: "Coaching and practice — not medical care. © 2026 Mind Ur Mind",
      hi: "कोचिंग और अभ्यास — इलाज नहीं। © 2026 Mind Ur Mind",
    },
  },
  whatsappPrefill: {
    en: "Hi, I'm on the [page] page. Please send me the next batch details.",
    hi: "नमस्ते, मैं [page] पेज पर हूँ। अगले बैच की जानकारी भेजिए।",
  },
  formConsent: { en: "Send me batch details on WhatsApp", hi: "बैच की जानकारी WhatsApp पर भेजें" },
  formFields: {
    name: { en: "Name", hi: "नाम" },
    whatsapp: { en: "WhatsApp number", hi: "WhatsApp नंबर" },
    city: { en: "City", hi: "शहर" },
  },
} as const;
