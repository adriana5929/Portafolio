export interface Publication {
  slug: string;
  title: string;
  summary: string;
  body: string;
  documentPath?: string;
  english?: { title?: string; summary?: string; body?: string };
}