import { contact, inquiryById } from "./content";

/** Builds a mailto: link with the subject and short body prompt for an inquiry in contact.json. */
export function mailtoFor(inquiryId: string): string {
  const inquiry = inquiryById(inquiryId);
  const params = [
    `subject=${encodeURIComponent(inquiry.subject)}`,
    `body=${encodeURIComponent(inquiry.body.join("\n") + "\n")}`,
  ].join("&");
  return `mailto:${contact.email}?${params}`;
}
