// 14-Day Online Retreat landing page copy (/14-day-retreat). Edit the words
// here; no component needs to change. Links and video IDs live in
// src/config/retreat21.ts. English is the default; Hindi shows on the toggle.
// Both objects must have the same shape (the Retreat21Copy type enforces it).
// Approved wording: do not add, remove or rewrite claims, numbers or offers.

import type { ReviewVideoKey } from '@/config/retreat21'

export type SkillCopy = {
  id: ReviewVideoKey
  title: string
  /** 1–2 line description (absent for the three meditation cards). */
  description?: string
  classPoints: string[]
  getPoints: string[]
  videoLabel: string
  /** Small grey line under the card (the trading disclaimer on Intuition). */
  footnote?: string
}

export type Retreat21Copy = {
  meta: { title: string; description: string }
  ui: {
    skipToContent: string
    whatsappLabel: string
    reviewVideoPlay: string
    classLabel: string
    getLabel: string
    stickyLabel: string
    stickyButton: string
    whatsappFriendButton: string
    homeHeroCta: string
  }
  hero: {
    h1: string
    intro: string
    introBold: string
    program: string
    sub: string
    from: string
    time: string
    trust: string[]
    cta: string
  }
  forYou: { title: string; lead: string; items: string[]; note: string }
  overview: {
    title: string
    colPart: string
    colFor: string
    rows: { n: string; title: string; who: string }[]
    note: string
  }
  part1: {
    eyebrow: string
    title: string
    whyLabel: string
    why: string
    learn: string[]
    get: string[]
    videoLabel: string
    /** Extra cards under the main Part 1 card (Telepathy). */
    skills: SkillCopy[]
  }
  part2: { eyebrow: string; title: string; whyLabel: string; why: string; skills: SkillCopy[] }
  participants: { title: string; items: string[] }
  plan: {
    title: string
    dates: string
    time: string
    weeks: { label: string; title: string; text: string }[]
    missed: { bold: string; text: string }
    batchNote: string
  }
  get: { title: string; items: string[] }
  about: { title: string; photoAlt: string; points: string[]; handle: string }
  guarantee: { badge: string; title: string; text: string; sub: string }
  fee: {
    title: string
    includedLabel: string
    options: { id: 'p1' | 'p2' | 'both'; name: string; dates: string; amount: string; note: string; cta: string }[]
    busy: string
    unavailable: string
    friendTitle: string
    friendText: string
    friendButton: string
  }
  starter: { title: string; text: string; cta: string }
  faq: { title: string; items: { q: string; a: string }[] }
  final: { title: string; line: string; guarantee: string; cta: string }
  legal: { privacy: string; terms: string; refund: string; copyright: string }
}

const en: Retreat21Copy = {
  meta: {
    title: '14-Day Online Retreat | Dr. Kapil Dev Sharma | Mind Ur Mind',
    description:
      '14-Day Online Retreat with Dr. Kapil Dev Sharma, live every evening 7:30 to 10 PM. Part 1, Peace of Mind: 11–17 January 2027. Part 2, Deeper Experiences: 28 January–3 February 2027. ₹4,999 per part, ₹8,999 for both.',
  },
  ui: {
    skipToContent: 'Skip to content',
    whatsappLabel: 'Chat with us on WhatsApp',
    reviewVideoPlay: 'Play video',
    classLabel: 'What happens in class',
    getLabel: 'What you get',
    stickyLabel: 'From ₹4,999',
    stickyButton: 'Book your seat',
    whatsappFriendButton: 'Join with a friend',
    homeHeroCta: 'Book your seat',
  },
  hero: {
    h1: 'From overthinking to peace, and then to deeper experiences',
    intro: 'Live with Dr. Kapil every evening, 7:30 to 10 PM.',
    introBold: 'Two parts of 7 days each. Join one part, or both.',
    program: '14-Day Online Retreat with Dr. Kapil Dev Sharma',
    sub: 'Part 1 brings peace to the mind. Part 2 takes you into deeper spiritual experiences.',
    from: 'Part 1: 11–17 Jan · Part 2: 28 Jan–3 Feb 2027',
    time: 'Every day, 7:30 to 10 PM (Live)',
    trust: ['10,000+ people since 2014', '300+ video reviews', 'Money-back Guarantee: not satisfied after the first 2 classes? Full refund'],
    cta: 'Book your seat',
  },
  forYou: {
    title: 'Is this program for you?',
    lead: 'Yes, if even one of these is true:',
    items: [
      "Your mind keeps running, and you can't sleep at night",
      'Life is full of stress, and you feel nervous or afraid',
      'There is distance in your relationships',
      'You have everything, but no peace inside',
      'You want to go deeper in meditation and spiritual growth',
      'You want to awaken your intuition, energy and inner power',
    ],
    note: 'No meditation experience needed. Anyone can start directly.',
  },
  overview: {
    title: 'One retreat, two parts. Join one, or both.',
    colPart: 'Part',
    colFor: 'For whom',
    rows: [
      { n: '1', title: 'Peace of Mind · 11–17 January', who: 'People whose mind is restless' },
      { n: '2', title: 'Deeper Experiences · 28 January–3 February', who: 'People who want deep spiritual experiences' },
    ],
    note: 'Each part can be joined separately. One part ₹4,999. Both parts ₹8,999.',
  },
  part1: {
    eyebrow: 'Part 1 · 11–17 January 2027',
    title: 'Peace of Mind',
    whyLabel: 'Why this matters:',
    why: "Until your mind is calm, no meditation or spiritual practice lasts. That's why we start here.",
    learn: ['Overthinking, stress and anxiety: Psychotherapy sessions to find and change the root of your thoughts', 'Kriya Yoga: calm the mind quickly with breath and prana'],
    get: ['Relief from racing thoughts, deeper sleep', 'Less fear and nervousness', 'Clear thinking, better decisions'],
    videoLabel: 'Review video: Overthinking / Stress',
    skills: [
      {
        id: 'telepathy',
        title: 'Telepathy',
        description: 'Send feelings and messages from mind to mind.',
        classPoints: ['Practise sending feelings and messages from mind to mind', 'Live practice with a partner'],
        getPoints: ['Heal relationships, reduce distance', 'A deeper connection with your loved ones'],
        videoLabel: 'Review video: Telepathy',
      },
    ],
  },
  part2: {
    eyebrow: 'Part 2 · 28 January–3 February 2027',
    title: 'Deeper Experiences',
    whyLabel: 'Why this matters:',
    why: 'People search for these experiences for years. Here you learn them step by step, with the right guidance.',
    skills: [
      {
        id: 'aura',
        title: 'Aura Reading and Protection',
        description: "Feel your own and others' energy, and protect yourself from negative energy.",
        classPoints: ["Practise sensing your own and others' aura (body scanning)", 'A technique to protect yourself from negative energy'],
        getPoints: ['Read the energy of people and places', 'Protect yourself from heaviness and negativity'],
        videoLabel: 'Review video: Aura Reading',
      },
      {
        id: 'intuition',
        title: 'Intuition Development',
        description: 'Listen to your inner voice, your inner Guru.',
        classPoints: ['Practise listening to your inner voice (your inner Guru)', 'Heart-Brain Coherence: bring heart and mind into one rhythm'],
        getPoints: ['Right decisions in life, work and trading', 'Less fear, more confidence'],
        videoLabel: 'Review video: Intuition',
        footnote: 'Mind Ur Mind gives no trading or investment advice. We only work on the mind and intuition.',
      },
      {
        id: 'cosmic',
        title: 'Cosmic Manifestation (Cosmic Fusion)',
        description: 'Connect your prana with cosmic energy.',
        classPoints: ['A guided practice to connect your prana with cosmic energy'],
        getPoints: ['Energy for your health', 'A way to manifest your desires'],
        videoLabel: 'Review video: Cosmic Manifestation',
      },
      {
        id: 'chakra',
        title: 'Chakra Activation',
        description: "Awaken and balance the body's energy centers.",
        classPoints: ['Understand the seven chakras and the emotions linked to them', 'Practise moving prana through each chakra with Kriya Yoga'],
        getPoints: ['More energy, less tiredness', 'Balance in mind and body'],
        videoLabel: 'Review video: Chakra Activation',
      },
      {
        id: 'samadhi',
        title: 'Samadhi Meditation',
        classPoints: ['A step-by-step practice to go beyond thoughts'],
        getPoints: ['An experience of the deepest peace of the mind'],
        videoLabel: 'Review video: Samadhi',
      },
      {
        id: 'kundalini',
        title: 'Kundalini Meditation',
        classPoints: ['A safe, guided practice with Kriya Yoga and prana'],
        getPoints: ['Feel the sleeping power within you'],
        videoLabel: 'Review video: Kundalini',
      },
      {
        id: 'astral',
        title: 'Astral Projection',
        classPoints: ['Experience consciousness beyond the body through deep relaxation'],
        getPoints: ['Know your consciousness at a new level'],
        videoLabel: 'Review video: Astral Projection',
      },
    ],
  },
  participants: {
    title: 'What participants say',
    items: [
      'Spiritual experience and peace',
      'I Found Myself Again: Retreat Review',
      "It's just like a live workshop",
      "A Christian Priest's Experience with Dr. Kapil Sharma",
      'Everyone should learn this from childhood',
      'Cosmic Fusion experience',
    ],
  },
  plan: {
    title: 'How the 14 days work',
    dates: 'Part 1: 11–17 January · Part 2: 28 January–3 February 2027',
    time: 'Every day, 7:30 to 10 PM (Live)',
    weeks: [
      { label: 'Part 1 · 11–17 January', title: 'Peace of Mind', text: 'Overthinking, stress, anxiety: Psychotherapy + Kriya Yoga + Telepathy' },
      { label: 'Part 2 · 28 January–3 February', title: 'Deeper Experiences', text: 'Aura, Intuition, Cosmic Fusion, Chakra, Samadhi, Kundalini, Astral Projection' },
    ],
    missed: { bold: 'Missed a class?', text: 'No problem. The recording comes in the WhatsApp group the next day.' },
    batchNote: 'Each part can be joined separately. There are no retreat classes between the two parts (18–27 January).',
  },
  get: {
    title: 'What you get',
    items: [
      'Live classes with Dr. Kapil: 7 days in each part, 2.5 hours each day',
      'Psychotherapy sessions',
      'Kriya Yoga practices',
      'Live partner practice (Telepathy)',
      'Overthinking Course (21 Psychotherapy Meditations), included when you take both parts',
      'Recording of every class in the WhatsApp group',
    ],
  },
  about: {
    title: 'About Dr. Kapil Dev Sharma',
    photoAlt: 'Dr. Kapil Dev Sharma, mind coach and meditation teacher',
    points: [
      '12+ years of mind coaching, 15 years as a professor',
      'PhD (English Literature)',
      '500+ workshops, 10,000+ people since 2014',
      'Spent the whole of 2016 in sadhana in the Himalayas',
      'Teaching Telepathy and Intuition since 2017',
      '300+ video reviews: youtube.com/@innershiftWithDrKapil',
    ],
    handle: 'youtube.com/@innershiftWithDrKapil',
  },
  guarantee: {
    badge: 'Money-back Guarantee',
    title: 'Money-back Guarantee',
    text: 'Attend the first 2 classes of the part you start with. If you are not satisfied, tell us on WhatsApp before the third class and get your full refund.',
    sub: 'It applies to the part you start with, not separately to the other part.',
  },
  fee: {
    title: 'Choose your seat',
    includedLabel: 'Everything included',
    options: [
      { id: 'p1', name: 'Part 1: Peace of Mind', dates: '11–17 January 2027', amount: '₹4,999', note: '7 live days', cta: 'Book Part 1' },
      { id: 'p2', name: 'Part 2: Deeper Experiences', dates: '28 January–3 February 2027', amount: '₹4,999', note: '7 live days', cta: 'Book Part 2' },
      { id: 'both', name: 'Both parts', dates: '14 live days', amount: '₹8,999', note: 'Overthinking Course included', cta: 'Book both parts' },
    ],
    busy: 'Opening payment…',
    unavailable: "The payment page didn't open. Please message us on WhatsApp and we will send you the link.",
    friendTitle: 'Take both parts with a friend, both save ₹1,000',
    friendText: 'If you and your friend each take both parts (₹8,999), you both get ₹1,000 off. This is only for both parts, not for a single part.',
    friendButton: 'Join both parts with a friend',
  },
  starter: {
    title: '21 Psychotherapy Meditations: Overthinking Course, only ₹499',
    text: 'Start from home, at your own pace.',
    cta: 'Start for ₹499',
  },
  faq: {
    title: 'FAQ',
    items: [
      { q: 'Can I join only one part?', a: 'Yes. Each part can be joined separately. One part is ₹4,999. Both parts are ₹8,999, with the Overthinking Course included.' },
      { q: 'When are the classes?', a: 'Part 1: 11–17 January 2027. Part 2: 28 January–3 February 2027. Every day, 7:30 to 10 PM, live.' },
      { q: 'Do I need to know meditation already?', a: 'No. No experience needed. Anyone can start directly.' },
      { q: 'My life is very stressful. Can I join?', a: 'Yes. This program is made for people like you.' },
      { q: 'What if I miss a class?', a: 'The recording comes in the WhatsApp group the next day.' },
      {
        q: 'What is the Money-back Guarantee?',
        a: 'Attend the first 2 classes of the part you start with. If you are not satisfied, tell us on WhatsApp before the third class and get your full refund. It does not apply separately to the other part.',
      },
      { q: 'How does refer-a-friend work?', a: 'Only for both parts (₹8,999): if you and your friend both take both parts, you both get ₹1,000 off. It does not apply to a single part.' },
      { q: 'What language are the classes in?', a: 'Hindi / English' },
    ],
  },
  final: {
    title: 'Start with a calm mind. Go as deep as you want.',
    line: 'Part 1: 11–17 January. Part 2: 28 January–3 February. Live, 7:30 to 10 PM.',
    guarantee: 'Not satisfied after the first 2 classes? Full refund.',
    cta: 'Book your seat',
  },
  legal: { privacy: 'Privacy', terms: 'Terms', refund: 'Refund', copyright: '© Mind Ur Mind 2014–2026' },
}

const hi: Retreat21Copy = {
  meta: {
    title: '14-Day Online Retreat | Dr. Kapil Dev Sharma | Mind Ur Mind',
    description:
      'Dr. Kapil Dev Sharma के साथ 14-Day Online Retreat, रोज़ शाम 7:30 से 10 बजे तक Live। Part 1 मन की शांति: 11–17 जनवरी 2027। Part 2 गहरे अनुभव: 28 जनवरी–3 फ़रवरी 2027। एक part ₹4,999, दोनों ₹8,999।',
  },
  ui: {
    skipToContent: 'सीधे content पर जाएँ',
    whatsappLabel: 'WhatsApp पर बात करें',
    reviewVideoPlay: 'Video चलाएँ',
    classLabel: 'Class में क्या होगा',
    getLabel: 'आपको क्या मिलेगा',
    stickyLabel: '₹4,999 से',
    stickyButton: 'Book your seat',
    whatsappFriendButton: 'दोस्त के साथ join करें',
    homeHeroCta: 'Book your seat',
  },
  hero: {
    h1: 'Overthinking से शांति तक, और फिर गहरे अनुभवों तक',
    intro: 'Dr. Kapil के साथ रोज़ शाम 7:30 से 10 बजे तक Live।',
    introBold: '7-7 दिन के दो part। एक part में join करें, या दोनों में।',
    program: '14-Day Online Retreat with Dr. Kapil Dev Sharma',
    sub: 'Part 1 मन को शांति देता है। Part 2 आपको गहरे spiritual अनुभवों में ले जाता है।',
    from: 'Part 1: 11–17 जनवरी · Part 2: 28 जनवरी–3 फ़रवरी 2027',
    time: 'रोज़ शाम 7:30 से 10 बजे तक (Live)',
    trust: ['10,000+ लोग 2014 से', '300+ video reviews', 'Money-back Guarantee: पहली 2 classes के बाद संतुष्ट नहीं, तो पूरा refund'],
    cta: 'Book your seat',
  },
  forYou: {
    title: 'क्या ये program आपके लिए है?',
    lead: 'अगर इनमें से एक भी बात आप पर लागू होती है, तो हाँ:',
    items: [
      'दिमाग़ हर समय चलता रहता है, रात को नींद नहीं आती',
      'ज़िंदगी बहुत stress में चल रही है, घबराहट या डर लगता है',
      'रिश्तों में दूरी है, बात बिगड़ जाती है',
      'सब कुछ होते हुए भी मन में शांति नहीं है',
      'आप meditation और spiritual growth में गहराई चाहते हैं',
      'आप अपनी intuition, energy और inner power को जगाना चाहते हैं',
    ],
    note: 'Meditation का कोई अनुभव ज़रूरी नहीं है। कोई भी सीधे शुरू कर सकता है।',
  },
  overview: {
    title: 'एक retreat, दो part। एक में join करें, या दोनों में।',
    colPart: 'हिस्सा',
    colFor: 'किसके लिए',
    rows: [
      { n: '1', title: 'मन की शांति · 11–17 जनवरी', who: 'जिनका मन अशांत है' },
      { n: '2', title: 'गहरे अनुभव · 28 जनवरी–3 फ़रवरी', who: 'जो गहरे spiritual अनुभव चाहते हैं' },
    ],
    note: 'हर part अलग से join कर सकते हैं। एक part ₹4,999। दोनों part ₹8,999।',
  },
  part1: {
    eyebrow: 'Part 1 · 11–17 जनवरी 2027',
    title: 'मन की शांति',
    whyLabel: 'ये क्यों ज़रूरी है:',
    why: 'जब तक मन शांत नहीं होता, कोई भी meditation या spiritual practice टिकती नहीं। इसलिए शुरुआत यहीं से होती है।',
    learn: ['Overthinking, stress और anxiety: Psychotherapy sessions से विचारों की जड़ को पहचानना और बदलना', 'Kriya Yoga: साँस और प्राण से मन को तुरंत शांत करना'],
    get: ['विचारों की भीड़ से राहत, गहरी नींद', 'डर और घबराहट में कमी', 'साफ़ सोच, बेहतर फ़ैसले'],
    videoLabel: 'Review video: Overthinking / Stress',
    skills: [
      {
        id: 'telepathy',
        title: 'Telepathy',
        description: 'मन से मन तक भावनाएँ और संदेश भेजना।',
        classPoints: ['मन से मन तक भावनाएँ और संदेश भेजने का अभ्यास', 'Partner के साथ live practice'],
        getPoints: ['रिश्तों को heal करना, दूरियाँ कम करना', 'अपनों से गहरा जुड़ाव'],
        videoLabel: 'Review video: Telepathy',
      },
    ],
  },
  part2: {
    eyebrow: 'Part 2 · 28 जनवरी–3 फ़रवरी 2027',
    title: 'गहरे अनुभव',
    whyLabel: 'ये क्यों ज़रूरी है:',
    why: 'ये वो अनुभव हैं जिनके लिए लोग सालों ढूँढते रहते हैं। यहाँ आप इन्हें step-by-step, सही guidance के साथ सीखते हैं।',
    skills: [
      {
        id: 'aura',
        title: 'Aura Reading और Protection',
        description: 'अपनी और दूसरों की energy को महसूस करना, और negative energy से अपनी रक्षा करना।',
        classPoints: ['अपना और दूसरों का aura महसूस करने का अभ्यास (body scanning)', 'Negative energy से protection की technique'],
        getPoints: ['लोगों और माहौल की energy पहचानना', 'भारीपन और negativity से खुद को बचाना'],
        videoLabel: 'Review video: Aura Reading',
      },
      {
        id: 'intuition',
        title: 'Intuition Development',
        description: 'अपने अंदर की आवाज़, अपने inner Guru को सुनना।',
        classPoints: ['अंदर की आवाज़ (inner Guru) सुनने का अभ्यास', 'Heart-Brain Coherence: दिल और दिमाग़ को एक लय में लाना'],
        getPoints: ['ज़िंदगी, काम और trading में सही फ़ैसले', 'डर कम, भरोसा ज़्यादा'],
        videoLabel: 'Review video: Intuition',
        footnote: 'Mind Ur Mind कोई trading या investment advice नहीं देता। हम सिर्फ़ मन और intuition पर काम करते हैं।',
      },
      {
        id: 'cosmic',
        title: 'Cosmic Manifestation (Cosmic Fusion)',
        description: 'अपने प्राण को cosmic energy से जोड़ना।',
        classPoints: ['अपने प्राण को cosmic energy से जोड़ने का guided अभ्यास'],
        getPoints: ['Health के लिए energy', 'अपनी इच्छाओं को manifest करने का तरीका'],
        videoLabel: 'Review video: Cosmic Manifestation',
      },
      {
        id: 'chakra',
        title: 'Chakra Activation',
        description: 'शरीर के energy centers को जगाना और balance करना।',
        classPoints: ['सातों chakras की पहचान और उनसे जुड़ी भावनाएँ', 'Kriya Yoga से हर chakra में प्राण का अभ्यास'],
        getPoints: ['ज़्यादा energy, कम थकान', 'मन और शरीर में balance'],
        videoLabel: 'Review video: Chakra Activation',
      },
      {
        id: 'samadhi',
        title: 'Samadhi Meditation',
        classPoints: ['विचारों से परे जाने का step-by-step अभ्यास'],
        getPoints: ['मन की सबसे गहरी शांति का अनुभव'],
        videoLabel: 'Review video: Samadhi',
      },
      {
        id: 'kundalini',
        title: 'Kundalini Meditation',
        classPoints: ['Kriya Yoga और प्राण के साथ सुरक्षित, guided अभ्यास'],
        getPoints: ['भीतर की सोई हुई शक्ति को महसूस करना'],
        videoLabel: 'Review video: Kundalini',
      },
      {
        id: 'astral',
        title: 'Astral Projection',
        classPoints: ['गहरे relaxation से शरीर से परे चेतना का अनुभव'],
        getPoints: ['अपनी चेतना को नए स्तर पर जानना'],
        videoLabel: 'Review video: Astral Projection',
      },
    ],
  },
  participants: {
    title: 'Participants की ज़ुबानी',
    items: [
      'Spiritual अनुभव और शांति मिली',
      'मैंने खुद को फिर से पाया: Retreat Review',
      'बिल्कुल live workshop जैसा अनुभव',
      'एक Christian Priest का अनुभव',
      'ये हर किसी को बचपन से सीखना चाहिए',
      'Cosmic Fusion का अनुभव',
    ],
  },
  plan: {
    title: '14 दिन कैसे चलेंगे',
    dates: 'Part 1: 11–17 जनवरी · Part 2: 28 जनवरी–3 फ़रवरी 2027',
    time: 'रोज़ शाम 7:30 से 10 बजे तक (Live)',
    weeks: [
      { label: 'Part 1 · 11–17 जनवरी', title: 'मन की शांति', text: 'Overthinking, stress, anxiety पर काम: Psychotherapy + Kriya Yoga + Telepathy' },
      { label: 'Part 2 · 28 जनवरी–3 फ़रवरी', title: 'गहरे अनुभव', text: 'Aura, Intuition, Cosmic Fusion, Chakra, Samadhi, Kundalini, Astral Projection' },
    ],
    missed: { bold: 'Class miss हो गई?', text: 'कोई बात नहीं। Recording अगले दिन WhatsApp group में मिल जाएगी।' },
    batchNote: 'हर part अलग से join कर सकते हैं। दोनों part के बीच (18–27 जनवरी) retreat की क्लास नहीं होगी।',
  },
  get: {
    title: 'आपको क्या-क्या मिलेगा',
    items: [
      'Dr. Kapil के साथ live classes: हर part में 7 दिन, रोज़ 2.5 घंटे',
      'Psychotherapy sessions',
      'Kriya Yoga practices',
      'Live partner practice (Telepathy)',
      'Overthinking Course (21 Psychotherapy Meditations), दोनों part लेने पर शामिल',
      'हर class की recording, WhatsApp group में',
    ],
  },
  about: {
    title: 'Dr. Kapil Dev Sharma के बारे में',
    photoAlt: 'Dr. Kapil Dev Sharma, mind coach और meditation teacher',
    points: [
      '12+ साल mind coaching, 15 साल professor',
      'PhD (English Literature)',
      '500+ workshops, 10,000+ लोग 2014 से',
      '2016 का पूरा साल हिमालय में साधना',
      '2017 से Telepathy और Intuition सिखा रहे हैं',
      '300+ video reviews: youtube.com/@innershiftWithDrKapil',
    ],
    handle: 'youtube.com/@innershiftWithDrKapil',
  },
  guarantee: {
    badge: 'Money-back Guarantee',
    title: 'Money-back Guarantee',
    text: 'जिस part से शुरू करें, उसकी पहली 2 classes कीजिए। संतुष्ट नहीं हैं, तो तीसरी class से पहले WhatsApp पर बता दीजिए, पूरा refund।',
    sub: 'ये उसी part पर लागू है जिससे आप शुरू करें, दूसरे part पर अलग से नहीं।',
  },
  fee: {
    title: 'अपनी seat चुनिए',
    includedLabel: 'सब कुछ शामिल',
    options: [
      { id: 'p1', name: 'Part 1: मन की शांति', dates: '11–17 जनवरी 2027', amount: '₹4,999', note: '7 live दिन', cta: 'Part 1 book करें' },
      { id: 'p2', name: 'Part 2: गहरे अनुभव', dates: '28 जनवरी–3 फ़रवरी 2027', amount: '₹4,999', note: '7 live दिन', cta: 'Part 2 book करें' },
      { id: 'both', name: 'दोनों part', dates: '14 live दिन', amount: '₹8,999', note: 'Overthinking Course शामिल', cta: 'दोनों part book करें' },
    ],
    busy: 'Payment page खुल रहा है…',
    unavailable: 'Payment page नहीं खुला। कृपया WhatsApp पर message कीजिए, हम link भेज देंगे।',
    friendTitle: 'दोस्त के साथ दोनों part लीजिए, दोनों के ₹1,000 बचाइए',
    friendText: 'आप और आपका दोस्त दोनों, दोनों part (₹8,999) लें, तो दोनों को ₹1,000 की छूट। ये सिर्फ़ दोनों part पर है, एक part पर नहीं।',
    friendButton: 'दोस्त के साथ दोनों part join करें',
  },
  starter: {
    title: '21 Psychotherapy Meditations: Overthinking Course, सिर्फ़ ₹499',
    text: 'घर बैठे, अपनी रफ़्तार से शुरू कीजिए।',
    cta: '₹499 में शुरू करें',
  },
  faq: {
    title: 'अक्सर पूछे जाने वाले सवाल',
    items: [
      { q: 'क्या मैं सिर्फ़ एक part में join कर सकता हूँ?', a: 'हाँ। हर part अलग से join कर सकते हैं। एक part ₹4,999, दोनों part ₹8,999 (Overthinking Course शामिल)।' },
      { q: 'Classes कब होंगी?', a: 'Part 1: 11–17 जनवरी 2027। Part 2: 28 जनवरी–3 फ़रवरी 2027। रोज़ शाम 7:30 से 10 बजे तक, Live।' },
      { q: 'क्या मुझे पहले से meditation आना चाहिए?', a: 'नहीं। कोई अनुभव ज़रूरी नहीं, कोई भी सीधे शुरू कर सकता है।' },
      { q: 'मेरी ज़िंदगी बहुत stress में है, क्या मैं join कर सकता हूँ?', a: 'हाँ। ये program ऐसे लोगों के लिए ही बना है।' },
      { q: 'Class miss हो जाए तो?', a: 'Recording अगले दिन WhatsApp group में मिल जाएगी।' },
      {
        q: 'Money-back Guarantee क्या है?',
        a: 'जिस part से शुरू करें, उसकी पहली 2 classes कीजिए। संतुष्ट नहीं हैं, तो तीसरी class से पहले WhatsApp पर बताइए, पूरा refund। दूसरे part पर अलग से नहीं।',
      },
      { q: 'Refer-a-friend कैसे काम करता है?', a: 'सिर्फ़ दोनों part (₹8,999) पर: आप और आपका दोस्त दोनों, दोनों part लें, तो दोनों को ₹1,000 की छूट। एक part पर नहीं।' },
      { q: 'Classes किस भाषा में होंगी?', a: 'हिंदी / English' },
    ],
  },
  final: {
    title: 'शांत मन से शुरू कीजिए। जितना गहरे जाना चाहें, जाइए।',
    line: 'Part 1: 11–17 जनवरी। Part 2: 28 जनवरी–3 फ़रवरी। Live, शाम 7:30 से 10 बजे तक।',
    guarantee: 'पहली 2 classes के बाद संतुष्ट नहीं, तो पूरा refund।',
    cta: 'Book your seat',
  },
  legal: { privacy: 'प्राइवेसी', terms: 'शर्तें', refund: 'रिफंड', copyright: '© मन उर मन 2014–2026' },
}

export const retreat21: Record<'en' | 'hi', Retreat21Copy> = { en, hi }
