import type { ProfileLink } from "../content/types";

interface Props {
  links: ProfileLink[];
  /** "light" for dark backgrounds like the footer. */
  variant?: "primary" | "light";
}

export default function ProfileLinks({ links, variant = "primary" }: Props) {
  if (links.length === 0) return null;
  return (
    <div className="d-flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className={`btn btn-sm btn-outline-${variant}`}
        >
          {link.label} ↗
        </a>
      ))}
    </div>
  );
}
