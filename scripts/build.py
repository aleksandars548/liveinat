"""Build modular CSS bundle, all article pages, common chrome, and static blog index. Python 3; no dependencies."""
from pathlib import Path
from string import Template
import re, json, html

root = Path(__file__).resolve().parents[1]
ASSET_VER = '20261216v7'
ADSENSE_SCRIPT = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3315778921859949"\n     crossorigin="anonymous"></script>'
CSS_MODULES = ['tokens.css', 'base.css', 'components.css', 'templates.css']

def minify_css(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'\s*\n\s*', '', css)
    css = re.sub(r'\s{2,}', ' ', css)
    css = re.sub(r'\s*([{}:;,>~])\s*', r'\1', css)
    css = css.replace(';}', '}').replace('and(', 'and (')
    css = re.sub(r'calc\(([^)]+)\)', lambda m: 'calc(' + re.sub(r'\s{2,}', ' ', re.sub(r'([+-])', r' \1 ', m.group(1))).strip() + ')', css)
    return css.strip()

def build_design_css():
    banner = f'/* Generated from assets/css/{{{", ".join(CSS_MODULES)}}} by scripts/build.py */\n'
    combined = '\n'.join((root / 'assets/css' / m).read_text(encoding='utf-8') for m in CSS_MODULES)
    (root / 'assets/css/design.css').write_text(f'{banner}{minify_css(combined)}\n', encoding='utf-8')

def template(name, **data):
    return Template((root / 'templates' / name).read_text(encoding='utf-8').strip()).substitute(**data)

def head_styles(head, prefix):
    head = re.sub(r'<link[^>]*href="[^"]*design\.css[^"]*"[^>]*>', '', head)
    head = re.sub(r'<script[^>]*pagead2\.googlesyndication\.com/pagead/js/adsbygoogle\.js[^>]*></script>', '', head, flags=re.I)
    head = re.sub(r'(<meta\s+name="theme-color"\s+content=")[^"]+(")', r'\1#B81D24\2', head, flags=re.I)
    return head.rstrip() + f'\n<link rel="stylesheet" href="{prefix}/assets/css/design.css?v={ASSET_VER}">\n{ADSENSE_SCRIPT}\n'

def version_scripts(text):
    return re.sub(r'assets/js/(main|articles)\.20260902-2041\.js(?:\?v=[^"]*)?', rf'assets/js/\1.20260902-2041.js?v={ASSET_VER}', text)

build_design_css()

for path in sorted((root / 'content/articles').glob('*.json')):
    d = json.loads(path.read_text(encoding='utf-8'))
    d['head'] = head_styles(d['head'], '..')
    d['site_header'] = template('header.html', prefix='..')
    d['site_footer'] = template('footer.html', prefix='..')
    d['toc'] = ''.join(f'<a href="#{html.escape(i)}">{t}</a>' for i, t in re.findall(r'<h2[^>]*id="([^"]+)"[^>]*>(.*?)</h2>', d['content'], re.S))
    d['scripts'] = version_scripts(d['scripts'])
    d['asset_ver'] = ASSET_VER
    (root / 'articles' / f'{path.stem}.html').write_text(template('article.html', **d), encoding='utf-8')

for path in root.rglob('*.html'):
    if any(part in ('templates', 'articles', 'dist') for part in path.relative_to(root).parts):
        continue
    raw = path.read_text(encoding='utf-8')
    raw = re.sub(r'<noscript><style>\.gov-nav.*?</noscript>\s*', '', raw, flags=re.S)
    prefix = '' if path.name == '404.html' and path.parent == root else ('.' if path.parent == root else '..')
    raw = re.sub(r'<div data-include="header"></div>|<header class="gov-header">.*?</header>', lambda _: template('header.html', prefix=prefix), raw, flags=re.S)
    raw = re.sub(r'<div data-include="footer"></div>|<footer class="gov-footer">.*?</footer>', lambda _: template('footer.html', prefix=prefix), raw, flags=re.S)
    raw = re.sub(r'<head>(.*?)</head>', lambda m: '<head>' + head_styles(m[1], prefix) + '</head>', raw, flags=re.S)
    raw = re.sub(r'<script[^>]*partners\.js[^>]*></script>', '', raw)
    raw = re.sub(r'<script[^>]*design\.js[^>]*></script>', '', raw)
    raw = version_scripts(raw)
    raw = re.sub(r'(<script[^>]*main\.20260902-2041\.js[^>]*></script>)', lambda m: f'<script src="{prefix}/assets/js/partners.js?v={ASSET_VER}" defer></script>' + m[1], raw)
    raw = raw.replace('</body>', f'<script src="{prefix}/assets/js/design.js?v={ASSET_VER}" defer></script></body>')
    path.write_text(raw, encoding='utf-8')

print(f'Built design.css, {len(list((root / "content/articles").glob("*.json")))} article pages and shared navigation/footer.')
