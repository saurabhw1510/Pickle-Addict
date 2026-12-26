import sharp from "sharp";
import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const output = "public/images";
await mkdir(output, { recursive: true });
for (const filename of await readdir("images")) {
  if (!/\.(jpe?g|png)$/i.test(filename)) continue;
  const name = path.parse(filename).name;
  if (name === "logo_main") {
    await sharp(path.join("images", filename))
      .rotate()
      .resize({ width: 256, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(path.join(output, "logo-main.webp"));
    continue;
  }
  for (const width of [640, 1280, 1920]) {
    await sharp(path.join("images", filename))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(output, `${name}-${width}.webp`));
  }
}
const sourceIndex = process.argv.indexOf("--events-source");
if (sourceIndex !== -1) {
  const source = process.argv[sourceIndex + 1];
  if (!source || source.startsWith("--"))
    throw new Error(
      "--events-source requires a directory of numbered originals (00.jpeg, 01.jpeg, …).",
    );
  const manifest = JSON.parse(
    await readFile("images/events/manifest.json", "utf8"),
  );
  const destination = path.join(output, "events");
  await mkdir(destination, { recursive: true });
  let originalBytes = 0;
  let optimizedBytes = 0;
  for (const [index, photo] of manifest.entries()) {
    const original = path.join(
      source,
      `${String(index).padStart(2, "0")}.jpeg`,
    );
    originalBytes += (await stat(original)).size;
    for (const width of [640, 1280, 1920]) {
      const target = path.join(destination, `${photo.slug}-${width}.webp`);
      await sharp(original)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 76, effort: 5 })
        .toFile(target);
      optimizedBytes += (await stat(target)).size;
    }
  }
  console.log(
    `${manifest.length} event photos: ${(originalBytes / 1e6).toFixed(1)} MB original → ${(optimizedBytes / 1e6).toFixed(1)} MB for all three responsive sizes (${(100 * (1 - optimizedBytes / originalBytes)).toFixed(1)}% smaller).`,
  );
}
console.log("Optimized responsive photos written to public/images.");
