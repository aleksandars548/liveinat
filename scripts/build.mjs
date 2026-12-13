/**
 * Build all article pages, shared header/footer chrome, and static blog index.
 * Node.js (zero dependencies). Mirrors scripts/build.py.
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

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

const ASSET_VER = '20261213v9';
const ADSENSE_SCRIPT = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3315778921859949"\n     crossorigin="anonymous"></script>`;

function headStyles(head, prefix) {
  const cleaned = head
    .replace(/<link[^>]*href="[^"]*design\.css[^"]*"[^>]*>/g, '')
    .replace(/<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>/gi, '')
    .trimEnd();
  return `${cleaned}\n<link rel="stylesheet" href="${prefix}/assets/css/design.css?v=${ASSET_VER}">\n${ADSENSE_SCRIPT}\n`;
}

function versionScripts(html) {
  return html
    .replace(/assets\/js\/(main|articles)\.20260902-2041\.js(?:\?v=[^"]*)?/g, `assets/js/$1.20260902-2041.js?v=${ASSET_VER}`);
}

function catIconSvg(cat) {
  const icons = {
    Documents: '<path d="M6 2.5h8l4 4V21.5H6zM14 2.5v5h4M9 12h6M9 16h4"/>',
    Moving: '<circle cx="12" cy="12" r="9"/><path d="m14.5 9.5-5 2-2 5 5-2 2-5Z"/>',
    Money: '<path d="M3 9h18M5 9v9M9 9v9M15 9v9M19 9v9M3 19.5h18M12 3l9 4H3z"/>',
    Work: '<path d="M3 7.5h18v13H3zM8 7.5V4h8v3.5M3 12h18"/>',
    Health: '<path d="M12 21S3.5 16.1 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8C20.5 16.1 12 21 12 21Z"/>',
    Housing: '<path d="m3 11 9-7 9 7v10h-6v-6H9v6H3z"/>',
    'German Courses': '<path d="M4 5h16v11H7l-3 3V5z"/>',
    'Life in Austria': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };
  return `<span class="card-cat-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[cat] || icons.Documents}</svg></span>`;
}

function renderStaticBlogCards() {
  const articlesJs = fs.readFileSync(path.join(root, 'assets/js/articles.20260902-2041.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(articlesJs, ctx);
  const list = ctx.window.LIA_ARTICLES || [];
  return list.map(a => {
    const href = a.url.startsWith('/') ? a.url.slice(1) : a.url;
    const isCompare = href.startsWith('comparisons/');
    const isTool = href.includes('salary-calculator') || href.includes('red-white-red-card') || href.includes('freelancing-self-employment');
    const typePill = isCompare
      ? '<span class="tag type-compare">Comparison</span>'
      : (isTool ? '<span class="tag type-tool">Interactive Tool</span>' : '');
    return `<a class="card-link" href="${escapeHtml(href)}"><article class="card"><div class="tag-row">${catIconSvg(a.category)}<span class="tag">${escapeHtml(a.category)}</span>${typePill}</div><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.description)}</p><div class="meta"><span>${escapeHtml(a.readingTime)}</span><span>Updated ${escapeHtml(a.updated)}</span></div></article></a>`;
  }).join('\n');
}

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

const staticBlogCards = renderStaticBlogCards();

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

  // Pre-render static guide cards into blog.html for zero-JS crawlability
  if (path.basename(p) === 'blog.html' && path.dirname(p) === root) {
    raw = raw.replace(
      /<div class="grid grid-3" data-blog-grid>[\s\S]*?<\/div><\/div><\/section>/,
      `<div class="grid grid-3" data-blog-grid>\n${staticBlogCards}\n</div></div></section>`
    );
  }

  fs.writeFileSync(p, raw, 'utf8');
}

console.log(`Built ${articleFiles.length} article pages, updated shared chrome, and pre-rendered blog.html.`);
