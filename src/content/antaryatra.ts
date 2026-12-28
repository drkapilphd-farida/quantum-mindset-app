// /antaryatra and /hi/antaryatra ("The Inner Journey"): every practice in one place, and where it is taught.
// The words for practices taught in the 14-Day Online Retreat come from retreat21.ts (the owner's approved copy).
import { retreat21 } from '@/content/retreat21'
import { REVIEW_VIDEOS } from '@/features/programs/reviewVideos'

type Lang = 'en' | 'hi'
type Bi = { en: string; hi: string }

export const ANTARYATRA_PATH = { en: '/antaryatra', hi: '/hi/antaryatra' } as const

export type Practice = { id: string; title: string; about: string; practise: readonly string[]; where: string }

const WHERE = {
  part1: { en: '14-Day Online Retreat (Part 1) · retreats · 1-on-1', hi: '14 दिन Online Retreat (Part 1) · Retreats · 1-on-1' },
  part2: { en: '14-Day Online Retreat (Part 2) · retreats · 1-on-1', hi: '14 दिन Online Retreat (Part 2) · Retreats · 1-on-1' },
  both: { en: '14-Day Online Retreat · retreats · 1-on-1', hi: '14 दिन Online Retreat · Retreats · 1-on-1' },
} satisfies Record<string, Bi>

const extra: Record<'kriya' | 'psychotherapy' | 'coherence' | 'trataka', { title: Bi; about: Bi; practise: { en: string[]; hi: string[] } }> = {
  kriya: {
    title: { en: 'Kriya Yoga', hi: 'Kriya Yoga' },
    about: { en: 'Working with breath and prana to steady the mind. It is the base of every practice here.', hi: 'साँस और प्राण से मन को स्थिर करना। यहाँ की हर साधना की नींव यही है।' },
    practise: { en: ['Guided breathing and movement of prana', 'A short daily routine for home'], hi: ['Guided pranayama और प्राण का अभ्यास', 'घर के लिए रोज़ का छोटा routine'] },
  },
  psychotherapy: {
    title: { en: 'Psychotherapy Meditation', hi: 'Psychotherapy Meditation' },
    about: { en: 'Guided meditations to see where a repeating thought begins, and to change it.', hi: 'Guided meditation से बार-बार आने वाले विचार की जड़ पहचानना और उसे बदलना।' },
    practise: { en: ['Overthinking release', 'Letting go of old hurt and fear'], hi: ['Overthinking release', 'पुरानी चोट और डर को छोड़ने का अभ्यास'] },
  },
  coherence: {
    title: { en: 'Heart-Brain Coherence', hi: 'Heart-Brain Coherence' },
    about: { en: 'Bringing heart and mind into one rhythm, from fear and tension towards a steady state.', hi: 'दिल और दिमाग़ को एक लय में लाना, डर और तनाव से स्थिर अवस्था की ओर।' },
    practise: { en: ['Breathing with attention on the heart', 'A practice to use before a difficult moment'], hi: ['हृदय पर ध्यान के साथ साँस', 'मुश्किल घड़ी से पहले करने वाला अभ्यास'] },
  },
  trataka: {
    title: { en: 'Trataka', hi: 'Trataka (त्राटक)' },
    about: { en: 'A steady-gaze practice to gather a scattered mind.', hi: 'एक बिंदु पर दृष्टि टिकाकर बिखरे मन को एकाग्र करना।' },
    practise: { en: ['Gaze practice in small steps', 'Inner visualisation after it'], hi: ['धीरे-धीरे दृष्टि टिकाने का अभ्यास', 'उसके बाद अंदर visualisation'] },
  },
}

export function practices(lang: Lang): Practice[] {
  const c = retreat21[lang]
  const own = (id: keyof typeof extra, where: Bi): Practice => ({ id, title: extra[id].title[lang], about: extra[id].about[lang], practise: extra[id].practise[lang], where: where[lang] })
  const skill = (id: string, where: Bi): Practice => {
    const s = [...c.part1.skills, ...c.part2.skills].find((x) => x.id === id)
    if (s === undefined) throw new Error(`Unknown practice: ${id}`)
    return { id: s.id, title: s.title, about: s.description ?? s.getPoints.join(' · '), practise: s.classPoints, where: where[lang] }
  }
  return [
    own('kriya', WHERE.both),
    own('psychotherapy', WHERE.part1),
    skill('telepathy', WHERE.part1),
    own('coherence', WHERE.part2),
    skill('intuition', WHERE.part2),
    skill('aura', WHERE.part2),
    own('trataka', { en: 'Retreats · 1-on-1', hi: 'Retreats · 1-on-1' }),
    skill('chakra', WHERE.part2),
    skill('cosmic', WHERE.part2),
    skill('kundalini', WHERE.part2),
    skill('samadhi', WHERE.part2),
    skill('astral', WHERE.part2),
  ]
}

/** Video reviews shown on this page, from the reviews master list (its captions are the participants' words). */
const REVIEW_IDS = ['NubHGGlQdo8', 'QjoJl5R0bBk', 'Dp2aE_-aZ0g', 'X66b3WfrsZw', 'vbNGdtGRxeQ', 'ZyD_iQTOR60', 'TG4grL3AnDw', '8a3vd3ep7QY', 'yQzvY-YDaM0'] as const

export function antaryatraReviews(lang: Lang): { id: string; short: boolean; title: string }[] {
  return REVIEW_IDS.map((id) => {
    const video = REVIEW_VIDEOS.find((x) => x.id === id)
    if (video === undefined) throw new Error(`Unknown review video: ${id}`)
    return { id, short: video.type === 'S', title: video.caption[lang] }
  })
}

const photo = (name: string, en: string, hi: string): { src: string; alt: Bi } => ({ src: `/antaryatra/${name}.jpg`, alt: { en, hi } })

export const antaryatra = {
  hero: photo('gangotri-cliff', 'Dr. Kapil Dev Sharma in meditation below a mountain cliff at Gangotri', 'गंगोत्री में पहाड़ के नीचे ध्यान में Dr. Kapil Dev Sharma'),
  gallery: {
    title: { en: 'In the Himalayas: Gangotri', hi: 'हिमालय में: गंगोत्री' },
    photos: [
      photo('gangotri-snow', 'Meditating before snow-covered mountains at Gangotri', 'गंगोत्री में बर्फ़ीले पहाड़ों के सामने ध्यान'),
      photo('gangotri-village', 'Meditating above a mountain village', 'पहाड़ी गाँव के ऊपर ध्यान'),
      photo('gangotri-stillness', 'Sitting still among rocks below snow-covered slopes', 'बर्फ़ीली ढलानों के नीचे चट्टानों के बीच स्थिर बैठे हुए'),
    ],
  },
  reviews: {
    title: { en: 'What participants say', hi: 'प्रतिभागियों के अनुभव' },
    play: { en: 'Play video', hi: 'Video चलाइए' },
    line: { en: "Individual experiences of past participants. Every person's experience is different.", hi: 'पिछले प्रतिभागियों के व्यक्तिगत अनुभव। हर व्यक्ति का अनुभव अलग होता है।' },
  },
  meta: {
    title: { en: 'The Inner Journey: Kriya Yoga to Samadhi | Dr. Kapil Dev Sharma', hi: 'अंतर्यात्रा: Kriya Yoga से Samadhi तक | Dr. Kapil Dev Sharma' },
    description: {
      en: 'Kriya Yoga, Telepathy, Intuition, Aura, Chakra, Cosmic Fusion, Kundalini, Samadhi and Astral Projection: what you practise and where you learn it, with Dr. Kapil Dev Sharma.',
      hi: 'Kriya Yoga, Telepathy, Intuition, Aura, Chakra, Cosmic Fusion, Kundalini, Samadhi और Astral Projection: क्या अभ्यास होगा और कहाँ सीखेंगे, Dr. Kapil Dev Sharma के साथ।',
    },
  },
  name: { en: 'The Inner Journey', hi: 'अंतर्यात्रा' },
  sub: { en: 'Our practices, from Kriya Yoga to Samadhi', hi: 'Kriya Yoga से Samadhi तक, हमारी साधनाएँ' },
  intro: {
    en: 'A new year is a good time to turn inward. Start by calming the mind, then go as deep as you wish, step by step and with guidance.',
    hi: 'नया साल अंदर की ओर मुड़ने का अच्छा समय है। पहले मन को शांत कीजिए, फिर जितना गहरा जाना चाहें, step-by-step और मार्गदर्शन के साथ जाइए।',
  },
  practiseLabel: { en: 'What you practise', hi: 'क्या अभ्यास होगा' },
  whereLabel: { en: 'Where you learn it', hi: 'कहाँ सीखेंगे' },
  startTitle: { en: 'Where to begin', hi: 'शुरुआत कहाँ से करें' },
  doors: [
    { href: '/4-day-class', title: { en: '4-Day Live Class', hi: '4 दिन की Live Class' }, line: { en: 'Your first step, on Zoom. Pay As You Wish.', hi: 'पहला कदम, Zoom पर। Pay As You Wish.' } },
    { href: '/14-day-retreat', title: { en: '14-Day Online Retreat', hi: '14 दिन Online Retreat' }, line: { en: 'Live, from home, in two parts.', hi: 'घर बैठे, Live, दो parts में।' } },
    { href: '/offline', title: { en: 'Residential retreats', hi: 'Residential Retreats' }, line: { en: 'Rishikesh and Lonavala, in person.', hi: 'ऋषिकेश और लोनावला, आमने-सामने।' } },
    { href: '/personal-sessions', title: { en: '1-on-1 Sessions', hi: '1-on-1 Sessions' }, line: { en: 'Personal guidance, at your pace.', hi: 'आपकी गति से, निजी मार्गदर्शन।' } },
  ],
  note: {
    en: 'These are practices of meditation and self-experience. Each person’s experience is different. They are not a substitute for medical or psychological treatment.',
    hi: 'ये ध्यान और आत्म-अनुभव के अभ्यास हैं। हर व्यक्ति का अनुभव अलग होता है। ये medical या psychological इलाज का विकल्प नहीं हैं।',
  },
} as const
