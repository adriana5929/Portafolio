import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ProjectMediaGallery } from "@/components/projects/ProjectMediaGallery";
import { TechnicalVisuals } from "@/components/projects/TechnicalVisuals";
import { dictionary, type Locale } from "@/i18n/locale";
import { localProject } from "@/i18n/content";
import { verifiedRepository } from "@/server/github";
import type { Project } from "@/types/project";

export function ProjectDetail({ project: source, locale = "es" }: { project: Project; locale?: Locale }) {
  const t = dictionary(locale);
  const project = localProject(source, locale);
  const verified = verifiedRepository(project.repositoryUrl);
  const sections = [
    [t.problem, project.problem], [t.solution, project.solution], [t.contribution, project.contribution],
    [t.architecture, project.architecture], [t.algorithms, project.algorithms],
    [t.time, project.timeComplexity], [t.space, project.spaceComplexity],
    [t.challenges, project.challenges], [t.learnings, project.learnings],
  ];
  const category = project.category === "Académico" && locale === "en" ? "Academic" :
    project.category === "Personal" && locale === "en" ? "Personal" : project.category;
  return <main id="contenido" className="shell project-page">
    <Link href="/proyectos" className="back-link"><ArrowLeft size={17} aria-hidden="true" /> {t.backProjects}</Link>
    <header className="project-heading">
      <span className="eyebrow">{category ?? t.categoryPending}</span><h1>{project.title}</h1>
      <p className="hero-description">{project.description ?? t.pendingDescription}</p>
      <div className="resource-links">
        {project.repositoryUrl && <a className="action action-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> {t.repository}</a>}
        {project.demoUrl && <a className="action action-secondary" href={project.demoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> {t.demo}</a>}
      </div>
      {verified && <p className="profile-muted">{t.verified} · {verified.name} · {t.checked} {verified.checkedAt.slice(0, 10)}
        {verified.language && ` · ${t.languageRepo}: ${verified.language}`}</p>}
    </header>
    <section className="section"><h2>{t.technologies}</h2>
      {project.technologies.length ? <ul className="profile-tags">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul> : <p className="profile-muted">{t.pending}</p>}
    </section>
    <div className="detail-grid">{sections.map(([title, value]) => <section className="detail-panel" key={title}>
      <h2>{title}</h2><p className={value ? "" : "profile-muted"}>{value ?? t.pending}</p>
    </section>)}</div>
    <TechnicalVisuals nodes={project.diagramNodes} edges={project.diagramEdges} steps={project.algorithmSteps} locale={locale} />
    <section className="section"><h2>{t.media}</h2><ProjectMediaGallery media={project.media} locale={locale} /></section>
  </main>;
}