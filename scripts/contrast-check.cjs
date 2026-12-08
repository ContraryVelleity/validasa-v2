// Contrast check for the design tokens in globals.css and the landing backdrop.
//
// Two kinds of pairs are checked:
//   1. flat tokens (text on canvas / surface / panel), converted OKLCH -> sRGB;
//   2. the landing backdrop: the Velaris fragment shader is mirrored as a
//      colour pipeline (mixes, glow, vignette, grain) and swept over its whole
//      parameter space, plus the CSS wash it falls back to. The same backdrop
//      also sits under the 75% section planes, so those are checked too.
//
// Usage: node scripts/contrast-check.cjs

// --- colour helpers -------------------------------------------------------

function oklchToSrgb(L, C, hDeg) {
  const h = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  const toSrgb = (v) => {
    const c = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
    return Math.min(255, Math.max(0, Math.round(c * 255)));
  };

  return [toSrgb(r), toSrgb(g), toSrgb(bl)];
}

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const rgbToHex = (rgb) =>
  "#" + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

const srgbToLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const linearToSrgb = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);

function rgbToLab([r, g, b]) {
  const lr = srgbToLinear(r / 255);
  const lg = srgbToLinear(g / 255);
  const lb = srgbToLinear(b / 255);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function labToRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => Math.min(255, Math.max(0, Math.round(linearToSrgb(Math.min(1, Math.max(0, c))) * 255))));
}

function luminance([r, g, b]) {
  return 0.2126 * srgbToLinear(r / 255) + 0.7152 * srgbToLinear(g / 255) + 0.0722 * srgbToLinear(b / 255);
}

function ratio(fg, bg) {
  const a = luminance(fg);
  const b = luminance(bg);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

function blend(fg, bg, alpha) {
  return fg.map((c, i) => c * alpha + bg[i] * (1 - alpha));
}

// --- design tokens --------------------------------------------------------

const tokens = {
  light: {
    canvas: [0.984, 0.003, 90],
    surface: [1, 0, 0],
    ink: [0.22, 0.008, 90],
    "ink-soft": [0.436, 0.008, 90],
    "ink-faint": [0.452, 0.009, 90],
    line: [0.902, 0.005, 90],
    "line-soft": [0.945, 0.004, 90],
    accent: [0.505, 0.115, 42],
    "accent-soft": [0.952, 0.018, 62],
    "accent-ink": [0.435, 0.108, 42],
    panel: [0.22, 0.008, 90],
    "on-panel": [0.984, 0.003, 90],
  },
  dark: {
    canvas: [0.175, 0.006, 85],
    surface: [0.228, 0.007, 85],
    ink: [0.965, 0.003, 90],
    "ink-soft": [0.8, 0.007, 90],
    "ink-faint": [0.7, 0.008, 90],
    line: [0.315, 0.007, 90],
    "line-soft": [0.268, 0.006, 90],
    accent: [0.735, 0.115, 45],
    "accent-soft": [0.305, 0.038, 45],
    "accent-ink": [0.815, 0.085, 52],
    panel: [0.248, 0.008, 60],
    "on-panel": [0.965, 0.003, 90],
  },
};

const rgb = Object.fromEntries(
  Object.entries(tokens).map(([theme, set]) => [
    theme,
    Object.fromEntries(Object.entries(set).map(([k, v]) => [k, oklchToSrgb(...v)])),
  ]),
);

// Must match src/components/velaris-backdrop.tsx and the fragment shader in
// src/components/ui/velaris.tsx.
//
// A backdrop pixel is built in this order: four sequential mixes from `bg`
// towards colors[0..3], the additive centre glow, the vignette multiply, then
// the grain offset. The mix weights and the geometric terms are sampled
// independently, so the result is an envelope over everything the canvas can
// show rather than a guess at which combination is likely.
const backdrop = {
  light: {
    bg: "#fffbf6",
    colors: ["#fcf6ee", "#fbead4", "#fbdeb7", "#f7d3a2"],
    intensity: 1.35,
    vignette: 0,
    // CSS wash under the canvas: boot state and devices without WebGL.
    wash: ["#fffbf6", "#fbead4", "#f7d3a2"],
  },
  dark: {
    bg: "#0b0705",
    colors: ["#2b1104", "#381702", "#1d0b02", "#401a03"],
    intensity: 1.35,
    vignette: 0.6,
    wash: ["#0b0705", "#2b1104", "#401a03"],
  },
};

const mixRgb = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// Shader weights before the intensity multiplier, strongest case per channel.
const WEIGHT_STEPS = [0, 0.25, 0.5, 0.75, 1];
const GLOW_STEPS = [0, 0.3];
const GRAIN_STEPS = [-0.015, 0, 0.015];

function backdropSamples(theme) {
  const { bg, colors, vignette, intensity } = backdrop[theme];
  const base = hexToRgb(bg);
  const stops = colors.map(hexToRgb);
  const w = (weight) => Math.min(1, weight * intensity);

  // The rasteriser may land anywhere between two wash stops.
  const out = [];
  const wash = backdrop[theme].wash.map(hexToRgb);
  for (let i = 0; i < wash.length - 1; i++) {
    for (let s = 0; s <= 20; s++) out.push(mixRgb(wash[i], wash[i + 1], s / 20));
  }

  for (const a of WEIGHT_STEPS) {
    for (const b of WEIGHT_STEPS) {
      for (const c of WEIGHT_STEPS) {
        for (const d of WEIGHT_STEPS) {
          let col = mixRgb(base, stops[0], w(a * 0.85));
          col = mixRgb(col, stops[1], w(b * 0.7));
          col = mixRgb(col, stops[2], w(c * 0.6));
          col = mixRgb(col, stops[3], w(d * 0.5));

          for (const glow of GLOW_STEPS) {
            const lit = col.map((v, i) => v + stops[1][i] * glow);
            for (const vig of [0, vignette]) {
              const factor = 1 - 0.8 * vig;
              for (const grain of GRAIN_STEPS) {
                out.push(
                  lit.map((v) => Math.min(255, Math.max(0, v * factor + grain * 255))),
                );
              }
            }
          }
        }
      }
    }
  }
  return out;
}

// --- checks ---------------------------------------------------------------

const checks = [];
const push = (label, fg, bg, min) => {
  const r = ratio(fg, bg);
  checks.push({ check: label, ratio: +r.toFixed(2), min, pass: r >= min });
};

for (const theme of ["light", "dark"]) {
  const t = rgb[theme];
  push(`${theme}: ink on canvas`, t.ink, t.canvas, 7);
  push(`${theme}: ink-soft on canvas`, t["ink-soft"], t.canvas, 4.5);
  push(`${theme}: ink-faint on canvas`, t["ink-faint"], t.canvas, 4.5);
  push(`${theme}: ink-soft on surface`, t["ink-soft"], t.surface, 4.5);
  push(`${theme}: ink-faint on surface`, t["ink-faint"], t.surface, 4.5);
  push(`${theme}: accent-ink on accent-soft`, t["accent-ink"], t["accent-soft"], 4.5);
  push(`${theme}: accent on canvas`, t.accent, t.canvas, 4.5);
  push(`${theme}: canvas on ink`, t.canvas, t.ink, 4.5);
  push(`${theme}: on-panel on panel`, t["on-panel"], t.panel, 7);

  // The backdrop: every sampled point, including under the 75% section planes.
  let worstPage = { r: 99 };
  let worstPlane = { r: 99 };
  for (const sample of backdropSamples(theme)) {
    const plane = blend(t.surface, sample, 0.75);
    for (const [name, min] of [
      ["ink", 7],
      ["ink-soft", 4.5],
      ["ink-faint", 4.5],
    ]) {
      const ink = t[name];
      const onPage = ratio(ink, sample);
      if (onPage < worstPage.r) worstPage = { r: onPage, name, hex: rgbToHex(sample) };
      const onPlane = ratio(ink, plane);
      if (onPlane < worstPlane.r) worstPlane = { r: onPlane, name, hex: rgbToHex(plane) };
    }
  }
  push(`${theme}: backdrop, worst text`, [0, 0, 0], [255, 255, 255], 0);
  checks.pop();
  checks.push({
    check: `${theme}: ${worstPage.name} on backdrop (at ${worstPage.hex})`,
    ratio: +worstPage.r.toFixed(2),
    min: worstPage.name === "ink" ? 7 : 4.5,
    pass: worstPage.r >= (worstPage.name === "ink" ? 7 : 4.5),
  });
  checks.push({
    check: `${theme}: ${worstPlane.name} on 75% section plane`,
    ratio: +worstPlane.r.toFixed(2),
    min: 4.5,
    pass: worstPlane.r >= 4.5,
  });

  for (const [alpha, min, what] of [
    [0.7, 4.5, "body"],
    [0.55, 4.5, "eyebrow"],
    [0.8, 4.5, "list item"],
  ]) {
    const fg = blend(t["on-panel"], t.panel, alpha);
    push(`${theme}: on-panel/${alpha * 100} on panel (${what})`, fg, t.panel, min);
  }
}

// SpotlightCard paints a soft light behind its text. Its first gradient stop is
// the raw colour at full alpha, and the whole layer fades to `intensity`, so
// intensity is the worst-case alpha at the centre of the light. Must match
// report-preview.tsx and sections.tsx.
const spotlightCards = [
  { label: "spotlight: report card", color: "#a8765c", intensity: 0.1 },
  { label: "spotlight: steps card", color: "#a8765c", intensity: 0.1 },
];
for (const card of spotlightCards) {
  for (const theme of ["light", "dark"]) {
    const lit = blend(hexToRgb(card.color), rgb[theme].surface, card.intensity);
    let worst = { r: 99, name: "" };
    for (const token of ["ink", "ink-soft", "ink-faint"]) {
      const r = ratio(rgb[theme][token], lit);
      if (r < worst.r) worst = { r, name: token };
    }
    checks.push({
      check: `${theme}: ${card.label}, worst ${worst.name}`,
      ratio: +worst.r.toFixed(2),
      min: 4.5,
      pass: worst.r >= 4.5,
    });
  }
}

// The pricing cards run a pixel field underneath their text, so the pixels
// lift the surface behind body copy. Must match pricing-faq.tsx.
const pricingPixelCards = [
  {
    label: "pricing: free card",
    colors: ["#a8765c", "#c9873f", "#8f5a3c"],
    opacity: 0.14,
    surfaces: { light: "canvas", dark: "canvas" },
    inks: { light: ["ink", "ink-soft", "ink-faint"], dark: ["ink", "ink-soft", "ink-faint"] },
  },
  {
    label: "pricing: paid card",
    colors: ["#c9873f", "#a8765c", "#c98a52"],
    opacity: 0.16,
    surfaces: { light: "panel", dark: "panel" },
    // 0.6 is the faintest copy on this card (the "Sudah termasuk" line).
    inks: { light: ["on-panel@0.6", "on-panel@0.7", "on-panel@0.8"], dark: ["on-panel@0.6", "on-panel@0.7", "on-panel@0.8"] },
  },
];

// "on-panel@0.6" means the token is painted at 60% alpha. The glyph has to be
// composited over the *lifted* backdrop it actually sits on, not over the bare
// surface, or the check is pessimistic about light-on-dark copy.
const paintInk = (theme, name, backdrop) => {
  const [token, alpha] = name.split("@");
  const base = rgb[theme][token];
  if (!base) throw new Error(`unknown token ${token}`);
  return alpha ? blend(base, backdrop, Number(alpha)) : base;
};

for (const card of pricingPixelCards) {
  for (const theme of ["light", "dark"]) {
    const surface = rgb[theme][card.surfaces[theme]];
    let worst = { r: 99 };
    for (const hex of card.colors) {
      const lifted = blend(hexToRgb(hex), surface, card.opacity);
      for (const name of card.inks[theme]) {
        const r = ratio(paintInk(theme, name, lifted), lifted);
        if (r < worst.r) worst = { r, name, hex };
      }
    }
    checks.push({
      check: `${theme}: ${card.label}, worst ${worst.name} (${worst.hex})`,
      ratio: +worst.r.toFixed(2),
      min: 4.5,
      pass: worst.r >= 4.5,
    });
  }
}

// How much colour the backdrop actually adds, so "noticeable" is measurable.
function deltaE(a, b) {
  const A = rgbToLab(a);
  const B = rgbToLab(b);
  return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]);
}
for (const theme of ["light", "dark"]) {
  const samples = backdropSamples(theme);
  // Light theme gets brighter as it goes, dark theme darker, so compare the
  // sample furthest from the page canvas in Lab distance, not in luminance.
  const deepest = samples.reduce((a, b) =>
    deltaE(b, rgb[theme].canvas) > deltaE(a, rgb[theme].canvas) ? b : a,
  );
  const shift = deltaE(deepest, rgb[theme].canvas);
  console.log(
    `\n${theme} backdrop: furthest ${rgbToHex(deepest)} · ΔE from canvas ${shift.toFixed(3)}`,
  );
}

console.log("");
for (const c of checks) {
  console.log(
    `${c.pass ? "PASS" : "FAIL"}  ${c.ratio.toFixed(2).padStart(6)}:1  (min ${c.min})  ${c.check}`,
  );
}

const failed = checks.filter((c) => !c.pass);
console.log(`\n${failed.length} failing pair(s)`);
process.exitCode = failed.length ? 1 : 0;
