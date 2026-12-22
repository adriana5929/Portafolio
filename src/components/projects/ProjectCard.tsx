import Link from "next/link";
import { ArrowUpRight, FolderCode, Star } from "lucide-react";
import type { Project } from "@/types/project";
import { dictionary, type Locale } from "@/i18n/locale";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = dictionary(locale);
  return <article className="project-card">
    <div className="project-card-top"><span className="card-icon"><FolderCode size={22} aria-hidden="true" /></span>
      {project.featured && <span className="featured-badge"><Star size={14} aria-hidden="true" /> {t.featured}</span>}</div>
    <h3><Link href={`/proyectos/${project.slug}`} className="project-card-link">{project.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
    <p>{project.description ?? t.pendingProject}</p>
    <div className="project-tags">{project.category && <span>{locale === "en" && project.category === "Académico" ? "Academic" : project.category}</span>}
      {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
  </article>;
}