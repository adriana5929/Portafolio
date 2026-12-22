import type { Locale } from "./locale";
import type { Project } from "@/types/project";
import type { PersonalProfile } from "@/types/profile";
import type { Publication } from "@/types/publication";
import type { LabEntry } from "@/types/lab";

export function localProject(project: Project, locale: Locale): Project {
  return locale === "en" ? { ...project, ...project.english } : project;
}
export function localProfile(profile: PersonalProfile, locale: Locale): PersonalProfile {
  if (locale !== "en") return profile;
  const about = profile.about === "Soy estudiante de Ingeniería de Sistemas. Este portafolio reúne mi perfil académico y será un espacio para compartir mis proyectos y aprendizajes."
    ? "I am a Systems Engineering student. This portfolio brings together my academic profile and provides a space to share my projects and learning."
    : profile.about;
  const timeline = profile.timeline.map((entry) => ({
    ...entry,
    englishTitle: entry.englishTitle ?? (entry.title === "Formación en Ingeniería de Sistemas" ? "Systems Engineering studies" : undefined),
    englishNote: entry.englishNote ?? (entry.note === "Fecha de inicio por definir." ? "Start date to be confirmed." : undefined),
  }));
  const education = profile.education.map((entry) => ({ ...entry, englishTitle: entry.englishTitle ?? (entry.title === "Ingeniería de Sistemas" ? "Systems Engineering" : undefined) }));
  return { ...profile, about, ...profile.english, timeline, education };
}
export function localPublication(post: Publication, locale: Locale): Publication {
  return locale === "en" ? { ...post, ...post.english } : post;
}
export function localLab(entry: LabEntry, locale: Locale): LabEntry {
  return locale === "en" ? { ...entry, ...entry.english } : entry;
}