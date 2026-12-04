/**
 * Ambientes (04/12/2026): web copies of the owner's numbered photos ("piscina (1).jpg", "deck (4).jpg"…).
 * The originals stay untouched at the project root; this writes 2400 px copies to assets/ambientes,
 * plus the page banner (2880 × 1920) and its 3:4 phone crop, both from "rooftop (3).jpg".
 * Then: node scripts/optimize-images.mjs <slugs> (or npm run images:optimize) for AVIF/WebP.
 */
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "assets", "ambientes");
await mkdir(output, { recursive: true });

const groups = { "piscina": "piscina", "cozinha gurmet": "cozinha", "rooftop": "rooftop", "deck": "deck", "vista mar": "vista-mar" };
// Left out of the page (near-duplicates of a sharper frame): cozinha 2 (≈ 3), cozinha 5 (≈ 4), deck 3 (≈ 2).
const unused = new Set(["cozinha gurmet (2).jpg", "cozinha gurmet (5).jpg", "deck (3).jpg"]);
const files = (await readdir(root)).filter((file) => !unused.has(file));

for (const [prefix, name] of Object.entries(groups)) {
  for (const file of files.filter((entry) => entry.startsWith(`${prefix} (`) && entry.endsWith(".jpg"))) {
    const number = file.match(/\((\d+)\)/)[1];
    const target = resolve(output, `casa-praiamar-${name}-${number}.jpg`);
    // Long side 2400 px, whatever the orientation.
    await sharp(resolve(root, file)).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 90, mozjpeg: true }).toFile(target);
    console.log(`${file} → ${target}`);
  }
}

// Banner: the rooftop at sunset, kites over the sea. Desktop 3:2; phones get a 3:4 crop of the same photo.
const banner = resolve(root, "rooftop (3).jpg");
await sharp(banner).rotate().resize({ width: 2880, height: 1920, fit: "cover", position: "centre" }).jpeg({ quality: 90, mozjpeg: true }).toFile(resolve(output, "casa-praiamar-ambientes-banner.jpg"));
const { width, height } = await sharp(banner).metadata();
const cropWidth = Math.round(height * 0.75);
await sharp(banner).rotate()
  .extract({ left: Math.round((width - cropWidth) * 0.42), top: 0, width: cropWidth, height })
  .resize({ width: 1200, height: 1600 })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(resolve(output, "casa-praiamar-ambientes-banner-mobile.jpg"));
console.log("banner ok");
