// Draws the Ethiopian patterns in src/patterns: run "node scripts/patterns.mjs" after changing them.
import { writeFileSync } from 'node:fs';

const GOLD = '#fbbf24';
const RED = '#e11d48';
const GREEN = '#10b981';
const CREAM = '#fff4d6';
const VIOLET = '#a855f7';
const STRAW = '#8a5a2b';

const write = (name, width, height, body, extra = '') =>
  writeFileSync(
    new URL(`../src/patterns/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"${extra}>${body}</svg>\n`
  );

/** A woven strip: one square per stitch, joined into one path per color. */
function weave(name, columns, rows, stitch, colorAt) {
  const paths = {};
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const color = colorAt(x, y);
      if (!color) continue;
      let run = 1;
      while (x + run < columns && colorAt(x + run, y) === color) run++;
      paths[color] = `${paths[color] ?? ''}M${x * stitch} ${y * stitch}h${run * stitch}v${stitch}h-${run * stitch}z`;
      x += run - 1;
    }
  }
  const body = Object.entries(paths).map(([color, d]) => `<path fill="${color}" d="${d}"/>`).join('');
  write(name, columns * stitch, rows * stitch, body, ' shape-rendering="crispEdges"');
}

// Tibeb, the embroidered hem of the traditional dress: stepped diamonds between narrow borders.
weave('tibeb', 36, 21, 2, (x, y) => {
  if (y === 0 || y === 20) return GOLD;
  if (y === 2 || y === 18) return x % 4 < 2 ? RED : GREEN;
  if (y < 4 || y > 16) return null;
  const big = Math.abs(x - 9) + Math.abs(y - 10);
  const small = Math.abs(x - 27) + Math.abs(y - 10);
  if (big <= 6) return [CREAM, RED, RED, GOLD, GOLD, GREEN, GREEN][big];
  if (small <= 6) return [GOLD, VIOLET, VIOLET, CREAM, RED, RED, GOLD][small];
  // Small triangles fill the gaps between the diamonds.
  const gap = Math.min(x % 18, 18 - (x % 18));
  const edge = Math.min(y - 4, 16 - y);
  return gap + edge <= 2 ? GOLD : null;
});

// A narrow border for the bottom of the menu.
weave('tibeb-thin', 24, 5, 2, (x, y) => {
  const up = Math.abs((x % 12) - 6) <= y;
  if (up) return x < 12 ? GOLD : RED;
  return 4 - y >= 2 && Math.min(x % 12, 12 - (x % 12)) <= 2 - y ? GREEN : null;
});

// Mesob, the woven table basket, seen from above: straw coils with dyed, stepped rays.
{
  const C = 400;
  const RAYS = 12;
  const STITCHES = 16; // per ray
  const point = (r, a) => `${(C + r * Math.cos(a)).toFixed(1)} ${(C + r * Math.sin(a)).toFixed(1)}`;
  const arc = (r, from, to) => `M${point(r, from)}A${r} ${r} 0 0 1 ${point(r, to)}`;
  const paths = { [STRAW]: '' };
  for (let ring = 0; ring < 38; ring++) {
    const r = 78 + ring * 8.5;
    // Each coil is straw all the way round; the dyed stitches go on top.
    paths[STRAW] += arc(r, 0, Math.PI) + arc(r, Math.PI, 2 * Math.PI);
    const band = ring % 16;
    const reach = (band < 8 ? band : 16 - band) + 0.5;
    const shift = ring % 32 < 16 ? 0 : 0.5;
    for (let ray = 0; ray < RAYS; ray++) {
      const middle = ((ray + shift) / RAYS) * 2 * Math.PI;
      const stitch = (2 * Math.PI) / RAYS / STITCHES;
      const layers = [[reach, ray % 2 ? GREEN : RED], [reach - 3, GOLD], [reach - 5.5, ray % 2 ? RED : GREEN]];
      layers.forEach(([half, color], layer) => {
        if (half <= 0) return;
        const key = `${color} ${layer}`;
        paths[key] = (paths[key] ?? '') + arc(r, middle - half * stitch, middle + half * stitch);
      });
    }
  }
  const body = Object.entries(paths)
    .sort(([a], [b]) => (a === STRAW ? -1 : b === STRAW ? 1 : a.split(' ')[1] - b.split(' ')[1]))
    .map(([key, d]) => `<path stroke="${key.split(' ')[0]}" d="${d}"/>`)
    .join('');
  write('mesob', C * 2, C * 2, body, ' fill="none" stroke-width="7"');
}
