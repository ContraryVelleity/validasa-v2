import type { CSSProperties } from "react";

/**
 * Stagger helper for the hero's `data-enter` items. Returns the inline custom
 * property the paint-time CSS animation reads, so the entrance above the fold
 * runs before React hydrates instead of waiting for GSAP.
 */
export function revealDelay(index: number, step = 70): CSSProperties {
  return { "--reveal-delay": `${index * step}ms` } as CSSProperties;
}
