"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, ChefHatIcon } from "@hugeicons/core-free-icons";

import type { Chef } from "@/lib/chefs";

/**
 * Background sheet for one chef. Opened by resting on a card, so it reads as
 * "who is this person" rather than a click-through detail page: photo, record,
 * and what they weigh when scoring.
 */
export function ChefDetail({
  chef,
  src,
  onClose,
}: {
  chef: Chef;
  src: string;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = [...panel.querySelectorAll<HTMLElement>("button, [href]")].filter(
        (el) => !el.hasAttribute("disabled"),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus();
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      data-chef-sheet=""
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[2px] animate-[veil-in_160ms_ease-out] sm:items-center sm:p-6"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chef-detail-title"
        className="relative flex max-h-[92svh] w-full max-w-[46rem] flex-col overflow-y-auto rounded-t-2xl border border-line bg-canvas shadow-[0_-18px_60px_-24px_rgba(20,14,8,0.45)] animate-[sheet-in_240ms_cubic-bezier(0.16,1,0.3,1)] sm:max-h-[86svh] sm:rounded-2xl sm:shadow-[0_28px_80px_-32px_rgba(20,14,8,0.5)]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup latar belakang chef"
          className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-canvas/90 text-ink-soft backdrop-blur transition-colors hover:border-ink-faint hover:text-ink"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={15} aria-hidden />
        </button>

        <div className="grid gap-0 sm:grid-cols-[13.5rem_1fr]">
          <div className="relative h-40 overflow-hidden border-b border-line bg-accent-soft sm:h-full sm:border-b-0 sm:border-r">
            <Image
              src={src}
              alt={`Foto ${chef.name}`}
              width={1600}
              height={1600}
              sizes="(min-width: 640px) 216px, 100vw"
              /* The sheet only exists after a hold, so the photo must be there on
                 the first frame; lazy loading would show an empty frame. */
              loading="eager"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="min-w-0 px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint">
              Panel penilai VALIDASA
            </p>
            <h2
              id="chef-detail-title"
              className="mt-2 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.5rem]"
            >
              {chef.name}
            </h2>
            <p className="mt-1 text-[12.5px] text-ink-soft">
              {chef.age} tahun · {chef.specialty}
            </p>

            <p className="mt-3.5 max-w-[52ch] text-pretty text-[13px] leading-relaxed text-ink-soft">
              {chef.bio}
            </p>

            <dl className="mt-4 divide-y divide-line-soft border-y border-line-soft">
              {chef.credentials.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-0.5 py-2.5 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-3"
                >
                  <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                    {item.label}
                  </dt>
                  <dd className="text-[12.5px] leading-relaxed text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                <HugeiconsIcon icon={ChefHatIcon} size={12} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-ink">Yang paling ia timbang</p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-ink-soft">{chef.focus}</p>
              </div>
            </div>

            <p className="mt-3.5 text-[11px] leading-relaxed text-ink-faint">
              Bagian dari panel lima chef. Profil terbuka, tetapi skor dan catatan di
              laporan tetap tanpa nama.
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
