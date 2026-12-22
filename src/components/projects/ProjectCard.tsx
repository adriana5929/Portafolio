import Link from "next/link";
import { ArrowUpRight, FolderCode, Star } from "lucide-react";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="card-icon"><FolderCode size={22} aria-hidden="true" /></span>
        {project.featured && <span className="featured-badge"><Star size={14} aria-hidden="true" /> Destacado</span>}
      </div>
      <h3><Link href={`/proyectos/${project.slug}`} className="project-card-link">{project.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
      <p>{project.description ?? "Ficha técnica pendiente de documentar."}</p>
      <div className="project-tags">
        {project.category && <span>{project.category}</span>}
        {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
      </div>
    </article>
  );
}