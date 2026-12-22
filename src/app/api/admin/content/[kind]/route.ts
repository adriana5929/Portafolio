import { validAssetReferences } from "@/server/asset-validation";
import { readLimited } from "@/server/request-body";
import { NextResponse } from "next/server";
import { authenticated, originAllowed } from "@/server/auth";
import { deleteContent, listContent, readContent, saveContent } from "@/server/database";
import { idSchema, kindSchema, validateContent } from "@/server/validation";

type Context = { params: Promise<{ kind: string }> };
const denied = () => NextResponse.json({ error: "Acceso denegado." }, { status: 401 });
const invalid = () => NextResponse.json({ error: "Datos inválidos." }, { status: 400 });

export async function GET(_request: Request, { params }: Context) {
  if (!(await authenticated())) return denied();
  const kind = kindSchema.safeParse((await params).kind);
  if (!kind.success) return invalid();
  return NextResponse.json(listContent(kind.data).map((row) => ({
    id: row.id, draft: JSON.parse(row.draft), published: row.published !== null, updatedAt: row.updated_at,
  })), { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: Request, { params }: Context) {
  if (!(await authenticated())) return denied();
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  const kind = kindSchema.safeParse((await params).kind);
  if (!kind.success) return invalid();
  try {
    const raw = (await readLimited(request, 500000)).toString("utf8");
    if (raw.length > 500000) return invalid();
    const { id, content, publish, create } = JSON.parse(raw);
    if (!idSchema.safeParse(id).success || typeof publish !== "boolean" || typeof create !== "boolean") return invalid();
    if (kind.data === "profile" && (id !== "main" || create)) return invalid();
    const result = validateContent(kind.data, content);
    if (!result.success) return NextResponse.json({ error: "Revisa los campos del formulario.", details: result.error.issues.map((issue) => issue.path.join(".") + ": " + issue.message) }, { status: 400 });
    const value = result.data;
    if (kind.data === "projects" && "diagramEdges" in value) {
      const nodes = Array.isArray(value.diagramNodes) ? value.diagramNodes.length : 0;
      if (Array.isArray(value.diagramEdges) && value.diagramEdges.some((edge: string) => edge.split("->").some((n) => Number(n.trim()) < 1 || Number(n.trim()) > nodes))) return NextResponse.json({ error: "Las conexiones deben referirse a nodos existentes." }, { status: 400 });
    }
    if (!validAssetReferences(kind.data, value)) return NextResponse.json({ error: "Archivo inexistente o tipo incompatible." }, { status: 400 });
    if ("slug" in value && value.slug !== id) return invalid();
    const existing = readContent(kind.data, id);
    if (create && existing) return NextResponse.json({ error: "El identificador ya existe." }, { status: 409 });
    if (!create && !existing) return NextResponse.json({ error: "Contenido no encontrado." }, { status: 404 });
    saveContent(kind.data, id, value, publish);
    return NextResponse.json({ success: true });
  } catch { return invalid(); }
}

export async function DELETE(request: Request, { params }: Context) {
  if (!(await authenticated())) return denied();
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  const kind = kindSchema.safeParse((await params).kind);
  const id = idSchema.safeParse(new URL(request.url).searchParams.get("id"));
  if (!kind.success || kind.data === "profile" || !id.success) return invalid();
  if (!deleteContent(kind.data, id.data)) return NextResponse.json({ error: "Contenido no encontrado." }, { status: 404 });
  return NextResponse.json({ success: true });
}