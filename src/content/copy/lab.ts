// LAB_PAGE_v5 — Intuition Lab (/intuition-lab), word for word (replaces COPY_v4 "पेज 2").
// [date] [dates] [days] [seats] [total] [start] are filled from settings.
import type { FaqId } from "./faq";

export const LAB = {
  metaTitle: { en: "Intuition Lab — 3 Live Evenings with Dr. Kapil Dev Sharma · ₹999", hi: "Intuition Lab — 3 Live Evenings with Dr. Kapil Dev Sharma · ₹999" }, // TODO(copy): v5 gives no Hindi title, and it is over 60 characters.
  metaDesc: {
    en: "Decision clarity, heart-brain coherence, telepathy. Practised in pairs. 30 seats. Full refund after the first evening.",
    hi: "फैसले की स्पष्टता, heart-brain coherence, telepathy। जोड़ी में अभ्यास। 30 सीट। पहली शाम के बाद पूरी refund।",
  },

  // ① Hero
  badge: { en: "Live on Zoom · [date] · Only [total] seats", hi: "Zoom पर लाइव · [date] · सिर्फ़ [total] सीट" },
  h1: { en: "You already know. You just don't trust it.", hi: "आपको पहले से पता है। भरोसा नहीं है बस।" },
  sub: {
    en: "In three live evenings, Dr. Kapil Dev Sharma helps you wake up your intuition, calm the noise in your heart and mind, and feel telepathy for yourself — practised in pairs, not just explained.",
    hi: "तीन लाइव शाम में डॉ. कपिल देव शर्मा आपकी intuition जगाने, दिल और दिमाग़ का शोर शांत करने, और telepathy को खुद महसूस करने में मदद करते हैं — सिर्फ़ समझाकर नहीं, जोड़ी में अभ्यास करवाकर।",
  },
  chips: [
    { en: "Clear decisions", hi: "साफ़ फैसले" },
    { en: "Calm under pressure", hi: "दबाव में शांति" },
    { en: "Deeper connection", hi: "रिश्तों में गहरा जुड़ाव" },
  ],
  cta: { en: "Book my seat — ₹999", hi: "मेरी सीट बुक करें — ₹999" },
  ctaReviews: { en: "Watch real reviews ↓", hi: "असली रिव्यू देखें ↓" },
  trust: {
    en: "PhD · 15 years a professor · 12 years of mind coaching · 500+ workshops · 10,000+ people trained",
    hi: "PhD · 15 साल प्रोफ़ेसर · 12 साल माइंड कोचिंग · 500+ वर्कशॉप · 10,000+ लोग",
  },
  card: {
    price: { en: "₹999", hi: "₹999" },
    items: [
      { en: "3 live evenings", hi: "3 लाइव शाम" },
      { en: "[days]", hi: "[days]" },
      { en: "8:00–10:30 PM IST", hi: "रात 8:00–10:30" },
      { en: "Zoom", hi: "Zoom" },
      { en: "Hindi + English", hi: "हिंदी + अंग्रेज़ी" },
      { en: "Full refund within 24 hours of evening 1", hi: "पहली शाम के 24 घंटे तक पूरी refund" },
    ],
    cta: { en: "Book my seat", hi: "सीट बुक करें" },
  },

  // ② Problem
  problem: {
    heading: { en: "Does this sound like you?", hi: "Does this sound like you?" }, // TODO(copy): v5 gives no Hindi for this heading; English shown.
    cards: [
      { en: "You think ten times before every decision — and still doubt it.", hi: "हर फैसले से पहले दस बार सोचते हैं — फिर भी शक रहता है।" },
      { en: "Fear or nervousness freezes you right when it matters most.", hi: "सबसे ज़रूरी पल में डर या घबराहट आपको जकड़ लेती है।" },
      { en: "In trading or business, you regret the decision ten minutes later.", hi: "ट्रेडिंग या बिज़नेस में फैसले के दस मिनट बाद पछतावा होता है।" },
      { en: "You feel distant from the people you love, even when they're near.", hi: "अपने प्रियजन पास होकर भी दूर लगते हैं।" },
      { en: "You've meditated for years, but never *felt* anything happen.", hi: "सालों से ध्यान करते हैं, पर कभी कुछ *महसूस* नहीं हुआ।" },
      { en: "Something inside tells you the answer — but you don't trust it.", hi: "अंदर से जवाब आता है — पर उस पर भरोसा नहीं होता।" },
    ],
    close: {
      en: "It's not that you lack the ability. Your inner signal is buried under noise. These three evenings clear the noise.",
      hi: "आपमें क्षमता की कमी नहीं है। आपका अंदर का संकेत शोर के नीचे दबा है। ये तीन शाम वह शोर हटाती हैं।",
    },
  },

  // ③ Benefits
  benefits: {
    heading: { en: "What changes for you", hi: "What changes for you" }, // TODO(copy): v5 gives the section name in English only; English shown on the Hindi page.
    cards: [
      { title: { en: "Decide with clarity", hi: "साफ़ फैसले" }, text: { en: "Learn to check your inner signal before a big decision, instead of overthinking.", hi: "बड़े फैसले से पहले ज़्यादा सोचने की जगह अंदर का संकेत जाँचना सीखें।" }, icon: "compass" },
      { title: { en: "Stay calm when it matters", hi: "ज़रूरी पल में शांति" }, text: { en: "A 20-minute heart-brain coherence practice that settles fear and nervousness.", hi: "20 मिनट का heart-brain coherence अभ्यास, जो डर और घबराहट को शांत करता है।" }, icon: "heart" },
      { title: { en: "Feel deeper connection", hi: "गहरा जुड़ाव" }, text: { en: "Experience telepathy with a partner — sending and receiving feelings, not just words.", hi: "साथी के साथ telepathy का अनुभव: शब्द नहीं, भावनाएँ भेजना और पकड़ना।" }, icon: "link" },
      { title: { en: "Hear your inner voice", hi: "अंदर की आवाज़ सुनें" }, text: { en: "Exercises to separate your intuition from fear and wishful thinking.", hi: "intuition को डर और मनचाही सोच से अलग पहचानने के अभ्यास।" }, icon: "ear" },
      { title: { en: "Recharge your energy", hi: "ऊर्जा से भरें" }, text: { en: "Cosmic fusion — joining your prana with universal energy, in a simple daily practice.", hi: "Cosmic fusion: अपने प्राण को universal energy से जोड़ना, एक आसान रोज़ के अभ्यास में।" }, icon: "sun" },
      { title: { en: "Experience, not theory", hi: "अनुभव, सिर्फ़ थ्योरी नहीं" }, text: { en: "Every concept is practised live. You leave with something you *felt*, not just heard.", hi: "हर बात लाइव अभ्यास में। आप वह लेकर जाते हैं जो *महसूस* किया, सिर्फ़ सुना नहीं।" }, icon: "hand" },
    ],
  },

  // ④ The 3 evenings
  evenings: {
    heading: { en: "The 3 evenings", hi: "The 3 evenings" }, // TODO(copy): v5 gives the section name in English only; English shown on the Hindi page.
    feelLabel: { en: "You'll feel:", hi: "आप महसूस करेंगे:" },
    fullSchedule: { en: "Full schedule", hi: "Full schedule" }, // TODO(copy): v5 gives no Hindi for "Full schedule".
    cards: [
      {
        title: { en: "Evening 1 — Heart and mind on one rhythm", hi: "शाम 1 — दिल और दिमाग़ एक लय में" },
        text: {
          en: "You learn how fear and stress pull your heart and mind apart — and the practice that brings them back together. Then your first inner-voice exercise.",
          hi: "डर और तनाव दिल-दिमाग़ को कैसे अलग खींचते हैं, और वह अभ्यास जो उन्हें फिर जोड़ता है। फिर अंदर की आवाज़ का पहला अभ्यास।",
        },
        feel: { en: "your body settle in twenty minutes.", hi: "बीस मिनट में शांत होता शरीर।" },
      },
      {
        title: { en: "Evening 2 — Telepathy, in pairs", hi: "शाम 2 — Telepathy, जोड़ी में" },
        text: {
          en: "The method, then three rounds with a partner: one sends, one receives. Then you switch.",
          hi: "तरीका, फिर साथी के साथ तीन राउंड: एक भेजता है, एक पकड़ता है। फिर बदलते हैं।",
        },
        feel: { en: "the moment your partner catches what you sent.", hi: "वह पल, जब साथी वह पकड़ लेता है जो आपने भेजा।" },
      },
      {
        title: { en: "Evening 3 — Cosmic fusion, and making it stick", hi: "शाम 3 — Cosmic fusion, और इसे आदत बनाना" },
        text: {
          en: "Prana and universal energy, a guided practice, and your ten-minute daily plan to keep going at home.",
          hi: "प्राण और universal energy, एक guided अभ्यास, और घर पर जारी रखने का दस मिनट का रोज़ का प्लान।",
        },
        feel: { en: "recharged — and ready to continue on your own.", hi: "नई ऊर्जा — और खुद आगे बढ़ने की तैयारी।" },
      },
    ],
    live: {
      heading: { en: "See it happen in a real workshop", hi: "असली वर्कशॉप में होते देखें" },
      caption: { en: "Recorded live during the workshop. Unedited.", hi: "वर्कशॉप के दौरान लाइव रिकॉर्ड किया गया। बिना एडिट।" },
    },
  },

  // ⑤ Who it's for
  whoFor: {
    heading: { en: "Who it's for", hi: "यह किसके लिए है" },
    cards: [
      { title: { en: "Traders & business owners", hi: "ट्रेडर और बिज़नेस वाले" }, text: { en: "make decisions from clarity, not panic. No signals, no tips — just a calmer, sharper mind.", hi: "घबराहट से नहीं, स्पष्टता से फैसले। कोई सिग्नल या टिप नहीं — बस शांत और तेज़ मन।" } },
      { title: { en: "Professionals", hi: "प्रोफेशनल" }, text: { en: "speak up in meetings and trust your first read of a situation.", hi: "मीटिंग में खुलकर बोलें और हालात की पहली समझ पर भरोसा करें।" } },
      { title: { en: "Seekers & meditators", hi: "साधक और ध्यान करने वाले" }, text: { en: "move from practice to real experience: energy, connection, inner guidance.", hi: "अभ्यास से असली अनुभव तक: ऊर्जा, जुड़ाव, अंदर का मार्गदर्शन।" } },
      { title: { en: "People who freeze under pressure", hi: "दबाव में अटक जाने वाले" }, text: { en: "a simple practice to stay steady when fear rises.", hi: "डर उठे तब भी स्थिर रहने का आसान अभ्यास।" } },
    ],
  },

  // ⑥ Reviews
  reviews: {
    heading: { en: "What participants say", hi: "प्रतिभागी क्या कहते हैं" },
    sub: { en: "Real people from our workshops. Their words, unedited.", hi: "हमारी वर्कशॉप के असली लोग। उनके शब्द, बिना एडिट।" },
    groupCaption: { en: "Many voices, one workshop", hi: "एक वर्कशॉप, कई आवाज़ें" },
    more: { en: "Watch more reviews on YouTube →", hi: "Watch more reviews on YouTube →" }, // TODO(copy): no Hindi given.
    photoAlt: { en: "Participants at a Mind Ur Mind workshop", hi: "Mind Ur Mind वर्कशॉप में प्रतिभागी" },
  },

  // ⑦ Your guide
  guide: {
    heading: { en: "Your guide — Dr. Kapil Dev Sharma", hi: "Your guide — डॉ. कपिल देव शर्मा" }, // TODO(copy): v5 gives the section name in English only; English shown on the Hindi page.
    text: {
      en: "For 15 years Dr. Kapil taught English literature as a professor. In 2016 he spent a full year in the Himalayas practising kriya yoga and prana. Since 2014 he has trained more than 10,000 people in 500+ workshops — always through practice, never just lectures.",
      hi: "डॉ. कपिल 15 साल प्रोफ़ेसर रहे और अंग्रेज़ी साहित्य पढ़ाया। 2016 में उन्होंने पूरा एक साल हिमालय में क्रिया योग और प्राण का अभ्यास किया। 2014 से अब तक वे 500+ वर्कशॉप में 10,000 से ज़्यादा लोगों को प्रशिक्षित कर चुके हैं — हमेशा अभ्यास से, सिर्फ़ भाषण से नहीं।",
    },
    badges: ["PhD, English Literature", "15 years professor", "12 years mind coaching", "500+ workshops", "10,000+ people", "Himalayas, 2016"], // TODO(copy): badges given in English only.
    podcastTitle: { en: "Dr. Kapil Dev Sharma on Solomon Daniel's Podcast", hi: "डॉ. कपिल देव शर्मा — Solomon Daniel के पॉडकास्ट पर" },
    portraitAlt: { en: "Dr. Kapil Dev Sharma", hi: "डॉ. कपिल देव शर्मा" },
  },

  // ⑧ Everything you get
  get: {
    heading: { en: "Everything you get", hi: "Everything you get" }, // TODO(copy): v5 gives the section name in English only; English shown on the Hindi page.
    items: [
      { en: "3 live evenings with Dr. Kapil — 7.5 hours", hi: "डॉ. कपिल के साथ 3 लाइव शाम — 7.5 घंटे" },
      { en: "Guided pair practice for telepathy and intuition", hi: "telepathy और intuition का guided जोड़ी अभ्यास" },
      { en: "Live Q&A every evening", hi: "हर शाम लाइव सवाल-जवाब" },
      { en: "Your 10-minute daily practice plan", hi: "आपका दस मिनट का रोज़ का अभ्यास प्लान" },
      { en: "WhatsApp batch group for reminders and support", hi: "रिमाइंडर और सपोर्ट के लिए WhatsApp बैच ग्रुप" },
    ],
  },

  // ⑨ Price + guarantee
  price: {
    price: { en: "₹999", hi: "₹999" },
    line: { en: "All 3 evenings · [date] · 8:00–10:30 PM IST · Only [total] seats — [seats] left", hi: "तीनों शाम · [date] · रात 8:00–10:30 · सिर्फ़ [total] सीट — [seats] बाकी" },
    payFull: { en: "Pay by UPI or card,", hi: "UPI या कार्ड से," },
    paySplit: { en: "or in two parts: ₹500 now + ₹499 before evening 2", hi: "या दो हिस्सों में: ₹500 अभी + ₹499 शाम 2 से पहले" },
    guaranteeLabel: { en: "Guarantee:", hi: "गारंटी:" },
    guarantee: {
      en: "Attend the first evening. If it's not for you, message us within 24 hours — full refund, no questions.",
      hi: "पहली शाम आइए। अगर आपके लिए नहीं है, तो 24 घंटे में मैसेज कीजिए — पूरी refund, कोई सवाल नहीं।",
    },
    cta: { en: "Book my seat — ₹999", hi: "सीट बुक करें — ₹999" },
  },

  // ⑩ Want to go deeper?
  deeper: {
    heading: { en: "Want to go deeper?", hi: "Want to go deeper?" }, // TODO(copy): v5 gives the section name in English only; English shown on the Hindi page.
    before: {
      en: "Three evenings give you the first real experience. To make it a lasting skill — chakra activation, aura reading, holding telepathy under pressure, samadhi and kundalini — there is the",
      hi: "तीन शाम आपको पहला असली अनुभव देती हैं। इसे स्थायी स्किल बनाने के लिए — चक्र activation, aura reading, दबाव में telepathy, समाधि और कुंडलिनी — है",
    },
    name: { en: "21-Day Online Retreat", hi: "21-दिन ऑनलाइन रिट्रीट" },
    after: {
      en: "(Mon–Fri, 8–10 PM, from [start]). Lab participants get a special 48-hour offer.",
      hi: "(सोम–शुक्र, रात 8–10, [start] से)। Lab करने वालों के लिए 48 घंटे का खास ऑफ़र।",
    },
    link: { en: "See the 21-day retreat →", hi: "21-दिन रिट्रीट देखें →" },
  },

  faqIds: ["cant", "religion", "camera", "language", "medication", "recordings", "refund"] satisfies FaqId[],

  // ⑫ Final CTA
  final: {
    heading: { en: "You already know. Give it three evenings to prove it.", hi: "आपको पहले से पता है। तीन शाम दीजिए, खुद देख लीजिए।" },
    line: { en: "[dates] · ₹999 · [seats] of [total] left · Full refund after evening 1", hi: "[dates] · ₹999 · [total] में से [seats] सीट बाकी · पहली शाम के बाद पूरी refund" },
    cta: { en: "Book my seat — ₹999", hi: "सीट बुक करें — ₹999" },
    whatsapp: { en: "Ask on WhatsApp", hi: "WhatsApp पर पूछें" },
  },
} as const;
