import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIST = path.join(ROOT, 'dist');
const MANIFEST_PATH = path.join(ROOT, 'url-manifest.txt');

const errors = [];
const warnings = [];

// 1. Check 100% URL Parity against url-manifest.txt
const manifest = fs
  .readFileSync(MANIFEST_PATH, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean);

const missingPages = [];
for (const rel of manifest) {
  const full = path.join(DIST, rel);
  if (!fs.existsSync(full)) missingPages.push(rel);
}
if (missingPages.length) {
  errors.push(`Missing ${missingPages.length} manifest URLs in dist/: ${missingPages.join(', ')}`);
}

// 2. Check all 6 provided .webp images exist in dist/images/
const expectedWebp = [
  'hero-vienna.webp',
  'city-vienna.webp',
  'city-graz.webp',
  'city-salzburg.webp',
  'city-innsbruck.webp',
  'city-linz.webp'
];
for (const img of expectedWebp) {
  const p = path.join(DIST, 'images', img);
  if (!fs.existsSync(p)) errors.push(`Missing image in dist/images/: ${img}`);
}

// 3. Check static root artifacts in dist/
for (const staticFile of ['robots.txt', 'CNAME', '.nojekyll', 'favicon.ico', 'site.webmanifest', 'sitemap.xml', 'sitemap-index.xml', 'sitemap-0.xml']) {
  if (!fs.existsSync(path.join(DIST, staticFile))) {
    errors.push(`Missing static file in dist/: ${staticFile}`);
  }
}

// 4. Inspect every built HTML file in dist/
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

// Build map of existing files and element IDs per HTML file for link/anchor validation
const htmlFiles = [];
function walkHtml(dir, relBase = '') {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    const rel = relBase ? `${relBase}/${ent.name}` : ent.name;
    if (ent.isDirectory()) walkHtml(full, rel);
    else if (ent.name.endsWith('.html')) htmlFiles.push({ rel, full });
  }
}
walkHtml(DIST);

const idMap = new Map();
for (const { rel, full } of htmlFiles) {
  const html = fs.readFileSync(full, 'utf8');
  const ids = new Set();
  const dupIds = [];
  const idRe = /\bid="([^"]+)"/g;
  let m;
  while ((m = idRe.exec(html)) !== null) {
    if (ids.has(m[1])) dupIds.push(m[1]);
    ids.add(m[1]);
  }
  idMap.set('/' + rel, ids);
  if (rel === 'index.html') idMap.set('/', ids);
  if (dupIds.length) {
    errors.push(`Duplicate IDs in ${rel}: ${[...new Set(dupIds)].join(', ')}`);
  }
}

let brokenLinks = 0;
let brokenAssets = 0;
let emojiHits = 0;

for (const { rel, full } of htmlFiles) {
  const html = fs.readFileSync(full, 'utf8');

  // Legacy CSS check
  if (html.includes('styles.20260902-2041.css')) {
    errors.push(`Legacy stylesheet still referenced in ${rel}`);
  }

  // Astro CSS bundle check
  if (!/\/_astro\/[^"']+\.css/.test(html)) {
    errors.push(`Missing Astro bundled CSS in ${rel}`);
  }

  // Canonical check
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const expectedCanon = rel === 'index.html'
    ? 'https://liveinaustria.com/'
    : `https://liveinaustria.com/${rel}`;
  if (!canonMatch || canonMatch[1] !== expectedCanon) {
    errors.push(`Canonical mismatch in ${rel}: got "${canonMatch ? canonMatch[1] : 'NONE'}", expected "${expectedCanon}"`);
  }

  // Exactly 1 H1
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    errors.push(`Expected 1 <h1> in ${rel}, found ${h1Count}`);
  }

  // AdSense strictly once in <head>
  const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
  const headHtml = headMatch ? headMatch[1] : '';
  const adsenseHeadCount = (headHtml.match(/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/g) || []).length;
  const adsenseTotalCount = (html.match(/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/g) || []).length;
  if (adsenseHeadCount !== 1 || adsenseTotalCount !== 1) {
    errors.push(`AdSense script count invalid in ${rel} (head=${adsenseHeadCount}, total=${adsenseTotalCount})`);
  }

  // Homepage verification tags
  if (rel === 'index.html') {
    if (!headHtml.includes('Dl3tQFBiXrqVylnR7GN4rndZBT_5wpr-WqEf46DelD0')) {
      errors.push('Missing GSC verification tag in index.html');
    }
    if (!headHtml.includes('065af9b7-f2bb-4dd7-a559-4023d0f2d034')) {
      errors.push('Missing Impact verification tag in index.html');
    }
    for (const img of expectedWebp) {
      if (!html.includes(`/images/${img}`)) {
        errors.push(`Homepage index.html missing image /images/${img}`);
      }
    }
  }

  // City hub pages must use their .webp photo with width & height
  const cityHubs = new Set(['cities/vienna.html', 'cities/graz.html', 'cities/salzburg.html', 'cities/innsbruck.html', 'cities/linz.html']);
  if (cityHubs.has(rel)) {
    const city = rel.replace(/^cities\/|\.html$/g, '');
    const expectedImg = `/images/city-${city}.webp`;
    if (!html.includes(expectedImg)) {
      errors.push(`City page ${rel} missing ${expectedImg}`);
    }
  }

  // JSON-LD validity
  const ldRe = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let lm;
  while ((lm = ldRe.exec(html)) !== null) {
    try {
      JSON.parse(lm[1]);
    } catch (e) {
      errors.push(`Invalid JSON-LD in ${rel}: ${e.message}`);
    }
  }

  // Zero OS Emojis
  if (emojiRe.test(html)) {
    emojiHits++;
    errors.push(`OS Emoji found in ${rel}`);
  }

  // Images must have width & height
  const imgRe = /<img\b([^>]+)>/gi;
  let im;
  while ((im = imgRe.exec(html)) !== null) {
    const attrs = im[1];
    if (!/\bwidth=/.test(attrs) || !/\bheight=/.test(attrs)) {
      warnings.push(`Image missing explicit width/height in ${rel}: ${attrs.slice(0, 80)}`);
    }
    const srcM = attrs.match(/\bsrc="([^"]+)"/);
    if (srcM && srcM[1].startsWith('/')) {
      const assetPath = path.join(DIST, srcM[1].split('?')[0]);
      if (!fs.existsSync(assetPath)) {
        brokenAssets++;
        errors.push(`Broken img src in ${rel}: ${srcM[1]}`);
      }
    }
  }

  // Check internal href links & anchors (ignore inline <script> template literals)
  const htmlWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const hrefRe = /\bhref="([^"]+)"/g;
  let hm;
  while ((hm = hrefRe.exec(htmlWithoutScripts)) !== null) {
    const href = hm[1].replace(/&#38;|&amp;/g, '&');
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('//') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    ) continue;

    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (targetId && !idMap.get('/' + rel)?.has(targetId)) {
        brokenLinks++;
        errors.push(`Broken same-page anchor in ${rel}: ${href}`);
      }
      continue;
    }

    const [pathPart, hashPart] = href.split('#');
    const cleanPath = pathPart.split('?')[0];
    let resolved;
    if (cleanPath.startsWith('/')) {
      resolved = cleanPath === '/' ? '/index.html' : cleanPath;
    } else {
      const dir = path.posix.dirname('/' + rel);
      resolved = path.posix.normalize(path.posix.join(dir, cleanPath));
    }
    const diskPath = path.join(DIST, resolved.replace(/^\//, ''));
    if (!fs.existsSync(diskPath)) {
      brokenLinks++;
      errors.push(`Broken internal link in ${rel}: ${href} -> ${resolved}`);
    } else if (hashPart && resolved.endsWith('.html')) {
      const targetIds = idMap.get(resolved);
      if (targetIds && !targetIds.has(hashPart)) {
        brokenLinks++;
        errors.push(`Broken anchor link in ${rel}: ${href} (missing #${hashPart} in ${resolved})`);
      }
    }
  }
}

// 5. Check sitemap-0.xml coverage & .html parity
const sitemapXml = fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (sitemapUrls.some((u) => u.includes('404'))) {
  errors.push('sitemap-0.xml should NOT include 404.html');
}
const nonHtmlSitemapUrls = sitemapUrls.filter((u) => u !== 'https://liveinaustria.com/' && !u.endsWith('.html'));
if (nonHtmlSitemapUrls.length) {
  errors.push(`sitemap-0.xml has ${nonHtmlSitemapUrls.length} non-.html URLs (sample: ${nonHtmlSitemapUrls[0]})`);
}
if (sitemapUrls.length !== htmlFiles.length - 1) {
  warnings.push(`sitemap-0.xml has ${sitemapUrls.length} URLs (indexable built HTML count = ${htmlFiles.length - 1})`);
}

// 6. Check JS bundle sizes & CSS bundle size
const astroDir = path.join(DIST, '_astro');
const astroFiles = fs.existsSync(astroDir) ? fs.readdirSync(astroDir) : [];
const cssBundles = astroFiles
  .filter((f) => f.endsWith('.css'))
  .map((f) => ({ file: f, kb: (fs.statSync(path.join(astroDir, f)).size / 1024).toFixed(1) }));

console.log('=== ASTRO VERIFICATION REPORT ===');
console.log(`Manifest URLs expected: ${manifest.length}`);
console.log(`Built HTML pages in dist/: ${htmlFiles.length}`);
console.log(`Sitemap URLs in sitemap-0.xml: ${sitemapUrls.length}`);
console.log(`Astro CSS bundles: ${cssBundles.map((c) => `${c.file} (${c.kb} KB)`).join(', ')}`);
console.log(`Broken internal links/anchors: ${brokenLinks}`);
console.log(`Broken local assets: ${brokenAssets}`);
console.log(`OS Emojis found: ${emojiHits}`);
console.log(`Warnings: ${warnings.length}`);
warnings.forEach((w) => console.log('  WARN:', w));
console.log(`Errors: ${errors.length}`);
errors.forEach((e) => console.log('  ERR:', e));

if (errors.length > 0) {
  process.exit(1);
}
