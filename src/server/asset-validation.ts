import { database, type ContentKind } from "@/server/database";
import type { Project } from "@/types/project";
import type { PersonalProfile } from "@/types/profile";
import type { Publication } from "@/types/publication";
import type { LabEntry } from "@/types/lab";

export function validAssetReferences(kind: ContentKind, value: unknown) {
  const references: { path?: string; allowed: string[] }[] = [];
  const images = ["image/png", "image/jpeg", "image/webp"];
  if (kind === "profile") {
    const profile = value as PersonalProfile;
    references.push({ path: profile.photoPath, allowed: images }, { path: profile.links.resumePath, allowed: ["application/pdf"] });
  } else if (kind === "projects") {
    const project = value as Project;
    for (const item of project.media) {
      references.push({ path: item.src, allowed: item.type === "image" ? images : ["video/mp4"] });
    }
  } else if (kind === "lab") {
    for (const item of (value as LabEntry).media) references.push({ path: item.src, allowed: item.type === "image" ? images : ["video/mp4"] });
  } else {
    references.push({ path: (value as Publication).documentPath, allowed: ["application/pdf"] });
  }
  return references.every(({ path, allowed }) => {
    if (!path) return true;
    if (!path.startsWith("/api/")) return !path.startsWith("//");
    const match = /^\/api\/media\/([a-f0-9-]{36})$/.exec(path);
    if (!match) return false;
    const row = database().prepare("SELECT mime FROM assets WHERE id=?").get(match[1]) as { mime: string } | undefined;
    return Boolean(row && allowed.includes(row.mime));
  });
}