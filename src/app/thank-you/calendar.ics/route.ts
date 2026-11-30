import { settings } from "@/content/settings";

// The three Intuition Lab evenings as a calendar file (/thank-you button 2).
// Dates from settings.lab.startDate; each evening 8:00–10:30 PM IST.
export const dynamic = "force-static";

function stamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function GET(): Response {
  const first = new Date(`${settings.lab.startDate}T20:00:00+05:30`);
  const events = [0, 1, 2].map((day) => {
    const start = new Date(first.getTime() + day * 86_400_000);
    const end = new Date(start.getTime() + 150 * 60_000);
    return [
      "BEGIN:VEVENT",
      `UID:intuition-lab-${settings.lab.startDate}-${day + 1}@mindurmind.org.in`,
      `DTSTAMP:${stamp(first)}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:Intuition Lab — Evening ${day + 1}`,
      "DESCRIPTION:Zoom link on WhatsApp and email.",
      "END:VEVENT",
    ].join("\r\n");
  });
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mind Ur Mind//Intuition Lab//EN", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR", ""].join("\r\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="intuition-lab.ics"',
    },
  });
}
