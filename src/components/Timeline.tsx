import type { TimelineEntry } from "../content/types";

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="list-unstyled d-grid gap-4 border-start border-2 border-primary ps-4 mb-0">
      {entries.map((entry) => (
        <li key={entry.years + entry.title}>
          <div className="small fw-bold text-secondary">{entry.years}</div>
          <div className="fw-bold">{entry.title}</div>
          <div className="small text-body-secondary">
            {entry.organization} · {entry.location}
          </div>
          {entry.summary && <p className="mb-0 mt-1">{entry.summary}</p>}
        </li>
      ))}
    </ol>
  );
}
