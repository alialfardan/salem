// Runs after "vite build". Turns every photo in dist/photos, as it came from a
// phone or camera, into a web copy and a small copy. The copies carry no
// location or camera data. The uploaded file itself is not published.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const ROOT = 'dist/photos';
const files = (await readdir(ROOT, { recursive: true })).filter((file) => /\.(jpe?g|png|webp)$/i.test(file));

await Promise.all(
  files.map(async (file) => {
    const input = await readFile(join(ROOT, file));
    const name = /\.webp$/i.test(file) ? file : `${file}.webp`;
    const small = join(ROOT, 'small', name);
    try {
      const { width, exif, format } = await sharp(input).metadata();
      await mkdir(dirname(small), { recursive: true });
      await sharp(input).rotate().resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true }).webp({ quality: 75 }).toFile(small);
      const ready = format === 'webp' && width <= 1600 && !exif;
      if (!ready) {
        const large = await sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
        await writeFile(join(ROOT, name), large);
      }
    } catch (error) {
      // One damaged upload must not stop the other changes from being published.
      console.warn(`::warning::Photo skipped: ${file} (${error.message})`);
    }
    if (name !== file) await rm(join(ROOT, file));
  })
);
console.log(`${files.length} photos prepared`);
