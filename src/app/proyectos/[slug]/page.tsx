import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/features/projects/ProjectDetail";
import { getProjectBySlug } from "@/services/projects";
import { getLocale } from "@/server/locale";
import { localProject } from "@/i18n/content";

type PageProps = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  return { title: project ? localProject(project, await getLocale()).title : "Portafolio" };
}
export default async function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  return <ProjectDetail project={project} locale={await getLocale()} />;
}