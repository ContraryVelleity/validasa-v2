"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";

import { applyTheme, THEME_KEY } from "@/lib/theme";

/**
 * Light/dark switch. The `.dark` class on <html> is set by an inline script
 * before first paint, so the icon is chosen in CSS rather than React state:
 * no flash, no hydration mismatch.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      // The choice simply won't survive a reload.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      title="Ganti tema terang atau gelap"
      aria-label="Ganti tema terang atau gelap"
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:border-ink-faint hover:text-ink ${className}`}
    >
      <HugeiconsIcon icon={Sun03Icon} size={15} className="dark:hidden" aria-hidden />
      <HugeiconsIcon icon={Moon02Icon} size={15} className="hidden dark:block" aria-hidden />
    </button>
  );
}
