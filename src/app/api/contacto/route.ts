import { NextResponse } from "next/server";
import { originAllowed } from "@/server/auth";
import { readLimited } from "@/server/request-body";
import { messageSchema, storeMessage } from "@/server/messages";

export async function POST(request: Request) {
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  try {
    const raw = await readLimited(request, 8192);
    const parsed = messageSchema.safeParse(JSON.parse(raw.toString("utf8")));
    if (!parsed.success) return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
    if (!storeMessage(parsed.data)) return NextResponse.json({ error: "Demasiados mensajes. Intenta más tarde." }, { status: 429 });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "No se pudo guardar el mensaje." }, { status: 400 }); }
}