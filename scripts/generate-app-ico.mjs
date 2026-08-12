import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Real 256×256 32-bpp ICO — crimson square on near-black. Not final Store art. */
function buildIco(size = 256) {
  const headerSize = 40;
  const xorSize = size * size * 4;
  const andRow = Math.ceil(size / 32) * 4;
  const andSize = andRow * size;
  const dibSize = headerSize + xorSize + andSize;

  const ico = Buffer.alloc(6 + 16 + dibSize);
  ico.writeUInt16LE(0, 0);
  ico.writeUInt16LE(1, 2);
  ico.writeUInt16LE(1, 4);
  ico.writeUInt8(size >= 256 ? 0 : size, 6);
  ico.writeUInt8(size >= 256 ? 0 : size, 7);
  ico.writeUInt8(0, 8);
  ico.writeUInt8(0, 9);
  ico.writeUInt16LE(1, 10);
  ico.writeUInt16LE(32, 12);
  ico.writeUInt32LE(dibSize, 14);
  ico.writeUInt32LE(22, 18);

  const dib = 22;
  ico.writeUInt32LE(40, dib);
  ico.writeInt32LE(size, dib + 4);
  ico.writeInt32LE(size * 2, dib + 8);
  ico.writeUInt16LE(1, dib + 12);
  ico.writeUInt16LE(32, dib + 14);
  ico.writeUInt32LE(0, dib + 16);
  ico.writeUInt32LE(xorSize + andSize, dib + 20);

  const crimson = { b: 46, g: 16, r: 200, a: 255 };
  const bg = { b: 12, g: 11, r: 11, a: 255 };
  const inset = Math.round(size * 0.12);
  let o = dib + headerSize;
  for (let y = size - 1; y >= 0; y--) {
    for (let x = 0; x < size; x++) {
      const inner = x >= inset && x < size - inset && y >= inset && y < size - inset;
      const c = inner ? crimson : bg;
      ico[o++] = c.b;
      ico[o++] = c.g;
      ico[o++] = c.r;
      ico[o++] = c.a;
    }
  }
  ico.fill(0, o, o + andSize);
  return ico;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  "templates/subject-app/assets/icons/app.ico",
  "examples/ai-ml/assets/icons/app.ico",
  "examples/smoke-app/assets/icons/app.ico",
  "examples/data-analytics/assets/icons/app.ico",
];
const ico = buildIco(256);
for (const rel of targets) {
  const file = path.join(root, rel);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, ico);
  console.log(`wrote ${rel} (${ico.length} bytes)`);
}
