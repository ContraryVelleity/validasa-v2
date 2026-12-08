import { HugeiconsIcon } from "@hugeicons/react";
import { ClipboardCheckIcon, InboxIcon, Timer01Icon } from "@hugeicons/core-free-icons";

import { filledCount, isComplete, type AdminEntry } from "@/lib/admin";

export function AdminSummary({ entries }: { entries: AdminEntry[] }) {
  const pending = entries.filter(
    (entry) => !isComplete(entry) && entry.slots.some((slot) => slot.filled),
  );
  const waiting = entries.filter(
    (entry) => !entry.slots.some((slot) => slot.filled) && !isComplete(entry),
  );
  const complete = entries.filter((entry) => isComplete(entry));

  const slotsPending = entries
    .filter((entry) => !isComplete(entry))
    .reduce((sum, entry) => sum + (5 - filledCount(entry)), 0);

  return (
    <section className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="Ringkasan antrean">
      <Stat
        label="Perlu dinilai"
        value={String(pending.length)}
        note={`${slotsPending} slot penilaian terbuka`}
        icon={Timer01Icon}
      />
      <Stat
        label="Menunggu sampel"
        value={String(waiting.length)}
        note="Belum ada penilaian masuk"
        icon={InboxIcon}
      />
      <Stat
        label="Penilaian lengkap"
        value={String(complete.length)}
        note="Lima chef sudah menilai"
        icon={ClipboardCheckIcon}
      />
    </section>
  );
}

function Stat({
  label,
  value,
  note,
  icon,
}: {
  label: string;
  value: string;
  note: string;
  icon: typeof Timer01Icon;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3.5">
      <div className="flex items-center gap-1.5">
        <HugeiconsIcon icon={icon} size={13} className="text-ink-faint" aria-hidden />
        <p className="text-[11.5px] font-medium text-ink-soft">{label}</p>
      </div>
      <p className="mt-2 text-[1.5rem] font-semibold leading-none tabular-nums tracking-[-0.03em] text-ink">
        {value}
      </p>
      <p className="mt-1.5 text-[11px] leading-relaxed text-ink-faint">{note}</p>
    </div>
  );
}
