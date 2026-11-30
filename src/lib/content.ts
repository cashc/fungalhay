// Loads the JSON content files and checks them against the types in content/types.ts.
import type {
  AboutContent,
  ContactContent,
  EventsContent,
  HomeContent,
  KnitwearContent,
  OfferingsContent,
  ProfileLink,
  SiteContent,
  TeachersContent,
  TestimonialContext,
  Testimonial,
  TestimonialsContent,
} from "../content/types";
import siteJson from "../content/site.json";
import homeJson from "../content/home.json";
import offeringsJson from "../content/offerings.json";
import knitwearJson from "../content/knitwear.json";
import eventsJson from "../content/events.json";
import aboutJson from "../content/about.json";
import teachersJson from "../content/teachers.json";
import testimonialsJson from "../content/testimonials.json";
import contactJson from "../content/contact.json";

export const site: SiteContent = siteJson;
export const home: HomeContent = homeJson;
export const offerings: OfferingsContent = offeringsJson as OfferingsContent;
export const knitwear: KnitwearContent = knitwearJson;
export const events: EventsContent = eventsJson;
export const about: AboutContent = aboutJson;
export const teachers: TeachersContent = teachersJson;
export const testimonials: TestimonialsContent = testimonialsJson as TestimonialsContent;
export const contact: ContactContent = contactJson;

/** Drops entries marked `"hidden": true`. */
export function visible<T extends { hidden?: boolean }>(items: T[] = []): T[] {
  return items.filter((item) => !item.hidden);
}

export function testimonialsFor(context: TestimonialContext): Testimonial[] {
  return visible(testimonials.testimonials).filter((t) => t.context === context);
}

export function testimonialById(id: string): Testimonial | undefined {
  return visible(testimonials.testimonials).find((t) => t.id === id);
}

export function profileLinksById(ids: string[] = []): ProfileLink[] {
  return ids
    .map((id) => site.profileLinks.find((link) => link.id === id))
    .filter((link): link is ProfileLink => Boolean(link));
}

export function inquiryById(id: string) {
  const inquiry = contact.inquiries.find((i) => i.id === id);
  if (!inquiry) throw new Error(`No inquiry with id "${id}" in contact.json`);
  return inquiry;
}
