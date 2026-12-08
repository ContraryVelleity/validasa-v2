import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  CheckmarkCircle01Icon,
  Download04Icon,
  InformationCircleIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";

import { Footer, Header } from "@/components/layout";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pembayaran — VALIDASA",
  description:
    "Bayar biaya validasi Rp 30.000 per pengajuan lewat QRIS. Pengajuan pertama tetap gratis.",
};

const steps = [
  "Buka aplikasi m-banking atau e-wallet yang mendukung QRIS.",
  "Scan kode di samping, atau unduh lalu buka dari galeri.",
  "Masukkan nominal tepat Rp 30.000. Jangan dibulatkan ke atas.",
  "Simpan bukti bayar dan kirim ke WhatsApp tim beserta kode pengajuan.",
];

export default function PaymentPage() {
  return (
    <div className="min-h-svh bg-canvas">
      <Header />

      <main className="container-page">
        <div className="border-b border-line pb-8 pt-10 sm:pt-14">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden
            />
            Kembali ke beranda
          </Link>

          <p className="mt-6 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            Pembayaran
          </p>
          <h1 className="mt-2.5 max-w-[28ch] text-balance text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.15rem]">
            Bayar Rp 30.000 lewat QRIS.
          </h1>
          <p className="mt-3 max-w-[62ch] text-pretty text-[13.5px] leading-relaxed text-ink-soft sm:text-[14.5px]">
            Pengajuan pertama gratis. Untuk pengajuan berikutnya, nominalnya tetap
            Rp 30.000 per produk, sudah termasuk honor chef. Ongkir sampel dari
            usahamu ditanggung kamu.
          </p>
        </div>

        <div className="grid gap-6 py-8 sm:py-10 lg:grid-cols-[22rem_1fr] lg:gap-10">
          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:self-start">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-faint">
                QRIS
              </p>
              <p className="text-[11.5px] text-ink-faint">Nominal Rp 30.000</p>
            </div>

            {/* Modules must stay dark on white to scan, so this frame keeps its
                own light surface in both themes instead of following the page. */}
            <div className="mt-3 overflow-hidden rounded-xl border border-line bg-white p-3">
              <Image
                src="/pembayaran/qris.png"
                alt="Kode QRIS untuk pembayaran biaya validasi VALIDASA"
                width={714}
                height={714}
                priority
                className="h-auto w-full"
              />
            </div>

            <a
              href="/pembayaran/qris.png"
              download="validasa-qris.png"
              className="mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-line bg-canvas text-[12.5px] font-medium text-ink transition-colors hover:border-ink-faint"
            >
              <HugeiconsIcon icon={Download04Icon} size={14} aria-hidden />
              Unduh kode QR
            </a>
          </div>

          <div className="min-w-0">
            <div className="rounded-2xl border border-line bg-surface/75 px-5 py-5 sm:px-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <p className="text-[13px] font-semibold text-ink">Jumlah yang dibayar</p>
                <p className="text-[1.35rem] font-semibold tabular-nums tracking-[-0.02em] text-ink">
                  Rp 30.000
                </p>
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-soft">
                Satu pembayaran untuk satu produk. Menguji dua varian berarti dua
                pengajuan dan dua pembayaran.
              </p>
            </div>

            <section className="mt-4 rounded-2xl border border-line bg-surface/75 px-5 py-5 sm:px-6">
              <h2 className="text-[13px] font-semibold text-ink">Cara membayar</h2>
              <ol className="mt-3 space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line font-mono text-[10.5px] tabular-nums text-ink-soft">
                      {index + 1}
                    </span>
                    <p className="text-[12.5px] leading-relaxed text-ink-soft">{step}</p>
                  </li>
                ))}
              </ol>

              <a
                href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                  "Halo VALIDASA, saya sudah membayar biaya validasi Rp 30.000. Kode pengajuan: VLD-",
                )}`}
                className="mt-5 inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-ink px-5 text-[13px] font-medium text-canvas transition-colors hover:bg-ink/85"
              >
                <HugeiconsIcon icon={WhatsappIcon} size={15} aria-hidden />
                Kirim bukti bayar
              </a>
            </section>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3.5">
              <HugeiconsIcon
                icon={InformationCircleIcon}
                size={14}
                className="mt-0.5 shrink-0 text-ink-faint"
                aria-hidden
              />
              <p className="text-[11.5px] leading-relaxed text-ink-soft">
                Pembayaran dilakukan setelah pengajuan dikonfirmasi, bukan di muka.
                Laporan mulai diproses setelah pembayaran masuk. Nominal yang
                ditransfer harus tepat agar pengajuan bisa dicocokkan.
              </p>
            </div>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "Pengajuan pertama gratis",
                "Ongkir sampel ditanggung UMKM",
                "Tanpa biaya tersembunyi",
                "Laporan dalam 7 hari kerja",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[12px] text-ink-soft"
                >
                  <HugeiconsIcon
                    icon={CheckmarkCircle01Icon}
                    size={13}
                    className="shrink-0 text-ink-faint"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
