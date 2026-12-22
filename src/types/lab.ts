import type { ProjectMedia } from "@/types/project";

export interface LabEntry {
  slug: string;
  title: string;
  category: "Práctica" | "Experimento" | "Demostración";
  summary: string;
  body: string;
  demoUrl?: string;
  media: ProjectMedia[];
  english?: { title?: string; summary?: string; body?: string };
}