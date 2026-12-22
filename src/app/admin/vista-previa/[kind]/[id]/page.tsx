import { notFound, redirect } from "next/navigation";
import { authenticated } from "@/server/auth";
import { readContent } from "@/server/database";
import { idSchema, kindSchema } from "@/server/validation";
import { LabDetail } from "@/features/lab/LabDetail";
import type { LabEntry } from "@/types/lab";
import { ProjectDetail } from "@/features/projects/ProjectDetail";
import { PortfolioHome } from "@/features/home/PortfolioHome";
import { PublicationDetail } from "@/features/publications/PublicationDetail";
import type { Project } from "@/types/project";
import type { PersonalProfile } from "@/types/profile";
import type { Publication } from "@/types/publication";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

export default async function PreviewPage({ params }: { params: Promise<{ kind: string; id: string }> }) {
  if (!(await authenticated())) redirect("/admin");
  const input = await params;
  const kind = kindSchema.safeParse(input.kind);
  const id = idSchema.safeParse(input.id);
  if (!kind.success || !id.success) notFound();
  const row = readContent(kind.data, id.data);
  if (!row) notFound();
  const content = JSON.parse(row.draft);
  return <>
    <div className="shell preview-notice">Vista previa privada del borrador guardado. <a href="/admin">Volver al panel</a></div>
    {kind.data === "projects" ? <ProjectDetail project={content as Project} />
      : kind.data === "profile" ? <PortfolioHome profileOverride={content as PersonalProfile} />
        : kind.data === "lab" ? <LabDetail entry={content as LabEntry} locale="es" />
          : <PublicationDetail publication={content as Publication} />}
  </>;
}