import type { Event } from "../content/types";
import EventCard from "./EventCard";

export default function EventList({ events, past = false }: { events: Event[]; past?: boolean }) {
  return (
    <div className="d-grid gap-4">
      {events.map((event) => (
        <EventCard key={event.id} event={event} past={past} />
      ))}
    </div>
  );
}
