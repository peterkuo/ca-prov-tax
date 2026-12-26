// Custom icon for Canada Paycheck & CPP/EI Max: ascending step bars on warm forest field.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundedRect(x, y, x0, y0, w, h, r) {
  if (x < x0 || x > x0 + w || y < y0 || y > y0 + h) return false;
  const cx = x < x0 + r ? x0 + r : x > x0 + w - r ? x0 + w - r : x;
  const cy = y < y0 + r ? y0 + r : y > y0 + h - r ? y0 + h - r : y;
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const s = n / 100;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = (x + 0.5) / s;
      const py = (y + 0.5) / s;
      let color = 0x345747; // Forest green background
      // Three ascending paycheque step bars (base -> EI max -> CPP2 max)
      const bar1 = inRoundedRect(px, py, 20, 54, 15, 24, 3);
      const bar2 = inRoundedRect(px, py, 42.5, 40, 15, 38, 3);
      const bar3 = inRoundedRect(px, py, 65, 22, 15, 56, 3);
      // Warm maple-terracotta accent dot/cap on the peak bar
      const cap = inRoundedRect(px, py, 65, 22, 15, 11, 3);
      if (cap) color = 0xc95443;
      else if (bar1 || bar2 || bar3) color = 0xf5f3ec;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
