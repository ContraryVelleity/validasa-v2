import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  DashboardSquare01Icon,
  File02Icon,
  HelpCircleIcon,
  Logout01Icon,
  Settings02Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { FirstSubmissionNote } from "@/components/first-submission-note";
import { businessProfile } from "@/lib/dashboard";

type Section = "pengajuan" | "baru" | "pengaturan";

const primary: { key: Section; label: string; shortLabel: string; href: string; icon: typeof Add01Icon }[] = [
  {
    key: "pengajuan",
    label: "Daftar pengajuan",
    shortLabel: "Pengajuan",
    href: "/dashboard",
    icon: File02Icon,
  },
  {
    key: "baru",
    label: "Buat pengajuan",
    shortLabel: "Buat baru",
    href: "/pengajuan/baru",
    icon: Add01Icon,
  },
];

const secondary = [
  { key: "pengaturan" as Section, label: "Profil dan pengaturan", href: "/pengaturan", icon: Settings02Icon },
  { key: null, label: "Bantuan", href: "/#faq", icon: HelpCircleIcon },
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function AppShell({
  current,
  title,
  description,
  action,
  children,
}: {
  current: Section;
  title: string;
  description: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-svh bg-canvas">
      <header data-print="hide" className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2" aria-label="VALIDASA — beranda">
              <Image
                src="/brand/logo-mark.png"
                alt=""
                width={703}
                height={508}
                priority
                className="h-6 w-auto dark:invert"
              />
              <span className="text-[14px] font-semibold tracking-[-0.02em] text-ink">VALIDASA</span>
            </Link>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden />
            <span className="hidden items-center gap-1.5 text-[12.5px] text-ink-soft sm:flex">
              <HugeiconsIcon icon={DashboardSquare01Icon} size={13} className="text-ink-faint" aria-hidden />
              Ruang UMKM
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/pengajuan/baru"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[12.5px] font-medium text-canvas transition-colors hover:bg-ink/85"
            >
              <HugeiconsIcon icon={Add01Icon} size={14} aria-hidden />
              <span aria-hidden className="hidden sm:inline">Pengajuan baru</span>
              <span className="sm:hidden">Baru</span>
            </Link>

            <details className="group/account relative">
              <summary
                className="flex h-8 cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-[12.5px] font-medium text-ink"
                aria-label="Menu akun"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-canvas">
                  {initials(businessProfile.owner)}
                </span>
                <span className="hidden max-w-[9rem] truncate sm:block">{businessProfile.business}</span>
              </summary>
              <div className="absolute right-0 top-10 w-64 rounded-xl border border-line bg-surface p-1.5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.3)]">
                <div className="px-2.5 pb-2 pt-1.5">
                  <p className="truncate text-[12.5px] font-medium text-ink">{businessProfile.business}</p>
                  <p className="truncate text-[11.5px] text-ink-faint">{businessProfile.email}</p>
                </div>
                <div className="border-t border-line-soft pt-1.5">
                  <Link
                    href="/pengaturan"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-ink-soft hover:bg-line-soft hover:text-ink"
                  >
                    <HugeiconsIcon icon={UserCircleIcon} size={14} aria-hidden />
                    Profil usaha
                  </Link>
                  <Link
                    href="/masuk"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] text-ink-soft hover:bg-line-soft hover:text-ink"
                  >
                    <HugeiconsIcon icon={Logout01Icon} size={14} aria-hidden />
                    Keluar
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1280px] gap-8 px-4 pb-28 pt-6 sm:px-6 lg:pb-16">
        <nav aria-label="Navigasi ruang UMKM" data-print="hide" className="hidden w-52 shrink-0 lg:block">
          <ul className="space-y-0.5">
            {primary.map((item) => {
              const active = current === item.key;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]"
                        : "text-ink-soft hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={15}
                      className={active ? "text-ink" : "text-ink-faint"}
                      aria-hidden
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            Akun
          </p>
          <ul className="mt-2 space-y-0.5">
            {secondary.map((item) => {
              const active = item.key !== null && current === item.key;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${
                      active
                        ? "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]"
                        : "text-ink-soft hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <HugeiconsIcon icon={item.icon} size={15} className="text-ink-faint" aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6">
            <FirstSubmissionNote />
          </div>
        </nav>

        <main className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-[1.35rem] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[1.55rem]">
                {title}
              </h1>
              <p className="mt-1.5 max-w-[52ch] text-pretty text-[13px] leading-relaxed text-ink-soft">
                {description}
              </p>
            </div>
            {action ? <div data-print="hide" className="shrink-0">{action}</div> : null}
          </div>

          {children}
        </main>
      </div>

      <nav
        aria-label="Navigasi bawah"
        data-print="hide"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto flex max-w-md">
          {primary.map((item) => {
            const active = current === item.key;
            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-medium ${
                    active ? "text-ink" : "text-ink-faint"
                  }`}
                >
                  <HugeiconsIcon icon={item.icon} size={18} aria-hidden />
                  {item.shortLabel}
                </Link>
              </li>
            );
          })}
          <li className="flex-1">
            <Link
              href="/pengaturan"
              aria-current={current === "pengaturan" ? "page" : undefined}
              className={`flex flex-col items-center gap-1 py-2.5 text-[10.5px] font-medium ${
                current === "pengaturan" ? "text-ink" : "text-ink-faint"
              }`}
            >
              <HugeiconsIcon icon={Settings02Icon} size={18} aria-hidden />
              Pengaturan
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
