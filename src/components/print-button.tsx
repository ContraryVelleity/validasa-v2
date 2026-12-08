"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { PrinterIcon } from "@hugeicons/core-free-icons";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[12.5px] font-medium text-canvas transition-colors hover:bg-ink/85"
    >
      <HugeiconsIcon icon={PrinterIcon} size={14} aria-hidden />
      Cetak laporan
    </button>
  );
}
