import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ChefHatIcon,
  Factory01Icon,
  Layers01Icon,
  PlateIcon,
  RepeatIcon,
  UtensilsCrossedIcon,
  WindIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import AnimatedContent from "@/components/animated-content/animated-content";
import BorderGlow from "@/components/border-glow/border-glow";
import SpotlightCard from "@/components/spotlight-card/spotlight-card";
import { dimensions, steps } from "@/lib/site";

const dimensionIcons = {
  utensils: UtensilsCrossedIcon,
  wind: WindIcon,
  layers: Layers01Icon,
  plate: PlateIcon,
  repeat: RepeatIcon,
  factory: Factory01Icon,
} as const;

/* Hairlines between the step cells. Drawn per cell instead of with `gap-px` on
   a coloured background, because that background would sit over the card's
   spotlight and hide it. The grid runs 1 column, then 2, then 4, so the rules
   differ per cell and per breakpoint. */
const CELL_DIVIDERS = [
  "",
  "border-t sm:border-t-0 sm:border-l",
  "border-t lg:border-t-0 lg:border-l",
  "border-t sm:border-l lg:border-t-0",
];

export function SectionHead({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <AnimatedContent
      distance={18}
      duration={0.7}
      ease="power2.out"
      blur={4}
      threshold={0.15}
      className="max-w-2xl"
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[2rem]">
        {title}
      </h2>
      {lede ? (
        <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink-soft sm:text-[14.5px]">
          {lede}
        </p>
      ) : null}
    </AnimatedContent>
  );
}

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="container-page scroll-mt-20 py-14 sm:py-20">
      <SectionHead
        eyebrow="Cara kerja"
        title="Empat langkah, satu keputusan."
        lede="Kamu mengurus produk. Kami mengurus penilaiannya."
      />

      <AnimatedContent
        distance={26}
        duration={0.8}
        ease="power3.out"
        threshold={0.1}
        className="mt-10"
      >
        <SpotlightCard
          radius={16}
          spotlightColor="#a8765c"
          intensity={0.1}
          spotlightSize={420}
          softness={0.9}
          borderGlow={0.28}
          proximity={0}
          smoothing={0.35}
          flare={false}
          className="overflow-hidden rounded-2xl border border-line bg-surface"
        >
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={`border-line p-6 lg:p-7 ${CELL_DIVIDERS[i]}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium tabular-nums text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-canvas px-2 py-0.5 font-mono text-[10.5px] font-medium text-ink-soft">
                    {step.meta}
                  </span>
                </div>
                <h3 className="mt-5 text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </SpotlightCard>
      </AnimatedContent>

      <AnimatedContent
        distance={16}
        duration={0.65}
        ease="power2.out"
        delay={0.12}
        threshold={0.1}
        className="mt-3 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-canvas px-6 py-5 sm:flex-row sm:items-center"
      >
        <p className="flex items-start gap-3 text-[13.5px] leading-relaxed text-ink-soft">
          <HugeiconsIcon
            icon={ChefHatIcon}
            size={18}
            className="mt-0.5 shrink-0 text-ink-faint"
            aria-hidden
          />
          <span>
            <span className="font-medium text-ink">Lima chef tetap</span> menilai
            setiap sampel secara buta dan terpisah. Tidak ada chef yang melihat
            penilaian chef lain sebelum laporan terbit.
          </span>
        </p>
        <Link
          href="/daftar"
          className="group inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-medium text-ink"
        >
          Mulai pengajuan
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </AnimatedContent>
    </section>
  );
}

export function Dimensions() {
  return (
    <section id="dimensi" className="scroll-mt-20 bg-surface/75 py-14 sm:py-20">
      <div className="container-page">
        <SectionHead
          eyebrow="Enam dimensi"
          title="Dinilai dari hal yang bisa diperbaiki."
          lede="Setiap chef memberi skor 1–5 per dimensi, plus catatan dan saran konkret. Rata-rata saja tidak cukup untuk tahu harus berbuat apa."
        />

        <AnimatedContent
          distance={18}
          duration={0.6}
          ease="power2.out"
          threshold={0.1}
          className="mt-10 max-w-3xl"
        >
          <dl>
            {dimensions.map((dimension) => (
              <div
                key={dimension.name}
                className="flex items-start gap-4 border-t border-line py-5"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink-soft">
                  <HugeiconsIcon
                    icon={dimensionIcons[dimension.icon]}
                    size={16}
                    aria-hidden
                  />
                </span>
                <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                    {dimension.name}
                  </dt>
                  <dd className="text-[13px] leading-relaxed text-ink-soft">
                    {dimension.body}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </AnimatedContent>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-page py-14 sm:py-20">
      <AnimatedContent distance={30} duration={0.9} ease="power3.out" threshold={0.2}>
        {/* The panel is dark in both themes, so one warm edge light is right in
            both. BorderGlow only lights up near the pointer; at rest it is the
            same flat panel as before. */}
        <BorderGlow
          borderRadius={24}
          backgroundColor="var(--color-panel)"
          glowColor="22 78 60"
          glowIntensity={0.85}
          glowRadius={26}
          edgeSensitivity={24}
          coneSpread={30}
          fillOpacity={0.2}
          colors={["#eaa075", "#a75430", "#ffd0a8"]}
        >
          <div className="relative px-6 py-12 text-on-panel sm:px-12 sm:py-16">
            <div className="relative max-w-xl">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-on-panel/55">
                Mulai dari satu sampel
              </p>
              <h2 className="mt-3 text-balance text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.15rem]">
                Jangan produksi seribu bungkus sebelum satu sendok dicicip orang lain.
              </h2>
              <p className="mt-4 max-w-[48ch] text-pretty text-[13.5px] leading-relaxed text-on-panel/70 sm:text-[14.5px]">
                Pengajuan pertama gratis. Setelahnya Rp 30.000 per pengajuan, sudah
                termasuk honor chef.
              </p>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/daftar"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-on-panel px-6 text-[14px] font-medium text-panel transition-colors hover:bg-on-panel/90"
                >
                  Buat akun UMKM
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
                <Link
                  href="#harga"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-on-panel/25 px-6 text-[14px] font-medium text-on-panel transition-colors hover:border-on-panel/50"
                >
                  Lihat rincian harga
                </Link>
              </div>
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-on-panel/10"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -right-10 h-80 w-80 rounded-full border border-on-panel/10"
            />
          </div>
        </BorderGlow>
      </AnimatedContent>
    </section>
  );
}
