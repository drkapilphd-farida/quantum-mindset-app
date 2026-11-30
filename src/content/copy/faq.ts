// COPY_v4 "पेज 5" — FAQ, word for word. Order as given ("I won't be able to do it" first).
import type { Bi } from "./global";

export type FaqId = "cant" | "religion" | "camera" | "language" | "medication" | "recordings" | "refund" | "late" | "week1" | "after";
export type FaqItem = { id: FaqId; q: Bi; a: Bi };

export const FAQ_PAGE = {
  metaTitle: { en: "Questions people ask before booking", hi: "बुक करने से पहले लोग जो पूछते हैं" }, // TODO(copy): COPY gives no separate meta title for /faq; H1 used.
  h1: { en: "Questions people ask before booking", hi: "बुक करने से पहले लोग जो पूछते हैं" },
  allQuestions: { en: "All questions →", hi: "सारे सवाल →" },
} as const;

export const FAQ: FaqItem[] = [
  {
    id: "cant",
    q: { en: "I won't be able to do it.", hi: "मुझसे नहीं होगा।" },
    a: {
      en: "Most people think this before evening one. You don't need a gift or years of meditation. You need to follow the steps and do the pair rounds. If it isn't for you, ask for your refund within 24 hours of the first evening.",
      hi: "पहली शाम से पहले ज़्यादातर लोग यही सोचते हैं। किसी वरदान या सालों के ध्यान की ज़रूरत नहीं। बस कदम मानने हैं और जोड़ी के राउंड करने हैं। अगर आपके लिए नहीं है, तो पहली शाम के 24 घंटे के अंदर refund माँग लीजिए।",
    },
  },
  {
    id: "religion",
    q: { en: "Is this religious?", hi: "क्या यह धार्मिक है?" },
    a: {
      en: "No. No ritual, no worship, no belief required. We use breath, attention and prana practices from the yoga tradition. People of any faith, or none, are welcome.",
      hi: "नहीं। कोई कर्मकांड, पूजा या मान्यता ज़रूरी नहीं। हम योग परंपरा के साँस, ध्यान और प्राण के अभ्यास इस्तेमाल करते हैं। किसी भी धर्म के, या बिना धर्म के, सबका स्वागत है।",
    },
  },
  {
    id: "camera",
    q: { en: "Do I have to turn on my camera?", hi: "क्या कैमरा ऑन करना होगा?" },
    a: {
      en: "No. Camera and mic are optional. We ask for them only during five minutes of pair practice, and even that is your choice.",
      hi: "नहीं। कैमरा और माइक ज़रूरी नहीं। सिर्फ़ पाँच मिनट के जोड़ी अभ्यास में कहते हैं, और वह भी आपकी मर्ज़ी।",
    },
  },
  {
    id: "language",
    q: { en: "What language is it in?", hi: "किस भाषा में है?" },
    a: {
      en: "Hindi and English, mixed naturally. Technical words stay in English.",
      hi: "हिंदी और अंग्रेज़ी, स्वाभाविक मिलावट में। तकनीकी शब्द अंग्रेज़ी में।",
    },
  },
  {
    id: "medication",
    q: { en: "I take medication.", hi: "मैं दवाई लेता/लेती हूँ।" },
    a: {
      en: "This is coaching and practice, not medical care. Never stop or change a medicine because of a workshop. If you have a psychiatric or heart condition or epilepsy, speak to your doctor first and tell us on WhatsApp before booking.",
      hi: "यह कोचिंग और अभ्यास है, इलाज नहीं। वर्कशॉप की वजह से कभी कोई दवाई बंद या कम-ज़्यादा न करें। मानसिक या दिल की कोई स्थिति या मिर्गी हो, तो पहले डॉक्टर से बात करें और बुक करने से पहले हमें WhatsApp पर बताएँ।",
    },
  },
  {
    id: "recordings",
    q: { en: "Will there be recordings?", hi: "क्या रिकॉर्डिंग मिलेगी?" },
    a: {
      en: "The three evenings are live only — the practice happens in the room. Lifetime recordings come with the full 21-day retreat.",
      hi: "तीनों शाम सिर्फ़ लाइव हैं — अभ्यास उसी समय होता है। लाइफटाइम रिकॉर्डिंग पूरे 21-दिन रिट्रीट के साथ मिलती है।",
    },
  },
  {
    id: "refund",
    q: { en: "How does the refund work?", hi: "Refund कैसे मिलता है?" },
    a: {
      en: "Message us on WhatsApp within 24 hours of the first evening. The full amount returns in 5 working days, to the same payment method. No questions.",
      hi: "पहली शाम के 24 घंटे के अंदर WhatsApp करें। पूरा पैसा 5 कार्यदिवस में, उसी तरीके से वापस जिससे भुगतान किया। कोई सवाल नहीं।",
    },
  },
  {
    id: "late",
    q: { en: "I work late.", hi: "मेरा काम देर तक चलता है।" },
    a: {
      en: "The workshop runs 8:00–10:30 PM IST; the 21 days run 8–10 PM, Monday to Friday. If a batch doesn't suit you, wait for one that does — the workshop runs every month.",
      hi: "वर्कशॉप रात 8:00–10:30 (IST); 21 दिन रात 8–10, सोम–शुक्र। अगर कोई बैच न बैठे तो अगला चुनें — वर्कशॉप हर महीने होती है।",
    },
  },
  {
    id: "week1",
    q: { en: "Can I do only week 1 of the 21 days?", hi: "क्या सिर्फ़ हफ्ता 1 कर सकता हूँ?" },
    a: {
      en: "Yes, for ₹3,999. Each batch has ten week-1 seats, ten two-week seats (₹6,999) and twenty full-21 seats. When a tier fills, it closes.",
      hi: "हाँ, ₹3,999 में। हर बैच में दस सीट हफ्ता 1, दस दो हफ्ते (₹6,999) और बीस पूरे 21 दिन की। जो tier भर जाए, वह बंद।",
    },
  },
  {
    id: "after",
    q: { en: "What happens after the workshop?", hi: "वर्कशॉप के बाद क्या?" },
    a: {
      en: "You leave with a ten-minute daily plan. For 48 hours after evening 3, you can join week 1 of the 21-day retreat at ₹2,499. No pressure — the plan works on its own.",
      hi: "आप दस मिनट का रोज़ का प्लान लेकर जाते हैं। शाम 3 के बाद 48 घंटे तक 21-दिन का हफ्ता 1 ₹2,499 में। कोई दबाव नहीं — प्लान अकेले भी काम करता है।",
    },
  },
];

export function faqItems(ids: readonly FaqId[]): FaqItem[] {
  return ids.map((id) => FAQ.find((item) => item.id === id)).filter((item): item is FaqItem => item !== undefined);
}

export const REFUND_TABLE = {
  head: [
    { en: "Program", hi: "Program" },
    { en: "Full refund", hi: "पूरी refund" },
    { en: "Process", hi: "प्रक्रिया" },
  ],
  rows: [
    [
      { en: "Intuition Lab ₹999", hi: "Intuition Lab ₹999" },
      { en: "Up to 24 hours after the first evening", hi: "पहली शाम के 24 घंटे तक" },
      { en: "WhatsApp · 5 working days · same payment method", hi: "WhatsApp · 5 कार्यदिवस · उसी माध्यम से" },
    ],
    [
      { en: "21-day retreat", hi: "21-day retreat" },
      { en: "Before the first class; after that, one transfer to the next batch", hi: "पहली क्लास से पहले; बाद में अगले बैच में एक ट्रांसफ़र" },
      { en: "WhatsApp · 5 working days · same payment method", hi: "WhatsApp · 5 कार्यदिवस · उसी माध्यम से" },
    ],
  ],
} as const;
