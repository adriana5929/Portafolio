import { NextResponse } from "next/server";
import { authenticated, originAllowed } from "@/server/auth";
import { repositoryUrl, verifyRepository } from "@/server/github";
import { readLimited } from "@/server/request-body";

export async function POST(request: Request) {
  if (!(await authenticated())) return NextResponse.json({ error: "Acceso denegado." }, { status: 401 });
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  try {
    const { url } = JSON.parse((await readLimited(request, 1024)).toString("utf8"));
    if (typeof url !== "string" || !repositoryUrl(url)) return NextResponse.json({ error: "Usa una URL pública de github.com/propietario/repositorio." }, { status: 400 });
    const result = await verifyRepository(url);
    if (!result) return NextResponse.json({ error: "No se pudo confirmar el repositorio." }, { status: 400 });
    return NextResponse.json(result);
  } catch { return NextResponse.json({ error: "GitHub no está disponible o alcanzó su límite de solicitudes." }, { status: 502 }); }
}