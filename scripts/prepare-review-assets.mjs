import sharp from "sharp";
import { generateBrandAssets } from "./brand-assets.mjs";
await generateBrandAssets();
for (const width of [640, 1200])
  await sharp("images/coach.jpeg")
    .rotate()
    .resize({ width })
    .webp({ quality: 82 })
    .toFile(`public/images/coach-${width}.webp`);
for (const [source, destination] of [
  ["images/pickleball-thane.jpeg", "pickleball-thane"],
  ["images/partners/fast-and-up-color.png", "fast-and-up"],
  ["images/partners/traction-official.png", "traction-official"],
])
  await sharp(source)
    .rotate()
    .trim({ threshold: 15 })
    .resize({ width: 600, withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(`public/images/partners/${destination}.webp`);
console.log(
  "Prepared transparent brand mark, coaching photos, and new partner logos.",
);
