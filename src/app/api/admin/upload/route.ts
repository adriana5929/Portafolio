import { readLimited } from "@/server/request-body";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { authenticated, originAllowed } from "@/server/auth";
import { database } from "@/server/database";
import { optimizeImage } from "@/server/image-processing";

const maxSize = 8 * 1024 * 1024;
function detect(bytes: Buffer) {
  if (bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return "image/png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (bytes.toString("ascii", 0, 5) === "%PDF-") return "application/pdf";
  if (bytes.toString("ascii", 4, 8) === "ftyp" && ["isom","iso2","mp41","mp42","avc1","M4V "].includes(bytes.toString("ascii", 8, 12))) return "video/mp4";
  return null;
}

export async function POST(request: Request) {
  if (!(await authenticated())) return NextResponse.json({ error: "Acceso denegado." }, { status: 401 });
  if (!originAllowed(request)) return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > maxSize + 65536) return NextResponse.json({ error: "Archivo demasiado grande." }, { status: 413 });
  try {
    const body = await readLimited(request, maxSize + 65536);
    const form = await new Response(new Uint8Array(body), { headers: { "Content-Type": request.headers.get("content-type") ?? "" } }).formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0 || file.size > maxSize) return NextResponse.json({ error: "Archivo inválido o superior a 8 MB." }, { status: 400 });
    let bytes = Buffer.from(await file.arrayBuffer());
    let mime = detect(bytes);
    if (!mime && file.type === "text/vtt" && bytes.toString("utf8", 0, 7) === "WEBVTT") mime = "text/vtt";
    if (!mime || mime !== file.type) return NextResponse.json({ error: "Solo se admiten PNG, JPEG, WebP, PDF, MP4 y VTT válidos." }, { status: 400 });
    if (mime.startsWith("image/")) {
      bytes = await optimizeImage(bytes);
      mime = "image/webp";
    }
    const id = randomUUID();
    database().prepare("INSERT INTO assets (id,mime,name,bytes) VALUES (?,?,?,?)").run(id, mime, file.name.slice(0, 200), bytes);
    return NextResponse.json({ path: `/api/media/${id}`, mime });
  } catch { return NextResponse.json({ error: "No se pudo procesar el archivo." }, { status: 400 }); }
}