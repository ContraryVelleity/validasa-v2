import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";

import { Footer } from "@/components/layout";

// Visual direction: Vercel 404 (dt_nb6hwcpd) — zero-noise, monochrome,
// crisp status-code typography as the whole composition.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="container-page flex h-16 items-center">
        <Link
          href="/"
          className="text-[13px] font-semibold tracking-[-0.02em] text-ink"
        >
          VALIDASA
        </Link>
      </div>

      <div className="container-page flex flex-1 flex-col items-center justify-center py-16 text-center">
        <p
          className="select-none text-[5.5rem] font-semibold leading-none tracking-[-0.06em] tabular-nums text-ink sm:text-[9rem] lg:text-[11rem]"
          aria-hidden
        >
          404
        </p>

        <h1 className="mt-6 max-w-[22ch] text-balance text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[1.75rem]">
          Halaman ini tidak ada di dapur kami.
        </h1>

        <p className="mt-3 max-w-[42ch] text-pretty text-[13.5px] leading-relaxed text-ink-soft">
          Tautannya mungkin salah ketik, atau halamannya sudah dipindahkan.
        </p>

        <div className="mt-8 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[13.5px] font-medium text-canvas transition-colors hover:bg-ink/85"
          >
            Kembali ke beranda
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
          <Link
            href="/#laporan"
            className="inline-flex h-10 items-center justify-center rounded-full border border-line bg-surface px-5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink-faint"
          >
            Lihat contoh laporan
          </Link>
        </div>

        <div className="mt-14 w-full max-w-md border-t border-line-soft pt-5">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-faint">
            Kode status · 404 Not Found
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
