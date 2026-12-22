import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ProjectMediaGallery } from "@/components/projects/ProjectMediaGallery";
import type { Project } from "@/types/project";

export function ProjectDetail({ project }: { project: Project }) {
  const sections = [
    ["Problema identificado", project.problem],
    ["Solución desarrollada", project.solution],
    ["Mi participación", project.contribution],
    ["Arquitectura", project.architecture],
    ["Algoritmos implementados", project.algorithms],
    ["Complejidad temporal", project.timeComplexity],
    ["Complejidad espacial", project.spaceComplexity],
    ["Desafíos encontrados", project.challenges],
    ["Aprendizajes", project.learnings],
  ];
  return (
    <main id="contenido" className="shell project-page">
      <Link href="/proyectos" className="back-link"><ArrowLeft size={17} aria-hidden="true" /> Volver a proyectos</Link>
      <header className="project-heading">
        <span className="eyebrow">{project.category ?? "Categoría por definir"}</span>
        <h1>{project.title}</h1>
        <p className="hero-description">{project.description ?? "Descripción pendiente de documentar."}</p>
        <div className="resource-links">
          {project.repositoryUrl && <a className="action action-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Repositorio</a>}
          {project.demoUrl && <a className="action action-secondary" href={project.demoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Demostración</a>}
        </div>
      </header>
      <section className="section"><h2>Tecnologías</h2>
        {project.technologies.length ? <ul className="profile-tags">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul> : <p className="profile-muted">Por documentar.</p>}
      </section>
      <div className="detail-grid">
        {sections.map(([title, value]) => <section className="detail-panel" key={title}><h2>{title}</h2><p className={value ? "" : "profile-muted"}>{value ?? "Por documentar."}</p></section>)}
      </div>
      <section className="section"><h2>Galería multimedia</h2><ProjectMediaGallery media={project.media} /></section>
    </main>
  );
}