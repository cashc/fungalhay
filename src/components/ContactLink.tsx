import { mailtoFor } from "../lib/mailto";

interface Props {
  inquiry: string;
  label: string;
  variant?: "primary" | "outline-primary" | "light" | "outline-light";
  size?: "sm" | "lg";
  className?: string;
}

/** A button that opens the visitor's email app with the subject and prompt for an inquiry type. */
export default function ContactLink({ inquiry, label, variant = "primary", size, className = "" }: Props) {
  const sizeClass = size ? `btn-${size}` : "";
  return (
    <a href={mailtoFor(inquiry)} className={`btn btn-${variant} ${sizeClass} ${className}`}>
      {label}
    </a>
  );
}
