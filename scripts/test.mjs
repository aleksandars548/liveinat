/**
 * Comprehensive verification suite for LiveInAustria.com.
 * Checks all 48 pages: URLs, canonicals, sitemap 1:1 parity, broken links/anchors,
 * duplicate IDs, H1 count, titles/meta descriptions, JSON-LD, external images, JS syntax & calculator math.
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function walkHtml(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (['templates', 'dist', '.git', 'node_modules'].includes(ent.name)) continue;
      walkHtml(full, acc);
    } else if (ent.name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc.sort();
}

function getAttr(tag, name) {
  const re = new RegExp(`${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(re);
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : null;
}

const errors = [];
const warnings = [];

// 1. JS syntax checks
for (const jsFile of ['assets/js/partners.js', 'assets/js/articles.20260902-2041.js', 'assets/js/main.20260902-2041.js', 'assets/js/design.js', 'assets/js/utilities.js']) {
  try {
    execFileSync(process.execPath, ['--check', path.join(root, jsFile)], { stdio: 'pipe' });
  } catch (e) {
    errors.push(`JS syntax error in ${jsFile}: ${e.stderr?.toString() || e.message}`);
  }
}

// 2. Article JSON integrity checks
const jsonFiles = fs.readdirSync(path.join(root, 'content/articles')).filter(f => f.endsWith('.json')).sort();
if (jsonFiles.length < 29) errors.push(`Expected >=29 article JSONs, found ${jsonFiles.length}`);
for (const f of jsonFiles) {
  const stem = path.basename(f, '.json');
  const d = JSON.parse(fs.readFileSync(path.join(root, 'content/articles', f), 'utf8'));
  const out = fs.readFileSync(path.join(root, 'articles', `${stem}.html`), 'utf8').replace(/\r\n/g, '\n');
  if (!out.includes(d.content.replace(/\r\n/g, '\n'))) errors.push(`Compiled article out of sync with JSON: ${stem}`);
  if (!out.includes(d.header.replace(/\r\n/g, '\n')) || !out.includes(d.breadcrumbs.replace(/\r\n/g, '\n'))) errors.push(`Header/breadcrumbs mismatch: ${stem}`);
}

// 3. Full 48-page HTML & SEO checks
const pages = walkHtml(root);
if (pages.length < 51) errors.push(`Expected >=51 HTML pages, found ${pages.length}`);

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));

const pageIds = {};
for (const p of pages) {
  const rel = path.relative(root, p).replace(/\\/g, '/');
  const raw = fs.readFileSync(p, 'utf8');
  pageIds[rel] = new Set([...raw.matchAll(/\bid\s*=\s*"([^"]+)"/gi)].map(m => m[1]));
}

const canonicals = new Set();
const inlinksAll = {};
const inlinksMain = {};
let externalImgCount = 0;

for (const p of pages) {
  const rel = path.relative(root, p).replace(/\\/g, '/');
  const raw = fs.readFileSync(p, 'utf8');

  // H1 count
  const h1s = [...raw.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
  if (h1s.length !== 1) errors.push(`${rel}: expected 1 H1, found ${h1s.length}`);

  // Duplicate IDs
  const seenIds = new Set();
  for (const m of raw.matchAll(/\bid\s*=\s*"([^"]+)"/gi)) {
    if (seenIds.has(m[1])) errors.push(`${rel}: duplicate id="${m[1]}"`);
    seenIds.add(m[1]);
  }

  // Title & meta description
  const titleM = raw.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleM ? titleM[1].replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim() : '';
  if (!title) errors.push(`${rel}: missing <title>`);
  if (rel !== '404.html' && title.length > 62) warnings.push(`${rel}: title > 62 chars (${title.length}): ${title}`);

  const metas = [...raw.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
  const metaMap = {}, ogMap = {};
  for (const m of metas) {
    const n = getAttr(m, 'name'), pr = getAttr(m, 'property'), c = getAttr(m, 'content');
    if (n && c !== null) metaMap[n.toLowerCase()] = c;
    if (pr && c !== null) ogMap[pr.toLowerCase()] = c;
  }
  const desc = metaMap['description'] || '';
  if (!desc) errors.push(`${rel}: missing meta description`);
  else if (rel !== '404.html' && (desc.length < 105 || desc.length > 165)) {
    warnings.push(`${rel}: description length ${desc.length}`);
  }
  if (!ogMap['og:title'] || !ogMap['og:description'] || !ogMap['og:image']) {
    errors.push(`${rel}: missing required OpenGraph tags`);
  }

  // Canonical & sitemap parity
  const isNoindex = /noindex/i.test(metaMap['robots'] || '');
  let canonical = '';
  for (const m of raw.matchAll(/<link\b[^>]*>/gi)) {
    if ((getAttr(m[0], 'rel') || '').includes('canonical')) canonical = getAttr(m[0], 'href') || '';
  }
  if (!canonical) errors.push(`${rel}: missing canonical`);
  else {
    canonicals.add(canonical);
    if (canonical.endsWith('/index.html')) errors.push(`${rel}: canonical should use / instead of /index.html`);
    if (rel !== '404.html' && !isNoindex && !sitemapUrls.has(canonical)) {
      errors.push(`${rel}: indexable canonical not in sitemap.xml (${canonical})`);
    }
    if (isNoindex && sitemapUrls.has(canonical)) {
      errors.push(`${rel}: noindex page should not be in sitemap.xml (${canonical})`);
    }
  }

  // JSON-LD parse check
  const ldBlocks = [...raw.matchAll(/<script\b[^>]*type\s*=\s*"application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of ldBlocks) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD: ${e.message}`); }
  }

  // AdSense verification: exact script inside <head>, strictly once per page
  const headMatch = raw.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  const headHtml = headMatch ? headMatch[1] : '';
  const adsenseAll = [...raw.matchAll(/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-3315778921859949/gi)].length;
  const adsenseHead = [...headHtml.matchAll(/<script\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-3315778921859949"[\s\r\n]+crossorigin="anonymous"><\/script>/g)].length;
  if (adsenseHead !== 1 || adsenseAll !== 1) {
    errors.push(`${rel}: expected exact AdSense script once in <head> (head=${adsenseHead}, total=${adsenseAll})`);
  }

  // Zero OS emojis / raw UI glyphs check
  const emojiMatches = raw.match(/(?:[\u{1F1E6}-\u{1F1FF}]{2}|[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B50}\u{2B55}\u{FE0F}])/gu);
  if (emojiMatches) {
    errors.push(`${rel}: contains forbidden OS emoji/symbol (${[...new Set(emojiMatches)].join(' ')})`);
  }

  // External images check
  for (const m of raw.matchAll(/<img\b[^>]*>/gi)) {
    const src = getAttr(m[0], 'src') || '';
    if (src.startsWith('http://') || src.startsWith('https://')) {
      externalImgCount++;
      warnings.push(`${rel}: external image ${src}`);
    }
  }

  // Broken internal links & anchors
  const mainMatch = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[1] : '';

  for (const m of raw.matchAll(/<(?:a|link|script|img)\b[^>]*>/gi)) {
    const href = getAttr(m[0], 'href') || getAttr(m[0], 'src') || '';
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('data:') || href.startsWith('javascript:')) continue;
    const [pPart, frag] = href.split('#');
    const cleanPath = pPart.split('?')[0];
    if (!cleanPath) {
      if (frag && !pageIds[rel].has(frag)) errors.push(`${rel}: broken same-page anchor #${frag}`);
      continue;
    }
    const target = cleanPath === '/'
      ? path.join(root, 'index.html')
      : (cleanPath.startsWith('/')
        ? path.join(root, cleanPath.slice(1))
        : path.resolve(path.dirname(p), decodeURIComponent(cleanPath)));
    if (!fs.existsSync(target)) {
      errors.push(`${rel}: broken local asset/link "${href}"`);
    } else if (m[0].toLowerCase().startsWith('<a')) {
      const trel = path.relative(root, target).replace(/\\/g, '/');
      inlinksAll[trel] = (inlinksAll[trel] || 0) + 1;
      if (frag && pageIds[trel] && !pageIds[trel].has(frag)) {
        errors.push(`${rel}: broken cross-page anchor "${href}"`);
      }
    }
  }

  for (const m of mainHtml.matchAll(/<a\b[^>]*>/gi)) {
    const href = getAttr(m[0], 'href') || '';
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) continue;
    const cleanPath = href.split('#')[0].split('?')[0];
    if (!cleanPath) continue;
    const target = cleanPath === '/'
      ? path.join(root, 'index.html')
      : (cleanPath.startsWith('/')
        ? path.join(root, cleanPath.slice(1))
        : path.resolve(path.dirname(p), decodeURIComponent(cleanPath)));
    if (fs.existsSync(target)) {
      const trel = path.relative(root, target).replace(/\\/g, '/');
      inlinksMain[trel] = (inlinksMain[trel] || 0) + 1;
    }
  }
}

for (const u of sitemapUrls) {
  if (!canonicals.has(u)) errors.push(`Sitemap URL has no matching page canonical: ${u}`);
}

// 4. Verify salary calculator math if exported/available
const mainJsCode = fs.readFileSync(path.join(root, 'assets/js/main.20260902-2041.js'), 'utf8');
if (!mainJsCode.includes('setupSalaryCalculator')) {
  errors.push('main.20260902-2041.js missing setupSalaryCalculator()');
} else {
  const m = mainJsCode.match(/function calculateAustrianSalary\([\s\S]*?\n  \}/);
  if (m) {
    const fn = vm.runInNewContext(`(${m[0]})`);
    const r2026 = fn(3000, '2026', 'standard');
    const r2027 = fn(3000, '2027', 'standard');
    const rLow = fn(500, '2026', 'standard');
    if (!(r2026.annualGross === 42000 && r2026.regularMonthlyNet > 2000 && r2026.regularMonthlyNet < 2350)) {
      errors.push(`Salary calc 2026 €3,000 out of expected range: ${JSON.stringify(r2026)}`);
    }
    if (!(r2027.annualGross === 42000 && r2027.regularMonthlyNet >= r2026.regularMonthlyNet - 5)) {
      errors.push(`Salary calc 2027 €3,000 unexpected: ${JSON.stringify(r2027)}`);
    }
    if (rLow.regularMonthlySv !== 0 || rLow.regularMonthlyTax !== 0) {
      errors.push(`Salary calc Geringfügigkeit €500 should have 0 SV/tax: ${JSON.stringify(rLow)}`);
    }
  }
}

// Check static blog.html links
const blogRaw = fs.readFileSync(path.join(root, 'blog.html'), 'utf8');
const blogCards = (blogRaw.match(/class="card-link"/g) || []).length;
if (blogCards < 33) errors.push(`blog.html has only ${blogCards} pre-rendered static guide cards (expected >= 33)`);

// Check orphans (pages with < 2 total static inlinks excluding 404)
const orphans = pages
  .map(p => path.relative(root, p).replace(/\\/g, '/'))
  .filter(rel => rel !== '404.html' && (inlinksAll[rel] || 0) < 2);

const summary = {
  total_pages: pages.length,
  sitemap_urls: sitemapUrls.size,
  article_json_checks: jsonFiles.length,
  blog_static_cards: blogCards,
  external_images: externalImgCount,
  orphan_pages_under_2_inlinks: orphans,
  errors_count: errors.length,
  warnings_count: warnings.length
};

console.log(JSON.stringify(summary, null, 2));
if (warnings.length) {
  console.log('\nWARNINGS:');
  warnings.forEach(w => console.log('  -', w));
}
if (errors.length) {
  console.log('\nERRORS:');
  errors.forEach(e => console.log('  -', e));
  process.exit(1);
}
console.log('\nALL CHECKS PASSED.');
