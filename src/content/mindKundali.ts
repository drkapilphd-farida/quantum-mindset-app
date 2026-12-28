// Mind Kundali: the words around the app (page metadata, the band on other pages, the menu).
// The app's own words live in public/mind-kundali (arth.js + phal.js = Hindi, en.js = English).
// The band is shown on the home page, so homeSeat's rules hold here too (mindKundali.test.ts):
// no "free" / "मुफ़्त", no price, no promise of money.

type Bi = { en: string; hi: string }

export const MIND_KUNDALI_PATH = { en: '/mind-kundali', hi: '/hi/mind-kundali' } as const

export const mindKundali = {
  meta: {
    title: { en: 'Mind Kundali: your birth sky and your next 5 years | Mind Ur Mind', hi: 'Mind Kundali: आपका जन्म का आसमान और अगले 5 साल | Mind Ur Mind' } satisfies Bi,
    description: {
      en: 'See the real sky at the moment you were born, your kundali for your own village, your name and mobile number match, your next 5 years and one main remedy. By Dr. Kapil Dev Sharma.',
      hi: 'अपने जन्म के समय का असली आसमान, अपने गाँव के हिसाब से कुंडली, नाम और mobile number का मेल, अगले 5 साल और एक मुख्य उपाय देखिए। डॉ. कपिल देव शर्मा की ओर से।',
    } satisfies Bi,
  },
  intro: {
    h1: { en: 'Money comes. Why does it not stay?', hi: 'पैसा आता है, फिर टिकता क्यों नहीं?' } satisfies Bi,
    lead: {
      en: 'Part of the answer is in your mind. See the real sky at the moment you were born, and find your mind in it.',
      hi: 'जवाब का एक सिरा आपके मन में है। अपने जन्म के समय का असली आसमान देखिए, और उसमें अपना मन पहचानिए।',
    } satisfies Bi,
  },
  nav: 'Mind Kundali',
  band: {
    home: {
      title: { en: 'Money comes. Why does it not stay?', hi: 'पैसा आता है, फिर टिकता क्यों नहीं?' } satisfies Bi,
      text: {
        en: 'Part of the answer is in your mind. See the sky at the moment you were born, your nature, and your next 5 years.',
        hi: 'जवाब का एक सिरा आपके मन में है। देखिए अपने जन्म का आसमान, अपना स्वभाव और अगले 5 साल।',
      } satisfies Bi,
    },
    sessions: {
      title: { en: 'Not sure where to begin?', hi: 'समझ नहीं आ रहा, शुरू कहाँ से करें?' } satisfies Bi,
      text: {
        en: 'First see your Mind Kundali: what your mind is like, what holds you back, and when easier days begin. Then we talk.',
        hi: 'पहले अपनी Mind Kundali देखिए: आपका मन कैसा है, क्या रोक रहा है और सहज दिन कब से हैं। फिर बात करते हैं।',
      } satisfies Bi,
    },
    mind: {
      title: { en: 'Why does your mind think so much?', hi: 'आपका मन इतना क्यों सोचता है?' } satisfies Bi,
      text: {
        en: 'In the Vedic tradition the Moon is the mind. See where your Moon was when you were born, and one practice that suits it.',
        hi: 'वैदिक परंपरा में चंद्र मन का कारक है। देखिए, आपके जन्म के समय चंद्र कहाँ था, और उसके लिए एक अभ्यास।',
      } satisfies Bi,
    },
    cta: { en: 'See your Mind Kundali', hi: 'अपनी Mind Kundali देखिए' } satisfies Bi,
  },
} as const

export type MindKundaliPlacement = 'home' | 'sessions' | 'mind'
