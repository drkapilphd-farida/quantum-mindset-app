// COPY_v4 "पेज 6" — /thank-you and 404, word for word.

export const THANK_YOU = {
  h1: { en: "Your seat is held.", hi: "आपकी सीट पक्की है।" },
  batch: { en: "Intuition Lab · [date] · three evenings, 8:00–10:30 PM IST", hi: "Intuition Lab · [date] · तीन शाम, रात 8:00–10:30 (IST)" },
  zoom: { en: "Your Zoom link arrives on WhatsApp and email within 10 minutes.", hi: "आपका Zoom लिंक 10 मिनट में WhatsApp और ईमेल पर आएगा।" },
  batchList: { en: "Join the batch list on WhatsApp →", hi: "WhatsApp पर बैच लिस्ट में जुड़ें →" },
  calendar: { en: "Add the three evenings to your calendar (.ics)", hi: "तीनों शाम कैलेंडर में जोड़ें (.ics)" },
  clips: { en: "Before evening one: three short clips from the room.", hi: "पहली शाम से पहले: वर्कशॉप के तीन छोटे क्लिप।" },
  prepare: { en: "Have a quiet corner, earphones, and a partner-friendly mood. That's all.", hi: "एक शांत कोना, ईयरफ़ोन, और साथी के साथ अभ्यास का मन। बस।" },
  refund: {
    en: "Changed your mind? Full refund within 24 hours of the first evening — just message us.",
    hi: "मन बदल गया? पहली शाम के 24 घंटे तक पूरी refund — बस मैसेज करें।",
  },
} as const;

export const NOT_FOUND = {
  h1: { en: "This page has moved.", hi: "यह पेज अब यहाँ नहीं है।" },
  line: { en: "We now run two programs. Start here:", hi: "अब हम दो प्रोग्राम चलाते हैं। यहाँ से शुरू करें:" },
  links: {
    lab: { en: "Intuition Lab ₹999", hi: "Intuition Lab ₹999" },
    retreat: { en: "21-day Retreat", hi: "21-दिन Retreat" },
    home: { en: "Home", hi: "होम" },
  },
} as const;

// v7: /thank-you?program= — one version per program (owner's lines; Hindi added).
// Razorpay Payment Pages redirect here with their own ?program=.
export type ThankYouProgram = "lab" | "r21-week1" | "r21-two" | "r21-full" | "mumbai";

export const THANK_YOU_PROGRAMS = {
  retreat: {
    h1: { en: "Your seat in the 21-Day Online Retreat is held.", hi: "21-दिन ऑनलाइन रिट्रीट में आपकी सीट पक्की है।" },
    batch: { en: "21-Day Online Retreat · [plan] · [dates] · Mon–Fri, 8–10 PM IST", hi: "21-दिन ऑनलाइन रिट्रीट · [plan] · [dates] · सोम–शुक्र, रात 8–10 (IST)" },
    zoom: { en: "Your Zoom link arrives on WhatsApp.", hi: "आपका Zoom लिंक WhatsApp पर आएगा।" },
    calendar: { en: "Add the 15 evenings to your calendar (.ics)", hi: "15 शामें कैलेंडर में जोड़ें (.ics)" },
    plans: {
      "r21-week1": { en: "Week 1", hi: "हफ्ता 1" },
      "r21-two": { en: "Two weeks", hi: "दो हफ्ते" },
      "r21-full": { en: "Full 21 days", hi: "पूरे 21 दिन" },
    },
    refund: { en: "Changed your mind? Full refund before the first class. After that, one transfer to the next batch — just message us.", hi: "मन बदल गया? पहली क्लास से पहले पूरी refund। उसके बाद अगले बैच में एक बार ट्रांसफ़र — बस मैसेज करें।" },
  },
  mumbai: {
    h1: { en: "Your seat at the Mumbai workshop is held.", hi: "मुंबई वर्कशॉप में आपकी सीट पक्की है।" },
    batch: { en: "Mumbai workshop · [dates] · [time]", hi: "मुंबई वर्कशॉप · [dates] · [time]" },
    venue: { en: "Venue details arrive on WhatsApp.", hi: "Venue की जानकारी WhatsApp पर आएगी।" },
    balance: { en: "Balance [balance] at the venue.", hi: "बाकी [balance] venue पर।" },
    calendar: { en: "Add the two days to your calendar (.ics)", hi: "दोनों दिन कैलेंडर में जोड़ें (.ics)" },
    refund: {
      en: "Your ₹1,000 booking is fully refundable up to 7 days before the workshop (by 12 December). After that, you can move your seat to the next batch. Refunds via WhatsApp, within 5 working days, to the same payment method.",
      hi: "₹1,000 की booking workshop से 7 दिन पहले (12 दिसंबर तक) पूरी तरह वापस। उसके बाद आप अपनी सीट अगले बैच में ले जा सकते हैं। Refund WhatsApp पर मैसेज करने से, 5 कार्यदिवस में, उसी तरीके से जिससे भुगतान किया था।",
    },
  },
} as const;
