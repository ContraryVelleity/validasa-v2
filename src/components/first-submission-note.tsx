import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

import { firstSubmissionFree } from "@/lib/records.server";

/**
 * Pricing note in the UMKM sidebar, read from the same record store as the
 * submission form so the two cannot disagree about whether the next submission
 * is free.
 */
export async function FirstSubmissionNote() {
  const free = await firstSubmissionFree();

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-3.5">
      <p className="text-[11.5px] font-medium text-ink">
        {free ? "Pengajuan pertama gratis" : "Pengajuan berikutnya Rp 30.000"}
      </p>
      <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
        {free
          ? "Setelahnya Rp 30.000 per produk, sudah termasuk honor chef."
          : "Honor chef sudah termasuk. Ongkir sampel ditanggung kamu."}
      </p>
      <Link
        href="/pengajuan/baru"
        className="group mt-2.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-ink"
      >
        Ajukan produk
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          size={12}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </div>
  );
}
