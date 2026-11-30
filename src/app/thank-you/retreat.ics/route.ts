import { settings } from "@/content/settings";
import { buildIcs, icsResponse, weekdaysBetween } from "@/lib/ics/buildIcs";

// The 21-Day Online Retreat's live evenings (Mon–Fri, 8–10 PM IST) for /thank-you?program=r21-*.
export const dynamic = "force-static";

export function GET(): Response {
  const days = weekdaysBetween(settings.retreat21.startDate, settings.retreat21.endDate);
  return icsResponse(
    buildIcs(days.map((day, i) => ({ uid: `retreat21-${day}`, startIst: `${day}T20:00:00`, minutes: 120, summary: `21-Day Online Retreat — Evening ${i + 1}`, description: "Zoom link on WhatsApp." }))),
    "21-day-online-retreat.ics",
  );
}
