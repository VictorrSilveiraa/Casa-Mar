// Favicons from the brand symbol (sun, house, waves): graphite mark on the off-white background.
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { brandAssets } from "../lib/brand.ts";

const root = resolve(import.meta.dirname, "..");
const { crop } = brandAssets.footer.symbol;
const source = resolve(root, "assets/brand/praiamar-dark-original.png");
const background = "#F5F3EE";

async function icon(size, padding) {
  const inner = Math.round(size * (1 - padding * 2));
  const mark = await sharp(source).extract(crop).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } }).composite([{ input: mark, gravity: "center" }]).png().toBuffer();
}

await writeFile(resolve(root, "app/icon.png"), await icon(512, 0.14));
await writeFile(resolve(root, "app/apple-icon.png"), await icon(180, 0.16));

// favicon.ico: 16, 32 and 48 px PNG entries.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => icon(s, 0.08)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
await writeFile(resolve(root, "app/favicon.ico"), Buffer.concat([header, ...images]));
console.log("app/icon.png, app/apple-icon.png, app/favicon.ico");
