import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  ChefHatIcon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Package01Icon,
  TruckDeliveryIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import { statusMeta, statusOrder, type Submission } from "@/lib/dashboard";

export function ReportScores({ submission }: { submission: Submission }) {
  const report = submission.report;
  if (!report) return null;

  return (
    <section className="mt-4 rounded-xl border border-line bg-surface" aria-labelledby="skor-dimensi">
      <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3.5 sm:px-5">
        <h2 id="skor-dimensi" className="text-[13px] font-semibold text-ink">
          Skor per dimensi
        </h2>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint">Skala 1–5</p>
      </div>

      <ul className="divide-y divide-line-soft">
        {report.scores.map((score) => {
          const percent = (score.value / 5) * 100;
          const lowest = score.value === Math.min(...report.scores.map((entry) => entry.value));

          return (
            <li key={score.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 sm:grid-cols-[9.5rem_1fr_2.5rem] sm:px-5">
              <p className="text-[12.5px] font-medium text-ink">{score.name}</p>

              <div className="order-3 col-span-2 h-1 w-full overflow-hidden rounded-full bg-line-soft sm:order-none sm:col-span-1">
                <div
                  className={`h-full rounded-full ${lowest ? "bg-accent" : "bg-ink"}`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              <p className="text-right text-[13px] font-semibold tabular-nums text-ink sm:order-none">
                {score.value.toFixed(1)}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3.5 sm:px-5">
        <p className="text-[12.5px] font-medium text-ink">Rata-rata</p>
        <p className="text-[15px] font-semibold tabular-nums text-ink">
          {report.average.toFixed(1)}
          <span className="ml-1 text-[11.5px] font-normal text-ink-faint">/ 5</span>
        </p>
      </div>
    </section>
  );
}

export function VerdictCard({ submission }: { submission: Submission }) {
  const report = submission.report;
  if (!report) return null;

  const summary: Record<string, { title: string; body: string; className: string }> = {
    Lanjut: {
      title: "Lanjut produksi",
      body: "Mayoritas chef menilai produk siap diproduksi dengan resep dan takaran yang sekarang.",
      className: "border-ink bg-ink text-canvas",
    },
    Sesuaikan: {
      title: "Sesuaikan dulu",
      body: "Ada perbaikan spesifik yang perlu dicoba sebelum produk diproduksi rutin.",
      className: "border-accent/35 bg-accent-soft text-accent-ink",
    },
    Batalkan: {
      title: "Batalkan konsep ini",
      body: "Masalahnya mendasar. Resep atau konsep produk perlu diulang, bukan sekadar diperbaiki.",
      className: "border-line bg-surface text-ink",
    },
  };

  const look = summary[report.verdict];
  const { lanjut, sesuaikan, batalkan } = report.verdictCount;

  return (
    <section className="mt-4" aria-labelledby="rekomendasi">
      <div className={`rounded-xl border px-4 py-4 sm:px-5 ${look.className}`}>
        <p
          id="rekomendasi"
          className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] opacity-60"
        >
          Rekomendasi mayoritas
        </p>
        <p className="mt-2 text-[1.05rem] font-semibold tracking-[-0.02em]">{look.title}</p>
        <p className="mt-1.5 max-w-[54ch] text-[12.5px] leading-relaxed opacity-75">{look.body}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-current/15 pt-3.5">
          {[
            { label: "Lanjut", value: lanjut },
            { label: "Sesuaikan", value: sesuaikan },
            { label: "Batalkan", value: batalkan },
          ].map((entry) => (
            <div key={entry.label}>
              <p className="text-[15px] font-semibold leading-none tabular-nums">{entry.value}</p>
              <p className="mt-1 text-[10.5px] uppercase tracking-[0.08em] opacity-60">{entry.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[10.5px] opacity-55">Jumlah chef · dari 5 penilaian</p>
      </div>
    </section>
  );
}

export function FitReport({ submission }: { submission: Submission }) {
  const report = submission.report;
  if (!report) return null;

  return (
    <section className="mt-4 rounded-xl border border-line bg-canvas" aria-labelledby="laporan-fit">
      <div className="border-b border-line px-4 py-3.5 sm:px-5">
        <h2 id="laporan-fit" className="text-[13px] font-semibold text-ink">
          Temuan, interpretasi, tindakan
        </h2>
        <p className="mt-0.5 text-[11.5px] text-ink-faint">
          Disusun dari catatan kelima chef, bukan satu penilaian.
        </p>
      </div>

      <ol className="divide-y divide-line-soft">
        {report.fit.map((entry, index) => (
          <li key={entry.label} className="px-4 py-4 sm:px-5">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[10.5px] tabular-nums text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink">
                {entry.label}
              </p>
            </div>
            <p className="mt-2 max-w-[68ch] text-[13px] leading-relaxed text-ink-soft">{entry.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ChefNotes({ submission }: { submission: Submission }) {
  const report = submission.report;
  if (!report) return null;

  return (
    <section className="mt-4" aria-labelledby="catatan-chef">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="catatan-chef" className="text-[13px] font-semibold text-ink">
          Catatan chef
        </h2>
        <p className="text-[11.5px] text-ink-faint">Tanpa atribusi, tanpa diskusi</p>
      </div>

      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {report.notes.map((note) => (
          <li key={note.dimension} className="rounded-xl border border-line bg-surface px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11.5px] font-medium text-ink">{note.dimension}</p>
              <p className="inline-flex items-center gap-1 text-[10.5px] text-ink-faint">
                <HugeiconsIcon icon={ChefHatIcon} size={11} aria-hidden />
                {note.chefs} chef
              </p>
            </div>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{note.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StatusTimeline({ submission }: { submission: Submission }) {
  const index = statusOrder.indexOf(submission.status);

  return (
    <section className="mt-4 rounded-xl border border-line bg-surface px-4 py-4 sm:px-5" aria-labelledby="riwayat">
      <h2 id="riwayat" className="text-[13px] font-semibold text-ink">
        Tahapan pengajuan
      </h2>

      <ol className="mt-3.5 space-y-0">
        {statusOrder.map((status, position) => {
          const meta = statusMeta[status];
          const done = position < index && submission.status !== "draf";
          const active = position === index;
          const last = position === statusOrder.length - 1;

          return (
            <li key={status} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    done
                      ? "border-ink bg-ink text-canvas"
                      : active
                        ? "border-ink bg-canvas"
                        : "border-line bg-canvas"
                  }`}
                >
                  {done ? (
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} aria-hidden />
                  ) : active ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  ) : null}
                </span>
                {last ? null : (
                  <span className={`w-px flex-1 ${done ? "bg-ink/25" : "bg-line"}`} aria-hidden />
                )}
              </div>

              <div className={last ? "pb-0" : "pb-4"}>
                <p
                  className={`text-[12.5px] leading-none ${
                    active
                      ? "font-semibold text-ink"
                      : done
                        ? "font-medium text-ink-soft"
                        : "text-ink-faint"
                  }`}
                >
                  {meta.label}
                  {active ? (
                    <span className="ml-2 rounded-full bg-accent-soft px-1.5 py-0.5 text-[10px] font-medium text-accent-ink">
                      sekarang
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-ink-faint">{meta.hint}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function SubmissionMeta({ submission }: { submission: Submission }) {
  const rows = [
    { label: "Kode", value: submission.code, icon: Package01Icon },
    { label: "Kategori", value: submission.category, icon: ChefHatIcon },
    { label: "Diajukan", value: submission.submittedAt, icon: Calendar03Icon },
    { label: "Pengiriman", value: submission.courier, icon: TruckDeliveryIcon },
  ];

  return (
    <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
      {rows.map((row) => (
        <div key={row.label} className="bg-surface px-3.5 py-3">
          <dt className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.08em] text-ink-faint">
            <HugeiconsIcon icon={row.icon} size={11} aria-hidden />
            {row.label}
          </dt>
          <dd className="mt-1 truncate text-[12.5px] font-medium text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PendingPanel({ submission }: { submission: Submission }) {
  if (submission.status === "hasil-terbit") return null;

  const isDraft = submission.status === "draf";

  return (
    <section className="mt-4 rounded-xl border border-dashed border-line bg-surface px-4 py-5 sm:px-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-canvas">
          <HugeiconsIcon
            icon={isDraft ? InformationCircleIcon : ChefHatIcon}
            size={15}
            className="text-ink-faint"
            aria-hidden
          />
        </span>

        <div className="min-w-0">
          <p className="text-[13px] font-medium text-ink">
            {isDraft
              ? "Pengajuan ini belum dikirim."
              : submission.status === "dinilai"
                ? `Menunggu ${5 - submission.chefsDone} penilaian lagi.`
                : "Laporan belum terbit."}
          </p>
          <p className="mt-1 max-w-[56ch] text-[12.5px] leading-relaxed text-ink-soft">
            {isDraft
              ? "Lengkapi data produk dan pilih cara kirim sampel. Isian bisa diubah sampai kamu menekan kirim."
              : submission.status === "dinilai"
                ? "Chef menilai sendiri-sendiri, jadi hitungannya bergerak per orang, bukan per kelompok. Laporan terbit tujuh hari kerja setelah penilaian kelima masuk."
                : "Laporan disusun setelah kelima chef selesai menilai. Progres per chef terlihat di daftar pengajuan."}
          </p>

          {isDraft ? (
            <Link
              href="/pengajuan/baru"
              className="mt-3 inline-flex h-8 items-center rounded-full bg-ink px-3.5 text-[12px] font-medium text-canvas transition-colors hover:bg-ink/85"
            >
              Lanjutkan isian
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
