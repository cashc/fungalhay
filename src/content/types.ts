// Shapes of the JSON content files. If a JSON file doesn't match, `npm run build` fails
// with a message pointing at the problem — so typos are caught before the site deploys.

/** A photo. `src` is the file's path inside the original-images/ folder, exactly as named there. */
export interface Image {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  hidden?: boolean;
}

export interface PageMeta {
  title: string;
  description: string;
}

/** Id of an entry in contact.json → inquiries. */
export type InquiryId = string;
/** Id of an entry in site.json → profileLinks. */
export type ProfileLinkId = string;
export type TestimonialContext = "teaching" | "garden" | "knitting" | "yoga";

export interface ProfileLink {
  id: ProfileLinkId;
  label: string;
  url: string;
}

export interface SiteContent {
  title: string;
  fullTitle: string;
  name: string;
  subtitle: string;
  location: string;
  nav: { label: string; path: string }[];
  slidingScaleNote: string;
  profileLinks: ProfileLink[];
  footerNote: string;
}

export interface HomeContent {
  meta: PageMeta;
  hero: {
    image: Image;
    intro: string;
    primaryButton: { label: string; path: string };
    secondaryButton: { label: string; inquiry: InquiryId };
  };
  previews: {
    heading: string;
    cards: { title: string; text: string; path: string; image: Image }[];
  };
  featuredTestimonialId: string;
  eventsHeading: string;
  cta: { heading: string; text: string; buttonLabel: string; path: string; backgroundImage: string };
}

export interface PriceTier {
  name: string;
  details: string;
  price: string;
}

export interface Offering {
  id: string;
  title: string;
  tagline: string;
  description: string[];
  topicsHeading?: string;
  topics?: string[];
  price?: string;
  /** Overrides the default sliding-scale note from site.json. Set to "" to hide it. */
  slidingScaleNote?: string;
  tiers?: PriceTier[];
  tiersFootnote?: string;
  example?: {
    heading: string;
    title: string;
    summary: string;
    details: string[];
    link?: { label: string; url: string };
  };
  inquiry: InquiryId;
  buttonLabel: string;
  testimonialContext?: TestimonialContext;
  profileLinks?: ProfileLinkId[];
  featureImage?: Image;
  gallery?: Image[];
  story?: { heading: string; text: string; images: Image[] };
  hidden?: boolean;
}

export interface OfferingsContent {
  meta: PageMeta;
  heading: string;
  intro: string;
  offerings: Offering[];
  additionalServices: { heading: string; text: string; buttonLabel: string; path: string };
}

export interface KnitwearContent {
  meta: PageMeta;
  heading: string;
  tagline: string;
  description: string[];
  price: string;
  priceNote: string;
  slidingScaleNote?: string;
  inquiry: InquiryId;
  buttonLabel: string;
  profileLinks: ProfileLinkId[];
  beforeAfterHeading: string;
  beforeAfter: { title: string; caption?: string; before: Image; after: Image }[];
  galleryHeading: string;
  gallery: Image[];
  testimonialsHeading: string;
}

export interface EventSession {
  /** YYYY-MM-DD */
  date: string;
  /** 24-hour time, e.g. "18:00" */
  start?: string;
  end?: string;
  label?: string;
  location?: string;
}

export interface Event {
  id: string;
  title: string;
  summary: string;
  sessions: EventSession[];
  location: string;
  host?: string;
  price?: string;
  capacity?: string;
  audience?: string;
  registrationUrl?: string;
  /** Used for the sign-up button when there's no registrationUrl. */
  inquiry?: InquiryId;
  image?: Image;
  hidden?: boolean;
}

export interface EventsContent {
  meta: PageMeta;
  heading: string;
  intro: string;
  upcomingHeading: string;
  pastHeading: string;
  emptyMessage: string;
  emptyButtonLabel: string;
  emptyInquiry: InquiryId;
  events: Event[];
}

export interface TimelineEntry {
  years: string;
  title: string;
  organization: string;
  location: string;
  summary?: string;
}

export interface AboutContent {
  meta: PageMeta;
  heading: string;
  portrait: Image;
  bio: string[];
  closing: string;
  highlights: string[];
  profileLinks: ProfileLinkId[];
  educationHeading: string;
  education: TimelineEntry[];
  experienceHeading: string;
  experience: TimelineEntry[];
  galleryHeading: string;
  gallery: Image[];
  teachersHeading: string;
  teachersIntro: string;
}

export interface Teacher {
  name: string;
  description: string;
  location?: string;
  link?: string;
  quote?: string;
  image?: Image;
  hidden?: boolean;
}

export interface TeachersContent {
  teachers: Teacher[];
}

export interface Testimonial {
  id: string;
  context: TestimonialContext;
  quote: string;
  attribution: string;
  detail?: string;
  hidden?: boolean;
}

export interface TestimonialsContent {
  testimonials: Testimonial[];
}

export interface Inquiry {
  id: InquiryId;
  label: string;
  description: string;
  subject: string;
  /** Pre-filled email body, one entry per line (keep it to two lines). */
  body: string[];
}

export interface ContactContent {
  meta: PageMeta;
  heading: string;
  intro: string;
  email: string;
  inquiries: Inquiry[];
  profilesHeading: string;
  closing: string;
}
