import type { TestimonialContext } from "../content/types";
import { testimonialsFor } from "../lib/content";
import Testimonial from "./Testimonial";

/** All visible testimonials for a context (teaching, garden, knitting…). Renders nothing if there are none. */
export default function TestimonialList({
  context,
  heading,
}: {
  context?: TestimonialContext;
  heading?: string;
}) {
  const items = context ? testimonialsFor(context) : [];
  if (items.length === 0) return null;
  return (
    <div className="mt-5">
      {heading && <h3 className="h4 mb-3">{heading}</h3>}
      <div className="row g-4">
        {items.map((t) => (
          <div key={t.id} className={items.length === 1 ? "col-lg-8" : "col-md-6"}>
            <Testimonial testimonial={t} />
          </div>
        ))}
      </div>
    </div>
  );
}
