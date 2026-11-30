import { Link } from "react-router";
import OfferingSection from "../components/OfferingSection";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import { offerings, visible } from "../lib/content";

export default function Offerings() {
  const shown = visible(offerings.offerings);
  const extra = offerings.additionalServices;
  return (
    <>
      <PageHeader meta={offerings.meta} heading={offerings.heading} intro={offerings.intro} />
      <nav aria-label="Offerings on this page" className="container">
        <div className="d-flex flex-wrap gap-2">
          {shown.map((o) => (
            <a key={o.id} href={`#${o.id}`} className="btn btn-sm btn-outline-primary">
              {o.title}
            </a>
          ))}
          <Link to={extra.path} className="btn btn-sm btn-outline-secondary">
            {extra.heading}
          </Link>
        </div>
      </nav>
      {shown.map((offering, i) => (
        <OfferingSection
          key={offering.id}
          offering={offering}
          reverse={i % 2 === 1}
          className={i > 0 ? "border-top" : ""}
        />
      ))}
      <Section heading={extra.heading} variant="tinted">
        <p className="col-lg-8">{extra.text}</p>
        <Link to={extra.path} className="btn btn-primary">
          {extra.buttonLabel}
        </Link>
      </Section>
    </>
  );
}
