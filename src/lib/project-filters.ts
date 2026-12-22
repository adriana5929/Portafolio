import type { Project, ProjectCategory } from "@/types/project";

export const projectCategories: ProjectCategory[] = ["Académico", "Personal"];

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function filterProjects(projects: Project[], query: string, technology: string, category: string) {
  const term = normalize(query);
  return projects.filter((project) => {
    const text = normalize([project.title, project.description ?? "", ...project.technologies].join(" "));
    return (!term || text.includes(term))
      && (!technology || project.technologies.includes(technology))
      && (!category || project.category === category);
  });
}

export function getTechnologies(projects: Project[]) {
  return [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) => a.localeCompare(b, "es"));
}