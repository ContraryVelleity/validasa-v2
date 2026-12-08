import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle01Icon,
  DeliveryTruck01Icon,
  MinusSignIcon,
  PlusSignIcon,
  Timer01Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import AnimatedContent from "@/components/animated-content/animated-content";
import PixelCard from "@/components/pixel-card/pixel-card";
import { contact, faqs } from "@/lib/site";

export function Pricing() {
  return (
    <section id="harga" className="scroll-mt-20 bg-surface/75 py-14 sm:py-20">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <AnimatedContent
            distance={18}
            duration={0.7}
            ease="power2.out"
            blur={4}
            threshold={0.15}
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint">
              Harga
            </p>
            <h2 className="mt-3 text-balance text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[2rem]">
              Satu harga, semua sudah termasuk.
            </h2>
            <p className="mt-3 max-w-[38ch] text-pretty text-[14px] leading-relaxed text-ink-soft">
              Tidak ada biaya tersembunyi. Honor chef ditanggung kami, bukan
              kamu.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-start gap-3">
                <HugeiconsIcon icon={Wallet01Icon} size={17} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden />
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  <span className="font-medium text-ink">Pengajuan pertama gratis.</span>{" "}
                  Tanpa syarat tambahan.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <HugeiconsIcon icon={DeliveryTruck01Icon} size={17} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden />
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  <span className="font-medium text-ink">Biaya kirim sampel</span> ditanggung
                  kamu. Penjemputan diatur VALIDASA di area Tangerang Selatan.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <HugeiconsIcon icon={Timer01Icon} size={17} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden />
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  <span className="font-medium text-ink">Pembayaran</span> dilakukan
                  setelah pengajuan dikonfirmasi, bukan di muka.
                </p>
              </div>
            </div>
          </AnimatedContent>

          <div className="grid gap-3 sm:grid-cols-2">
            <AnimatedContent distance={22} duration={0.75} ease="power3.out" threshold={0.1}>
              <PixelCard
                radius={16}
                // Warm mid-tones: light enough to show on the near-black panel,
                // dark enough to keep body copy legible on the paper card.
                colors={["#a8765c", "#c9873f", "#8f5a3c"]}
                glowColor="#c9a184"
                gap={5}
                pixelSize={2}
                speed={26}
                shape="square"
                origin="pointer"
                revealDuration={700}
                spotlight={0.45}
                glow={0.4}
                opacity={0.14}
                fade={0.7}
                trigger="hover"
                clickPulse
                intro
                noFocus
                className="h-full border border-line bg-canvas"
              >
                <div className="flex h-full flex-col p-6">
                  <p className="text-[12px] font-medium text-ink-soft">Pengajuan pertama</p>
                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-[2rem] font-semibold tracking-[-0.03em] text-ink">Gratis</span>
                  </p>
                  <p className="mt-1 text-[12px] text-ink-faint">Sekali per akun UMKM</p>
                  <ul className="mt-5 space-y-2.5 border-t border-line-soft pt-5">
                    {["5 penilaian chef", "Laporan FIT", "7 hari kerja"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[12.5px] text-ink-soft">
                        <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-ink-faint" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </PixelCard>
            </AnimatedContent>

            <AnimatedContent
              distance={22}
              duration={0.75}
              ease="power3.out"
              delay={0.08}
              threshold={0.1}
            >
              <PixelCard
                radius={16}
                colors={["#c9873f", "#a8765c", "#c98a52"]}
                glowColor="#d59a62"
                gap={5}
                pixelSize={2}
                speed={26}
                shape="square"
                origin="pointer"
                revealDuration={700}
                spotlight={0.5}
                glow={0.45}
                opacity={0.16}
                fade={0.7}
                trigger="hover"
                clickPulse
                intro
                noFocus
                className="h-full border border-panel bg-panel text-on-panel"
              >
                <div className="relative flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-medium text-on-panel/70">Pengajuan berikutnya</p>
                    <span className="rounded-full bg-on-panel/15 px-2 py-0.5 font-mono text-[10px] text-on-panel/80">
                      per produk
                    </span>
                  </div>
                  <p className="mt-3 flex items-baseline gap-1">
                    <span className="text-[13px] text-on-panel/60">Rp</span>
                    <span className="text-[2rem] font-semibold tracking-[-0.03em] tabular-nums">30.000</span>
                  </p>
                  <p className="mt-1 text-[12px] text-on-panel/60">Sudah termasuk honor chef</p>
                  <ul className="mt-5 space-y-2.5 border-t border-on-panel/15 pt-5">
                    {["5 penilaian chef", "Laporan FIT + saran perbaikan", "Riwayat laporan tersimpan"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[12.5px] text-on-panel/80">
                        <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-on-panel/50" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/daftar"
                    className="group mt-6 inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-on-panel px-4 text-[13px] font-medium text-panel transition-colors hover:bg-on-panel/90"
                  >
                    Ajukan sekarang
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </div>
              </PixelCard>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="container-page scroll-mt-20 py-14 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <AnimatedContent
          distance={18}
          duration={0.7}
          ease="power2.out"
          blur={4}
          threshold={0.15}
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            Pertanyaan umum
          </p>
          <h2 className="mt-3 text-balance text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[1.9rem]">
            Hal yang paling sering ditanyakan.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-soft">
            Belum terjawab?{" "}
            <a href={`mailto:${contact.email}`} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              Kirim pertanyaan
            </a>
            .
          </p>
        </AnimatedContent>

        <AnimatedContent
          distance={16}
          duration={0.6}
          ease="power2.out"
          threshold={0.1}
        >
          <div className="rule divide-y divide-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span className="text-[14px] font-medium leading-snug text-ink">{faq.q}</span>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-ink-soft transition-colors group-hover:border-ink-faint">
                    <HugeiconsIcon icon={PlusSignIcon} size={13} className="group-open:hidden" aria-hidden />
                    <HugeiconsIcon icon={MinusSignIcon} size={13} className="hidden group-open:block" aria-hidden />
                  </span>
                </summary>
                <p className="mt-2.5 max-w-[62ch] text-[13px] leading-relaxed text-ink-soft">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
