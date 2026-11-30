// Blocks COPY_v4 uses on more than one page (Home ⑤ agenda, Home ⑩ price box,
// Home ⑪ who teaches). Word for word; the agenda is split into its clock
// items only so it can be shown as a clock — no word is added or changed.
import type { Bi } from "./global";

export type AgendaEvening = {
  title: Bi;
  slots: { time: string; what: Bi }[];
  taste: Bi;
};

export const AGENDA = {
  heading: { en: "What the three evenings are", hi: "तीन शाम में क्या होता है" },
  intro: {
    en: "Each evening is two and a half hours, 8:00 to 10:30 PM. Here is exactly how it runs.",
    hi: "हर शाम ढाई घंटे की है, रात 8:00 से 10:30 तक। ठीक ऐसे चलती है।",
  },
  evenings: [
    {
      title: { en: "Evening 1 — Heart and mind on one rhythm.", hi: "शाम 1 — दिल और दिमाग़ एक लय में।" },
      slots: [
        { time: "8:00", what: { en: "the pattern", hi: "पैटर्न" } },
        { time: "8:25", what: { en: "coherence practice", hi: "coherence अभ्यास" } },
        { time: "9:05", what: { en: "your questions", hi: "आपके सवाल" } },
        { time: "9:25", what: { en: "inner-voice exercise", hi: "अंदर की आवाज़ का अभ्यास" } },
        { time: "10:05", what: { en: "sharing", hi: "अनुभव साझा" } },
        { time: "10:25", what: { en: "close", hi: "समापन" } },
      ],
      taste: { en: "Taste: a body that settles in twenty minutes.", hi: "स्वाद: बीस मिनट में शांत होता शरीर।" },
    },
    {
      title: { en: "Evening 2 — Telepathy.", hi: "शाम 2 — Telepathy।" },
      slots: [
        { time: "8:00", what: { en: "the method", hi: "तरीका" } },
        { time: "8:25", what: { en: "round one in pairs", hi: "जोड़ी में पहला राउंड" } },
        { time: "9:00", what: { en: "round two", hi: "दूसरा राउंड" } },
        { time: "9:35", what: { en: "round three", hi: "तीसरा राउंड" } },
        { time: "10:05", what: { en: "debrief", hi: "चर्चा" } },
        { time: "10:25", what: { en: "close", hi: "समापन" } },
      ],
      taste: { en: "Taste: one catch you did yourself.", hi: "स्वाद: एक पकड़, जो आपने खुद की।" },
    },
    {
      title: { en: "Evening 3 — Cosmic fusion, and making it stick.", hi: "शाम 3 — Cosmic fusion, और इसे टिकाना।" },
      slots: [
        { time: "8:00", what: { en: "prana and universal energy", hi: "प्राण और universal energy" } },
        { time: "8:30", what: { en: "practice", hi: "अभ्यास" } },
        { time: "9:10", what: { en: "a ten-minute daily plan", hi: "दस मिनट का रोज़ का प्लान" } },
        { time: "9:40", what: { en: "open Q&A", hi: "खुले सवाल" } },
        { time: "10:15", what: { en: "what comes next", hi: "आगे का रास्ता" } },
        { time: "10:30", what: { en: "close", hi: "समापन" } },
      ],
      taste: { en: "Taste: something to do at home.", hi: "स्वाद: घर पर करने को कुछ।" },
    },
  ] satisfies AgendaEvening[],
  note: {
    en: "Camera and mic optional. On for five minutes of practice only.",
    hi: "कैमरा और माइक ज़रूरी नहीं। सिर्फ़ पाँच मिनट के अभ्यास में ऑन।",
  },
} as const;

/** Home ⑩ — the ₹999 box (also Lab ⑦). [seats] here is settings.lab.seatsTotal. */
export const PRICE_BOX = {
  heading: { en: "One price. All three evenings.", hi: "एक कीमत। तीनों शाम।" },
  price: { en: "₹999", hi: "₹999" },
  items: [
    { en: "All three evenings", hi: "तीनों शाम" },
    { en: "[seats] seats", hi: "[seats] सीट" },
    { en: "Full refund within 24 hours of the first evening", hi: "पहली शाम के 24 घंटे तक पूरी refund" },
  ],
  payFull: { en: "Pay by UPI or card,", hi: "UPI या कार्ड से," },
  paySplit: { en: "or in two parts: ₹500 now, ₹499 before evening 2", hi: "या दो हिस्सों में: ₹500 अभी, ₹499 शाम 2 से पहले" },
  cta: { en: "Book my seat", hi: "सीट बुक करें" },
} as const;

/** Home ⑪ — who teaches (also Lab ⑧). */
export const WHO_TEACHES = {
  heading: { en: "Who teaches", hi: "कौन सिखाता है" },
  lines: [
    { en: "I taught English literature for fifteen years.", hi: "मैंने पंद्रह साल अंग्रेज़ी साहित्य पढ़ाया।" },
    { en: "In 2016 I spent a full year in the Himalayas.", hi: "2016 में पूरा साल हिमालय में रहा।" },
    {
      en: "Since 2014 more than 10,000 people have trained with me — always as practice, never as a lecture.",
      hi: "2014 से 10,000 से ज़्यादा लोग मेरे साथ अभ्यास कर चुके हैं — हमेशा अभ्यास, कभी भाषण नहीं।",
    },
  ],
  link: { en: "Why I do this →", hi: "मैं यह क्यों करता हूँ →" },
  portraitAlt: { en: "Dr. Kapil Dev Sharma", hi: "डॉ. कपिल देव शर्मा" },
} as const;

/** Home ⑨ / Lab ⑨ review caption. */
export const REVIEWS = {
  heading: { en: "In their words", hi: "उनके शब्दों में" },
  afterCaptionHome: {
    en: "Some went back to their trading and their business, and told us what changed. Their words. Not a signal service.",
    hi: "कुछ लोग अपनी ट्रेडिंग और बिज़नेस में लौटे, और बताया क्या बदला। उनके शब्द। यह सिग्नल सर्विस नहीं है।",
  },
  afterCaptionLab: { en: "Their words. Not a signal service.", hi: "उनके शब्द। यह सिग्नल सर्विस नहीं है।" },
} as const;
