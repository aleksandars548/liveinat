import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIST = path.join(ROOT, 'dist');
const src = path.join(DIST, 'sitemap-0.xml');
const dest = path.join(DIST, 'sitemap.xml');

if (!fs.existsSync(src)) {
  throw new Error('Expected dist/sitemap-0.xml to exist after astro build');
}

fs.copyFileSync(src, dest);
console.log('Synced dist/sitemap-0.xml -> dist/sitemap.xml');
