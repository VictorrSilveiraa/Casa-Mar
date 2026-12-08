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
