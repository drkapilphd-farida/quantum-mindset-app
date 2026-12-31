import { fourDay, FOUR_DAY_FEE, type ClassCopy, type FourDayCopy } from './fourDayClass'

// English version of the class sections, for the English home page ("/"). Same
// rules as the Hindi copy: no "free", no "demo", no other program's name or price.
export const classEn: ClassCopy = {
  hero: {
    time: '8–10 PM',
    zoom: 'Zoom Live',
    photoAlt: 'Dr. Kapil Dev Sharma in his workshop, with participants meditating',
    h1: 'From overthinking to calm: a 4-day live workshop.',
    workshop: 'A 4-day live workshop',
    sub: 'Calm your overthinking. Reconnect in your relationships. Experience Telepathy and Cosmic Fusion for yourself.',
    trust: '10,000+ people since 2014 · 300+ video reviews',
    cta: 'Reserve my seat',
    small: 'Fee ₹2,499 · If you feel no difference in the first 2 days, get a full refund.',
  },
  pain: {
    title: "It's 2 AM. The house is asleep. Your mind is not.",
    lead: 'The same thought, for the hundredth time. "Why did I say that?" "What will happen tomorrow?" "Why did they change?"',
    items: [
      'You have everything, yet something inside feels empty',
      "The person you love most is the one you can't talk to",
      'Even a small decision stays stuck for days',
      'You sit to meditate, and the thoughts get louder',
    ],
    note: 'You are not weak. Your mind has simply been tired for a very long time.',
  },
  nights: {
    title: '4 nights, 4 doors',
    carry: 'You take with you:',
    items: [
      { icon: '🌙', title: 'The noise of the mind settles', text: 'Let go of overthinking, stress and restlessness through breath and deep meditation.', carry: 'A practice to calm your mind at night.' },
      { icon: '❤️', title: 'The knot in your relationships opens', text: "Heart-Brain Coherence. Lighten what you couldn't say and couldn't forget.", carry: 'The art of pausing between anger and distance.' },
      { icon: '🔮', title: 'Telepathy, conversation without words', text: 'Send feelings to your loved ones from the mind, and decide by listening to your inner voice.', carry: 'The experience of mind connecting with mind.' },
      { icon: '✨', title: 'Cosmic Fusion', text: "A practice of connecting your own prana with the universe's energy.", carry: 'A 15-minute daily practice.' },
    ],
  },
  reviews: {
    title: 'Hear it from those who experienced it',
    titleMore: 'More experiences',
    first: [
      { id: fourDay.reviews.first[0].id, short: true, title: 'Peace from overthinking and stress' },
      { id: fourDay.reviews.first[1].id, short: false, title: '"I found myself again"' },
      { id: fourDay.reviews.first[2].id, short: false, title: 'A Telepathy experience' },
    ],
    second: [
      { id: fourDay.reviews.second[0].id, short: true, title: 'A spiritual experience and peace' },
      { id: fourDay.reviews.second[1].id, short: false, title: "A Christian priest's experience" },
      { id: fourDay.reviews.second[2].id, short: true, title: 'A Cosmic Fusion experience' },
    ],
  },
  ui: { play: 'Play video', waNote: '' },
  about: {
    title: 'About me',
    photoAlt: 'Dr. Kapil Dev Sharma',
    text: 'In 2016 I lived in the Himalayas for a whole year. Since 2017 I have been teaching Telepathy. 15 years a professor, PhD, 500+ workshops. But my real identity is the people who came with a heavy mind and left light.',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Never meditated before?', a: 'Every practice starts from the very first step.' },
      { q: 'Can anyone learn Telepathy?', a: 'An open mind and practice are what you need.' },
      { q: 'When do I get the Zoom link?', a: 'On WhatsApp, as soon as your seat is confirmed.' },
      { q: 'What is the fee?', a: '₹2,499 for all four days, paid once.' },
      { q: 'What if I feel no difference?', a: 'Attend the first 2 days. If you feel no difference, message us on WhatsApp before the third class and you get a full refund.' },
      { q: 'Willing to join, but money is tight right now?', a: 'Please speak to Dr. Kapil directly: +91 95401 23161. Money should not keep anyone out.' },
      { q: 'Are all four nights necessary?', a: 'Yes. Each night prepares you for the next.' },
      { q: 'Already on treatment or medication?', a: 'Please continue it. This is not a replacement for treatment.' },
    ],
  },
}

/** Home-page headline per language (the class page itself has its own Hindi headline). */
export const HOME_H1 = {
  en: 'From overthinking to calm: a 4-day live workshop.',
  hi: 'Overthinking से शांति तक: 4 दिन की Live Workshop',
} as const

export const fourDayMetaEn = {
  title: 'From Overthinking to Calm: 4-Day Live Workshop | Dr. Kapil',
  description: 'A 4-day live Zoom workshop with Dr. Kapil Dev Sharma, 8–10 PM IST: from overthinking to calm, closeness in relationships, an experience of Telepathy. Fee ₹2,499, full refund if you feel no difference in the first 2 days.',
}

/** The full class page in English (/4-day-class/en). */
export const fourDayEn: FourDayCopy = {
  ...classEn,
  ui: {
    skip: 'Skip to the page',
    whatsappLabel: 'Chat on WhatsApp',
    play: 'Play video',
    stickyLabel: FOUR_DAY_FEE,
    stickyButton: 'Book your seat',
    waNote: 'WhatsApp will open. Just send the message.',
  },
  hero: { ...classEn.hero, h1: 'The peace you keep looking for outside can be found within, in 4 days.' },
  whole: {
    title: 'This is not a preview. It is the whole workshop.',
    items: [
      '4 days × 2 hours = 8 hours, live',
      'The full practice: meditation, Heart-Brain Coherence, Telepathy, Cosmic Fusion',
      'Nothing is held back for a "next class"',
      'By the last night you have your own daily practice',
    ],
    doing: "You won't just listen. You will close your eyes and do it yourself.",
  },
  graph: {
    title: 'Why does your brain overthink?',
    lead: 'Because it is trying to protect you.',
    toggleLabel: 'Choose the state of the brain and heart',
    running: 'When the mind runs',
    calm: 'When the mind is calm',
    captionRunning: 'The mind is running: Amygdala red and pulsing, Prefrontal cortex grey, Vagus nerve slow, SNS dominant, heart fast.',
    captionCalm: 'The mind is calm: Amygdala quiet, Prefrontal cortex and Vagus nerve green, PNS dominant, heart slow.',
    stepsRunning: [
      { n: '1', text: 'The Amygdala sounds the alarm: "Something is about to go wrong."' },
      { n: '2', text: 'The SNS sets the body running: a fast heartbeat, sleep gone.' },
      { n: '3', text: 'The Prefrontal cortex, your good sense, is left behind.' },
    ],
    stepsCalm: [
      { n: '1', text: 'The Vagus nerve sends the signal of calm' },
      { n: '2', text: 'The PNS settles the body: a slow heartbeat, a deep breath' },
      { n: '3', text: 'The Prefrontal cortex returns: a clear decision' },
    ],
    way: 'The way back: with deep breathing and meditation the Vagus nerve sends the signal of calm, the PNS settles the body, and your good sense is in your hands again.',
    labels: { amygdala: 'Amygdala', pfc: 'Prefrontal cortex', vagus: 'Vagus nerve', heart: 'Heart', sns: 'SNS', pns: 'PNS' },
  },
  fee: {
    title: '4-Day Live Workshop',
    price: FOUR_DAY_FEE,
    text: 'Practise with me for the first 2 days. If you feel no difference, get a full refund.',
    helpTitle: 'Willing to join, but money is tight right now?',
    helpText: 'Money should not come between you and your peace. This workshop is for everyone. Speak to me directly and we will find a way.',
    helpCta: 'Speak to Dr. Kapil',
  },
  final: {
    title: 'A year from now the mind can still be right here. Or 4 days can be a new beginning.',
    cta: 'Book your seat',
  },
  legal: { ...fourDay.legal },
}
