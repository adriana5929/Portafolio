import { NextRequest, NextResponse } from "next/server";
import { originAllowed, revokeSession, sessionCookie, sessionOptions } from "@/server/auth";

export async function POST(request: NextRequest) {
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  revokeSession(request.cookies.get(sessionCookie)?.value);
  const response = NextResponse.json({ success: true });
  response.cookies.set(sessionCookie, "", { ...sessionOptions(), maxAge: 0 });
  return response;
}