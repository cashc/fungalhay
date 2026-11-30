import type { Testimonial as TestimonialType } from "../content/types";

/** One testimonial. `featured` shows it large and centered (e.g. on the home page). */
export default function Testimonial({
  testimonial,
  featured = false,
}: {
  testimonial: TestimonialType;
  featured?: boolean;
}) {
  const quote = (
    <figure className={`mb-0 ${featured ? "text-center" : ""}`}>
      <blockquote className="blockquote">
        <p className={featured ? "h3 fw-normal lh-base" : ""}>“{testimonial.quote}”</p>
      </blockquote>
      <figcaption className="blockquote-footer mb-0">
        {testimonial.attribution}
        {testimonial.detail && `, ${testimonial.detail}`}
      </figcaption>
    </figure>
  );
  if (featured) return quote;
  return (
    <div className="card h-100 border-start border-4 border-accent">
      <div className="card-body p-4">{quote}</div>
    </div>
  );
}
