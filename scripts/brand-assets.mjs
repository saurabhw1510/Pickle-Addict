import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

export async function generateBrandAssets() {
  await mkdir("public/images", { recursive: true });
  const emblem = await sharp("images/logo_main.PNG")
    .extract({ left: 80, top: 372, width: 616, height: 632 })
    .png()
    .toBuffer();
  const cutout = await sharp(emblem)
    .composite([
      {
        input: Buffer.from(
          '<svg width="616" height="632"><ellipse cx="308" cy="316" rx="300" ry="307" fill="white"/></svg>',
        ),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();
  for (const name of ["logo-mark", "logo-main"]) {
    await sharp(cutout)
      .resize({ width: 256 })
      .webp({ quality: 90 })
      .toFile(`public/images/${name}.webp`);
  }
  await sharp(cutout).resize(32, 32).png().toFile("public/favicon-32x32.png");
  await sharp(cutout)
    .resize(180, 180)
    .png()
    .toFile("public/apple-touch-icon.png");
  const sizes = [16, 32, 48];
  const icons = await Promise.all(
    sizes.map((size) => sharp(cutout).resize(size, size).png().toBuffer()),
  );
  const header = Buffer.alloc(6 + icons.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icons.length, 4);
  let offset = header.length;
  icons.forEach((icon, index) => {
    const entry = 6 + index * 16;
    header[entry] = sizes[index];
    header[entry + 1] = sizes[index];
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(icon.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += icon.length;
  });
  await writeFile("public/favicon.ico", Buffer.concat([header, ...icons]));
}
