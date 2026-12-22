import Link from "next/link";
import { ProjectMediaGallery } from "@/components/projects/ProjectMediaGallery";
import { dictionary, type Locale } from "@/i18n/locale";
import { localLab } from "@/i18n/content";
import type { LabEntry } from "@/types/lab";

export function LabDetail({ entry, locale }: { entry: LabEntry; locale: Locale }) {
  const t = dictionary(locale);
  const item = localLab(entry, locale);
  const category = item.category === "Práctica" ? t.practice : item.category === "Experimento" ? t.experiment : t.demonstration;
  return <main id="contenido" className="shell project-page">
    <Link href="/laboratorio" className="back-link">← {t.backLab}</Link>
    <header className="project-heading"><span className="eyebrow">{category}</span><h1>{item.title}</h1><p className="hero-description">{item.summary}</p></header>
    <article className="detail-panel publication-body">{item.body}</article>
    {item.demoUrl && <a className="action action-secondary" href={item.demoUrl} target="_blank" rel="noopener noreferrer">{t.demo} ↗</a>}
    <section className="section"><h2>{t.media}</h2><ProjectMediaGallery media={item.media} locale={locale} /></section>
  </main>;
}