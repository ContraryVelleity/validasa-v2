import type { Metadata } from "next";
import { AdminQueue } from "@/components/admin-queue";
import { AdminShell } from "@/components/admin-shell";
import { AdminSummary } from "@/components/admin-summary";
import { toAdminEntry } from "@/lib/admin";
import { listRecords } from "@/lib/records.server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Antrean pengajuan — Admin VALIDASA",
  description: "Daftar semua pengajuan masuk dan progres penilaian lima chef.",
};

export default async function AdminPage() {
  // Drafts never reached VALIDASA, so they stay in the UMKM space only.
  const records = await listRecords();
  const entries = records.filter((record) => record.status !== "draf").map(toAdminEntry);

  return (
    <AdminShell
      current="antrean"
      title="Antrean pengajuan"
      description="Input penilaian dari lembar chef. Laporan terbit otomatis setelah kelima penilaian masuk."
    >
      <AdminSummary entries={entries} />
      <AdminQueue entries={entries} />
    </AdminShell>
  );
}
