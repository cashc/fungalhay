import type { Image } from "../content/types";
import { imageUrls } from "../lib/images";

interface Props {
  image: Image;
  /** Crop the photo to a Bootstrap aspect ratio. Leave out to show the whole photo uncropped. */
  ratio?: "1x1" | "4x3" | "16x9";
  /** Classes for the <img>, e.g. "rounded-circle shadow". */
  imgClassName?: string;
  className?: string;
  /** Hint for the browser about how wide the photo is shown, e.g. "(min-width: 992px) 50vw, 100vw". */
  sizes?: string;
  eager?: boolean;
}

export default function Photo({
  image,
  ratio,
  imgClassName = "rounded-3",
  className = "",
  sizes = "(min-width: 768px) 33vw, 100vw",
  eager = false,
}: Props) {
  const { large, small } = imageUrls(image.src);
  const caption = [image.caption, image.credit].filter(Boolean).join(" · ");
  const img = (classes: string) => (
    <img
      className={classes}
      src={large}
      srcSet={`${small} 720w, ${large} 1280w`}
      sizes={sizes}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
  return (
    <figure className={`mb-0 ${className}`}>
      {ratio ? (
        <div className={`ratio ratio-${ratio}`}>{img(`object-fit-cover ${imgClassName}`)}</div>
      ) : (
        img(`img-fluid ${imgClassName}`)
      )}
      {caption && <figcaption className="figure-caption mt-1">{caption}</figcaption>}
    </figure>
  );
}
