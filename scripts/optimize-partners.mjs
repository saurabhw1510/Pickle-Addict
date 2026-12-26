import sharp from "sharp";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import path from "node:path";

const output = "public/images/partners";
await mkdir(output, { recursive: true });
for (const [name, source] of [
  ["lita7", "images/lita.jpeg"],
  ["playmakers", "images/pick-makers.jpeg"],
  ["total-sports", "images/totlal.jpeg"],
  ["traction", "images/logo.jpeg"],
]) {
  // The LITA7 source has a faint frame around the black canvas; exclude that frame.
  const input =
    name === "lita7"
      ? await sharp(source)
          .extract({ left: 80, top: 500, width: 960, height: 500 })
          .png()
          .toBuffer()
      : source;
  await sharp(input)
    .rotate()
    .trim({ threshold: 20 })
    .resize({
      width: 600,
      height: 260,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 90 })
    .toFile(path.join(output, `${name}.webp`));
}
// The supplied PDF is an official Zyrex logo sheet. Extract its black horizontal variant.
const temporary = await mkdtemp(path.join(tmpdir(), "pickleaddict-partners-"));
try {
  const prefix = path.join(temporary, "zyrex");
  await promisify(execFile)("pdftoppm", [
    "-f",
    "1",
    "-singlefile",
    "-scale-to",
    "2800",
    "-png",
    "images/Z logo_All logos.pdf",
    prefix,
  ]);
  const crop = await sharp(`${prefix}.png`)
    .extract({ left: 1995, top: 750, width: 660, height: 150 })
    .png()
    .toBuffer();
  await sharp(crop)
    .trim({ threshold: 20 })
    .resize({
      width: 600,
      height: 260,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 90 })
    .toFile(path.join(output, "zyrex.webp"));
} finally {
  await rm(temporary, { recursive: true, force: true });
}
console.log("Optimized five supplied partner logos.");
