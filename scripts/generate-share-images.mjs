// Share previews (Open Graph / Twitter): 1200×630 JPEG per page, photo + soft scrim + white Praiamar lockup.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { images } from "../lib/images.ts";
import { brandAssets } from "../lib/brand.ts";
import { shareImages, shareImageSize } from "../lib/share.ts";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "public", "share");
await mkdir(output, { recursive: true });
const { width, height } = shareImageSize;

// Position "x% y%" → sharp crop: resize to cover, then extract around the focal point.
async function cover(source, position) {
  const meta = await sharp(source).metadata();
  const scale = Math.max(width / meta.width, height / meta.height);
  const w = Math.round(meta.width * scale), h = Math.round(meta.height * scale);
  const [px, py] = position.split(" ").map((v) => parseFloat(v) / 100);
  return sharp(source).rotate().resize(w, h).extract({ left: Math.round((w - width) * px), top: Math.round((h - height) * py), width, height }).toBuffer();
}

const { source: logoSource, crop } = brandAssets.header.transparent;
const logoWidth = 440;
const logo = await sharp(resolve(root, logoSource)).extract(crop).resize({ width: logoWidth }).png().toBuffer();
const logoHeight = (await sharp(logo).metadata()).height;

// Scrim: transparent at the middle, darker at the base, so the white lockup reads on any photo.
const scrim = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/>
  </linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);

for (const [page, { image, position }] of Object.entries(shareImages)) {
  const photo = await cover(resolve(root, images[image].source), position);
  await sharp(photo)
    .composite([{ input: scrim }, { input: logo, left: Math.round((width - logoWidth) / 2), top: height - logoHeight - 56 }])
    .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(resolve(output, `${page}.jpg`));
  console.log(`share/${page}.jpg`);
}
