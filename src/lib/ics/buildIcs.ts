// Small .ics builder for the /thank-you calendar buttons (times in IST).

export type IcsEvent = { uid: string; startIst: string; minutes: number; summary: string; description: string };

const stamp = (date: Date): string => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function buildIcs(events: readonly IcsEvent[]): string {
  const now = stamp(new Date(events[0] !== undefined ? `${events[0].startIst}+05:30` : Date.now()));
  const body = events.map((e) => {
    const start = new Date(`${e.startIst}+05:30`);
    const end = new Date(start.getTime() + e.minutes * 60_000);
    return ["BEGIN:VEVENT", `UID:${e.uid}@mindurmind.org.in`, `DTSTAMP:${now}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${e.summary}`, `DESCRIPTION:${e.description}`, "END:VEVENT"].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mind Ur Mind//Programs//EN", "CALSCALE:GREGORIAN", ...body, "END:VCALENDAR", ""].join("\r\n");
}

export function icsResponse(ics: string, filename: string): Response {
  return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": `attachment; filename="${filename}"` } });
}

/** Every Monday–Friday from start to end (inclusive), as YYYY-MM-DD. */
export function weekdaysBetween(startIso: string, endIso: string): string[] {
  const out: string[] = [];
  const d = new Date(`${startIso}T00:00:00Z`);
  const end = new Date(`${endIso}T00:00:00Z`);
  while (d <= end) {
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}
