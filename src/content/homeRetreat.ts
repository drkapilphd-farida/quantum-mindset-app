// Home page (/ and /hi) sections built around the 21-Day Online Retreat.
// Approved wording: do not add claims or numbers. Edit the words here.

type Bi = { en: string; hi: string }

export const homeRetreat = {
  problems: {
    title: { en: 'Do you feel this too?', hi: 'क्या आप भी ऐसा महसूस करते हैं?' } satisfies Bi,
    items: [
      { en: "Your mind never stops, and you can't sleep at night", hi: 'दिमाग़ रुकता नहीं, रात को नींद नहीं आती' },
      { en: 'Stress, nervousness, fear without a reason', hi: 'Stress, घबराहट, बिना वजह डर' },
      { en: 'Distance in relationships, things keep going wrong', hi: 'रिश्तों में दूरी, बात बिगड़ जाती है' },
      { en: 'You have everything, yet feel empty inside', hi: 'सब कुछ है, फिर भी अंदर खालीपन' },
      { en: 'You meditate, but never go deep', hi: 'Meditation करते हैं, पर गहराई नहीं मिलती' },
    ] satisfies Bi[],
  },
  transformations: {
    title: { en: '21 days, three transformations', hi: '21 दिन, तीन बदलाव' } satisfies Bi,
    link: { en: 'See full details →', hi: 'पूरी जानकारी देखें →' } satisfies Bi,
    cta: { en: 'Book your seat, ₹9,999', hi: 'अपनी seat book करें, ₹9,999' } satisfies Bi,
    cards: [
      {
        id: 'calm',
        anchor: '#r21-part1',
        accent: 'teal' as const,
        title: { en: 'Week 1: A Calm Mind', hi: 'Week 1: शांत मन' },
        topics: { en: 'Overthinking, stress and anxiety.', hi: 'Overthinking, stress और anxiety पर काम।' },
        getLabel: { en: 'You get:', hi: 'आपको मिलेगा:' },
        get: { en: 'a calm mind, deeper sleep, clear decisions.', hi: 'शांत मन, गहरी नींद, साफ़ फ़ैसले।' },
      },
      {
        id: 'energy',
        anchor: '#r21-part2',
        accent: 'gold' as const,
        title: { en: 'Week 2: Energy and Psychic Skills', hi: 'Week 2: Energy और Psychic Skills' },
        topics: { en: 'Chakra activation, aura reading and protection, intuition, cosmic fusion.', hi: 'Chakra activation, aura reading और protection, intuition, cosmic fusion।' },
        getLabel: { en: 'You get:', hi: 'आपको मिलेगा:' },
        get: { en: "more energy, read people's energy, trust your inner voice.", hi: 'ज़्यादा energy, लोगों की energy पढ़ना, अंदर की आवाज़ पर भरोसा।' },
      },
      {
        id: 'deep',
        anchor: '#r21-part3',
        accent: 'rose' as const,
        title: { en: 'Week 3: Deep Experience and Transformation', hi: 'Week 3: गहरा अनुभव और Transformation' },
        topics: { en: 'Samadhi, kundalini meditation, astral projection.', hi: 'Samadhi, kundalini meditation, astral projection।' },
        getLabel: { en: 'You get:', hi: 'आपको मिलेगा:' },
        get: { en: 'the deepest peace of the mind, know yourself at a new level.', hi: 'मन की सबसे गहरी शांति, खुद को नए स्तर पर जानना।' },
      },
    ],
  },
  why21: {
    title: { en: 'Why 21 days?', hi: '21 दिन ही क्यों?' } satisfies Bi,
    points: [
      { en: 'Every new habit starts with steady practice. 21 class days are enough to lay that foundation.', hi: 'किसी भी नई आदत की शुरुआत के लिए दिमाग़ को लगातार अभ्यास चाहिए। 21 class दिन उस नींव के लिए काफ़ी हैं।' },
      { en: 'Listening alone does not change you. Change comes when the understanding and the experience go deep inside.', hi: 'सिर्फ़ सुनने से बदलाव नहीं आता। बदलाव तब आता है जब बात और अनुभव अंदर तक उतरते हैं।' },
      { en: 'That is why every class is live practice, not just a lecture.', hi: 'इसीलिए हर class में live अभ्यास होता है, सिर्फ़ lecture नहीं।' },
    ] satisfies Bi[],
  },
  reviews: {
    title: { en: 'What participants say', hi: 'Participants की ज़ुबानी' } satisfies Bi,
    more: { en: 'See all reviews →', hi: 'सारे रिव्यू देखिए →' } satisfies Bi,
    /** Personal Sessions reviews (YouTube IDs); captions come from src/features/programs/reviewVideos.ts. */
    sessionIds: ['QjoJl5R0bBk', '4Qiz0rkpTwc', 'VA_IKWt4f2g'] as const,
  },
  more: {
    title: { en: 'More ways to join', hi: 'और तरीके' } satisfies Bi,
    items: [
      { id: 'retreat21', href: '/21-day-retreat', title: { en: '21-Day Online Retreat', hi: '21-Day Online Retreat' }, line: { en: '1–29 January 2027 · 21 class days · ₹9,999', hi: '1–29 जनवरी 2027 · 21 class days · ₹9,999' } },
      { id: 'sessions', href: '/personal-sessions', title: { en: 'Personal Sessions (1-on-1)', hi: 'पर्सनल सेशन (1-on-1)' }, line: null as Bi | null },
      { id: 'overthinking', href: '/mentoring/overthinking-course', title: { en: 'Overthinking Course', hi: 'Overthinking Course' }, line: { en: '₹499', hi: '₹499' } },
      { id: 'rishikesh', href: '/rishikesh-retreat', title: { en: 'Residential Retreat, Rishikesh', hi: 'Residential Retreat, ऋषिकेश' }, line: { en: '14–19 March 2027 · 5 days · ₹31,000 with stay and food', hi: '14–19 मार्च 2027 · 5 दिन · ₹31,000, रहना और खाना शामिल' } },
      { id: 'qsr', href: '/programs/quantum-speed-reading', title: { en: 'Quantum Speed Reading', hi: 'Quantum Speed Reading' }, line: null as Bi | null },
    ],
  },
  finalCta: { en: 'Start on 1 January: Book your seat', hi: '1 जनवरी से शुरू करें: अपनी seat book करें' } satisfies Bi,
}
