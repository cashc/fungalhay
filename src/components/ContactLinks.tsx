import { contact } from "../lib/content";
import ContactLink from "./ContactLink";

/** All inquiry types from contact.json as roomy cards. */
export default function ContactLinks() {
  return (
    <div className="row g-4">
      {contact.inquiries.map((inquiry) => (
        <div key={inquiry.id} className="col-md-6 col-lg-4">
          <div className="card h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h3 className="h5">{inquiry.label}</h3>
              <p className="text-body-secondary">{inquiry.description}</p>
              <ContactLink
                inquiry={inquiry.id}
                label="Send an email"
                variant="outline-primary"
                className="mt-auto align-self-start"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
