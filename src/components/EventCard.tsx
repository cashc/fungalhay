import type { Event } from "../content/types";
import { badgeParts, formatSession } from "../lib/dates";
import ContactLink from "./ContactLink";

export default function EventCard({ event, past = false }: { event: Event; past?: boolean }) {
  const badge = badgeParts(event);
  const facts = [
    event.location,
    event.host && `Hosted by ${event.host}`,
    event.audience,
    event.capacity,
  ].filter(Boolean);
  return (
    <article className="card">
      <div className="card-body p-4 d-flex gap-4 flex-column flex-sm-row">
        <div
          className={`${past ? "bg-secondary" : "bg-primary"} text-white text-center rounded-3 px-3 py-2 align-self-start`}
          aria-hidden="true"
        >
          <div className="small text-uppercase">{badge.month}</div>
          <div className="fs-2 fw-bold lh-1">{badge.day}</div>
          <div className="small">{badge.year}</div>
        </div>
        <div className="flex-grow-1">
          <h3 className="h4">{event.title}</h3>
          <p className="small text-body-secondary mb-2">{facts.join(" · ")}</p>
          <p>{event.summary}</p>
          <ul className="ps-3">
            {event.sessions.map((s) => (
              <li key={s.date + s.start}>
                <strong>{formatSession(s)}</strong>
                {s.label && ` · ${s.label}`}
                {s.location && <span className="text-body-secondary"> ({s.location})</span>}
              </li>
            ))}
          </ul>
          {event.price && <p className="fw-semibold mb-3">{event.price}</p>}
          {!past && event.registrationUrl && (
            <a href={event.registrationUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Register ↗
            </a>
          )}
          {!past && !event.registrationUrl && event.inquiry && (
            <ContactLink inquiry={event.inquiry} label="Sign up by email" />
          )}
          {past && event.registrationUrl && (
            <a href={event.registrationUrl} target="_blank" rel="noreferrer" className="fw-semibold">
              View the original listing ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
