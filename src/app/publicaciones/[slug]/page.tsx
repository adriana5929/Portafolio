import { notFound } from "next/navigation";
import { getPublication } from "@/services/publications";
import { PublicationDetail } from "@/features/publications/PublicationDetail";

export default async function PublicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getPublication((await params).slug);
  if (!item) notFound();
  return <PublicationDetail publication={item} />;
}