import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { PrintButton } from "@/components/print-button";
import {
  ChefNotes,
  FitReport,
  PendingPanel,
  ReportScores,
  StatusTimeline,
  SubmissionMeta,
  VerdictCard,
} from "@/components/report";
import { StatusBadge } from "@/components/submission-list";
import { toSubmission } from "@/lib/dashboard";
import { findRecord } from "@/lib/records.server";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const record = await findRecord(id);

  if (!record) return { title: "Pengajuan tidak ditemukan — VALIDASA" };

  return {
    title: `${record.product} — VALIDASA`,
    description: `Pengajuan ${record.code}, ${record.category}. Status: ${record.status}.`,
  };
}

export default async function SubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await findRecord(id);

  if (!record) notFound();

  const submission = toSubmission(record);
  const published = submission.status === "hasil-terbit" && submission.report;

  return (
    <AppShell
      current="pengajuan"
      title={submission.product}
      description={`${submission.category} · diajukan ${submission.submittedAt.toLowerCase()}`}
      action={
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:border-ink-faint hover:text-ink sm:hidden"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={14} aria-hidden />
            Daftar
          </Link>
          {published ? <PrintButton /> : null}
        </div>
      }
    >
      <figure className="mt-5">
        <div
          data-print="photo"
          className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-line bg-surface"
        >
          <Image
            src={submission.photo}
            alt={`Foto ${submission.product}`}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 92vw, 1216px"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <StatusBadge status={submission.status} />
          <span className="font-mono text-[11px] tabular-nums text-ink-faint">{submission.code}</span>
          {published ? (
            <>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span className="text-[11.5px] text-ink-faint">Terbit {submission.report?.publishedAt}</span>
            </>
          ) : null}
        </figcaption>
      </figure>

      <SubmissionMeta submission={submission} />

      {published ? (
        <>
          <VerdictCard submission={submission} />
          <ReportScores submission={submission} />
          <FitReport submission={submission} />
          <ChefNotes submission={submission} />
          <StatusTimeline submission={submission} />

          <div className="mt-4 rounded-xl border border-line bg-surface px-4 py-4 sm:px-5">
            <p className="text-[12.5px] font-medium text-ink">Ingin menguji versi perbaikan?</p>
            <p className="mt-1 max-w-[58ch] text-[12.5px] leading-relaxed text-ink-soft">
              Pengajuan ulang dihitung sebagai pengajuan baru dan dikenakan Rp 30.000.
              Sertakan catatan perubahan supaya chef tahu apa yang sudah diperbaiki.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Link
                href="/pengajuan/baru"
                className="inline-flex h-8 items-center rounded-full border border-line px-3.5 text-[12px] font-medium text-ink transition-colors hover:border-ink-faint"
              >
                Ajukan ulang produk
              </Link>
              <Link
                href="/pembayaran"
                className="inline-flex h-8 items-center rounded-full px-3 text-[12px] font-medium text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                Cara bayar dengan QRIS
              </Link>
            </div>
          </div>
        </>
      ) : (
        <>
          <PendingPanel submission={submission} />
          <StatusTimeline submission={submission} />
        </>
      )}
    </AppShell>
  );
}
