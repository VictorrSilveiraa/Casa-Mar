/**
 * Experiências (08/12/2026): web copies of the owner's photos used only on the Experiências page.
 * The originals ("noite.jpg") stay untouched at the project root; this writes 2400 px copies to assets/experiencias.
 * Then: node scripts/optimize-images.mjs <slugs> (or npm run images:optimize) for AVIF/WebP.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "assets", "experiencias");
await mkdir(output, { recursive: true });

// [original, name, long side]
const copies = [
  ["noite.jpg", "casa-praiamar-experiencias-noite.jpg", 2400],
];
for (const [file, name, side] of copies) {
  const target = resolve(output, name);
  await sharp(resolve(root, file)).rotate().resize({ width: side, height: side, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 90, mozjpeg: true }).toFile(target);
  console.log(target);
}

// Banner (08/12/2026): "BANNER EXPERIENCIAS.jpg", the courtyard at dusk. Desktop 3:2 at 3200 px ("hd"); phones get a 3:4 crop
// (the house, the pergola and the edge of the pool) so the title never sits on a stretched or squeezed frame.
const banner = "BANNER EXPERIENCIAS.jpg";
const photo = () => sharp(resolve(root, banner)).rotate();
await photo().resize({ width: 3200, withoutEnlargement: true }).jpeg({ quality: 92, mozjpeg: true }).toFile(resolve(output, "casa-praiamar-experiencias-banner-hd.jpg"));
await photo().extract({ left: 1700, top: 0, width: 2973, height: 3964 }).resize({ width: 1440, height: 1920 }).jpeg({ quality: 92, mozjpeg: true }).toFile(resolve(output, "casa-praiamar-experiencias-banner-mobile-hd.jpg"));
console.log("banner ok");
