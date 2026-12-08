// Builds the chef portraits served by the site.
//
// The masters are 1600 px PNGs with a transparent background: the card lets its
// gradient show through, so flattening them to JPEG would put a solid box
// behind every chef. WebP keeps the alpha channel at a fraction of the size,
// and every browser Next supports can decode it.
//
// Masters live in assets-src/ (out of the deploy); this writes public/foto-chef.
// Run with: node scripts/optimize-chef.mjs

import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = path.join(process.cwd(), "assets-src", "foto-chef");
const OUT = path.join(process.cwd(), "public", "foto-chef");

const SIZE = 1200;

await mkdir(OUT, { recursive: true });

let before = 0;
let after = 0;

for (const file of await readdir(SOURCE)) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;

  const src = path.join(SOURCE, file);
  const target = path.join(OUT, `${file.replace(/\.[^.]+$/, "")}.webp`);

  const input = await sharp(src);
  const meta = await input.metadata();
  before += (await sharp(src).toBuffer()).length;

  const output = await sharp(src)
    .resize(SIZE, SIZE, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 100, effort: 6 })
    .toBuffer();

  await sharp(output).toFile(target);
  after += output.length;

  console.log(
    `${path.basename(target).padEnd(30)} ${String(Math.round(output.length / 1024)).padStart(4)} KB  (dari ${meta.width}×${meta.height} PNG)`,
  );
}

console.log(
  `\ntotal ${(before / 1024 / 1024).toFixed(2)} MB -> ${(after / 1024).toFixed(0)} KB`,
);
