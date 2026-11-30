// Telepathy workshop video reviews (Reviews v5, owner list — 30 Nov 2026).
// Only these appear on /intuition-lab and Home: no Sharp Brain / QSR reviews.
export type Review = { id: string; name?: string; city?: string; kind: "video" | "short"; tag: "review" | "group" | "live" };

export const telepathyReviews: Review[] = [
  { id: "WZMSSuRTr78", name: "Jitendra Chavda", city: "Mumbai", kind: "video", tag: "review" },
  { id: "uNWLFqACpDU", name: "Suvidhya Patil",  city: "Mumbai", kind: "video", tag: "review" },
  { id: "hpF2_DmvvFQ", name: "Abhishek Sharma",                 kind: "video", tag: "review" },
  { id: "8fFMNvaH__Q", name: "Manmeet Kaur",                    kind: "video", tag: "review" },
  { id: "Dp2aE_-aZ0g",                                          kind: "video", tag: "review" },
  { id: "AQP2r2GNuME", name: "Harpreet Kaur",                   kind: "short", tag: "review" },
  { id: "eFskqwYdrw4", kind: "video", tag: "group" },  // कई participants एक वीडियो में
  { id: "6ug_qgbx47w", kind: "short", tag: "live" },   // workshop के अंदर telepathy, लाइव
  { id: "zAqVF7Z37DI", kind: "short", tag: "live" },   // workshop के अंदर telepathy, लाइव
];

export const reviewsByTag = (tag: Review["tag"]): Review[] => telepathyReviews.filter((r) => r.tag === tag);

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@innershiftWithDrKapil";

/** Caption under a card: "Name · City · Telepathy Workshop", or the participant line when there is no name. */
export function reviewCaption(review: Review, lang: "en" | "hi"): string {
  const workshop = lang === "hi" ? "Telepathy वर्कशॉप" : "Telepathy Workshop";
  if (review.name === undefined) return lang === "hi" ? "Telepathy वर्कशॉप प्रतिभागी" : "Telepathy Workshop participant";
  return [review.name, review.city, workshop].filter((part): part is string => part !== undefined).join(" · ");
}

/** Thumbnail alt text (Reviews v5 §3). */
export function reviewAlt(review: Review): string {
  return review.name === undefined ? "Telepathy Workshop participant review" : `Video review by ${review.name}, Telepathy Workshop`;
}
