import type { AcademicEntry } from "@/types/profile";

export function AcademicList({ entries, universityConfirmed, timeline = false }: {
  entries: AcademicEntry[]; universityConfirmed: boolean; timeline?: boolean;
}) {
  if (!entries.length) return <p className="profile-muted">Información académica por completar.</p>;
  return (
    <ol className={timeline ? "academic-list timeline-list" : "academic-list"}>
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.period ?? ""}`} className="academic-entry">
          <span className="academic-status">{entry.status}</span>
          <h3>{entry.title}</h3>
          {entry.institution && <p>{entry.institution}{!universityConfirmed && " · Por confirmar"}</p>}
          {entry.period && <p>{entry.period}</p>}
          {entry.note && <p>{entry.note}</p>}
        </li>
      ))}
    </ol>
  );
}