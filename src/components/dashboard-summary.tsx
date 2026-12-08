import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkBadge01Icon, Clock01Icon, SparklesIcon } from "@hugeicons/core-free-icons";

import type { Submission } from "@/lib/dashboard";

export function DashboardSummary({ items }: { items: Submission[] }) {
  const inProgress = items.filter((item) =>
    ["dikirim", "sampel-dikirim", "dinilai"].includes(item.status),
  ).length;

  const published = items.filter((item) => item.status === "hasil-terbit");

  const averageScore =
    published.length > 0
      ? published.reduce((sum, item) => sum + (item.score ?? 0), 0) / published.length
      : null;

  return (
    <section className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="Ringkasan">
      <Stat
        label="Sedang diproses"
        value={String(inProgress)}
        note="Pengajuan yang bergerak"
        icon={Clock01Icon}
      />
      <Stat
        label="Laporan terbit"
        value={String(published.length)}
        note="Siap dibaca dan diunduh"
        icon={CheckmarkBadge01Icon}
      />
      <Stat
        label="Rata-rata nilai"
        value={averageScore !== null ? averageScore.toFixed(1) : "—"}
        suffix={averageScore !== null ? "/ 5" : undefined}
        note={averageScore !== null ? "Dari laporan yang terbit" : "Belum ada laporan"}
        icon={SparklesIcon}
      />
    </section>
  );
}

function Stat({
  label,
  value,
  suffix,
  note,
  icon,
}: {
  label: string;
  value: string;
  suffix?: string;
  note: string;
  icon: typeof Clock01Icon;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3.5">
      <div className="flex items-center gap-1.5">
        <HugeiconsIcon icon={icon} size={13} className="text-ink-faint" aria-hidden />
        <p className="text-[11.5px] font-medium text-ink-soft">{label}</p>
      </div>
      <p className="mt-2 flex items-baseline gap-1 tabular-nums">
        <span className="text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-ink">
          {value}
        </span>
        {suffix ? <span className="text-[11.5px] text-ink-faint">{suffix}</span> : null}
      </p>
      <p className="mt-1.5 text-[11px] leading-relaxed text-ink-faint">{note}</p>
    </div>
  );
}
