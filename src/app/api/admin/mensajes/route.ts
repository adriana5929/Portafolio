import { NextResponse } from "next/server";
import { authenticated, originAllowed } from "@/server/auth";
import { deleteMessage } from "@/server/messages";

export async function DELETE(request: Request) {
  if (!(await authenticated())) return NextResponse.json({ error: "Acceso denegado." }, { status: 401 });
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[a-f0-9-]{36}$/.test(id)) return NextResponse.json({ error: "Identificador inválido." }, { status: 400 });
  if (!deleteMessage(id)) return NextResponse.json({ error: "Mensaje no encontrado." }, { status: 404 });
  return NextResponse.json({ success: true });
}