/**
 * Quem somos (07/12/2026): web copies of the owner's photos for the "Quem somos" page.
 * The originals ("Quem somos.jpg", "LARI-*.jpg", "vista mar (6).jpg") stay untouched at the project root;
 * this writes the copies to assets/quem-somos. Full-width and cover photos: 3200 px (marked "hd" in lib/images.ts);
 * the others: 2400 px. Two photos get a crop made here, so the page never stretches or squeezes a frame:
 *   - the banner's 3:4 phone crop ("Quem somos.jpg"), taken from the middle of the house and the pool;
 *   - the portrait of the first chapter ("LARI-02114.jpg": the lounger, the palms and a kite), 3:4.
 * Then: node scripts/optimize-images.mjs <slugs> (or npm run images:optimize) for AVIF/WebP.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "assets", "quem-somos");
await mkdir(output, { recursive: true });

const jpeg = (quality = 90) => ({ quality, mozjpeg: true });
const source = (file) => sharp(resolve(root, file)).rotate();
const save = async (pipeline, name) => {
  const target = resolve(output, name);
  await pipeline.jpeg(jpeg(name.includes("-hd") ? 92 : 90)).toFile(target);
  console.log(target);
};

// Plain copies: [original, name, long side].
const copies = [
  ["LARI-02131.jpg", "casa-praiamar-quem-somos-fachada-hd.jpg", 3200],
  ["vista mar (6).jpg", "casa-praiamar-quem-somos-kitesurf-hd.jpg", 3200],
  ["LARI-01862.jpg", "casa-praiamar-quem-somos-frase-hd.jpg", 3200],
  ["LARI-02137.jpg", "casa-praiamar-quem-somos-deck-mar.jpg", 2400],
  ["LARI-02306.jpg", "casa-praiamar-quem-somos-coqueiros-mar.jpg", 2400],
  ["LARI-01623.jpg", "casa-praiamar-quem-somos-pergolado.jpg", 2400],
];
for (const [file, name, side] of copies) {
  await save(source(file).resize({ width: side, height: side, fit: "inside", withoutEnlargement: true }), name);
}

// Banner: the house and the pool at nightfall. Desktop 3:2; phones get a 3:4 crop of the same photo.
const banner = "Quem somos.jpg";
await save(source(banner).resize({ width: 3200, height: 2133, fit: "cover", position: "centre" }), "casa-praiamar-quem-somos-banner-hd.jpg");
{
  const { width, height } = await sharp(resolve(root, banner)).metadata();
  const cropWidth = Math.round(height * 0.75);
  const left = Math.round((width - cropWidth) * 0.34);
  await save(source(banner).extract({ left, top: 0, width: cropWidth, height }).resize({ width: 1440, height: 1920 }), "casa-praiamar-quem-somos-banner-mobile-hd.jpg");
}

// First chapter: a 3:4 portrait around the lounger, the palms and the kite.
{
  const file = "LARI-02114.jpg";
  const { width, height } = await sharp(resolve(root, file)).metadata();
  const cropWidth = Math.round(height * 0.75);
  const left = Math.round((width - cropWidth) * 0.6);
  await save(source(file).extract({ left, top: 0, width: cropWidth, height }).resize({ width: 1800, height: 2400 }), "casa-praiamar-quem-somos-origem.jpg");
}
console.log("ok");
