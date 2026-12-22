import { notFound } from "next/navigation";
import { getLabEntry } from "@/services/lab";
import { getLocale } from "@/server/locale";
import { LabDetail } from "@/features/lab/LabDetail";

export default async function LabEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getLabEntry((await params).slug);
  if (!entry) notFound();
  return <LabDetail entry={entry} locale={await getLocale()} />;
}