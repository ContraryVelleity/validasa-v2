import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { DashboardSummary } from "@/components/dashboard-summary";
import { SubmissionList } from "@/components/submission-list";
import { businessProfile, toSubmission } from "@/lib/dashboard";
import { listUmkmRecords } from "@/lib/records.server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard — VALIDASA",
  description: "Pantau progres pengajuan validasi rasa dan baca laporan yang sudah terbit.",
};

export default async function DashboardPage() {
  const records = await listUmkmRecords();
  const items = records.map(toSubmission);
  const latest = items.find((item) => item.status === "hasil-terbit") ?? null;

  return (
    <AppShell
      current="pengajuan"
      title={`Halo, ${businessProfile.owner.split(" ")[0]}.`}
      description={`Ringkasan pengajuan ${businessProfile.business}. Semua penilaian chef bersifat buta dan terpisah.`}
      action={
        <Link
          href="/pengajuan/baru"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-[12.5px] font-medium text-ink transition-colors hover:border-ink-faint"
        >
          <HugeiconsIcon icon={Add01Icon} size={14} aria-hidden />
          Buat pengajuan
        </Link>
      }
    >
      <DashboardSummary items={items} />

      {latest ? (
        <section className="mt-3" aria-labelledby="laporan-terbaru">
          <div className="relative overflow-hidden rounded-xl border border-ink bg-ink px-5 py-5 text-canvas sm:px-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p
                  id="laporan-terbaru"
                  className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-canvas/55"
                >
                  Laporan terbaru · {latest.code}
                </p>
                <p className="mt-2 truncate text-[1.05rem] font-semibold tracking-[-0.02em]">
                  {latest.product}
                </p>
                <p className="mt-1.5 max-w-[46ch] text-[12.5px] leading-relaxed text-canvas/70">
                  Lima chef menilai sampel tanpa mengetahui identitas pengaju. Baca
                  rincian per dimensi sebelum memutuskan produksi.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-3">
                <div className="text-right">
                  <p className="text-[1.6rem] font-semibold leading-none tabular-nums tracking-[-0.03em]">
                    {latest.score?.toFixed(1)}
                  </p>
                  <p className="mt-1 text-[11px] text-canvas/55">dari 5</p>
                </div>
                <Link
                  href={`/pengajuan/${latest.id}`}
                  className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-canvas px-4 text-[12.5px] font-medium text-ink transition-colors hover:bg-canvas/90"
                >
                  Baca laporan
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <SubmissionList items={items} />
    </AppShell>
  );
}
