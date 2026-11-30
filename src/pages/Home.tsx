import { Link } from "react-router";
import ContactLink from "../components/ContactLink";
import EventCard from "../components/EventCard";
import Photo from "../components/Photo";
import Section from "../components/Section";
import Testimonial from "../components/Testimonial";
import { events, home, inquiryById, site, testimonialById, visible } from "../lib/content";
import { splitEvents } from "../lib/dates";
import { imageUrls } from "../lib/images";

export default function Home() {
  const featured = testimonialById(home.featuredTestimonialId);
  const nextEvent = splitEvents(visible(events.events)).upcoming[0];
  const { hero, previews, cta } = home;

  return (
    <>
      <title>{home.meta.title}</title>
      <meta name="description" content={home.meta.description} />
      <meta property="og:title" content={home.meta.title} />
      <meta property="og:description" content={home.meta.description} />

      <section className="py-5">
        <div className="container py-lg-4">
          <div className="row g-5 align-items-center">
            <div className="col-lg-7 order-2 order-lg-1">
              <h1 className="display-3 fw-bold">{site.title}</h1>
              <p className="h4 fw-normal text-secondary mb-4">{site.subtitle}</p>
              <p className="lead">{hero.intro}</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to={hero.primaryButton.path} className="btn btn-primary btn-lg">
                  {hero.primaryButton.label}
                </Link>
                <ContactLink
                  inquiry={hero.secondaryButton.inquiry}
                  label={hero.secondaryButton.label}
                  variant="outline-primary"
                  size="lg"
                />
              </div>
            </div>
            <div className="col-8 col-sm-6 col-lg-5 mx-auto order-1 order-lg-2">
              <Photo
                image={hero.image}
                ratio="1x1"
                imgClassName="rounded-circle shadow border border-5 border-lilac"
                sizes="(min-width: 992px) 40vw, 70vw"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      <Section heading={previews.heading} variant="green">
        <div className="row g-4">
          {previews.cards.map((card) => (
            <div key={card.title} className="col-md-4">
              <article className="card h-100 overflow-hidden">
                <div className="ratio ratio-4x3">
                  <img
                    src={imageUrls(card.image.src).small}
                    alt={card.image.alt}
                    className="object-fit-cover"
                    loading="lazy"
                  />
                </div>
                <div className="card-body p-4">
                  <h3 className="h4">
                    <Link to={card.path} className="stretched-link link-body-emphasis text-decoration-none">
                      {card.title}
                    </Link>
                  </h3>
                  <p className="mb-0">{card.text}</p>
                  {card.image.credit && (
                    <p className="small text-body-secondary mt-2 mb-0">{card.image.credit}</p>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </Section>

      {featured && (
        <Section>
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <Testimonial testimonial={featured} featured />
            </div>
          </div>
        </Section>
      )}

      <Section heading={home.eventsHeading} variant="tinted">
        {nextEvent ? (
          <>
            <EventCard event={nextEvent} />
            <Link to="/events" className="d-inline-block mt-3 fw-semibold">
              See all events →
            </Link>
          </>
        ) : (
          <div className="col-lg-8">
            <p>{events.emptyMessage}</p>
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <ContactLink
                inquiry={events.emptyInquiry}
                label={events.emptyButtonLabel}
                variant="outline-primary"
              />
              <Link to="/events" className="fw-semibold">
                See past events →
              </Link>
            </div>
          </div>
        )}
      </Section>

      <section className="position-relative text-white text-center py-5">
        <img
          src={imageUrls(cta.backgroundImage).large}
          alt=""
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
          loading="lazy"
        />
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-75" />
        <div className="container position-relative py-lg-5">
          <h2>{cta.heading}</h2>
          <p className="lead col-lg-8 mx-auto">{cta.text}</p>
          <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
            <Link to={cta.path} className="btn btn-light btn-lg">
              {cta.buttonLabel}
            </Link>
            <ContactLink inquiry="call" label={inquiryById("call").label} variant="outline-light" size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
