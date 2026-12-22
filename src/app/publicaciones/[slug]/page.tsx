import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublication } from "@/services/publications";
import { PublicationDetail } from "@/features/publications/PublicationDetail";
import { getLocale } from "@/server/locale";
import { localPublication } from "@/i18n/content";
import { pageMetadata } from "@/server/seo";

type PageProps = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublication(slug);
  if (!post) return { robots: { index: false } };
  const item = localPublication(post, await getLocale());
  return pageMetadata(item.title, item.summary || item.title, `/publicaciones/${slug}`);
}
export default async function PublicationPage({ params }: PageProps) {
  const item = getPublication((await params).slug);
  if (!item) notFound();
  return <PublicationDetail publication={item} locale={await getLocale()} />;
}