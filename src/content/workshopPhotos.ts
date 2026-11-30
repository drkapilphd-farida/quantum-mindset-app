// Real workshop and retreat photos (COPY_v8 "फ़ोटो की list"), prepared from the
// owner's drive: EXIF-rotated, sRGB, long side ≤1600px, WebP q80, all
// EXIF/GPS/XMP removed. Alt text follows the list's "क्या है" column.

type Photo = { src: string; w: number; h: number; alt: { en: string; hi: string } };

const p = (code: string, w: number, h: number, en: string, hi: string): Photo => ({ src: `/images/workshops/p-${code}.webp`, w, h, alt: { en, hi } });

export const PHOTOS = {
  "000": p("000", 1600, 1200, "A large group selfie at a Mind Ur Mind workshop", "Mind Ur Mind वर्कशॉप का बड़ा ग्रुप selfie"),
  "002": p("002", 1600, 1200, "Three women with eyes closed in a workshop room", "वर्कशॉप रूम में आँखें बंद किए तीन महिलाएँ"),
  "003": p("003", 1600, 1200, "Group photo in a workshop room", "वर्कशॉप रूम में ग्रुप फ़ोटो"),
  "008": p("008", 1600, 800, "Participants holding their certificates", "certificate के साथ प्रतिभागी"),
  "012": p("012", 1600, 1200, "Retreat food served in steel plates", "retreat का खाना, steel की थाली में"),
  "015": p("015", 1600, 1200, "Participants sitting in a circle", "गोल घेरे में बैठे प्रतिभागी"),
  "019": p("019", 1280, 960, "A retreat group with raised hands by the Ganga in Rishikesh", "ऋषिकेश में गंगा किनारे हाथ उठाए ग्रुप"),
  "020": p("020", 1600, 1200, "An evening session at a retreat under string lights", "retreat की शाम, लाइटों के नीचे"),
  "040": p("040", 1600, 1200, "Meditation in a hall on white mats", "hall में सफ़ेद mats पर ध्यान"),
  "041": p("041", 1600, 1200, "Participants having lunch together", "साथ में lunch करते प्रतिभागी"),
  "044": p("044", 1600, 1200, "Participants meditating in a hall", "hall में ध्यान करते प्रतिभागी"),
  "045": p("045", 1200, 1600, "A woman sitting in meditation", "ध्यान में बैठी एक महिला"),
  "046": p("046", 1200, 1600, "A man meditating cross-legged with eyes closed", "आँखें बंद, पालथी मारकर ध्यान करते एक पुरुष"),
  "052": p("052", 1600, 1200, "Meditation on pink mats in a retreat hall", "retreat hall में गुलाबी mats पर ध्यान"),
  "055": p("055", 1600, 1200, "A retreat hall with mats laid out", "retreat hall, mats तैयार"),
  "058": p("058", 899, 1600, "Dr. Kapil meditating by the Ganga", "गंगा किनारे ध्यान में डॉ. कपिल"),
  "061": p("061", 1440, 1080, "Women meditating with eyes closed", "आँखें बंद करके ध्यान करती महिलाएँ"),
  "066": p("066", 1440, 656, "Dr. Kapil teaching pranayama", "प्राणायाम सिखाते हुए डॉ. कपिल"),
  "072": p("072", 1440, 656, "Participants lying down in deep relaxation", "लेटकर गहरे relaxation में प्रतिभागी"),
  "101": p("101", 1600, 730, "Meditation in a hall on white mattresses", "hall में सफ़ेद गद्दों पर ध्यान"),
  "124": p("124", 1600, 1200, "Morning yoga on a rooftop", "छत पर सुबह का योग"),
  "138": p("138", 1600, 1200, "Participants on chairs with eyes closed, practising coherence", "कुर्सियों पर आँखें बंद, coherence का अभ्यास"),
  "146": p("146", 1067, 1600, "Dr. Kapil Dev Sharma speaking", "बात करते हुए डॉ. कपिल देव शर्मा"),
  "147": p("147", 1064, 1600, "Dr. Kapil Dev Sharma with open arms", "खुली बाहों के साथ डॉ. कपिल देव शर्मा"),
} as const satisfies Record<string, Photo>;

export type PhotoCode = keyof typeof PHOTOS;
