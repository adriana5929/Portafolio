import { publishedContent } from "@/server/database";
import type { LabEntry } from "@/types/lab";

export function getLabEntries() { return publishedContent<LabEntry>("lab"); }
export function getLabEntry(slug: string) { return getLabEntries().find((entry) => entry.slug === slug); }