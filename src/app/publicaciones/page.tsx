import { pageMetadata } from "@/server/seo";
import Link from "next/link";
import { getPublications } from "@/services/publications";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localPublication } from "@/i18n/content";

export default async function PublicationsPage() {
  const locale = await getLocale();
  const t = dictionary(locale);
  const posts = getPublications().map((item) => localPublication(item, locale));
  return <main id="contenido" className="shell project-page">
    <header className="project-heading"><span className="eyebrow">{t.blog}</span><h1>{t.blogTitle}</h1><p className="hero-description">{t.blogIntro}</p></header>
    {posts.length ? <div className="project-grid">{posts.map((item) => <article className="project-card" key={item.slug}>
      <h2><Link className="project-card-link" href={`/publicaciones/${item.slug}`}>{item.title}</Link></h2><p>{item.summary}</p>
    </article>)}</div> : <p className="profile-muted">{t.noPosts}</p>}
  </main>;
}
export const metadata = pageMetadata("Bitácora", "Publicaciones y aprendizajes.", "/publicaciones");
