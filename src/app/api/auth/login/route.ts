import { readLimited } from "@/server/request-body";
import { NextResponse } from "next/server";
import { authConfigured, createSession, loginAttemptAllowed, originAllowed, sessionCookie, sessionOptions, verifyPassword } from "@/server/auth";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  if (!authConfigured()) return NextResponse.json({ error: "Acceso sin configurar." }, { status: 503 });
  if (!loginAttemptAllowed()) return NextResponse.json({ error: "Demasiados intentos. Espera 15 minutos." }, { status: 429 });
  try {
    const raw = (await readLimited(request, 1024)).toString("utf8");
    if (raw.length > 1024) return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
    const { password } = JSON.parse(raw);
    if (typeof password !== "string" || !(await verifyPassword(password))) {
      return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });
    }
    const response = NextResponse.json({ success: true });
    response.cookies.set(sessionCookie, createSession(), sessionOptions());
    return response;
  } catch { return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 }); }
}