import { NextResponse } from "next/server";
import { authenticated } from "@/server/auth";
import { database, isPublishedAsset } from "@/server/database";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}$/.test(id)) return new NextResponse(null, { status: 404 });
  if (!isPublishedAsset(`/api/media/${id}`) && !(await authenticated())) return new NextResponse(null, { status: 404 });
  const row = database().prepare("SELECT mime, bytes FROM assets WHERE id=?").get(id) as { mime: string; bytes: Uint8Array } | undefined;
  if (!row) return new NextResponse(null, { status: 404 });
  return new NextResponse(new Uint8Array(row.bytes), { headers: {
    "Content-Type": row.mime, "X-Content-Type-Options": "nosniff",
    "Cache-Control": "private, no-store", "Content-Security-Policy": "sandbox",
  } });
}