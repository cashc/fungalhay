import ContactLinks from "../components/ContactLinks";
import PageHeader from "../components/PageHeader";
import ProfileLinks from "../components/ProfileLinks";
import Section from "../components/Section";
import { contact, site } from "../lib/content";

export default function Contact() {
  return (
    <>
      <PageHeader meta={contact.meta} heading={contact.heading} intro={contact.intro} />
      <Section>
        <ContactLinks />
        <p className="mt-4 text-body-secondary">
          Or email Haley directly at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      </Section>
      <Section heading={contact.profilesHeading} variant="tinted">
        <ProfileLinks links={site.profileLinks} />
        <p className="h4 mt-5 mb-0">{contact.closing}</p>
      </Section>
    </>
  );
}
