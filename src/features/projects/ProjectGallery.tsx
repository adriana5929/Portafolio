"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { filterProjects, getTechnologies, projectCategories } from "@/lib/project-filters";
import { dictionary, type Locale } from "@/i18n/locale";
import type { Project } from "@/types/project";

export function ProjectGallery({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = dictionary(locale);
  const [query, setQuery] = useState("");
  const [technology, setTechnology] = useState("");
  const [category, setCategory] = useState("");
  const technologies = useMemo(() => getTechnologies(projects), [projects]);
  const results = useMemo(() => filterProjects(projects, query, technology, category), [projects, query, technology, category]);
  const filtering = Boolean(query.trim() || technology || category);
  const featured = filtering ? [] : results.filter((project) => project.featured);
  const others = filtering ? results : results.filter((project) => !project.featured);
  function clear() { setQuery(""); setTechnology(""); setCategory(""); }
  return <>
    <div className="project-filters" role="search" aria-label={t.search}>
      <label className="search-label">{t.search}<span className="search-input"><Search size={18} aria-hidden="true" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchHint} /></span></label>
      <label>{t.technology}<select value={technology} onChange={(e) => setTechnology(e.target.value)}>
        <option value="">{t.all}</option>{technologies.map((tech) => <option key={tech}>{tech}</option>)}
      </select></label>
      <label>{t.category}<select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">{t.all}</option>{projectCategories.map((item) => <option key={item} value={item}>{locale === "en" && item === "Académico" ? "Academic" : item}</option>)}
      </select></label>
      {filtering && <button type="button" className="action action-secondary" onClick={clear}>{t.clear}</button>}
    </div>
    <p className="profile-muted" aria-live="polite">{results.length} {t.found}</p>
    {featured.length > 0 && <section className="section"><h2>{t.featuredProjects}</h2><div className="project-grid">{featured.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}</div></section>}
    {others.length > 0 && <section className="section"><h2>{filtering ? t.results : t.moreProjects}</h2><div className="project-grid">{others.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}</div></section>}
    {!results.length && <div className="focus-panel"><p>{t.noResults}</p><button className="action action-secondary" onClick={clear}>{t.showAll}</button></div>}
  </>;
}