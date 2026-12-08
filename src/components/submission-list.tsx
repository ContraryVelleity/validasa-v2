"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowRight01Icon,
  FileEditIcon,
  Search01Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import Image from "next/image";
import { statusMeta, type Submission, type SubmissionStatus } from "@/lib/dashboard";

type FilterKey = "semua" | "proses" | "hasil" | "draf";

const filters: { key: FilterKey; label: string; statuses: SubmissionStatus[] | null }[] = [
  { key: "semua", label: "Semua", statuses: null },
  { key: "proses", label: "Dalam proses", statuses: ["dikirim", "sampel-dikirim", "dinilai"] },
  { key: "hasil", label: "Hasil terbit", statuses: ["hasil-terbit"] },
  { key: "draf", label: "Draf", statuses: ["draf"] },
];

const toneClass: Record<string, string> = {
  quiet: "border-dashed border-line text-ink-faint",
  active: "border-line bg-surface text-ink-soft",
  done: "border-ink bg-ink text-canvas",
  neutral: "border-line bg-surface text-ink-soft",
};

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  const meta = statusMeta[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-5 ${toneClass[meta.tone]}`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${
          meta.tone === "done"
            ? "bg-canvas"
            : meta.tone === "active"
              ? "bg-accent"
              : "bg-ink-faint"
        }`}
      />
      {meta.label}
    </span>
  );
}

export function ChefProgress({ done }: { done: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={`h-3 w-1 rounded-full ${index < done ? "bg-ink" : "bg-line"}`}
          />
        ))}
      </span>
      <span className="text-[11.5px] tabular-nums text-ink-soft">
        {done} dari 5 chef
      </span>
    </span>
  );
}

export function SubmissionRow({ item }: { item: Submission }) {
  const isDraft = item.status === "draf";

  return (
    <li>
      <Link
        href={isDraft ? "/pengajuan/baru" : `/pengajuan/${item.id}`}
        className="group grid gap-3 px-4 py-4 transition-colors hover:bg-surface sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src={item.photo}
            alt={`Foto ${item.product}`}
            width={168}
            height={112}
            sizes="56px"
            className="h-11 w-14 shrink-0 rounded-lg border border-line bg-surface object-cover"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <p className="truncate text-[13.5px] font-medium text-ink">{item.product}</p>
              <StatusBadge status={item.status} />
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] text-ink-faint">
              <span className="font-mono tabular-nums">{item.code}</span>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span>{item.category}</span>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span>{item.submittedAt}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          {isDraft ? (
            <span className="text-[11.5px] text-ink-faint">Lanjutkan isian</span>
          ) : (
            <ChefProgress done={item.chefsDone} />
          )}

          {item.score !== null ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2 py-0.5 text-[11.5px] font-medium tabular-nums text-ink">
              <HugeiconsIcon icon={StarIcon} size={12} className="text-accent" aria-hidden />
              {item.score.toFixed(1)}
            </span>
          ) : null}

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
}

function EmptyState({ filtered, onReset }: { filtered: boolean; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface">
        <HugeiconsIcon icon={Search01Icon} size={17} className="text-ink-faint" aria-hidden />
      </span>

      <p className="mt-4 text-[13.5px] font-medium text-ink">
        {filtered ? "Tidak ada pengajuan di tahap ini." : "Belum ada pengajuan."}
      </p>
      <p className="mt-1.5 max-w-[34ch] text-[12.5px] leading-relaxed text-ink-soft">
        {filtered
          ? "Pilih tahap lain, atau lihat semua pengajuan."
          : "Mulai dari satu produk. Pengajuan pertama gratis, setelahnya Rp 30.000."}
      </p>

      {filtered ? (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 text-[12.5px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          Lihat semua
        </button>
      ) : (
        <Link
          href="/pengajuan/baru"
          className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[12.5px] font-medium text-canvas transition-colors hover:bg-ink/85"
        >
          <HugeiconsIcon icon={Add01Icon} size={14} aria-hidden />
          Buat pengajuan
        </Link>
      )}
    </div>
  );
}

export function SubmissionList({ items }: { items: Submission[] }) {
  const [filter, setFilter] = useState<FilterKey>("semua");

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      semua: items.length,
      proses: 0,
      hasil: 0,
      draf: 0,
    };
    for (const item of items) {
      for (const entry of filters) {
        if (entry.key === "semua" || !entry.statuses) continue;
        if (entry.statuses.includes(item.status)) map[entry.key] += 1;
      }
    }
    return map;
  }, [items]);

  const active = filters.find((entry) => entry.key === filter) ?? filters[0];
  const visible = active.statuses
    ? items.filter((item) => active.statuses!.includes(item.status))
    : items;

  return (
    <section className="mt-6" aria-labelledby="daftar-pengajuan">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="daftar-pengajuan" className="text-[13px] font-semibold text-ink">
          Pengajuan
        </h2>

        <div role="group" aria-label="Saring pengajuan" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-0.5">
          {filters.map((entry) => (
            <button
              key={entry.key}
              type="button"
              aria-pressed={filter === entry.key}
              onClick={() => setFilter(entry.key)}
              className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium transition-colors ${
                filter === entry.key
                  ? "bg-ink text-canvas"
                  : "border border-line bg-surface text-ink-soft hover:border-ink-faint hover:text-ink"
              }`}
            >
              {entry.label}
              <span
                className={`tabular-nums ${filter === entry.key ? "text-canvas/65" : "text-ink-faint"}`}
              >
                {counts[entry.key]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-line bg-canvas">
        {visible.length === 0 ? (
          <EmptyState filtered={items.length > 0} onReset={() => setFilter("semua")} />
        ) : (
          <ul className="divide-y divide-line">
            {visible.map((item) => (
              <SubmissionRow key={item.id} item={item} />
            ))}
          </ul>
        )}
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-ink-faint">
        <HugeiconsIcon icon={FileEditIcon} size={13} className="mt-0.5 shrink-0" aria-hidden />
        Draf bisa diubah kapan saja. Setelah dikirim, isian dikunci karena sampel
        sudah masuk antrean penjemputan.
      </p>
    </section>
  );
}
