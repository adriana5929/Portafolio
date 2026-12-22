export interface AcademicEntry {
  title: string;
  institution?: string;
  period?: string;
  status: "En curso" | "Finalizada" | "Por confirmar";
  note?: string;
  englishTitle?: string;
  englishNote?: string;
}

export interface PersonalProfile {
  name: string;
  degree: string;
  university: string;
  universityConfirmed: boolean;
  photoPath?: string;
  about: string;
  education: AcademicEntry[];
  timeline: AcademicEntry[];
  skills: string[];
  interests: string[];
  goals: string[];
  english?: { degree?: string; about?: string; skills?: string[]; interests?: string[]; goals?: string[] };
  links: { github?: string; linkedin?: string; email?: string; resumePath?: string };
}