import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { images, imageWidths } from "../lib/images.ts";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "public", "media");
await mkdir(output, { recursive: true });

// Optional filter: node scripts/optimize-images.mjs hero-entardecer hero-entardecer-mobile
const only = process.argv.slice(2);
for (const image of Object.values(images).filter((entry) => !only.length || only.includes(entry.slug))) {
  const source = resolve(root, image.source);
  for (const width of imageWidths(image.width)) {
    for (const format of ["avif", "webp"]) {
      const target = resolve(output, `${image.slug}-${width}.${format}`);
      await sharp(source)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        // "hd" images (banners and full-width photos, 05/12/2026) keep more detail: they fill large and retina screens.
        .toFormat(format, format === "avif" ? { quality: image.hd ? 64 : image.slug.startsWith("hero-") ? 48 : 53, effort: 5 } : { quality: image.hd ? 86 : 78, effort: 5 })
        .toFile(target);
      console.log(`${image.slug} ${width}px ${format}`);
    }
  }
}
