import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { home } from './pages/home.mjs';

const src = dirname(fileURLToPath(import.meta.url));
const root = resolve(src, '..');
const dist = resolve(root, 'dist');
const coverage = JSON.parse(await readFile(resolve(src, 'data/coverage.json'), 'utf8'));

for (const [zip, status] of Object.entries(coverage)) {
  if (!/^\d{5}$/.test(zip) || !['usual', 'extended'].includes(status)) {
    throw new Error('Invalid coverage record: ' + zip);
  }
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(resolve(src, 'assets'), resolve(dist, 'assets'), { recursive: true });
await writeFile(resolve(dist, 'index.html'), home());
await writeFile(resolve(dist, 'assets/scripts/coverage-data.js'), 'window.FOUR_DRY_OUT_COVERAGE = Object.freeze(' + JSON.stringify(coverage) + ');\n');
await writeFile(resolve(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log('Built development-only static homepage to dist/ (noindex, forms not connected).');
