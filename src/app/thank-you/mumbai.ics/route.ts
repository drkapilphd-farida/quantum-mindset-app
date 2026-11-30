import { settings } from "@/content/settings";
import { buildIcs, icsResponse } from "@/lib/ics/buildIcs";

// The Mumbai workshop's two days (9:30 AM – 6:00 PM IST) for /thank-you?program=mumbai.
export const dynamic = "force-static";

export function GET(): Response {
  const first = new Date(`${settings.mumbai.startDate}T00:00:00Z`);
  const days = [0, 1].map((n) => new Date(first.getTime() + n * 86_400_000).toISOString().slice(0, 10));
  return icsResponse(
    buildIcs(days.map((day, i) => ({ uid: `mumbai-${day}`, startIst: `${day}T09:30:00`, minutes: 510, summary: `Mumbai workshop — Day ${i + 1}`, description: "Venue details on WhatsApp." }))),
    "mumbai-workshop.ics",
  );
}
