"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { filterProjects, getTechnologies, projectCategories } from "@/lib/project-filters";
import type { Project } from "@/types/project";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("");
  const [category, setCategory] = useState("");
  const technologies = useMemo(() => getTechnologies(projects), [projects]);
  const results = useMemo(() => filterProjects(projects, query, technology, category), [projects, query, technology, category]);
  const filtering = Boolean(query.trim() || technology || category);
  const featured = filtering ? [] : results.filter((project) => project.featured);
  const others = filtering ? results : results.filter((project) => !project.featured);

  function clearFilters() {
    setQuery("");
    setTechnology("");
    setCategory("");
  }

  return (
    <>
      <div className="project-filters" role="search" aria-label="Buscar proyectos">
        <label className="search-label">Buscar
          <span className="search-input"><Search size={18} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre o tecnología" />
          </span>
        </label>
        <label>Tecnología
          <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
            <option value="">Todas</option>
            {technologies.map((tech) => <option key={tech} value={tech}>{tech}</option>)}
          </select>
        </label>
        <label>Categoría
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas</option>
            {projectCategories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        {filtering && <button type="button" className="action action-secondary" onClick={clearFilters}>Limpiar</button>}
      </div>
      <p className="profile-muted" aria-live="polite">{results.length} {results.length === 1 ? "proyecto encontrado" : "proyectos encontrados"}</p>
      {featured.length > 0 && <section className="section"><h2>Proyectos destacados</h2><div className="project-grid">{featured.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>}
      {others.length > 0 && <section className="section"><h2>{filtering ? "Resultados" : "Más proyectos"}</h2><div className="project-grid">{others.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>}
      {!results.length && <div className="focus-panel"><p>No hay proyectos que coincidan con los filtros.</p><button className="action action-secondary" onClick={clearFilters}>Ver todos</button></div>}
    </>
  );
}