import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";

// Pure-Node PNG generator for crisp, zero-dependency PWA icons (no sharp/canvas needed!)
function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (~c) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function clamp(v, min = 0, max = 255) {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function dist(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

function createIconPng(size, maskable = false) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  const cx = size / 2;
  const cy = size / 2;
  const pad = maskable ? size * 0.14 : size * 0.04;
  const rCorner = maskable ? 0 : size * 0.22;

  function insideRoundedRect(x, y) {
    if (maskable) return true;
    const hw = size / 2 - pad;
    const hh = size / 2 - pad;
    const dx = Math.abs(x - cx) - (hw - rCorner);
    const dy = Math.abs(y - cy) - (hh - rCorner);
    return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) <= rCorner;
  }

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 4;
      if (!insideRoundedRect(x, y)) {
        raw[px] = 0;
        raw[px + 1] = 0;
        raw[px + 2] = 0;
        raw[px + 3] = 0;
        continue;
      }

      // Cheerful sky-to-indigo gradient background
      const t = (x + y) / (2 * size);
      let r = 56 + t * 105; // #38BDF8 -> #6366F1-ish sky/violet blend
      let g = 189 - t * 92;
      let b = 248 - t * 18;

      // Soft radial glow behind star
      const dCenter = dist(x, y, cx, cy) / size;
      if (dCenter < 0.42) {
        const glow = (1 - dCenter / 0.42) * 0.3;
        r = r * (1 - glow) + 255 * glow;
        g = g * (1 - glow) + 245 * glow;
        b = b * (1 - glow) + 180 * glow;
      }

      // White fluffy circle badge
      const badgeR = maskable ? size * 0.31 : size * 0.34;
      const dBadge = dist(x, y, cx, cy + size * 0.01);
      if (dBadge < badgeR) {
        r = 255;
        g = 252;
        b = 245;
      }

      // Smiling friendly plump 5-point star mascot inside badge
      const nx = (x - cx) / (size * (maskable ? 0.25 : 0.28));
      const ny = (y - (cy + size * 0.02)) / (size * (maskable ? 0.25 : 0.28));
      const angle = Math.atan2(ny, nx) + Math.PI / 2;
      const rad = Math.hypot(nx, ny);
      const starWave = 0.72 + 0.22 * Math.cos(5 * angle);
      if (rad < starWave) {
        // Warm golden yellow star gradient
        const sy = Math.max(0, Math.min(1, (ny + 0.8) / 1.6));
        r = 255;
        g = 216 - sy * 40;
        b = 64 - sy * 34;

        // Cute rosy cheeks
        const leftCheek = Math.hypot(nx + 0.29, ny - 0.12);
        const rightCheek = Math.hypot(nx - 0.29, ny - 0.12);
        if (leftCheek < 0.1 || rightCheek < 0.1) {
          r = 255;
          g = 138;
          b = 148;
        }

        // Cute dark eyes
        const leftEye = Math.hypot(nx + 0.19, ny + 0.08);
        const rightEye = Math.hypot(nx - 0.19, ny + 0.08);
        if (leftEye < 0.085 || rightEye < 0.085) {
          r = 42;
          g = 36;
          b = 72;
          // White eye sparkle
          const leftSpark = Math.hypot(nx + 0.21, ny + 0.11);
          const rightSpark = Math.hypot(nx - 0.17, ny + 0.11);
          if (leftSpark < 0.032 || rightSpark < 0.032) {
            r = 255;
            g = 255;
            b = 255;
          }
        }

        // Happy smile arc
        const smileR = Math.hypot(nx, ny - 0.03);
        if (ny > 0.08 && smileR > 0.13 && smileR < 0.195 && Math.abs(nx) < 0.18) {
          r = 42;
          g = 36;
          b = 72;
        }
      }

      // Corner floating confetti dots
      const dots = [
        [0.2, 0.2, 0.035, 255, 114, 159],
        [0.82, 0.22, 0.03, 74, 222, 128],
        [0.19, 0.8, 0.028, 250, 204, 21],
        [0.82, 0.78, 0.036, 251, 146, 60],
      ];
      for (const [dx, dy, dr, dr_, dg_, db_] of dots) {
        if (dist(x, y, size * dx, size * dy) < size * dr) {
          r = dr_;
          g = dg_;
          b = db_;
        }
      }

      raw[px] = clamp(r);
      raw[px + 1] = clamp(g);
      raw[px + 2] = clamp(b);
      raw[px + 3] = 255;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const outDir = path.resolve("public/icons");
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, "icon-192.png"), createIconPng(192, false));
await writeFile(path.join(outDir, "icon-512.png"), createIconPng(512, false));
await writeFile(path.join(outDir, "icon-maskable-512.png"), createIconPng(512, true));
await writeFile(path.join(outDir, "apple-touch-icon.png"), createIconPng(180, true));

console.log("Generated PWA icons in public/icons/");
