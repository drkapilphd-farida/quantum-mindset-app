import { fourDay, type ClassCopy } from './fourDayClass'

// English version of the class sections, for the English home page ("/"). Same
// rules as the Hindi copy: no "free", no "demo", no other program's name or price.
export const classEn: ClassCopy = {
  hero: {
    time: '8–10 PM',
    zoom: 'Zoom Live',
    photoAlt: 'Dr. Kapil Dev Sharma in his workshop, with participants meditating',
    h1: 'From overthinking to calm: 4 live nights. Pay As You Wish.',
    workshop: 'A full 4-night live workshop',
    sub: 'Calm your overthinking. Reconnect in your relationships. Experience Telepathy and Cosmic Fusion for yourself.',
    trust: '10,000+ people since 2014 · 300+ video reviews',
    cta: 'Reserve my seat',
    small: 'Pay As You Wish: after the class, whatever feels right.',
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
      { q: 'When do I get the Zoom link?', a: 'On WhatsApp, as soon as you reserve your seat.' },
      { q: 'Are all four nights necessary?', a: 'Yes. Each night prepares you for the next.' },
      { q: 'Already on treatment or medication?', a: 'Please continue it. This is not a replacement for treatment.' },
    ],
  },
}

/** Home-page headline per language (the class page itself has its own Hindi headline). */
export const HOME_H1 = {
  en: 'From overthinking to calm: 4 live nights. Pay As You Wish.',
  hi: 'Overthinking से शांति तक: 4 Live रातें। Pay As You Wish.',
} as const
