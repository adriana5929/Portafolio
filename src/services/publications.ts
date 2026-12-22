import { publishedContent } from "@/server/database";
import type { Publication } from "@/types/publication";

export function getPublications() { return publishedContent<Publication>("publications"); }
export function getPublication(slug: string) { return getPublications().find((item) => item.slug === slug); }