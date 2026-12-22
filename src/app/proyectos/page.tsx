import type { Metadata } from "next";
import { ProjectGallery } from "@/features/projects/ProjectGallery";
import { getProjects } from "@/services/projects";

export const metadata: Metadata = { title: "Proyectos | Ingeniería de Sistemas" };

export default function ProjectsPage() {
  return (
    <main id="contenido" className="shell project-page">
      <header className="project-heading">
        <span className="eyebrow">Portafolio de proyectos</span>
        <h1>Proyectos académicos y personales</h1>
        <p className="hero-description">Explora las fichas de proyectos y su documentación técnica.</p>
      </header>
      <ProjectGallery projects={getProjects()} />
    </main>
  );
}