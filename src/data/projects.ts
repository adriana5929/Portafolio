import type { Project } from "@/types/project";

// Completar con información verificada. Guardar medios en public/proyectos/.
// Las rutas locales usan /proyectos/archivo.ext. Cambiar featured para destacar proyectos.
const emptyProject = { technologies: [], media: [], featured: false };

export const projects: Project[] = [
  { ...emptyProject, slug: "solieduc", title: "SoliEduc - Sistema de Gestión y Soporte Universitario", featured: true },
  { ...emptyProject, slug: "pruebas-de-estres", title: "Aplicación de pruebas de estrés" },
  { ...emptyProject, slug: "gestion-bases-de-datos-flask", title: "Sistema de gestión de bases de datos con Flask" },
  { ...emptyProject, slug: "asignacion-aulas-scala", title: "Asignación de aulas con Scala" },
  { ...emptyProject, slug: "laboratorio-linux", title: "Laboratorio de sistemas operativos Linux" },
];