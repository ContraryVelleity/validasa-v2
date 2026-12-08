import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Menu01Icon,
  WhatsappIcon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { contact, navLinks } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="VALIDASA — beranda"
    >
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={703}
        height={508}
        priority
        className="h-7 w-auto sm:h-8 dark:invert"
      />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
          VALIDASA
        </span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ink-faint">
          Tangerang Selatan
        </span>
      </span>
    </Link>
  );
}

export function NavActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <ThemeToggle />
      <Link
        href="/masuk"
        className="rounded-full px-3 py-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:text-ink"
      >
        Masuk
      </Link>
      <Link
        href="/daftar"
        className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13.5px] font-medium text-canvas transition-colors hover:bg-ink/85"
      >
        Ajukan produk
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          size={15}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden
        />
      </Link>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <NavActions className="hidden sm:flex" />

        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <details className="group relative">
            <summary
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-line text-ink"
              aria-label="Buka menu"
            >
              <HugeiconsIcon icon={Menu01Icon} size={18} className="group-open:hidden" />
              <HugeiconsIcon icon={Cancel01Icon} size={18} className="hidden group-open:block" />
            </summary>
            <div className="absolute right-0 top-12 w-64 rounded-2xl border border-line bg-surface p-2 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.25)]">
              <ul className="mb-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-line-soft hover:text-ink"
                    >
                      {link.label}
                      <HugeiconsIcon icon={ArrowRight01Icon} size={15} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-line-soft pt-2">
                <Link
                  href="/masuk"
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-line-soft"
                >
                  Masuk
                </Link>
                <Link
                  href="/daftar"
                  className="mt-1 block rounded-xl bg-ink px-3 py-2.5 text-center text-sm font-medium text-canvas"
                >
                  Ajukan produk
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="rule mt-24">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[30ch] text-[13.5px] leading-relaxed text-ink-soft">
            Validasi rasa untuk UMKM F&amp;B Tangerang Selatan. Keputusan sebelum
            produksi, bukan sesudah.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
            >
              <HugeiconsIcon icon={WhatsappIcon} size={14} aria-hidden />
              WhatsApp
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
            >
              Email
            </a>
          </div>
        </div>

        <FooterColumn
          title="Layanan"
          links={[
            { label: "Cara kerja", href: "#cara-kerja" },
            { label: "Dimensi penilaian", href: "#dimensi" },
            { label: "Contoh laporan", href: "#laporan" },
            { label: "Harga", href: "#harga" },
          ]}
        />
        <FooterColumn
          title="Akun"
          links={[
            { label: "Daftar", href: "/daftar" },
            { label: "Masuk", href: "/masuk" },
            { label: "Ajukan produk", href: "/pengajuan/baru" },
            { label: "Dashboard", href: "/dashboard" },
          ]}
        />
        <FooterColumn
          title="Lainnya"
          links={[
            { label: "Pertanyaan umum", href: "#faq" },
            { label: "Panel admin", href: "/admin" },
            { label: "Cara bayar", href: "/pembayaran" },
            { label: "Kebijakan privasi", href: "/privasi" },
            { label: "Ketentuan layanan", href: "/ketentuan" },
          ]}
        />
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-line-soft py-6 text-[12.5px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} VALIDASA. Tangerang Selatan, Banten.</p>
        <p className="flex items-center gap-1.5">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={13} aria-hidden />
          Skor tidak diberi nama. Chef tidak melihat identitas pengaju.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13.5px] text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
