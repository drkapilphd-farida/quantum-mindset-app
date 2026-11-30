// The site's one "CMS" (BRIEF v4): every date, seat count and count shown on
// the v4 pages comes from here. No component may hard-code these.
// To change a date or seats: edit this file, then redeploy.

export const settings = {
  lab: {
    dates: { en: "12–14 December 2026", hi: "12–14 दिसंबर 2026" },
    datesShort: { en: "12–14 December", hi: "12–14 दिसंबर" },
    dayList: { en: "12, 13, 14 December", hi: "12, 13, 14 दिसंबर" },
    time: "8:00–10:30 PM IST",
    seatsTotal: 30,
    seatsLeft: 30,
    // First evening (IST), for the .ics on /thank-you. Three evenings in a row from here.
    startDate: "2026-12-12",
  },
  retreat21: {
    dates: { en: "21 December 2026 – 8 January 2027", hi: "21 दिसंबर 2026 – 8 जनवरी 2027" },
    startShort: { en: "21 December", hi: "21 दिसंबर" },
    // First and last evening (IST) of this batch, for the Course schema.
    startDate: "2026-12-21",
    endDate: "2027-01-08",
    nextDates: [] as string[], // दूसरा बैच तय होने पर
    tiers: {
      week1: { price: 3999, seats: 10, left: 10 },
      twoWeeks: { price: 6999, seats: 10, left: 10 },
      full: { price: 9999, seats: 20, left: 20 },
    },
  },
  mumbai: {
    dates: { en: "19–20 December 2026", hi: "19–20 दिसंबर 2026" },
    datesShort: { en: "19–20 Dec", hi: "19–20 दिसंबर" },
    startDate: "2026-12-19", // first day (IST), for the .ics on /thank-you?program=mumbai
    time: { en: "9:30 AM – 6:00 PM", hi: "सुबह 9:30 – शाम 6:00" },
    fee: 5999, // owner (v7): placeholder until the fee is confirmed
    deposit: 1000,
    seats: 40,
    payDeposit: process.env.NEXT_PUBLIC_RZP_MUMBAI_DEPOSIT, // ₹1,000 link — empty = WhatsApp
  },
  lonavala: {
    dates: { en: "4–8 January 2027", hi: "4–8 जनवरी 2027" },
    days: 4,
    checkIn: { en: "Check-in 4 Jan", hi: "चेक-इन 4 जनवरी" },
    checkOut: { en: "Check-out 8 Jan, 11 AM", hi: "चेक-आउट 8 जनवरी, सुबह 11 बजे" },
    price: 24999, seats: 10, deposit: 5000,
  },
  rishikesh: {
    dates: { en: "14–19 March 2027", hi: "14–19 मार्च 2027" },
    days: 5,
    checkIn: { en: "Check-in 14 Mar by 1 PM", hi: "चेक-इन 14 मार्च, दोपहर 1 बजे तक" },
    checkOut: { en: "Check-out 19 Mar, 11 AM", hi: "चेक-आउट 19 मार्च, सुबह 11 बजे" },
    price: 31000, seats: 10, deposit: 5000,
  },
  reviewCount: null as number | null, // null = trust strip से वह item छिपा दो
  whatsapp: "919173943555",
  email: "info@mindurmind.org.in",
  pay: {
    // Razorpay Payment Page URLs (.env). Empty → the button opens WhatsApp instead.
    labFull: process.env.NEXT_PUBLIC_RZP_LAB_FULL || "https://rzp.io/rzp/intuition999", // ₹999 (owner, v7)
    labSplit: process.env.NEXT_PUBLIC_RZP_LAB_SPLIT, // ₹500 part — no link yet; the Lab page sends two-part payers to WhatsApp
    week1: process.env.NEXT_PUBLIC_RZP_R21_WEEK1 || "https://rzp.io/rzp/1-week", // owner's Razorpay link
    twoWeeks: process.env.NEXT_PUBLIC_RZP_R21_TWO || "https://rzp.io/rzp/1+2week", // owner's Razorpay link
    full: process.env.NEXT_PUBLIC_RZP_R21_FULL || "https://rzp.io/rzp/3-weeks", // owner's Razorpay link
    clarity: process.env.NEXT_PUBLIC_RZP_CLARITY || "https://rzp.io/rzp/clarity1100", // ₹1,100 (owner, v7)
    overthinkingCourse: process.env.NEXT_PUBLIC_OVERTHINKING_COURSE_URL || "https://zqdlz.courses.store/860167", // ₹499 (owner, v7)
  },
};

export type PayKey = keyof typeof settings.pay;
