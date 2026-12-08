import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { ScoreEntryForm } from "@/components/score-entry-form";
import { filledCount, toAdminEntry } from "@/lib/admin";
import { findRecord } from "@/lib/records.server";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const record = await findRecord(id);
  if (!record) return { title: "Pengajuan tidak ditemukan — Admin VALIDASA" };
  return {
    title: `Input penilaian ${record.code} — Admin VALIDASA`,
    description: `${record.product} dari ${record.business}.`,
  };
}

export default async function ScoreEntryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await findRecord(id);

  if (!record) notFound();

  const entry = toAdminEntry(record);
  const filled = filledCount(entry);

  return (
    <AdminShell
      current="penilaian"
      title={entry.product}
      description={`${entry.business} · ${entry.area} · ${filled} dari 5 penilaian sudah masuk.`}
    >
      <ScoreEntryForm entry={entry} />
    </AdminShell>
  );
}
