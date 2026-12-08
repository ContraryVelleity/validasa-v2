"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  ChefHatIcon,
  InformationCircleIcon,
  RefreshIcon,
  SendIcon,
  ShieldCheckIcon,
} from "@hugeicons/core-free-icons";
import { dimensionNames, type AdminEntry, type ChefSlot } from "@/lib/admin";
import { chefForSlot } from "@/lib/chefs";
import type { Verdict } from "@/lib/dashboard";

const scale = [1, 2, 3, 4, 5];

const scaleMeaning: Record<number, string> = {
  1: "Tidak layak",
  2: "Kurang",
  3: "Cukup",
  4: "Baik",
  5: "Sangat baik",
};

const verdictOptions: { value: Verdict; label: string; hint: string }[] = [
  { value: "Lanjut", label: "Lanjut", hint: "Siap diproduksi" },
  { value: "Sesuaikan", label: "Sesuaikan", hint: "Ada yang diperbaiki" },
  { value: "Batalkan", label: "Batalkan", hint: "Perlu konsep ulang" },
];

type Scores = Record<string, number>;

function averageOf(scores: Scores) {
  const values = dimensionNames.map((name) => scores[name] ?? 0);
  if (values.some((value) => value === 0)) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function ScoreEntryForm({ entry }: { entry: AdminEntry }) {
  const router = useRouter();
  const [slots, setSlots] = useState<ChefSlot[]>(entry.slots);
  const [activeIndex, setActiveIndex] = useState(() => {
    const firstOpen = entry.slots.find((slot) => !slot.filled);
    return firstOpen ? firstOpen.index : entry.slots[0].index;
  });

  const active = slots[activeIndex - 1];
  const activeChef = chefForSlot(active.index);
  const [scores, setScores] = useState<Scores>(active.scores ? Object.fromEntries(active.scores.map((score) => [score.name, score.value])) : {});
  const [verdict, setVerdict] = useState<Verdict | "">(active.verdict ?? "");
  const [note, setNote] = useState(active.note ?? "");
  const [suggestion, setSuggestion] = useState(active.suggestion ?? "");
  const [touched, setTouched] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [editing, setEditing] = useState(!active.filled);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState("");

  const filled = slots.filter((slot) => slot.filled).length;
  const average = useMemo(() => averageOf(scores), [scores]);

  const missing = [
    dimensionNames.some((name) => !scores[name]) ? "skor enam dimensi" : null,
    verdict ? null : "rekomendasi",
    note.trim() ? null : "catatan",
  ].filter(Boolean) as string[];

  const readOnly = !editing;

  const resetTo = (slot: ChefSlot) => {
    setScores(slot.scores ? Object.fromEntries(slot.scores.map((score) => [score.name, score.value])) : {});
    setVerdict(slot.verdict ?? "");
    setNote(slot.note ?? "");
    setSuggestion(slot.suggestion ?? "");
    setTouched(false);
    setJustSaved(false);
    setEditing(!slot.filled);
  };

  const selectSlot = (index: number) => {
    setActiveIndex(index);
    resetTo(slots[index - 1]);
  };

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    setSaveError("");

    if (missing.length > 0) {
      document.querySelector<HTMLElement>("[data-score-form]")?.scrollIntoView({ block: "start" });
      return;
    }

    const next: ChefSlot = {
      index: active.index,
      filled: true,
      scores: dimensionNames.map((name) => ({ name, value: scores[name] })),
      average: average ?? 0,
      verdict: verdict as Verdict,
      note: note.trim(),
      suggestion: suggestion.trim() || undefined,
      enteredAt: "Hari ini",
    };

    setBusy(true);

    try {
      const response = await fetch(`/api/pengajuan/${entry.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          index: next.index,
          scores: dimensionNames.map((name) => scores[name]),
          verdict: next.verdict,
          note: next.note,
          suggestion: next.suggestion ?? "",
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Penilaian belum bisa disimpan.");
      }

      setSlots((prev) => prev.map((slot, index) => (index === activeIndex - 1 ? next : slot)));
      setTouched(false);
      setJustSaved(true);
      setEditing(false);

      // The dashboard and the admin list read the same server record, so a
      // refresh here is what flips the status in the other space.
      router.refresh();
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Penilaian belum bisa disimpan. Coba lagi.",
      );
    } finally {
      setBusy(false);
    }
  };

  const complete = slots.every((slot) => slot.filled);

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="min-w-0 space-y-4">
        <section className="rounded-xl border border-line bg-surface" aria-labelledby="pilih-slot">
          <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3.5 sm:px-5">
            <div>
              <h2 id="pilih-slot" className="text-[13px] font-semibold text-ink">
                Penilaian chef
              </h2>
              <p className="mt-0.5 text-[11.5px] text-ink-faint">
                {filled} dari 5 slot terisi · satu slot per chef
              </p>
            </div>
            {complete ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10.5px] font-medium text-canvas">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} aria-hidden />
                Lengkap
              </span>
            ) : null}
          </div>

          <div role="tablist" aria-label="Slot penilaian chef" className="grid grid-cols-5 gap-1 p-2">
            {slots.map((slot) => {
              const isActive = slot.index === activeIndex;
              return (
                <button
                  key={slot.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectSlot(slot.index)}
                  className={`flex flex-col items-center gap-1 rounded-lg border px-1 py-2 transition-colors ${
                    isActive
                      ? "border-ink bg-canvas"
                      : "border-transparent hover:bg-line-soft"
                  }`}
                >
                  <span className="flex items-center gap-1 text-[10.5px] font-medium text-ink sm:text-[11.5px]">
                    <HugeiconsIcon
                      icon={ChefHatIcon}
                      size={12}
                      className={slot.filled ? "text-ink" : "text-ink-faint"}
                      aria-hidden
                    />
                    {chefForSlot(slot.index).short}
                  </span>
                  {slot.filled ? (
                    <span className="text-[10.5px] tabular-nums text-ink-soft">
                      {slot.average?.toFixed(1)} · {slot.verdict}
                    </span>
                  ) : (
                    <span className="text-[10.5px] text-ink-faint">Belum diisi</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <form onSubmit={save} data-score-form noValidate className="space-y-4">
          {justSaved ? (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3"
            >
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-ink">
                  Penilaian {activeChef.name} tersimpan.
                </p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
                  {complete
                    ? "Kelima penilaian lengkap. Laporan FIT bisa diterbitkan dari halaman ini."
                    : `Tersisa ${5 - filled} slot penilaian lagi sebelum laporan bisa terbit.`}
                </p>
              </div>
            </div>
          ) : null}

          {readOnly ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3">
              <HugeiconsIcon icon={InformationCircleIcon} size={14} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden />
              <div className="min-w-0">
                <p className="text-[12.5px] leading-relaxed text-ink-soft">
                  Slot ini sudah diisi {active.enteredAt?.toLowerCase()}. Nilai yang tersimpan
                  tidak bisa diubah diam-diam.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(true);
                    setTouched(false);
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  <HugeiconsIcon icon={RefreshIcon} size={11} aria-hidden />
                  Revisi penilaian
                </button>
              </div>
            </div>
          ) : null}

          <fieldset
            disabled={readOnly}
            className="rounded-xl border border-line bg-surface disabled:opacity-60"
          >
            <legend className="sr-only">Skor enam dimensi</legend>
            <div className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
              <p className="text-[13px] font-semibold text-ink">Skor 1–5</p>
              <p className="font-mono text-[10.5px] tabular-nums text-ink-faint">
                {average ? `rata-rata ${average.toFixed(1)}` : "belum lengkap"}
              </p>
            </div>

            <ul className="divide-y divide-line-soft">
              {dimensionNames.map((name) => (
                <li key={name} className="px-4 py-3 sm:px-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12.5px] font-medium text-ink">{name}</p>

                    <div role="radiogroup" aria-label={`Skor ${name}`} className="flex gap-1">
                      {scale.map((value) => {
                        const selected = scores[name] === value;
                        return (
                          <label
                            key={value}
                            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border text-[11.5px] font-medium tabular-nums transition-colors ${
                              selected
                                ? "border-ink bg-ink text-canvas"
                                : "border-line bg-surface text-ink-soft hover:border-ink-faint"
                            } ${readOnly ? "cursor-not-allowed" : ""}`}
                            title={scaleMeaning[value]}
                          >
                            <input
                              type="radio"
                              name={`score-${name}`}
                              value={value}
                              checked={selected}
                              onChange={() => {
                                setScores((prev) => ({ ...prev, [name]: value }));
                                setJustSaved(false);
                              }}
                              className="sr-only"
                            />
                            {value}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                  <p className="mt-1.5 text-[10.5px] text-ink-faint sm:hidden">
                    {scores[name] ? `${scores[name]} · ${scaleMeaning[scores[name]]}` : "Belum dinilai"}
                  </p>
                </li>
              ))}
            </ul>
          </fieldset>

          <fieldset disabled={readOnly} className="rounded-xl border border-line bg-surface disabled:opacity-60">
            <legend className="sr-only">Catatan dan rekomendasi</legend>
            <div className="border-b border-line px-4 py-3 sm:px-5">
              <p className="text-[13px] font-semibold text-ink">Catatan {activeChef.name}</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-faint">
                Tulis apa adanya dari lembar penilaian. Jangan menambahkan tafsiran sendiri.
              </p>
            </div>

            <div className="space-y-4 px-4 py-4 sm:px-5">
              <div>
                <label htmlFor="field-note" className="text-[13px] font-medium text-ink">
                  Catatan
                </label>
                <textarea
                  id="field-note"
                  value={note}
                  onChange={(event) => {
                    setNote(event.target.value);
                    setJustSaved(false);
                  }}
                  rows={3}
                  maxLength={400}
                  placeholder="Contoh: Sambal wangi serai, ayam agak kering di luar."
                  aria-describedby={touched && !note.trim() ? "field-note-error" : undefined}
                  aria-invalid={touched && !note.trim() ? true : undefined}
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-surface px-3 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-faint/70 transition-colors focus:border-ink ${
                    touched && !note.trim() ? "border-accent" : "border-line"
                  }`}
                />
                <div className="mt-1 flex items-start justify-between gap-3">
                  {touched && !note.trim() ? (
                    <p id="field-note-error" className="text-[12px] text-accent-ink">
                      Catatan wajib, minimal satu kalimat.
                    </p>
                  ) : (
                    <span />
                  )}
                  <span className="shrink-0 text-[11px] tabular-nums text-ink-faint">{note.length}/400</span>
                </div>
              </div>

              <div>
                <label htmlFor="field-suggestion" className="text-[13px] font-medium text-ink">
                  Saran perbaikan
                  <span className="ml-1.5 text-[11.5px] font-normal text-ink-faint">opsional</span>
                </label>
                <textarea
                  id="field-suggestion"
                  value={suggestion}
                  onChange={(event) => {
                    setSuggestion(event.target.value);
                    setJustSaved(false);
                  }}
                  rows={2}
                  maxLength={300}
                  placeholder="Contoh: Turunkan suhu goreng atau balur tepung lebih tipis."
                  className="mt-1.5 w-full resize-y rounded-lg border border-line bg-surface px-3 py-2.5 text-[14px] leading-relaxed text-ink placeholder:text-ink-faint/70 transition-colors focus:border-ink"
                />
              </div>

              <div>
                <p className="text-[13px] font-medium text-ink">Rekomendasi</p>
                <div role="radiogroup" aria-label="Rekomendasi chef" className="mt-1.5 grid gap-2 sm:grid-cols-3">
                  {verdictOptions.map((option) => {
                    const selected = verdict === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer flex-col rounded-lg border p-2.5 transition-colors ${
                          selected ? "border-ink bg-canvas" : "border-line bg-canvas hover:border-ink-faint"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="verdict"
                            value={option.value}
                            checked={selected}
                            onChange={() => {
                              setVerdict(option.value);
                              setJustSaved(false);
                            }}
                            className="h-3.5 w-3.5 accent-ink"
                          />
                          <span className="text-[12.5px] font-medium text-ink">{option.label}</span>
                        </span>
                        <span className="mt-1 pl-5 text-[11px] text-ink-faint">{option.hint}</span>
                      </label>
                    );
                  })}
                </div>
                {touched && !verdict ? (
                  <p className="mt-1.5 text-[12px] text-accent-ink">Pilih salah satu rekomendasi.</p>
                ) : null}
              </div>
            </div>
          </fieldset>

          {!readOnly ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              {saveError ? (
                <p role="alert" className="text-[12px] text-accent-ink">
                  {saveError}
                </p>
              ) : touched && missing.length > 0 ? (
                <p role="alert" className="text-[12px] text-accent-ink">
                  Belum lengkap: {missing.join(", ")}.
                </p>
              ) : (
                <p className="text-[11.5px] text-ink-faint">
                  Tersimpan sebagai penilaian {activeChef.short}.
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink px-5 text-[13px] font-medium text-canvas transition-colors hover:bg-ink/85 disabled:opacity-70"
              >
                <HugeiconsIcon icon={SendIcon} size={14} aria-hidden />
                {busy
                  ? "Menyimpan…"
                  : active.filled
                    ? "Simpan revisi"
                    : `Simpan penilaian ${activeChef.short}`}
              </button>
            </div>
          ) : null}
        </form>
      </div>

      <aside data-print="hide" className="space-y-3 lg:sticky lg:top-20">
        <div className="rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-4 py-3">
            <p className="text-[12.5px] font-semibold text-ink">Pengajuan</p>
          </div>
          <dl className="divide-y divide-line-soft px-4">
            <Row label="Kode" value={entry.code} mono />
            <Row label="Usaha" value={`${entry.business} · ${entry.area}`} />
            <Row label="Kategori" value={entry.category} />
            <Row label="Sampel" value={entry.courier} />
            <Row label="Target laporan" value={entry.slaDue} />
          </dl>
        </div>

        <div className="rounded-xl border border-line bg-surface px-4 py-3.5">
          <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink">
            <HugeiconsIcon icon={ShieldCheckIcon} size={12} className="text-ink-faint" aria-hidden />
            Aturan input
          </p>
          <ul className="mt-1.5 space-y-1 text-[11px] leading-relaxed text-ink-soft">
            <li>Salin skor apa adanya dari lembar chef.</li>
            <li>Jangan mengubah urutan atau menggabungkan dua chef.</li>
            <li>Identitas pengaju tidak dicantumkan ke chef.</li>
            <li>Laporan baru terbit setelah 5 dari 5 terisi.</li>
          </ul>
        </div>

        {complete ? (
          <div className="rounded-xl border border-ink bg-ink px-4 py-3.5 text-canvas">
            <p className="text-[12px] font-medium">Lima penilaian lengkap</p>
            <p className="mt-1 text-[11px] leading-relaxed text-canvas/70">
              Rata-rata, rekomendasi mayoritas, dan laporan FIT bisa disusun sekarang.
            </p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2">
      <dt className="shrink-0 text-[11.5px] text-ink-soft">{label}</dt>
      <dd
        className={`truncate text-right text-[11.5px] font-medium text-ink ${mono ? "font-mono tabular-nums" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}
