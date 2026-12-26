// Minimalist Muji-style split balance / paired columns icon for Steuerklasse III/V vs IV/IV.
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

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;

      // Balanced base beam at bottom + two asymmetric vs equal vertical bars
      const leftBar = nx >= 0.25 && nx <= 0.42 && ny >= 0.24 && ny <= 0.68;
      const rightBar = nx >= 0.58 && nx <= 0.75 && ny >= 0.38 && ny <= 0.68;
      const baseBeam = nx >= 0.20 && nx <= 0.80 && ny >= 0.74 && ny <= 0.81;
      const divider = nx >= 0.49 && nx <= 0.51 && ny >= 0.22 && ny <= 0.68;

      let color = 0x345747; // deep forest sage background
      if (leftBar || rightBar || baseBeam) {
        color = 0xf5f3ec; // warm ivory bars
      } else if (divider) {
        color = 0xa8bdb2; // subtle muted divider
      }
      data.writeUIntBE(color, rowOffset + 1 + x * 3, 3);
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
