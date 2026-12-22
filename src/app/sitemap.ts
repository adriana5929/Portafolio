import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getProjects } from "@/services/projects";
import { getPublications } from "@/services/publications";
import { getLabEntries } from "@/services/lab";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/proyectos", "/publicaciones", "/laboratorio", "/sobre-mi", "/formacion", "/habilidades", "/contacto", "/terminal",
    ...getProjects().map((p) => `/proyectos/${p.slug}`),
    ...getPublications().map((p) => `/publicaciones/${p.slug}`),
    ...getLabEntries().map((p) => `/laboratorio/${p.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}