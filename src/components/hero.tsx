import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle01Icon,
  Clock01Icon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import { revealDelay } from "@/lib/reveal";

const assurances = [
  { icon: UserGroupIcon, label: "5 chef, terpisah" },
  { icon: Clock01Icon, label: "7 hari kerja" },
  { icon: ShieldCheckIcon, label: "Penilaian buta" },
] as const;

export function Hero() {
  return (
    <section className="container-page pb-10 pt-14 sm:pb-14 sm:pt-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p
          data-enter
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-ink-soft"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent" />
          </span>
          Layanan validasi rasa · Tangerang Selatan
        </p>

        <h1
          data-enter
          style={revealDelay(1, 90)}
          className="mt-6 text-balance text-[2.15rem] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.4rem] lg:text-[4rem]"
        >
          Rasa yang dibaca,
          <br className="hidden sm:block" /> bukan ditebak.
        </h1>

        <p
          data-enter
          style={revealDelay(2, 90)}
          className="mt-5 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-[16.5px]"
        >
          Kirim satu sampel produk. Lima chef menilainya sendiri-sendiri tanpa
          tahu merekmu. Tujuh hari kemudian kamu punya laporan untuk memutuskan
          produksi—bukan tebakan di meja sendiri.
        </p>

        <div
          data-enter
          style={revealDelay(3, 90)}
          className="mt-8 flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center"
        >
          <Link
            href="/daftar"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[14px] font-medium text-canvas transition-colors hover:bg-ink/85"
          >
            Ajukan produk, gratis pertama
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
          <Link
            href="#laporan"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-[14px] font-medium text-ink transition-colors hover:border-ink-faint"
          >
            Lihat contoh laporan
          </Link>
        </div>

        <p
          data-enter
          style={revealDelay(4, 90)}
          className="mt-4 flex items-center gap-1.5 text-[12.5px] text-ink-faint"
        >
          <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} aria-hidden />
          Tanpa kartu kredit · Rp 30.000 untuk pengajuan berikutnya
        </p>
      </div>

      <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3">
        {assurances.map((item, i) => (
          <li
            key={item.label}
            data-enter
            style={revealDelay(i + 5, 90)}
            className="flex items-center gap-2 text-[12.5px] font-medium text-ink-soft"
          >
            <HugeiconsIcon icon={item.icon} size={15} className="text-ink-faint" aria-hidden />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
