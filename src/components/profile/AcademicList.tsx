import type { AcademicEntry } from "@/types/profile";
import { dictionary, type Locale } from "@/i18n/locale";

export function AcademicList({ entries, universityConfirmed, timeline = false, locale = "es" }: {
  entries: AcademicEntry[]; universityConfirmed: boolean; timeline?: boolean; locale?: Locale;
}) {
  const t = dictionary(locale);
  if (!entries.length) return <p className="profile-muted">{t.pending}</p>;
  return <ol className={timeline ? "academic-list timeline-list" : "academic-list"}>
    {entries.map((entry) => <li key={`${entry.title}-${entry.period ?? ""}`} className="academic-entry">
      <span className="academic-status">{entry.status === "En curso" ? t.inProgress : entry.status === "Finalizada" ? t.completed : t.unconfirmed}</span>
      <h3>{locale === "en" ? entry.englishTitle ?? entry.title : entry.title}</h3>
      {entry.institution && <p>{entry.institution}{!universityConfirmed && ` · ${t.confirm}`}</p>}
      {entry.period && <p>{entry.period}</p>}
      {(entry.note || entry.englishNote) && <p>{locale === "en" ? entry.englishNote ?? entry.note : entry.note}</p>}
    </li>)}
  </ol>;
}