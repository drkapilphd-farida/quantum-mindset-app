// 21-Day Online Retreat landing page copy (/21-day-retreat). Edit the words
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
  }
  part2: { eyebrow: string; title: string; whyLabel: string; why: string; skills: SkillCopy[] }
  part3: { eyebrow: string; title: string; whyLabel: string; why: string; skills: SkillCopy[] }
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
    amount: string
    line: string
    includedLabel: string
    friendTitle: string
    friendText: string
    friendButton: string
    cta: string
  }
  starter: { title: string; text: string; cta: string }
  faq: { title: string; items: { q: string; a: string }[] }
  final: { title: string; line: string; guarantee: string; cta: string }
  legal: { privacy: string; terms: string; refund: string; copyright: string }
}

const en: Retreat21Copy = {
  meta: {
    title: '21-Day Online Retreat | Dr. Kapil Dev Sharma | Mind Ur Mind',
    description: 'From overthinking to peace, and from peace to deep spiritual experiences, all in one program.',
  },
  ui: {
    skipToContent: 'Skip to content',
    whatsappLabel: 'Chat with us on WhatsApp',
    reviewVideoPlay: 'Play video',
    classLabel: 'What happens in class',
    getLabel: 'What you get',
    stickyLabel: '₹9,999',
    stickyButton: 'Book your seat',
    whatsappFriendButton: 'Join with a friend',
    homeHeroCta: 'Book your seat',
  },
  hero: {
    h1: 'Your most important resolution for 2027: a calm mind',
    intro: "Every year we make resolutions, and within days they break. The reason is the same: the mind doesn't support us.",
    introBold: 'This year, start the new year on 1 January with your mind.',
    program: '21-Day Online Retreat with Dr. Kapil Dev Sharma',
    sub: 'From overthinking to peace, and from peace to deep spiritual experiences, all in one program.',
    from: 'From 1 January 2027',
    time: 'Class days, 7:30 to 10 PM',
    trust: ['10,000+ people since 2014', '300+ video reviews', '100% Result Guarantee: not satisfied in 2 days? Full money back'],
    cta: 'Change your 2027: Book your seat, ₹9,999',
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
    title: 'One program, three parts, complete solution',
    colPart: 'Part',
    colFor: 'For whom',
    rows: [
      { n: '1', title: 'Overthinking to Calm', who: 'People whose mind is restless' },
      { n: '2', title: 'Energy Activation', who: 'People who want energy, health and manifestation' },
      { n: '3', title: 'Spiritual Powers', who: 'People who want deep spiritual experiences' },
    ],
    note: 'No need for many courses. 21 days, one program, complete solution.',
  },
  part1: {
    eyebrow: 'Part 1',
    title: 'Overthinking to Calm',
    whyLabel: 'Why this matters:',
    why: "Until your mind is calm, no resolution, meditation or spiritual practice lasts. That's why we start here.",
    learn: ['Psychotherapy sessions: find and change the root of your thoughts', 'Kriya Yoga: calm the mind quickly with breath and prana', '21 Psychotherapy Meditations for daily practice at home'],
    get: ['Relief from racing thoughts, deeper sleep', 'Less fear and nervousness', 'Clear thinking, better decisions'],
    videoLabel: 'Review video: Overthinking / Stress',
  },
  part2: {
    eyebrow: 'Part 2',
    title: 'Energy Activation',
    whyLabel: 'Why this matters:',
    why: 'Once the mind is calm, your energy awakens. This energy becomes the power behind your health, confidence and desires.',
    skills: [
      {
        id: 'chakra',
        title: 'Chakra Activation',
        description: "Awaken and balance the body's energy centers.",
        classPoints: ['Understand the seven chakras and the emotions linked to them', 'Practise moving prana through each chakra with Kriya Yoga'],
        getPoints: ['More energy, less tiredness', 'Balance in mind and body'],
        videoLabel: 'Review video: Chakra Activation',
      },
      {
        id: 'aura',
        title: 'Aura Reading and Protection',
        description: "Feel your own and others' energy, and protect yourself from negative energy.",
        classPoints: ['Practise sensing your own and others\' aura (body scanning)', 'A technique to protect yourself from negative energy'],
        getPoints: ['Read the energy of people and places', 'Protect yourself from heaviness and negativity'],
        videoLabel: 'Review video: Aura Reading',
      },
      {
        id: 'cosmic',
        title: 'Cosmic Manifestation (Cosmic Fusion)',
        description: 'Connect your prana with cosmic energy.',
        classPoints: ['A guided practice to connect your prana with cosmic energy'],
        getPoints: ['Energy for your health', 'A way to manifest your desires'],
        videoLabel: 'Review video: Cosmic Manifestation',
      },
    ],
  },
  part3: {
    eyebrow: 'Part 3',
    title: 'Spiritual Powers',
    whyLabel: 'Why this matters:',
    why: 'People search for these experiences for years. Here you learn them step by step, with the right guidance.',
    skills: [
      {
        id: 'telepathy',
        title: 'Telepathy',
        description: 'Send feelings and messages from mind to mind.',
        classPoints: ['Practise sending feelings and messages from mind to mind', 'Live practice with a partner'],
        getPoints: ['Heal relationships, reduce distance', 'A deeper connection with your loved ones'],
        videoLabel: 'Review video: Telepathy',
      },
      {
        id: 'mindReading',
        title: 'Mind Reading',
        description:
          "The mind is energy. With Kriya Yoga, when you connect your prana with another person's prana and your wavelengths match, it becomes easy to know what is in their mind. Everyone does this practice live, with each other, in class.",
        classPoints: ['Connect your prana with another person\'s prana through Kriya Yoga', 'Live practice with a partner after matching wavelengths'],
        getPoints: ['An edge in business deals', 'Build discipline with your children', 'Understand what someone means without them saying it'],
        videoLabel: 'Review video: Mind Reading',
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
    title: 'How the 21 days work',
    dates: '1–29 January 2027 (21 class days)',
    time: 'Class days, 7:30 to 10 PM (Live)',
    weeks: [
      { label: 'Week 1', title: 'Calm the mind', text: 'Overthinking, stress, anxiety: Psychotherapy + Kriya Yoga + Telepathy' },
      { label: 'Week 2', title: 'Awaken energy', text: 'Aura reading and protection, Intuition, Cosmic Fusion, Chakra Activation' },
      { label: 'Week 3', title: 'Deep experience', text: 'Samadhi, Kundalini Meditation, Astral Projection' },
    ],
    missed: { bold: 'Missed a class?', text: 'No problem. The recording comes in the WhatsApp group the next day.' },
    batchNote: 'January batch dates: 1–6, 11–23 and 28–29 January. There will be no retreat class on 7–10 and 24–27 January.',
  },
  get: {
    title: 'What you get',
    items: [
      '21 days of live classes with Dr. Kapil (2.5 hours each class day)',
      'Psychotherapy sessions',
      'Kriya Yoga practices',
      'Live partner practice (Telepathy, Mind Reading)',
      '21 Psychotherapy Meditations course for daily practice',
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
    badge: '100% Result Guarantee',
    title: '100% Result Guarantee',
    text: 'Attend the first 2 days of classes. If you are not satisfied, tell us on WhatsApp before the third class. You get your full fee back.',
    sub: 'No questions. No arguments.',
  },
  fee: {
    amount: '₹9,999',
    line: 'the full 21-Day Retreat, everything included',
    includedLabel: 'Everything included',
    friendTitle: 'Take the resolution with a friend, both save ₹1,000',
    friendText: 'If you and your friend join together, you both get ₹1,000 off.',
    friendButton: 'Join with a friend',
    cta: 'Book your seat now',
  },
  starter: {
    title: '21 Psychotherapy Meditations: Overthinking Course, only ₹499',
    text: 'Make your first start of the new year from home.',
    cta: 'Start for ₹499',
  },
  faq: {
    title: 'FAQ',
    items: [
      { q: 'Do I need to know meditation already?', a: 'No. No experience needed. Anyone can start directly.' },
      { q: 'My life is very stressful. Can I join?', a: 'Yes. This program is made for people like you.' },
      { q: 'What if I miss a class?', a: 'The recording comes in the WhatsApp group the next day.' },
      {
        q: "What if I don't get results?",
        a: "If you're not satisfied after 2 days, tell us on WhatsApp before the third class and get your full money back.",
      },
      { q: 'How does refer-a-friend work?', a: 'If you and your friend both join, you both get ₹1,000 off.' },
      { q: 'What language are the classes in?', a: 'Hindi / English' },
    ],
  },
  final: {
    title: "This year, don't just make a resolution. Change yourself.",
    line: '1 January. 21 days. A calm mind, and a new beginning.',
    guarantee: 'Not satisfied in 2 days? Full money back.',
    cta: 'Start your 2027, ₹9,999',
  },
  legal: { privacy: 'Privacy', terms: 'Terms', refund: 'Refund', copyright: '© Mind Ur Mind 2014–2026' },
}

const hi: Retreat21Copy = {
  meta: {
    title: '21-Day Online Retreat | Dr. Kapil Dev Sharma | Mind Ur Mind',
    description: 'Overthinking से शांति तक, और शांति से गहरे spiritual अनुभव तक, सब एक ही program में।',
  },
  ui: {
    skipToContent: 'सीधे content पर जाएँ',
    whatsappLabel: 'WhatsApp पर बात करें',
    reviewVideoPlay: 'Video चलाएँ',
    classLabel: 'Class में क्या होगा',
    getLabel: 'आपको क्या मिलेगा',
    stickyLabel: '₹9,999',
    stickyButton: 'Seat book करें',
    whatsappFriendButton: 'दोस्त के साथ join करें',
    homeHeroCta: 'अपनी seat book करें',
  },
  hero: {
    h1: '2027 का सबसे ज़रूरी Resolution: एक शांत मन',
    intro: 'हर साल हम resolution बनाते हैं, और कुछ ही दिनों में वो टूट जाते हैं। वजह एक ही है: मन साथ नहीं देता।',
    introBold: 'इस बार नया साल 1 जनवरी से अपने मन के साथ शुरू कीजिए।',
    program: '21-Day Online Retreat with Dr. Kapil Dev Sharma',
    sub: 'Overthinking से शांति तक, और शांति से गहरे spiritual अनुभव तक, सब एक ही program में।',
    from: '1 जनवरी 2027 से',
    time: 'क्लास वाले दिन शाम 7:30 से 10 बजे तक',
    trust: ['10,000+ लोग 2014 से', '300+ video reviews', '100% Result Guarantee: 2 दिन में संतुष्ट नहीं, तो पूरा पैसा वापस'],
    cta: 'अपना 2027 बदलिए: Seat book करें, ₹9,999',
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
    title: 'एक program, तीन हिस्से, पूरा solution',
    colPart: 'हिस्सा',
    colFor: 'किसके लिए',
    rows: [
      { n: '1', title: 'Overthinking से Calm तक', who: 'जिनका मन अशांत है' },
      { n: '2', title: 'Energy Activation', who: 'जिन्हें energy, health और manifestation चाहिए' },
      { n: '3', title: 'Spiritual Powers', who: 'जो गहरे spiritual अनुभव चाहते हैं' },
    ],
    note: 'अलग-अलग courses की ज़रूरत नहीं। 21 दिन, एक program, पूरा solution।',
  },
  part1: {
    eyebrow: 'हिस्सा 1',
    title: 'Overthinking से Calm तक',
    whyLabel: 'ये क्यों ज़रूरी है:',
    why: 'जब तक मन शांत नहीं होता, कोई भी resolution, meditation या spiritual practice टिकती नहीं। इसलिए शुरुआत यहीं से होती है।',
    learn: ['Psychotherapy sessions: विचारों की जड़ को पहचानना और बदलना', 'Kriya Yoga: साँस और प्राण से मन को तुरंत शांत करना', 'रोज़ घर के लिए 21 Psychotherapy Meditations'],
    get: ['विचारों की भीड़ से राहत, गहरी नींद', 'डर और घबराहट में कमी', 'साफ़ सोच, बेहतर फ़ैसले'],
    videoLabel: 'Review video: Overthinking / Stress',
  },
  part2: {
    eyebrow: 'हिस्सा 2',
    title: 'Energy Activation',
    whyLabel: 'ये क्यों ज़रूरी है:',
    why: 'शांत मन के बाद आपकी energy जागती है। यही energy आपकी health, confidence और इच्छाओं को पूरा करने की ताक़त बनती है।',
    skills: [
      {
        id: 'chakra',
        title: 'Chakra Activation',
        description: 'शरीर के energy centers को जगाना और balance करना।',
        classPoints: ['सातों chakras की पहचान और उनसे जुड़ी भावनाएँ', 'Kriya Yoga से हर chakra में प्राण का अभ्यास'],
        getPoints: ['ज़्यादा energy, कम थकान', 'मन और शरीर में balance'],
        videoLabel: 'Review video: Chakra Activation',
      },
      {
        id: 'aura',
        title: 'Aura Reading और Protection',
        description: 'अपनी और दूसरों की energy को महसूस करना, और negative energy से अपनी रक्षा करना।',
        classPoints: ['अपना और दूसरों का aura महसूस करने का अभ्यास (body scanning)', 'Negative energy से protection की technique'],
        getPoints: ['लोगों और माहौल की energy पहचानना', 'भारीपन और negativity से खुद को बचाना'],
        videoLabel: 'Review video: Aura Reading',
      },
      {
        id: 'cosmic',
        title: 'Cosmic Manifestation (Cosmic Fusion)',
        description: 'अपने प्राण को cosmic energy से जोड़ना।',
        classPoints: ['अपने प्राण को cosmic energy से जोड़ने का guided अभ्यास'],
        getPoints: ['Health के लिए energy', 'अपनी इच्छाओं को manifest करने का तरीका'],
        videoLabel: 'Review video: Cosmic Manifestation',
      },
    ],
  },
  part3: {
    eyebrow: 'हिस्सा 3',
    title: 'Spiritual Powers',
    whyLabel: 'ये क्यों ज़रूरी है:',
    why: 'ये वो अनुभव हैं जिनके लिए लोग सालों ढूँढते रहते हैं। यहाँ आप इन्हें step-by-step, सही guidance के साथ सीखते हैं।',
    skills: [
      {
        id: 'telepathy',
        title: 'Telepathy',
        description: 'मन से मन तक भावनाएँ और संदेश भेजना।',
        classPoints: ['मन से मन तक भावनाएँ और संदेश भेजने का अभ्यास', 'Partner के साथ live practice'],
        getPoints: ['रिश्तों को heal करना, दूरियाँ कम करना', 'अपनों से गहरा जुड़ाव'],
        videoLabel: 'Review video: Telepathy',
      },
      {
        id: 'mindReading',
        title: 'Mind Reading',
        description:
          'मन एक energy है। Kriya Yoga की मदद से जब आप अपने प्राण को किसी दूसरे के प्राण से जोड़ते हैं और wavelength एक हो जाती है, तब दूसरे के मन की बात जानना आसान हो जाता है। ये practice class में सब लोग live, आपस में करते हैं।',
        classPoints: ['Kriya Yoga से अपने प्राण को दूसरे के प्राण से जोड़ना', 'Wavelength मिलाकर partner के साथ live practice'],
        getPoints: ['Business deals में फ़ायदा', 'बच्चों के साथ discipline बनाना', 'बिना कहे सामने वाले की बात समझना'],
        videoLabel: 'Review video: Mind Reading',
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
    title: '21 दिन कैसे चलेंगे',
    dates: '1–29 जनवरी 2027 (21 class days)',
    time: 'क्लास वाले दिन शाम 7:30 से 10 बजे तक (Live)',
    weeks: [
      { label: 'Week 1', title: 'मन को शांत करना', text: 'Overthinking, stress, anxiety पर काम: Psychotherapy + Kriya Yoga + Telepathy' },
      { label: 'Week 2', title: 'Energy जगाना', text: 'Aura reading और protection, Intuition, Cosmic Fusion, Chakra Activation' },
      { label: 'Week 3', title: 'गहरा अनुभव', text: 'Samadhi, Kundalini Meditation, Astral Projection' },
    ],
    missed: { bold: 'Class miss हो गई?', text: 'कोई बात नहीं। Recording अगले दिन WhatsApp group में मिल जाएगी।' },
    batchNote: 'जनवरी batch की तारीख़ें: 1–6, 11–23, 28–29 जनवरी। 7–10 और 24–27 को retreat की क्लास नहीं होगी।',
  },
  get: {
    title: 'आपको क्या-क्या मिलेगा',
    items: [
      '21 दिन की live classes, Dr. Kapil के साथ (हर class दिन 2.5 घंटे)',
      'Psychotherapy sessions',
      'Kriya Yoga practices',
      'Live partner practice (Telepathy, Mind Reading)',
      '21 Psychotherapy Meditations का course, रोज़ की practice के लिए',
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
    badge: '100% Result Guarantee',
    title: '100% Result Guarantee',
    text: 'पहले 2 दिन की classes कीजिए। अगर आप संतुष्ट नहीं हैं, तो तीसरी class से पहले WhatsApp पर बता दीजिए। आपकी पूरी fee वापस।',
    sub: 'कोई सवाल नहीं, कोई बहस नहीं।',
  },
  fee: {
    amount: '₹9,999',
    line: 'पूरा 21-Day Retreat, सब कुछ शामिल',
    includedLabel: 'सब कुछ शामिल',
    friendTitle: 'दोस्त के साथ resolution लीजिए, दोनों के ₹1,000 बचाइए',
    friendText: 'आप और आपका दोस्त साथ join करें, तो दोनों को ₹1,000 की छूट।',
    friendButton: 'दोस्त के साथ join करें',
    cta: 'अभी अपनी seat book करें',
  },
  starter: {
    title: '21 Psychotherapy Meditations: Overthinking Course, सिर्फ़ ₹499',
    text: 'नए साल की पहली शुरुआत घर बैठे कीजिए।',
    cta: '₹499 में शुरू करें',
  },
  faq: {
    title: 'अक्सर पूछे जाने वाले सवाल',
    items: [
      { q: 'क्या मुझे पहले से meditation आना चाहिए?', a: 'नहीं। कोई अनुभव ज़रूरी नहीं, कोई भी सीधे शुरू कर सकता है।' },
      { q: 'मेरी ज़िंदगी बहुत stress में है, क्या मैं join कर सकता हूँ?', a: 'हाँ। ये program ऐसे लोगों के लिए ही बना है।' },
      { q: 'Class miss हो जाए तो?', a: 'Recording अगले दिन WhatsApp group में मिल जाएगी।' },
      {
        q: 'Result नहीं मिला तो?',
        a: '2 दिन के बाद संतुष्ट नहीं हैं, तो तीसरी class से पहले WhatsApp पर बताइए, पूरा पैसा वापस।',
      },
      { q: 'Refer-a-friend कैसे काम करता है?', a: 'आप और आपका दोस्त दोनों join करें, तो दोनों को ₹1,000 की छूट।' },
      { q: 'Classes किस भाषा में होंगी?', a: 'हिंदी / English' },
    ],
  },
  final: {
    title: 'इस साल resolution मत बनाइए, खुद को बदलिए।',
    line: '1 जनवरी। 21 दिन। एक शांत मन, और एक नई शुरुआत।',
    guarantee: '2 दिन में संतुष्ट नहीं, तो पूरा पैसा वापस।',
    cta: '2027 की शुरुआत करें, ₹9,999',
  },
  legal: { privacy: 'प्राइवेसी', terms: 'शर्तें', refund: 'रिफंड', copyright: '© मन उर मन 2014–2026' },
}

export const retreat21: Record<'en' | 'hi', Retreat21Copy> = { en, hi }
