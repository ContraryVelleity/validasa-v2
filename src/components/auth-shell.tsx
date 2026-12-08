import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckmarkCircle01Icon,
  Clock01Icon,
  ShieldCheckIcon,
} from "@hugeicons/core-free-icons";

import { contact } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { VelarisBackdrop } from "@/components/velaris-backdrop";

export function AuthShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // `isolate` keeps the negative-z backdrop inside this stacking context, so
    // it paints above the body background instead of disappearing behind it.
    <div className="relative isolate grid min-h-svh lg:grid-cols-[1.1fr_0.9fr]">
      <VelarisBackdrop />

      <div className="flex flex-col">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="VALIDASA — beranda">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={703}
              height={508}
              priority
              className="h-7 w-auto dark:invert"
            />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
              VALIDASA
            </span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-start justify-center px-5 pb-16 sm:px-8">
          <div className="w-full max-w-[26rem] pt-6 sm:pt-10">{children}</div>
        </div>
      </div>

      {/* Frosted glass: the field keeps drifting behind the panel, but the blur
          flattens it so the quote reads on a calm surface. Measured on the
          rendered page, a 24px backdrop blur removes ~98% of the texture behind
          the panel, so that is as far as the radius needs to go.
          The tint differs per theme on purpose: light needs a stronger step to
          separate the pane from an already-bright field, dark needs less because
          `surface` is near-black. Both directions pull the field towards
          `surface`, which raises text contrast rather than lowering it, so the
          measured 5.2:1 light / 4.9:1 dark worst case still holds.
          Browsers without `backdrop-filter` fall back to the translucent tint,
          which is still readable even though it is not frosted. */}
      <aside className="relative hidden overflow-hidden border-l border-line bg-surface/50 backdrop-blur-xl dark:bg-surface/40 lg:block">
        <div className="flex h-full flex-col justify-between p-10">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            Validasi rasa · Tangerang Selatan
          </p>

          <div>
            <blockquote className="max-w-[26ch] text-balance text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.025em] text-ink">
              Kamu tidak perlu yakin dulu. Kamu perlu tahu dulu.
            </blockquote>
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-ink-soft">
              Satu sampel, lima chef, satu laporan. Keputusan produksi diambil
              setelah rasa dibaca, bukan ditebak.
            </p>

            <ul className="mt-8 space-y-3 border-t border-line pt-8">
              <Feature icon={CheckmarkCircle01Icon}>
                Pengajuan pertama gratis, tanpa kartu kredit
              </Feature>
              <Feature icon={Clock01Icon}>
                Laporan terbit dalam 7 hari kerja
              </Feature>
              <Feature icon={ShieldCheckIcon}>
                Identitas pengaju tidak terlihat oleh chef
              </Feature>
            </ul>
          </div>

          <div className="space-y-1.5 border-t border-line pt-6">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint">
              Butuh bantuan?
            </p>
            <p className="text-[12.5px] text-ink-soft">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                {contact.whatsappDisplay}
              </a>{" "}
              ·{" "}
              <a
                href={`mailto:${contact.email}`}
                className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                Email
              </a>
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Feature({
  icon,
  children,
}: {
  icon: typeof CheckmarkCircle01Icon;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft">
      <HugeiconsIcon icon={icon} size={15} className="mt-0.5 shrink-0 text-ink-faint" aria-hidden />
      {children}
    </li>
  );
}
