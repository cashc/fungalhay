import type { Image } from "../content/types";
import Photo from "./Photo";

interface Props {
  title: string;
  caption?: string;
  before: Image;
  after: Image;
}

/** Side-by-side before and after photos of a repair. */
export default function BeforeAfter({ title, caption, before, after }: Props) {
  return (
    <>
      <h3 className="h5">{title}</h3>
      <div className="row g-3">
        {[
          { label: "Before", image: before },
          { label: "After", image: after },
        ].map(({ label, image }) => (
          <div key={label} className="col-6">
            <div className="position-relative">
              <Photo image={image} ratio="1x1" sizes="(min-width: 992px) 25vw, 50vw" />
              <span className="badge text-bg-dark text-uppercase position-absolute top-0 start-0 m-2">
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>
      {caption && <p className="text-body-secondary mt-2">{caption}</p>}
    </>
  );
}
