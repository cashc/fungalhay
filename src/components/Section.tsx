import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

const backgrounds = {
  plain: "",
  tinted: "bg-accent bg-opacity-10",
  green: "bg-primary bg-opacity-10",
};

interface Props {
  id?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  variant?: keyof typeof backgrounds;
  className?: string;
  children?: ReactNode;
}

/** A full-width page section with an optional heading, used on every page for consistent spacing. */
export default function Section({
  id,
  eyebrow,
  heading,
  intro,
  variant = "plain",
  className = "",
  children,
}: Props) {
  return (
    <section id={id} className={`py-5 ${backgrounds[variant]} ${className}`}>
      <div className="container py-lg-4">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        {heading && <h2 className="mb-4">{heading}</h2>}
        {intro && <p className="lead col-lg-8 mb-4">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
