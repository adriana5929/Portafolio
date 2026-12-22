import { z } from "zod";
import type { ContentKind } from "@/server/database";

const short = z.string().trim().max(300);
const text = z.string().trim().max(30000);
const optionalText = text.optional();
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(100);
const asset = z.string().regex(/^\/api\/media\/[a-f0-9-]{36}$/);
const localAsset = z.union([asset, z.string().regex(/^\/(?!\/)[a-zA-Z0-9_./-]+$/).refine((s) => !s.includes(".."))]);
const url = z.string().url().refine((s) => /^https?:\/\//i.test(s));
const entry = z.object({
  title: short.min(1), institution: short.optional(), period: short.optional(),
  status: z.enum(["En curso", "Finalizada", "Por confirmar"]), note: optionalText,
}).strict();
const media = z.object({
  type: z.enum(["image", "video"]), src: localAsset, alt: short.min(1),
  caption: short.optional(), captionsPath: localAsset.optional(),
}).strict();
const profile = z.object({
  name: short.min(1), degree: short.min(1), university: short,
  universityConfirmed: z.boolean(), photoPath: localAsset.optional(), about: text,
  education: z.array(entry).max(100), timeline: z.array(entry).max(100),
  skills: z.array(short.min(1)).max(100), interests: z.array(short.min(1)).max(100), goals: z.array(short.min(1)).max(100),
  links: z.object({
    github: url.optional(), linkedin: url.optional(), email: z.string().email().optional(), resumePath: localAsset.optional(),
  }).strict(),
}).strict();
const project = z.object({
  slug, title: short.min(1), category: z.enum(["Académico", "Personal"]).optional(),
  featured: z.boolean(), description: optionalText, problem: optionalText, solution: optionalText,
  contribution: optionalText, technologies: z.array(short.min(1)).max(100), architecture: optionalText,
  algorithms: optionalText, timeComplexity: optionalText, spaceComplexity: optionalText,
  challenges: optionalText, learnings: optionalText, repositoryUrl: url.optional(), demoUrl: url.optional(),
  media: z.array(media).max(100),
}).strict();
const publication = z.object({
  slug, title: short.min(1), summary: short, body: text, documentPath: localAsset.optional(),
}).strict();

export const kindSchema = z.enum(["profile", "projects", "publications"]);
export const idSchema = slug;
export function validateContent(kind: ContentKind, data: unknown) {
  if (kind === "profile") return profile.safeParse(data);
  if (kind === "projects") return project.safeParse(data);
  return publication.safeParse(data);
}