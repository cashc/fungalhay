import type { ReactNode } from "react";

/** Small uppercase label above a heading. */
export default function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-uppercase small fw-bold text-secondary mb-1">{children}</p>;
}
