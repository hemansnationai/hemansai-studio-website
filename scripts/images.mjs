// Makes the WebP sizes of every picture in public/products. Run `pnpm images` after adding or changing one.
import { readdir } from 'node:fs/promises';
import sharp from 'sharp';

const dir = new URL('../public/products/', import.meta.url).pathname;
const widths = [320, 640, 960, 1600];

for (const file of (await readdir(dir)).filter((f) => f.endsWith('.jpg'))) {
  for (const width of widths) {
    const { size } = await sharp(dir + file)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(`${dir}${file.replace(/\.jpg$/, '')}-${width}.webp`);
    console.log(`${file} ${width}: ${Math.round(size / 1024)} KB`);
  }
}
