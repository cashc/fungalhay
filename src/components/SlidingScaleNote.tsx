import { site } from "../lib/content";

/** The flexible-payment note. Pass `text` to override the default from site.json; "" hides it. */
export default function SlidingScaleNote({ text }: { text?: string }) {
  const note = text ?? site.slidingScaleNote;
  if (!note) return null;
  return (
    <p className="d-flex gap-2 border-start border-4 border-lilac bg-lilac bg-opacity-10 rounded-end p-3">
      <span aria-hidden="true">🌱</span>
      <span>{note}</span>
    </p>
  );
}
