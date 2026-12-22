import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/features/projects/ProjectDetail";
import { getProjectBySlug } from "@/services/projects";
import { getLocale } from "@/server/locale";
import { localProject } from "@/i18n/content";
import { pageMetadata } from "@/server/seo";

type PageProps = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { robots: { index: false } };
  const item = localProject(project, await getLocale());
  return pageMetadata(item.title, item.description || item.title, `/proyectos/${slug}`);
}
export default async function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  return <ProjectDetail project={project} locale={await getLocale()} />;
}