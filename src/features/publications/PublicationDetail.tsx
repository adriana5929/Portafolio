import Link from "next/link";
import type { Publication } from "@/types/publication";

export function PublicationDetail({ publication }: { publication: Publication }) {
  return (
    <main id="contenido" className="shell project-page">
      <Link href="/publicaciones" className="back-link">← Publicaciones</Link>
      <header className="project-heading"><span className="eyebrow">Publicación</span><h1>{publication.title}</h1><p className="hero-description">{publication.summary}</p></header>
      <article className="detail-panel publication-body">{publication.body}</article>
      {publication.documentPath && <a className="action action-secondary" href={publication.documentPath} download>Descargar documento</a>}
    </main>
  );
}