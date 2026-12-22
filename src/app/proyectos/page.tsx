import { PortfolioRepository } from "@/components/projects/PortfolioRepository";
import { pageMetadata } from "@/server/seo";
import { ProjectGallery } from "@/features/projects/ProjectGallery";
import { getProjects } from "@/services/projects";
import { getLocale } from "@/server/locale";
import { dictionary } from "@/i18n/locale";
import { localProject } from "@/i18n/content";

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = dictionary(locale);
  return <main id="contenido" className="shell project-page">
    <header className="project-heading"><span className="eyebrow">{t.projectPortfolio}</span>
      <h1>{t.projectTitle}</h1><p className="hero-description">{t.projectIntro}</p></header>
    <ProjectGallery projects={getProjects().map((item) => localProject(item, locale))} locale={locale} />
    <PortfolioRepository locale={locale} />
  </main>;
}
export const metadata = pageMetadata("Proyectos", "Proyectos académicos y personales.", "/proyectos");
