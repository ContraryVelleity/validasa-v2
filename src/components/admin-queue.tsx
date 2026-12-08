"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { filledCount, isComplete, type AdminEntry } from "@/lib/admin";
import { statusMeta } from "@/lib/dashboard";

type Queue = "perlu-dinilai" | "menunggu-sampel" | "selesai" | "semua";

const queues: { key: Queue; label: string }[] = [
  { key: "perlu-dinilai", label: "Perlu dinilai" },
  { key: "menunggu-sampel", label: "Menunggu sampel" },
  { key: "selesai", label: "Lengkap" },
  { key: "semua", label: "Semua" },
];

function queueOf(entry: AdminEntry): Queue {
  if (isComplete(entry)) return "selesai";
  if (filledCount(entry) === 0) return "menunggu-sampel";
  return "perlu-dinilai";
}

export function AdminQueue({ entries }: { entries: AdminEntry[] }) {
  // Start on "Semua" so a submission sent moments ago is visible on arrival;
  // the counts still make the narrower queues obvious.
  const [queue, setQueue] = useState<Queue>("semua");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<Queue, number> = {
      "perlu-dinilai": 0,
      "menunggu-sampel": 0,
      selesai: 0,
      semua: entries.length,
    };
    for (const entry of entries) map[queueOf(entry)] += 1;
    return map;
  }, [entries]);

  const visible = entries
    .filter((entry) => (queue === "semua" ? true : queueOf(entry) === queue))
    .filter((entry) => {
      const term = query.trim().toLowerCase();
      if (!term) return true;
      return (
        entry.product.toLowerCase().includes(term) ||
        entry.code.toLowerCase().includes(term) ||
        entry.business.toLowerCase().includes(term) ||
        entry.area.toLowerCase().includes(term)
      );
    });

  return (
    <section className="mt-6" aria-labelledby="antrean">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Saring antrean"
          className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-0.5"
        >
          {queues.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={queue === item.key}
              onClick={() => setQueue(item.key)}
              className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium transition-colors ${
                queue === item.key
                  ? "bg-ink text-canvas"
                  : "border border-line bg-surface text-ink-soft hover:border-ink-faint hover:text-ink"
              }`}
            >
              {item.label}
              <span
                className={`tabular-nums ${queue === item.key ? "text-canvas/65" : "text-ink-faint"}`}
              >
                {counts[item.key]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <HugeiconsIcon
            icon={Search01Icon}
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari produk, kode, atau usaha"
            aria-label="Cari pengajuan"
            className="h-8 w-full rounded-full border border-line bg-surface pl-8 pr-3 text-[12.5px] text-ink placeholder:text-ink-faint/70 transition-colors focus:border-ink"
          />
        </div>
      </div>

      <h2 id="antrean" className="sr-only">
        Antrean pengajuan
      </h2>

      <div className="mt-3 overflow-hidden rounded-xl border border-line">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface">
              <HugeiconsIcon icon={Search01Icon} size={17} className="text-ink-faint" aria-hidden />
            </span>
            <p className="mt-4 text-[13.5px] font-medium text-ink">Tidak ada pengajuan di sini.</p>
            <p className="mt-1.5 max-w-[34ch] text-[12.5px] leading-relaxed text-ink-soft">
              Coba kata kunci lain atau pilih antrean berbeda.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-line bg-canvas">
            {visible.map((entry) => {
              const done = filledCount(entry);
              const complete = isComplete(entry);
              const meta = statusMeta[entry.status];

              return (
                <li key={entry.id}>
                  <Link
                    href={`/admin/penilaian/${entry.id}`}
                    className="group grid gap-3 px-4 py-4 transition-colors hover:bg-surface sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:px-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Image
                        src={entry.photo}
                        alt={`Foto ${entry.product}`}
                        width={168}
                        height={112}
                        sizes="56px"
                        className="h-11 w-14 shrink-0 rounded-lg border border-line bg-surface object-cover"
                      />

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <p className="truncate text-[13.5px] font-medium text-ink">{entry.product}</p>
                          <span className="rounded-full border border-line bg-surface px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums text-ink-faint">
                            {entry.code}
                          </span>
                          {complete ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10.5px] font-medium text-canvas">
                              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} aria-hidden />
                              Lengkap
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1.5 truncate text-[11.5px] text-ink-faint">
                          {entry.business} · {entry.area} · {entry.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="flex gap-0.5" aria-hidden>
                            {entry.slots.map((slot) => (
                              <span
                                key={slot.index}
                                className={`h-3.5 w-1.5 rounded-full ${
                                  slot.filled ? "bg-ink" : "bg-line"
                                }`}
                              />
                            ))}
                          </span>
                          <span className="text-[11.5px] tabular-nums text-ink-soft">
                            {done} dari 5
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-1 text-[10.5px] text-ink-faint">
                          <HugeiconsIcon icon={Clock01Icon} size={10} aria-hidden />
                          Target {entry.slaDue}
                        </p>
                      </div>

                      <span
                        className={`hidden shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium sm:inline ${
                          meta.tone === "done"
                            ? "bg-ink text-canvas"
                            : meta.tone === "active"
                              ? "border border-accent/35 bg-accent-soft text-accent-ink"
                              : "border border-line bg-surface text-ink-soft"
                        }`}
                      >
                        {meta.label}
                      </span>

                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={15}
                        className="shrink-0 text-ink-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                        aria-hidden
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
