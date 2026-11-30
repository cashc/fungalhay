import BeforeAfter from "../components/BeforeAfter";
import ContactLink from "../components/ContactLink";
import Eyebrow from "../components/Eyebrow";
import PageHeader from "../components/PageHeader";
import PhotoGallery from "../components/PhotoGallery";
import ProfileLinks from "../components/ProfileLinks";
import Section from "../components/Section";
import SlidingScaleNote from "../components/SlidingScaleNote";
import TestimonialList from "../components/TestimonialList";
import { knitwear, profileLinksById } from "../lib/content";

export default function Knitwear() {
  return (
    <>
      <PageHeader meta={knitwear.meta} heading={knitwear.heading} />
      <div className="container">
        <div className="col-lg-8">
          <Eyebrow>{knitwear.tagline}</Eyebrow>
          {knitwear.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="h4 text-secondary mt-4 mb-1">{knitwear.price}</p>
          <p className="text-body-secondary">{knitwear.priceNote}</p>
          <SlidingScaleNote text={knitwear.slidingScaleNote} />
          <div className="d-flex flex-wrap gap-3 align-items-center mt-3">
            <ContactLink inquiry={knitwear.inquiry} label={knitwear.buttonLabel} />
            <ProfileLinks links={profileLinksById(knitwear.profileLinks)} />
          </div>
        </div>
      </div>

      <Section heading={knitwear.beforeAfterHeading}>
        <div className="row g-5">
          {knitwear.beforeAfter.map((item) => (
            <div key={item.title} className="col-lg-6">
              <BeforeAfter {...item} />
            </div>
          ))}
        </div>
      </Section>

      <Section heading={knitwear.galleryHeading} variant="tinted">
        <PhotoGallery images={knitwear.gallery} />
        <TestimonialList context="knitting" heading={knitwear.testimonialsHeading} />
      </Section>
    </>
  );
}
