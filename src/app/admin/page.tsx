import { authenticated, authConfigured } from "@/server/auth";
import { listContent, type ContentKind } from "@/server/database";
import { AdminSetup } from "@/features/admin/AdminSetup";
import { LoginForm } from "@/features/admin/LoginForm";
import { Dashboard } from "@/features/admin/Dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!authConfigured()) return <main id="contenido" className="shell project-page"><AdminSetup /></main>;
  if (!(await authenticated())) return <main id="contenido" className="shell project-page"><LoginForm /></main>;
  function records(kind: ContentKind) {
    return listContent(kind).map((row) => ({ id: row.id, draft: JSON.parse(row.draft), published: row.published !== null, updatedAt: row.updated_at }));
  }
  return <main id="contenido" className="shell project-page"><Dashboard initial={{
    profile: records("profile"), projects: records("projects"), publications: records("publications"), lab: records("lab"),
  }} /></main>;
}