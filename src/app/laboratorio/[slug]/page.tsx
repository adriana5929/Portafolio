import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLabEntry } from "@/services/lab";
import { getLocale } from "@/server/locale";
import { LabDetail } from "@/features/lab/LabDetail";
import { localLab } from "@/i18n/content";
import { pageMetadata } from "@/server/seo";

type PageProps = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLabEntry(slug);
  if (!entry) return { robots: { index: false } };
  const item = localLab(entry, await getLocale());
  return pageMetadata(item.title, item.summary || item.title, `/laboratorio/${slug}`);
}
export default async function LabEntryPage({ params }: PageProps) {
  const entry = getLabEntry((await params).slug);
  if (!entry) notFound();
  return <LabDetail entry={entry} locale={await getLocale()} />;
}