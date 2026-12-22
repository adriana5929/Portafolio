import { pageMetadata } from "@/server/seo";
import Link from "next/link";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localLab } from "@/i18n/content";
import { getLabEntries } from "@/services/lab";

export default async function LabPage() {
  const locale = await getLocale();
  const t = dictionary(locale);
  const entries = getLabEntries().map((item) => localLab(item, locale));
  return <main id="contenido" className="shell project-page">
    <header className="project-heading"><span className="eyebrow">{t.lab}</span><h1>{t.labTitle}</h1><p className="hero-description">{t.labIntro}</p></header>
    {entries.length ? <div className="project-grid">{entries.map((item) => <article className="project-card" key={item.slug}>
      <h2><Link className="project-card-link" href={`/laboratorio/${item.slug}`}>{item.title}</Link></h2><p>{item.summary}</p>
    </article>)}</div> : <p className="profile-muted">{t.noLab}</p>}
  </main>;
}
export const metadata = pageMetadata("Laboratorio", "Prácticas, experimentos y demostraciones.", "/laboratorio");
