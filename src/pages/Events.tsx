import ContactLink from "../components/ContactLink";
import EventList from "../components/EventList";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import { events, visible } from "../lib/content";
import { splitEvents } from "../lib/dates";

export default function Events() {
  const { upcoming, past } = splitEvents(visible(events.events));
  return (
    <>
      <PageHeader meta={events.meta} heading={events.heading} intro={events.intro} />
      <Section heading={events.upcomingHeading}>
        {upcoming.length > 0 ? (
          <EventList events={upcoming} />
        ) : (
          <div className="card">
            <div className="card-body p-4">
              <p className="col-lg-8">{events.emptyMessage}</p>
              <ContactLink inquiry={events.emptyInquiry} label={events.emptyButtonLabel} />
            </div>
          </div>
        )}
      </Section>
      {past.length > 0 && (
        <Section heading={events.pastHeading} variant="tinted">
          <EventList events={past} past />
        </Section>
      )}
    </>
  );
}
