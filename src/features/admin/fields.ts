import type { ContentKind } from "@/server/database";

export type FieldType = "text" | "long" | "list" | "boolean" | "category" | "asset" | "entries" | "media";
export interface Field { path: string; label: string; type: FieldType }

export const fields: Record<ContentKind, Field[]> = {
  profile: [
    { path: "name", label: "Nombre", type: "text" },
    { path: "degree", label: "Carrera", type: "text" },
    { path: "university", label: "Universidad", type: "text" },
    { path: "universityConfirmed", label: "Universidad confirmada", type: "boolean" },
    { path: "about", label: "Sobre mí", type: "long" },
    { path: "photoPath", label: "Fotografía", type: "asset" },
    { path: "education", label: "Formación", type: "entries" },
    { path: "timeline", label: "Línea de tiempo", type: "entries" },
    { path: "skills", label: "Habilidades, una por línea", type: "list" },
    { path: "interests", label: "Intereses, uno por línea", type: "list" },
    { path: "goals", label: "Objetivos, uno por línea", type: "list" },
    { path: "links.github", label: "URL de GitHub", type: "text" },
    { path: "links.linkedin", label: "URL de LinkedIn", type: "text" },
    { path: "links.email", label: "Correo público", type: "text" },
    { path: "links.resumePath", label: "Hoja de vida PDF", type: "asset" },
  ],
  projects: [
    { path: "title", label: "Nombre", type: "text" },
    { path: "slug", label: "Identificador de URL", type: "text" },
    { path: "category", label: "Categoría", type: "category" },
    { path: "featured", label: "Destacado", type: "boolean" },
    { path: "description", label: "Descripción", type: "long" },
    { path: "problem", label: "Problema", type: "long" },
    { path: "solution", label: "Solución", type: "long" },
    { path: "contribution", label: "Mi participación", type: "long" },
    { path: "technologies", label: "Tecnologías, una por línea", type: "list" },
    { path: "architecture", label: "Arquitectura", type: "long" },
    { path: "algorithms", label: "Algoritmos", type: "long" },
    { path: "timeComplexity", label: "Complejidad temporal", type: "text" },
    { path: "spaceComplexity", label: "Complejidad espacial", type: "text" },
    { path: "challenges", label: "Desafíos", type: "long" },
    { path: "learnings", label: "Aprendizajes", type: "long" },
    { path: "repositoryUrl", label: "URL del repositorio", type: "text" },
    { path: "demoUrl", label: "URL de demostración", type: "text" },
    { path: "media", label: "Galería multimedia", type: "media" },
  ],
  publications: [
    { path: "title", label: "Título", type: "text" },
    { path: "slug", label: "Identificador de URL", type: "text" },
    { path: "summary", label: "Resumen", type: "text" },
    { path: "body", label: "Contenido", type: "long" },
    { path: "documentPath", label: "Documento PDF", type: "asset" },
  ],
};