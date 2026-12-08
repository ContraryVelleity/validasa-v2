// Builds the app icon from the Validasa mark, so the tab shows the brand
// instead of a default document icon.
//
// The mark is black on white. A transparent icon would disappear in dark tab
// bars, so the tile keeps the warm canvas colour and insets the mark.

const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

function decodePng(file) {
  const buf = fs.readFileSync(file);
  let off = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idat = [];

  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") {
      idat.push(data);
    }
    off += 12 + len;
  }

  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[colorType];
  if (bitDepth !== 8) throw new Error(`unsupported bit depth ${bitDepth}`);

  const bpp = channels;
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const out = Buffer.alloc(height * stride);

  let pos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[pos++];
    const line = raw.subarray(pos, pos + stride);
    pos += stride;
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : null;
    const cur = out.subarray(y * stride, (y + 1) * stride);

    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0;
      const b = prev ? prev[x] : 0;
      const c = prev && x >= bpp ? prev[x - bpp] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
  }

  return { width, height, channels, data: out };
}

function sample(px, fx, fy) {
  const x0 = Math.max(0, Math.min(px.width - 1, Math.floor(fx)));
  const y0 = Math.max(0, Math.min(px.height - 1, Math.floor(fy)));
  const x1 = Math.min(px.width - 1, x0 + 1);
  const y1 = Math.min(px.height - 1, y0 + 1);
  const tx = fx - x0;
  const ty = fy - y0;

  const at = (x, y) => {
    const i = (y * px.width + x) * px.channels;
    return px.channels === 4
      ? [px.data[i], px.data[i + 1], px.data[i + 2], px.data[i + 3]]
      : [px.data[i], px.data[i + 1], px.data[i + 2], 255];
  };

  const p00 = at(x0, y0);
  const p10 = at(x1, y0);
  const p01 = at(x0, y1);
  const p11 = at(x1, y1);

  return [0, 1, 2, 3].map((k) => {
    const top = p00[k] + (p10[k] - p00[k]) * tx;
    const bottom = p01[k] + (p11[k] - p01[k]) * tx;
    return top + (bottom - top) * ty;
  });
}

function crc32(buf) {
  let c;
  const table = [];
  for (let n = 0; n < 256; n++) {
    c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 255] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typed = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typed));
  return Buffer.concat([len, typed, crc]);
}

function encodePng(rgba, size) {
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 4);
    row[0] = 0;
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      row[1 + x * 4] = rgba[i];
      row[2 + x * 4] = rgba[i + 1];
      row[3 + x * 4] = rgba[i + 2];
      row[4 + x * 4] = rgba[i + 3];
    }
    rows.push(row);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function buildIcon(src, size, insetRatio) {
  const mark = decodePng(src);
  const canvas = Buffer.alloc(size * size * 4);

  // warm canvas #FAFAF7, matching --color-canvas
  for (let i = 0; i < size * size; i++) {
    canvas[i * 4] = 250;
    canvas[i * 4 + 1] = 250;
    canvas[i * 4 + 2] = 247;
    canvas[i * 4 + 3] = 255;
  }

  const avail = size * (1 - insetRatio * 2);
  const scale = Math.min(avail / mark.width, avail / mark.height);
  const drawW = mark.width * scale;
  const drawH = mark.height * scale;
  const offsetX = (size - drawW) / 2;
  const offsetY = (size - drawH) / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const sx = (x - offsetX) / scale;
      const sy = (y - offsetY) / scale;
      if (sx < 0 || sy < 0 || sx >= mark.width || sy >= mark.height) continue;

      const [r, g, b, a] = sample(mark, sx, sy);
      const alpha = a / 255;
      const i = (y * size + x) * 4;
      canvas[i] = Math.round(r * alpha + canvas[i] * (1 - alpha));
      canvas[i + 1] = Math.round(g * alpha + canvas[i + 1] * (1 - alpha));
      canvas[i + 2] = Math.round(b * alpha + canvas[i + 2] * (1 - alpha));
    }
  }

  return encodePng(canvas, size);
}

const root = path.resolve(__dirname, "..");
const mark = path.join(root, "public/brand/logo-mark.png");

const outputs = [
  [path.join(root, "src/app/icon.png"), 256, 0.14],
  [path.join(root, "src/app/apple-icon.png"), 180, 0.16],
];

for (const [file, size, inset] of outputs) {
  fs.writeFileSync(file, buildIcon(mark, size, inset));
  console.log(`${path.relative(root, file)}  ${size}x${size}  ${fs.statSync(file).size} bytes`);
}
