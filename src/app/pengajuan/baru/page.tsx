import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { SubmissionForm } from "@/components/submission-form";
import { firstSubmissionFree } from "@/lib/records.server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Buat pengajuan — VALIDASA",
  description:
    "Ajukan satu produk untuk dinilai lima chef secara buta. Pengajuan pertama gratis, laporan terbit dalam 7 hari kerja.",
};

export default async function NewSubmissionPage() {
  const free = await firstSubmissionFree();

  return (
    <AppShell
      current="baru"
      title="Buat pengajuan"
      description="Satu produk, satu sampel, lima penilaian terpisah. Isi apa adanya — chef menilai produknya, bukan promosinya."
    >
      <SubmissionForm free={free} />
    </AppShell>
  );
}
