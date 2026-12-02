import type { Teacher } from "../content/types";
import { imageUrls } from "../lib/images";

export default function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article className="card h-100">
      <div className="card-body p-4">
        <div className="d-flex gap-3 align-items-center">
          {teacher.image && (
            <img
              className="rounded-circle object-fit-cover"
              src={imageUrls(teacher.image.src).small}
              alt={teacher.image.alt}
              width={72}
              height={72}
              loading="lazy"
            />
          )}
          <div>
            <h3 className="h5 mb-0">{teacher.name}</h3>
            {teacher.location && <div className="small text-body-secondary">{teacher.location}</div>}
          </div>
        </div>
        {teacher.quote && (
          <blockquote className="blockquote fst-italic border-start border-3 border-accent ps-3 my-3">
            <p className="mb-0">“{teacher.quote}”</p>
          </blockquote>
        )}
        {teacher.description && <p>{teacher.description}</p>}
        {teacher.link && (
          <a href={teacher.link} target="_blank" rel="noreferrer" className="fw-semibold">
            Learn more ↗
          </a>
        )}
      </div>
    </article>
  );
}
