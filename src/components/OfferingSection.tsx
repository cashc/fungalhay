import type { Offering } from "../content/types";
import { profileLinksById } from "../lib/content";
import ContactLink from "./ContactLink";
import Eyebrow from "./Eyebrow";
import Photo from "./Photo";
import PhotoGallery from "./PhotoGallery";
import PriceTiers from "./PriceTiers";
import ProfileLinks from "./ProfileLinks";
import SlidingScaleNote from "./SlidingScaleNote";
import TestimonialList from "./TestimonialList";

interface Props {
  offering: Offering;
  /** Put the photo on the left instead of the right. */
  reverse?: boolean;
  className?: string;
}

/** One offering (teaching, garden, yoga…) on the Offerings page, built entirely from offerings.json. */
export default function OfferingSection({ offering, reverse = false, className = "" }: Props) {
  return (
    <section id={offering.id} className={`py-5 ${className}`}>
      <div className="container py-lg-4">
        <div className={`row g-5 align-items-center ${reverse ? "flex-lg-row-reverse" : ""}`}>
          <div className={offering.featureImage ? "col-lg-7" : "col-lg-9"}>
            <Eyebrow>{offering.tagline}</Eyebrow>
            <h2 className="mb-3">{offering.title}</h2>
            {offering.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {offering.topics && (
              <>
                {offering.topicsHeading && <h3 className="h6 fw-bold mt-4">{offering.topicsHeading}</h3>}
                <ul className="list-unstyled d-flex flex-wrap gap-2">
                  {offering.topics.map((t) => (
                    <li
                      key={t}
                      className="badge rounded-pill bg-primary bg-opacity-10 text-primary-emphasis fs-6"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {offering.price && <p className="h4 text-secondary mt-3 mb-2">{offering.price}</p>}
            {offering.price && <SlidingScaleNote text={offering.slidingScaleNote} />}
            <div className="d-flex flex-wrap gap-3 align-items-center mt-3">
              <ContactLink inquiry={offering.inquiry} label={offering.buttonLabel} />
              <ProfileLinks links={profileLinksById(offering.profileLinks)} />
            </div>
          </div>
          {offering.featureImage && (
            <div className="col-lg-5">
              <Photo image={offering.featureImage} sizes="(min-width: 992px) 40vw, 100vw" />
            </div>
          )}
        </div>

        {offering.tiers && (
          <div className="mt-5">
            <h3 className="h4 mb-3">Options</h3>
            <PriceTiers tiers={offering.tiers} footnote={offering.tiersFootnote} />
          </div>
        )}

        {offering.example && (
          <div className="card border-start border-4 border-primary mt-5">
            <div className="card-body p-4">
              <Eyebrow>{offering.example.heading}</Eyebrow>
              <h3 className="h4">{offering.example.title}</h3>
              <p>{offering.example.summary}</p>
              <ul>
                {offering.example.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {offering.example.link && (
                <a href={offering.example.link.url} target="_blank" rel="noreferrer" className="fw-semibold">
                  {offering.example.link.label} ↗
                </a>
              )}
            </div>
          </div>
        )}

        <TestimonialList context={offering.testimonialContext} heading="What people say" />

        {offering.gallery && (
          <div className="mt-5">
            <PhotoGallery images={offering.gallery} />
          </div>
        )}

        {offering.story && (
          <div className="mt-5">
            <h3 className="h4">{offering.story.heading}</h3>
            <p className="col-lg-8">{offering.story.text}</p>
            <PhotoGallery images={offering.story.images} />
          </div>
        )}
      </div>
    </section>
  );
}
