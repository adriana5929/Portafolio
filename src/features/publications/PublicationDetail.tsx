import Link from "next/link";
import type { Publication } from "@/types/publication";
import { dictionary, type Locale } from "@/i18n/locale";
import { localPublication } from "@/i18n/content";

export function PublicationDetail({ publication, locale = "es" }: { publication: Publication; locale?: Locale }) {
  const t = dictionary(locale);
  const post = localPublication(publication, locale);
  return <main id="contenido" className="shell project-page">
    <Link href="/publicaciones" className="back-link">← {t.backBlog}</Link>
    <header className="project-heading"><span className="eyebrow">{t.publication}</span><h1>{post.title}</h1><p className="hero-description">{post.summary}</p></header>
    <article className="detail-panel publication-body">{post.body}</article>
    {post.documentPath && <a className="action action-secondary" href={post.documentPath} download>{t.document}</a>}
  </main>;
}