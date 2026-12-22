import Link from "next/link";
import { getPublications } from "@/services/publications";

export const metadata = { title: "Publicaciones | Portafolio" };
export default function PublicationsPage() {
  const publications = getPublications();
  return (
    <main id="contenido" className="shell project-page">
      <header className="project-heading"><span className="eyebrow">Contenido académico</span><h1>Publicaciones</h1></header>
      {publications.length ? <div className="project-grid">{publications.map((item) => (
        <article className="project-card" key={item.slug}><h2><Link className="project-card-link" href={`/publicaciones/${item.slug}`}>{item.title}</Link></h2><p>{item.summary}</p></article>
      ))}</div> : <p className="profile-muted">Aún no hay publicaciones.</p>}
    </main>
  );
}