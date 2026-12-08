"use client";

import { useEffect, useState } from "react";

import Velaris from "@/components/ui/velaris";

/**
 * Shared page backdrop: warm simplex-noise fields drifting behind content.
 * Used on the landing page and the auth pages.
 *
 * The palette is measured, not picked by eye. `scripts/contrast-check.cjs`
 * mirrors the shader's colour pipeline (four sequential mixes, the additive
 * centre glow, the vignette multiply, the grain offset) and sweeps that space
 * for the worst text contrast it can produce. Anything more saturated than
 * these stops drops `ink-faint` under 4.5:1, so the remaining ways to make the
 * field visible are chroma at equal lightness, a higher `intensity`, and a
 * tighter noise pattern (`zoom`), all of which are in use here.
 *
 * Both themes run the same drift. Dark gets a narrower vignette so the warm
 * field reaches the edges instead of collapsing to black.
 */

const LIGHT = {
  bg: "#fffbf6",
  colors: ["#fcf6ee", "#fbead4", "#fbdeb7", "#f7d3a2"],
  vignette: 0,
  zoom: 1.5,
  speed: 10,
};

const DARK = {
  bg: "#0b0705",
  colors: ["#2b1104", "#381702", "#1d0b02", "#401a03"],
  vignette: 0.6,
  zoom: 1.8,
  speed: 12,
};

// Pushes each colour mix towards its stop: warmer field, same lightness band.
const INTENSITY = 1.35;
const GRAIN = 0.35;

const prefersDark = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("dark");

export function VelarisBackdrop() {
  const [dark, setDark] = useState(prefersDark);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDark(root.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const palette = dark ? DARK : LIGHT;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {/* CSS wash first: it shows while the shader boots and on devices
          without WebGL, so the page never flashes a bare canvas colour. */}
      <div className="backdrop-wash absolute inset-0" />
      <Velaris
        {...palette}
        intensity={INTENSITY}
        grain={GRAIN}
        height="100%"
        className="absolute inset-0"
      />
    </div>
  );
}
