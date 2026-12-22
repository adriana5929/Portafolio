import type { PersonalProfile } from "@/types/profile";

// Editar aquí los datos personales. Los campos opcionales pueden omitirse.
// Guardar foto y hoja de vida en public/ y usar rutas como /perfil.jpg.
export const personalProfile: PersonalProfile = {
  name: "Adriana Milena Noscue Dagua",
  degree: "Ingeniería de Sistemas",
  university: "Universidad del Valle",
  universityConfirmed: false,
  about: "Soy estudiante de Ingeniería de Sistemas. Este portafolio reúne mi perfil académico y será un espacio para compartir mis proyectos y aprendizajes.",
  education: [
    { title: "Ingeniería de Sistemas", institution: "Universidad del Valle", status: "En curso" },
  ],
  timeline: [
    { title: "Formación en Ingeniería de Sistemas", status: "En curso", note: "Fecha de inicio por definir." },
  ],
  skills: [],
  interests: [],
  goals: [],
  links: {
    github: "https://github.com/adriana5929",
  },
};