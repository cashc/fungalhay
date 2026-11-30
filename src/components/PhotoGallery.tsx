import type { Image } from "../content/types";
import { visible } from "../lib/content";
import Photo from "./Photo";

export default function PhotoGallery({ images }: { images?: Image[] }) {
  const shown = visible(images);
  if (shown.length === 0) return null;
  return (
    <div className="row row-cols-2 row-cols-md-3 g-3 align-items-start">
      {shown.map((image) => (
        <div key={image.src} className="col">
          <Photo image={image} sizes="(min-width: 768px) 33vw, 50vw" />
        </div>
      ))}
    </div>
  );
}
