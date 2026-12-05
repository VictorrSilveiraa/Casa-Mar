/**
 * Ambientes (04/12/2026): web copies of the owner's numbered photos ("piscina (1).jpg", "deck (4).jpg"…).
 * The originals stay untouched at the project root; this writes 2400 px copies to assets/ambientes,
 * 3200 px for the photos shown full width or as a chapter cover (sharper on large and retina screens, 05/12/2026),
 * plus the page banner (3200 × 2133) and its 3:4 phone crop (1440 × 1920), both from "piscina (4).jpg" (05/12/2026).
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
// Full-width and chapter-cover photos: larger copies (mark them "hd" in lib/images.ts for the higher AVIF/WebP quality).
const large = new Set(["piscina (1).jpg", "cozinha gurmet (3).jpg", "rooftop (3).jpg", "deck (4).jpg", "vista mar (1).jpg"]);

for (const [prefix, name] of Object.entries(groups)) {
  for (const file of files.filter((entry) => entry.startsWith(`${prefix} (`) && entry.endsWith(".jpg"))) {
    const number = file.match(/\((\d+)\)/)[1];
    const target = resolve(output, `casa-praiamar-${name}-${number}.jpg`);
    // Long side 2400 px (3200 px for the large ones), whatever the orientation.
    const side = large.has(file) ? 3200 : 2400;
    await sharp(resolve(root, file)).rotate().resize({ width: side, height: side, fit: "inside", withoutEnlargement: true }).jpeg({ quality: large.has(file) ? 92 : 90, mozjpeg: true }).toFile(target);
    console.log(`${file} → ${target}`);
  }
}

// Banner (05/12/2026): the pool at dusk, in front of the gourmet kitchen. Desktop 3:2; phones get a 3:4 crop of the same photo.
const banner = resolve(root, "piscina (4).jpg");
await sharp(banner).rotate().resize({ width: 3200, height: 2133, fit: "cover", position: "centre" }).jpeg({ quality: 92, mozjpeg: true }).toFile(resolve(output, "casa-praiamar-ambientes-banner.jpg"));
const { width, height } = await sharp(banner).metadata();
const cropWidth = Math.round(height * 0.75);
await sharp(banner).rotate()
  .extract({ left: Math.round((width - cropWidth) * 0.5), top: 0, width: cropWidth, height })
  .resize({ width: 1440, height: 1920 })
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile(resolve(output, "casa-praiamar-ambientes-banner-mobile.jpg"));
console.log("banner ok");
