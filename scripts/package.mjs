/**
 * Package clean production static site into dist/, excluding internal reports & dev files.
 * Node.js (zero dependencies). Mirrors scripts/package.py.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const EXCLUDE_NAMES = new Set([
  'dist', '.openai', 'scripts', 'content', 'templates', '.git',
  'validation-results.json'
]);

if (fs.existsSync(dist)) fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
  if (EXCLUDE_NAMES.has(ent.name) || ent.name.toLowerCase().endsWith('.md')) continue;
  const src = path.join(root, ent.name);
  const dst = path.join(dist, ent.name);
  fs.cpSync(src, dst, { recursive: true });
}

console.log(`Packaged clean production site to ${dist}`);
