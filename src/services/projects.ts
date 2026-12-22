import { publishedContent } from "@/server/database";
import type { Project } from "@/types/project";

export function getProjects() {
  return publishedContent<Project>("projects");
}
export function getProjectBySlug(slug: string) {
  return getProjects().find((project) => project.slug === slug);
}