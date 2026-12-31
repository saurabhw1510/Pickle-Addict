import sharp from "sharp";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const run = promisify(execFile);
const root = path.resolve("images");
const output = path.resolve("public/images/collections");
const manifestPath = path.resolve("src/data/eventCollections.json");
const collections = ["pickleaddict-nights", "atp-events", "after-hours"];
const nightsReplacements = {
  "File – 2026-04-18T18_45_31 (4).jpeg": "eve-1.jpeg",
  "im.jpeg": "about-1.jpeg",
};
const atpReplacements = {
  "MNP03457.jpeg": "takla.jpeg",
};
const temp = await mkdtemp(path.join(os.tmpdir(), "pickleball-collections-"));
const manifest = {};

try {
  for (const collection of collections) {
    const files = (await readdir(path.join(root, collection)))
      .filter((file) => /\.(jpe?g|png|heic)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    const destination = path.join(output, collection);
    await mkdir(destination, { recursive: true });
    manifest[collection] = [];
    let optimizedBytes = 0;

    for (const [index, file] of files.entries()) {
      const replacement =
        collection === "pickleaddict-nights"
          ? nightsReplacements[file]
          : collection === "atp-events"
            ? atpReplacements[file]
            : null;
      const original = replacement
        ? path.join(root, replacement)
        : path.join(root, collection, file);
      let source = original;
      if (/\.heic$/i.test(file)) {
        await run("qlmanage", ["-t", "-s", "1920", "-o", temp, original]);
        source = path.join(temp, `${file}.png`);
      }

      const slug = `${collection}-${String(index + 1).padStart(2, "0")}`;
      const versions = [];
      for (const width of [640, 1280, 1920]) {
        const target = path.join(destination, `${slug}-${width}.webp`);
        const info = await sharp(source)
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78, effort: 5 })
          .toFile(target);
        optimizedBytes += info.size;
        versions.push({
          width: info.width,
          path: `/images/collections/${collection}/${slug}-${width}.webp`,
        });
      }
      manifest[collection].push({
        source: replacement || file,
        width: versions[1].width,
        height: (
          await sharp(path.join(destination, `${slug}-1280.webp`)).metadata()
        ).height,
        image: versions[1].path,
        fullImage: versions[2].path,
        srcSet: versions
          .map(({ path: src, width }) => `${src} ${width}w`)
          .join(", "),
      });
    }
    console.log(
      `${collection}: ${files.length} photos, ${(optimizedBytes / 1e6).toFixed(1)} MB total`,
    );
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
