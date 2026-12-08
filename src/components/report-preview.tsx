import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle01Icon,
  CancelCircleIcon,
  Note01Icon,
  Refresh01Icon,
} from "@hugeicons/core-free-icons";
import { sampleReport } from "@/lib/site";
import AnimatedContent from "@/components/animated-content/animated-content";
import SpotlightCard from "@/components/spotlight-card/spotlight-card";

const verdictStyles = {
  Lanjut: "border-ink/15 bg-ink text-canvas",
  Sesuaikan: "border-accent/30 bg-accent-soft text-accent-ink",
  Batalkan: "border-line bg-canvas text-ink-soft",
} as const;

const scoreWidth = (value: number) => `${(value / 5) * 100}%`;

export function ReportPreview() {
  const { product, category, scores, average, verdict, verdictCount, fit } =
    sampleReport;

  return (
    <section id="laporan" className="scroll-mt-20 py-14 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <AnimatedContent
            distance={18}
            duration={0.7}
            ease="power2.out"
            blur={4}
            threshold={0.15}
            className="max-w-xl"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint">
              Contoh laporan
            </p>
            <h2 className="mt-3 text-balance text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[2rem]">
              Bukan skor telanjang. Ada temuan, tafsir, dan langkah.
            </h2>
            <p className="mt-3 text-pretty text-[14px] leading-relaxed text-ink-soft sm:text-[14.5px]">
              Satu produk sambal, lima penilaian terpisah, satu keputusan yang
              bisa dipertanggungjawabkan.
            </p>
          </AnimatedContent>
          <AnimatedContent
            distance={14}
            direction="horizontal"
            duration={0.6}
            ease="power2.out"
            delay={0.1}
            once={false}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Contoh laporan
          </AnimatedContent>
        </div>

        <AnimatedContent
          distance={24}
          duration={0.85}
          ease="power3.out"
          delay={0.08}
          threshold={0.1}
          className="mt-8"
        >
          <SpotlightCard
            radius={16}
            spotlightColor="#a8765c"
            intensity={0.1}
            spotlightSize={320}
            softness={0.85}
            borderGlow={0.35}
            proximity={0}
            smoothing={0.35}
            flare={false}
            className="border border-line bg-surface"
          >
            <div className="flex flex-col gap-3 border-b border-line-soft px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                  Laporan validasi
                </p>
                <p className="mt-1 text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
                  {product}
                </p>
              </div>
              <p className="font-mono text-[11px] text-ink-faint">
                {category} · 5 dari 5 penilaian
              </p>
            </div>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="px-5 py-6 sm:px-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                      Rata-rata keseluruhan
                    </p>
                    <p className="mt-1 flex items-baseline gap-1">
                      <span className="text-[2.6rem] font-semibold leading-none tracking-[-0.04em] tabular-nums text-ink">
                        {average.toFixed(1)}
                      </span>
                      <span className="font-mono text-[12px] text-ink-faint">/ 5.0</span>
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-[12px] font-semibold ${verdictStyles[verdict]}`}
                  >
                    {verdict}
                  </span>
                </div>

                <dl className="mt-6 space-y-3.5">
                  {scores.map((score) => (
                    <div key={score.name} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5">
                      <dt className="text-[12.5px] text-ink-soft">{score.name}</dt>
                      <dd className="font-mono text-[12px] tabular-nums text-ink">
                        {score.value.toFixed(1)}
                      </dd>
                      <div
                        className="col-span-2 h-[3px] w-full overflow-hidden rounded-full bg-line-soft"
                        role="presentation"
                      >
                        <div
                          className="h-full rounded-full bg-ink"
                          style={{ width: scoreWidth(score.value) }}
                        />
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-line-soft px-5 py-6 sm:px-6 lg:border-l lg:border-t-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
                  Rekomendasi lima chef
                </p>

                <ul className="mt-3 space-y-1.5">
                  <VerdictRow
                    icon={CheckmarkCircle01Icon}
                    label="Lanjut"
                    count={verdictCount.lanjut}
                    tone="muted"
                  />
                  <VerdictRow
                    icon={Refresh01Icon}
                    label="Sesuaikan"
                    count={verdictCount.sesuaikan}
                    tone="accent"
                  />
                  <VerdictRow
                    icon={CancelCircleIcon}
                    label="Batalkan"
                    count={verdictCount.batalkan}
                    tone="muted"
                  />
                </ul>

                <div className="mt-5 flex items-center gap-2 rounded-lg bg-canvas px-3 py-2 text-[11.5px] text-ink-soft">
                  <HugeiconsIcon icon={Note01Icon} size={14} className="shrink-0" aria-hidden />
                  Suara mayoritas: <span className="font-medium text-ink">Sesuaikan</span>
                </div>
              </div>
            </div>

            <div className="grid border-t border-line-soft sm:grid-cols-3">
              {fit.map((block, i) => (
                <div
                  key={block.label}
                  className={`px-5 py-5 sm:px-6 ${
                    i > 0 ? "border-t border-line-soft sm:border-l sm:border-t-0" : ""
                  }`}
                >
                  <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-accent-ink">
                    {block.label}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                    {block.body}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </AnimatedContent>

        <p className="mt-3 text-[12px] text-ink-faint">
          Skor dan catatan tidak diberi nama. Laporan hanya memuat isi penilaian
          dan rekomendasi, bukan siapa yang menilai apa.
        </p>
      </div>
    </section>
  );
}

function VerdictRow({
  icon,
  label,
  count,
  tone,
}: {
  icon: typeof CheckmarkCircle01Icon;
  label: string;
  count: number;
  tone: "accent" | "muted";
}) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-[12.5px] text-ink-soft">
        <HugeiconsIcon
          icon={icon}
          size={15}
          className={tone === "accent" ? "text-accent" : "text-ink-faint"}
          aria-hidden
        />
        {label}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="flex gap-1" aria-hidden>
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className={`h-1.5 w-4 rounded-full ${
                dot < count
                  ? tone === "accent"
                    ? "bg-accent"
                    : "bg-ink/75"
                  : "bg-line"
              }`}
            />
          ))}
        </span>
        <span className="w-8 text-right font-mono text-[11.5px] tabular-nums text-ink">
          {count}/5
        </span>
      </span>
    </li>
  );
}
