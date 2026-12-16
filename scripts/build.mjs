/**
 * Build modular Viennese Modern Editorial CSS bundle, all article pages,
 * shared header/footer chrome, and static blog index.
 * Node.js (zero dependencies). Mirrors scripts/build.py.
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const ASSET_VER = '20261216v7';
const ADSENSE_SCRIPT = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3315778921859949"\n     crossorigin="anonymous"></script>`;

const CSS_MODULES = ['tokens.css', 'base.css', 'components.css', 'templates.css'];

// 0. Compile & minify modular CSS architecture into single zero-waterfall assets/css/design.css
function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\n\s*/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s*([{}:;,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\band\(/g, 'and (')
    .replace(/calc\(([^)]+)\)/g, (_, expr) => `calc(${expr.replace(/([+-])/g, ' $1 ').replace(/\s{2,}/g, ' ').trim()})`)
    .trim();
}

function buildDesignCss() {
  const banner = `/* Generated from assets/css/{${CSS_MODULES.join(', ')}} by scripts/build.mjs */\n`;
  const combined = CSS_MODULES
    .map(file => fs.readFileSync(path.join(root, 'assets/css', file), 'utf8'))
    .join('\n');
  fs.writeFileSync(path.join(root, 'assets/css/design.css'), `${banner}${minifyCss(combined)}\n`, 'utf8');
}

function renderTemplate(name, data) {
  const tpl = fs.readFileSync(path.join(root, 'templates', name), 'utf8').trim();
  return tpl.replace(/\$([a-zA-Z_][a-zA-Z0-9_]*)/g, (match, key) => (
    Object.prototype.hasOwnProperty.call(data, key) ? String(data[key]) : match
  ));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function formatEditorialDate(isoDate) {
  const m = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(isoDate || '');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = months[Number(m[2]) - 1];
  return monthName ? `${Number(m[3])} ${monthName} ${m[1]}` : isoDate;
}

function headStyles(head, prefix) {
  const cleaned = head
    .replace(/<link[^>]*href="[^"]*design\.css[^"]*"[^>]*>/g, '')
    .replace(/<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>/gi, '')
    .replace(/(<meta\s+name="theme-color"\s+content=")[^"]+(")/gi, '$1#B81D24$2')
    .trimEnd();
  return `${cleaned}\n<link rel="stylesheet" href="${prefix}/assets/css/design.css?v=${ASSET_VER}">\n${ADSENSE_SCRIPT}\n`;
}

function versionScripts(html) {
  return html
    .replace(/assets\/js\/(main|articles)\.20260902-2041\.js(?:\?v=[^"]*)?/g, `assets/js/$1.20260902-2041.js?v=${ASSET_VER}`)
    .replace(/assets\/js\/utilities\.js(?:\?v=[^"]*)?/g, `assets/js/utilities.js?v=${ASSET_VER}`);
}

function catIconSvg(cat) {
  const icons = {
    Documents: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13H8"/><path d="M16 17H8"/><path d="M16 13h-2"/>',
    Moving: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    Money: '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    Work: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    Health: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    Housing: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'German Courses': '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    'Life in Austria': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'
  };
  return `<span class="card-cat-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[cat] || icons.Documents}</svg></span>`;
}

function loadArticleIndex() {
  const articlesJs = fs.readFileSync(path.join(root, 'assets/js/articles.20260902-2041.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(articlesJs, ctx);
  return ctx.window.LIA_ARTICLES || [];
}

function renderStaticBlogCards(list) {
  return list.map(a => {
    const href = a.url.startsWith('/') ? a.url.slice(1) : a.url;
    const isCompare = href.startsWith('comparisons/');
    const isTool = href.includes('salary-calculator') || href.includes('red-white-red-card') || href.includes('freelancing-self-employment') || href.includes('meldezettel-form-helper') || href.includes('austria-letter-generator') || href.includes('cost-of-living-calculator');
    const typePill = isCompare
      ? '<span class="tag type-compare">Comparison</span>'
      : (isTool ? '<span class="tag type-tool">Interactive Tool</span>' : '');
    return `<a class="card-link" href="${escapeHtml(href)}"><article class="card"><div class="tag-row">${catIconSvg(a.category)}<span class="tag">${escapeHtml(a.category)}</span>${typePill}</div><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.description)}</p><div class="meta"><span>${escapeHtml(a.readingTime)}</span><span>Checked ${escapeHtml(formatEditorialDate(a.updated))}</span></div></article></a>`;
  }).join('\n');
}

buildDesignCss();

// 1. Build all article pages from content/articles/*.json
const articleFiles = fs.readdirSync(path.join(root, 'content/articles'))
  .filter(f => f.endsWith('.json'))
  .sort();

for (const file of articleFiles) {
  const fullPath = path.join(root, 'content/articles', file);
  const stem = path.basename(file, '.json');
  const d = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  d.head = headStyles(d.head, '..');
  d.site_header = renderTemplate('header.html', { prefix: '..' });
  d.site_footer = renderTemplate('footer.html', { prefix: '..' });
  const tocMatches = [...d.content.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)];
  d.toc = tocMatches.map(([, id, title]) => `<a href="#${escapeHtml(id)}">${title}</a>`).join('');
  d.scripts = versionScripts(d.scripts);
  d.asset_ver = ASSET_VER;
  fs.writeFileSync(path.join(root, 'articles', `${stem}.html`), renderTemplate('article.html', d), 'utf8');
}

// 2. Inject shared header/footer & design.css/design.js into all non-article pages
function walkHtml(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (['templates', 'articles', 'dist', '.git', 'node_modules'].includes(ent.name)) continue;
      walkHtml(full, acc);
    } else if (ent.name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

const articleIndexList = loadArticleIndex();
const staticBlogCards = renderStaticBlogCards(articleIndexList);
const totalGuideCount = articleIndexList.length;
const totalToolCount = articleIndexList.filter(a => /salary-calculator|red-white-red-card|freelancing-self-employment|meldezettel-form-helper|austria-letter-generator|cost-of-living-calculator/.test(a.url || '')).length;

for (const p of walkHtml(root)) {
  let raw = fs.readFileSync(p, 'utf8');
  const is404 = path.basename(p) === '404.html' && path.dirname(p) === root;
  const prefix = is404 ? '' : (path.dirname(p) === root ? '.' : '..');
  raw = raw.replace(/<noscript><style>\.gov-nav[\s\S]*?<\/noscript>\s*/g, '');
  raw = raw.replace(
    /<div data-include="header"><\/div>|<header class="gov-header">[\s\S]*?<\/header>/,
    () => renderTemplate('header.html', { prefix })
  );
  raw = raw.replace(
    /<div data-include="footer"><\/div>|<footer class="gov-footer">[\s\S]*?<\/footer>/,
    () => renderTemplate('footer.html', { prefix })
  );
  raw = raw.replace(/<head>([\s\S]*?)<\/head>/, (_, inner) => `<head>${headStyles(inner, prefix)}</head>`);
  raw = raw.replace(/<script[^>]*partners\.js[^>]*><\/script>/g, '');
  raw = raw.replace(/<script[^>]*design\.js[^>]*><\/script>/g, '');
  raw = versionScripts(raw);
  raw = raw.replace(
    /(<script[^>]*main\.20260902-2041\.js[^>]*><\/script>)/,
    `<script src="${prefix}/assets/js/partners.js?v=${ASSET_VER}" defer></script>$1`
  );
  raw = raw.replace('</body>', `<script src="${prefix}/assets/js/design.js?v=${ASSET_VER}" defer></script></body>`);

  // Pre-render static guide cards & accurate counts into blog.html for zero-JS crawlability
  if (path.basename(p) === 'blog.html' && path.dirname(p) === root) {
    raw = raw.replace(
      /(data-category-filter="All">)All \(\d+\)(<\/button>)/,
      `$1All (${totalGuideCount})$2`
    );
    raw = raw.replace(
      /(data-category-filter="Interactive Tools">)Interactive Tools \(\d+\)(<\/button>)/,
      `$1Interactive Tools (${totalToolCount})$2`
    );
    raw = raw.replace(
      /(<span data-blog-count>)Showing \d+ of \d+ guides(<\/span>)/,
      `$1Showing ${totalGuideCount} of ${totalGuideCount} guides$2`
    );
    raw = raw.replace(
      /<div class="grid grid-3" data-blog-grid>[\s\S]*?<\/div><\/div><\/section>/,
      `<div class="grid grid-3" data-blog-grid>\n${staticBlogCards}\n</div></div></section>`
    );
  }

  fs.writeFileSync(p, raw, 'utf8');
}

console.log(`Built design.css, ${articleFiles.length} article pages, updated shared chrome, and pre-rendered blog.html.`);
