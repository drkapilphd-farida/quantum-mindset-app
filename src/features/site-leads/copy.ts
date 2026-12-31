// Words of the "Book your seat" form. One button name across the whole site: "Book your seat"
// (the owner's rule, Dec 2026), in English and Hindi alike.

export type Lang = 'en' | 'hi'

export const BOOK_YOUR_SEAT = 'Book your seat'

export const SEAT_COPY = {
  en: {
    title: 'Book your seat',
    sub: '4-day live workshop · Zoom · ₹2,499',
    name: 'Your name',
    phone: 'WhatsApp number',
    phoneHint: '10-digit mobile number',
    submit: 'Book your seat',
    sending: 'Sending…',
    note: "No payment now. We'll confirm your seat on WhatsApp.",
    close: 'Close',
    doneTitle: 'We have your name.',
    doneText: 'One last step: message us on WhatsApp, pay the ₹2,499 fee and your seat is confirmed. The Zoom link comes there too.',
    doneWhatsApp: 'Confirm my seat on WhatsApp',
    errors: {
      name: 'Please enter your name.',
      phone: 'Please enter a valid 10-digit WhatsApp number.',
      generic: 'Something went wrong. Please try again.',
    },
  },
  hi: {
    title: 'Book your seat',
    sub: '4 दिन की Live Workshop · Zoom · ₹2,499',
    name: 'आपका नाम',
    phone: 'WhatsApp नंबर',
    phoneHint: '10 अंकों का मोबाइल नंबर',
    submit: 'Book your seat',
    sending: 'भेज रहे हैं…',
    note: 'अभी payment नहीं। जगह WhatsApp पर पक्की होगी।',
    close: 'बंद करें',
    doneTitle: 'आपका नाम मिल गया।',
    doneText: 'बस एक क़दम और: WhatsApp पर message कीजिए और ₹2,499 fee देकर अपनी जगह पक्की कीजिए। Zoom link भी वहीं मिलेगा।',
    doneWhatsApp: 'WhatsApp पर जगह पक्की कीजिए',
    errors: {
      name: 'कृपया अपना नाम लिखिए।',
      phone: 'कृपया 10 अंकों का सही WhatsApp नंबर लिखिए।',
      generic: 'कुछ गड़बड़ हो गई। कृपया फिर से कोशिश कीजिए।',
    },
  },
} as const satisfies Record<Lang, unknown>
