const fs = require("fs");
const zlib = require("zlib");

const buf = fs.readFileSync("public/logo-validasa.png");
let off = 8;
let width = 0, height = 0, bitDepth = 0, colorType = 0;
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
const raw = zlib.inflateSync(Buffer.concat(idat));
const bpp = channels * (bitDepth / 8);
const stride = width * bpp;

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
      const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
    }
    cur[x] = v & 0xff;
  }
}

const isInk = (x, y) => {
  const i = y * stride + x * bpp;
  const r = out[i], g = channels >= 3 ? out[i + 1] : out[i], bl = channels >= 3 ? out[i + 2] : out[i];
  const a = channels === 4 ? out[i + 3] : channels === 2 ? out[i + 1] : 255;
  return a > 40 && (r + g + bl) / 3 < 200;
};

let minX = width, minY = height, maxX = -1, maxY = -1;
const rowHits = new Array(height).fill(0);
const colHits = new Array(width).fill(0);

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (isInk(x, y)) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      rowHits[y]++;
      colHits[x]++;
    }
  }
}

// find the vertical gap between the mark and the wordmark
const emptyRows = [];
for (let y = minY; y <= maxY; y++) if (rowHits[y] === 0) emptyRows.push(y);
const gaps = [];
for (const y of emptyRows) {
  const last = gaps[gaps.length - 1];
  if (last && last[1] === y - 1) last[1] = y;
  else gaps.push([y, y]);
}

const markBottom = gaps.length ? gaps[0][0] - 1 : maxY;

console.log(JSON.stringify({
  width, height, bitDepth, colorType, channels,
  inkBox: { minX, minY, maxX, maxY },
  inkPercent: {
    left: +(minX / width * 100).toFixed(2),
    top: +(minY / height * 100).toFixed(2),
    width: +((maxX - minX + 1) / width * 100).toFixed(2),
    height: +((maxY - minY + 1) / height * 100).toFixed(2),
  },
  markOnly: { minX, minY, maxX, bottom: markBottom },
  markPercent: {
    left: +(minX / width * 100).toFixed(2),
    top: +(minY / height * 100).toFixed(2),
    width: +((maxX - minX + 1) / width * 100).toFixed(2),
    height: +((markBottom - minY + 1) / height * 100).toFixed(2),
  },
  gaps,
}, null, 2));
