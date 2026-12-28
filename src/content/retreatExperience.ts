// The shared body of the one retreats page (/offline, /hi/offline): why come, the four days,
// the daily detox food and what you take home. Rishikesh and Lonavala follow the same plan.
type Bi<T = string> = { en: T; hi: T }

export const experience = {
  why: {
    title: { en: 'Why come for a retreat?', hi: 'Retreat में क्यों आएँ?' } satisfies Bi,
    lead: {
      en: 'Change is hard in the middle of daily life. For four days, step out of it: no office, no notifications, only practice, rest and guidance.',
      hi: 'रोज़ की भागदौड़ के बीच बदलना मुश्किल है। चार दिन उससे बाहर आइए: न office, न notifications, सिर्फ़ अभ्यास, विश्राम और मार्गदर्शन।',
    } satisfies Bi,
    forYou: {
      en: ['Your mind does not stop thinking, even at night', 'You want to start the new year with better habits', 'You feel tired and want a real reset', 'You want deep spiritual experiences with a guide'],
      hi: ['रात में भी विचार रुकते नहीं', 'नया साल बेहतर आदतों से शुरू करना चाहते हैं', 'थक चुके हैं और सच में reset चाहते हैं', 'गुरु-मार्गदर्शन में गहरे spiritual अनुभव चाहते हैं'],
    } satisfies Bi<string[]>,
  },
  days: {
    title: { en: 'Four days of practice', hi: 'चार दिन की साधना' } satisfies Bi,
    items: [
      { n: { en: 'Day 1', hi: 'पहला दिन' }, title: { en: 'Cleanse and calm', hi: 'शुद्धि और शांति' }, text: { en: 'Detox begins, overthinking release, psychotherapy meditation, Kriya Yoga.', hi: 'Detox की शुरुआत, overthinking release, psychotherapy meditation, Kriya Yoga।' } },
      { n: { en: 'Day 2', hi: 'दूसरा दिन' }, title: { en: 'Heart and intuition', hi: 'हृदय और intuition' }, text: { en: 'Heart-Brain Coherence, intuition practice, telepathy with a partner.', hi: 'Heart-Brain Coherence, intuition का अभ्यास, partner के साथ telepathy।' } },
      { n: { en: 'Day 3', hi: 'तीसरा दिन' }, title: { en: 'Energy', hi: 'ऊर्जा' }, text: { en: 'Aura sensing and protection, Chakra Activation, Cosmic Fusion, Trataka.', hi: 'Aura sensing और protection, Chakra Activation, Cosmic Fusion, त्राटक।' } },
      { n: { en: 'Day 4', hi: 'चौथा दिन' }, title: { en: 'Going deeper', hi: 'गहराई' }, text: { en: 'Kundalini, Samadhi and Astral practices, and your daily plan for home.', hi: 'Kundalini, Samadhi और Astral के अभ्यास, और घर के लिए आपका daily plan।' } },
    ],
  },
  food: {
    title: { en: 'Detox food, so the body supports the mind', hi: 'Detox भोजन, ताकि शरीर भी साथ दे' } satisfies Bi,
    lead: { en: 'Simple sattvic food through the retreat, light on the stomach and good for long sitting.', hi: 'पूरे retreat में सादा सात्विक भोजन, पेट पर हल्का और लंबे ध्यान के लिए अच्छा।' } satisfies Bi,
    items: { en: ['Fresh fruit', 'Juice', 'Salad', 'Khichdi'], hi: ['ताज़े फल', 'Juice', 'Salad', 'खिचड़ी'] } satisfies Bi<string[]>,
  },
  takeHome: {
    title: { en: 'What you take home', hi: 'आप क्या साथ ले जाएँगे' } satisfies Bi,
    items: {
      en: ['A calmer mind and a clear start for the year', 'A short daily practice you know how to do', 'First-hand experience of each practice', 'Guidance from Dr. Kapil on your own questions'],
      hi: ['शांत मन और साल की साफ़ शुरुआत', 'रोज़ का छोटा अभ्यास, जो आपको करना आता है', 'हर साधना का अपना अनुभव', 'आपके सवालों पर Dr. Kapil का मार्गदर्शन'],
    } satisfies Bi<string[]>,
    note: {
      en: 'Each person’s experience is different. This is a meditation retreat, not a substitute for medical or psychological treatment.',
      hi: 'हर व्यक्ति का अनुभव अलग होता है। यह meditation retreat है, medical या psychological इलाज का विकल्प नहीं।',
    } satisfies Bi,
  },
  videosTitle: { en: 'From our earlier retreats', hi: 'पिछले retreats के अनुभव' } satisfies Bi,
  book: {
    lonavala: { en: 'Book a seat: Lonavala', hi: 'Seat book करें: लोनावला' } satisfies Bi,
    rishikesh: { en: 'Book Rishikesh on WhatsApp', hi: 'ऋषिकेश के लिए WhatsApp करें' } satisfies Bi,
    message: { en: 'Hi Dr. Kapil, I want to book the Rishikesh Retreat (arrive 14 March, training 15–18 March 2027).', hi: 'नमस्ते Dr. Kapil, मुझे ऋषिकेश रिट्रीट (14 मार्च को पहुँचना, training 15–18 मार्च 2027) book करना है।' } satisfies Bi,
  },
}
