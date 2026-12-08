export const THEME_KEY = "validasa-theme";

// Canvas token values from globals.css, used for the browser chrome.
export const THEME_COLORS = { light: "#fafaf7", dark: "#12100e" } as const;

/**
 * Applies a theme to <html> and keeps the browser's address-bar colour in sync.
 * The bootstrap script in app/layout.tsx carries a copy of this logic because
 * it has to run before the first paint, where imports are not available.
 */
export function applyTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.dataset.theme = dark ? "dark" : "light";

  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = dark ? THEME_COLORS.dark : THEME_COLORS.light;
}

export function readStoredTheme(): boolean {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark") return true;
    if (stored === "light") return false;
  } catch {
    // Private mode: fall through to the system preference.
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
