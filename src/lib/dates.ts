import type { Event, EventSession } from "../content/types";

/** Today's date as YYYY-MM-DD in the visitor's time zone. */
function todayString(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function lastDate(event: Event): string {
  return (
    event.sessions
      .map((s) => s.date)
      .sort()
      .slice(-1)[0] ?? ""
  );
}

function firstDate(event: Event): string {
  return event.sessions.map((s) => s.date).sort()[0] ?? "";
}

/** Splits events into upcoming (soonest first) and past (most recent first). */
export function splitEvents(events: Event[]) {
  const today = todayString();
  const upcoming = events
    .filter((e) => lastDate(e) >= today)
    .sort((a, b) => firstDate(a).localeCompare(firstDate(b)));
  const past = events
    .filter((e) => lastDate(e) < today)
    .sort((a, b) => lastDate(b).localeCompare(lastDate(a)));
  return { upcoming, past };
}

function toDate(date: string, time = "12:00"): Date {
  return new Date(`${date}T${time}`);
}

export function badgeParts(event: Event) {
  const d = toDate(firstDate(event));
  return {
    month: d.toLocaleDateString("en-US", { month: "short" }),
    day: d.getDate(),
    year: d.getFullYear(),
  };
}

export function formatSession(session: EventSession): string {
  const day = toDate(session.date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const time = (t?: string) =>
    t ? toDate(session.date, t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "";
  const range = session.start ? ` · ${time(session.start)}${session.end ? `–${time(session.end)}` : ""}` : "";
  return day + range;
}
