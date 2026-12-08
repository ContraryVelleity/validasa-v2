// Converts the supplied product photos into web-sized JPEGs.
//
// Masters live in assets-src/produk-mentah (out of the deploy). They are
// 1.5–3 MB PNGs at 1920 px, which is far more than the page needs: a list
// thumbnail renders at 56 px and the largest placement is a banner about
// 1216 px wide. Each photo is normalised onto a 3:2 canvas so the banner never
// has to crop a product, then encoded once as a progressive JPEG that Next's
// image optimizer can resize down cheaply.
//
// Run with: node scripts/optimize-produk.mjs

import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = path.join(process.cwd(), "assets-src", "produk-mentah");
const OUT = path.join(process.cwd(), "public", "produk");

const WIDTH = 1600;
const HEIGHT = 1067; // 3:2, the shape most sources already have.

const mapping = {
  "Sambal_Bawang_150ml.png": "sambal-bawang.jpg",
  "Sambal_Terasi_200ml.png": "sambal-terasi.jpg",
  "Keripik_Pisang_Pedas_Manis.png": "keripik-pisang.jpg",
  "Keripik_Singkong_Balado.png": "keripik-singkong.jpg",
  "Es_Kopi_Susu_Gula_Aren.png": "es-kopi-susu.jpg",
  "Kopi_Susu_Literan_1L.png": "kopi-literan.jpg",
  "Roti_Sobek_Cokelat_Keju.png": "roti-sobek.jpg",
  "Ayam_Geprek_Sambal_Bawang.png": "ayam-geprek-bawang.jpg",
  "Nasi_Uduk_Frozen_300g.png": "nasi-uduk.jpg",
  "Tahu_Bakso_Frozen_500g.png": "tahu-bakso.jpg",
  "Brownies_Kukus_Lapis_Keju.png": "brownies.jpg",
  "Peyek_Kacang_Pedas.png": "peyek.jpg",
};

// The ayam geprek draft has no photo of its own; it shares the geprek shot.
const copies = { "Ayam_Geprek_Sambal_Bawang.png": ["ayam-geprek.jpg"] };

function placeholder() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#f4eee4"/>
        <stop offset="0.6" stop-color="#e8dfd2"/>
        <stop offset="1" stop-color="#d9ccb9"/>
      </linearGradient>
    </defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
    <g stroke="#a4937c" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.6">
      <rect x="600" y="352" width="400" height="300" rx="44"/>
      <circle cx="800" cy="502" r="74"/>
      <path d="M 700 352 L 736 300 L 864 300 L 900 352"/>
    </g>
  </svg>`;
}

async function normalized(src) {
  const meta = await sharp(src).metadata();
  const background = await sharp(src)
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "centre" })
    .blur(46)
    .toBuffer();

  // `contain` keeps the whole product: a 3:2 source lands edge to edge, and a
  // square source gets its own blurred frame instead of losing the top or base.
  const subject = await sharp(src)
    .resize(WIDTH, HEIGHT, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .toBuffer();

  // Fade the subject where it meets the padded frame, so the seam reads as a
  // soft edge of focus instead of a straight cut line.
  const aspect = meta.width / meta.height;
  const subjectWidth = Math.min(WIDTH, HEIGHT * aspect);
  const left = (WIDTH - subjectWidth) / 2;
  const feather = Math.max(24, subjectWidth * 0.06);
  const pct = (value) => `${((value / WIDTH) * 100).toFixed(3)}%`;

  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="${pct(left)}" stop-color="#fff" stop-opacity="0"/>
          <stop offset="${pct(left + feather)}" stop-color="#fff" stop-opacity="1"/>
          <stop offset="${pct(left + subjectWidth - feather)}" stop-color="#fff" stop-opacity="1"/>
          <stop offset="${pct(left + subjectWidth)}" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#fade)"/>
    </svg>`,
  );

  const feathered = await sharp(subject)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  return sharp(background)
    .composite([{ input: feathered }])
    .flatten({ background: "#efe7db" })
    .modulate({ saturation: 1.02 })
    .sharpen({ sigma: 0.6 })
    .toColourspace("srgb")
    .jpeg({ quality: 82, progressive: true, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer()
    .then((buffer) => ({ buffer, meta }));
}

await mkdir(OUT, { recursive: true });

const present = new Set(await readdir(SOURCE));
let total = 0;

for (const [file, target] of Object.entries(mapping)) {
  if (!present.has(file)) {
    console.warn(`missing source: ${file}`);
    continue;
  }

  const { buffer, meta } = await normalized(path.join(SOURCE, file));
  await sharp(buffer).toFile(path.join(OUT, target));
  total += buffer.length;
  console.log(`${target.padEnd(26)} ${String(Math.round(buffer.length / 1024)).padStart(4)} KB  (dari ${meta.width}×${meta.height})`);

  for (const alias of copies[file] ?? []) {
    await sharp(buffer).toFile(path.join(OUT, alias));
    console.log(`${alias.padEnd(26)} ${String(Math.round(buffer.length / 1024)).padStart(4)} KB  (salinan)`);
  }
}

const placeholderBuffer = await sharp(Buffer.from(placeholder()))
  .resize(WIDTH, HEIGHT)
  .flatten({ background: "#efe7db" })
  .jpeg({ quality: 80, progressive: true, mozjpeg: true })
  .toBuffer();
await sharp(placeholderBuffer).toFile(path.join(OUT, "produk-baru.jpg"));

console.log(`\n${Object.keys(mapping).length} foto · total ${(total / 1024 / 1024).toFixed(2)} MB`);
console.log(`placeholder produk-baru.jpg ${Math.round(placeholderBuffer.length / 1024)} KB`);
