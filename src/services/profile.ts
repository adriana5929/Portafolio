import { publishedContent } from "@/server/database";
import type { PersonalProfile } from "@/types/profile";

export function getProfile() {
  const profile = publishedContent<PersonalProfile>("profile")[0];
  if (!profile) throw new Error("Perfil publicado no disponible");
  return profile;
}