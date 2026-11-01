"""Build all article pages and common chrome. Python 3; no dependencies."""
from pathlib import Path
from string import Template
import re,json,html
root=Path(__file__).resolve().parents[1]
def template(name,**data):return Template((root/'templates'/name).read_text().strip()).substitute(**data)
def head_styles(head,prefix):
    head=re.sub(r'<link[^>]*href="[^"]*design.css"[^>]*>','',head)
    return head.rstrip()+f'\n<link rel="stylesheet" href="{prefix}/assets/css/design.css">\n'
for path in sorted((root/'content/articles').glob('*.json')):
    d=json.loads(path.read_text()); d['head']=head_styles(d['head'],'..')
    d['site_header']=template('header.html',prefix='..');d['site_footer']=template('footer.html',prefix='..')
    d['toc']=''.join(f'<a href="#{html.escape(i)}">{t}</a>' for i,t in re.findall(r'<h2[^>]*id="([^"]+)"[^>]*>(.*?)</h2>',d['content'],re.S))
    (root/'articles'/f'{path.stem}.html').write_text(template('article.html',**d))
# Other existing pages retain their main content and SEO.
for path in root.rglob('*.html'):
    if any(part in ('templates','articles','dist') for part in path.relative_to(root).parts):continue
    raw=path.read_text();raw=re.sub(r'<noscript><style>\.gov-nav.*?</noscript>\s*','',raw,flags=re.S);prefix='.' if path.parent==root else '..'
    raw=re.sub(r'<div data-include="header"></div>|<header class="gov-header">.*?</header>',lambda _:template('header.html',prefix=prefix),raw,flags=re.S)
    raw=re.sub(r'<div data-include="footer"></div>|<footer class="gov-footer">.*?</footer>',lambda _:template('footer.html',prefix=prefix),raw,flags=re.S)
    raw=re.sub(r'<head>(.*?)</head>',lambda m:'<head>'+head_styles(m[1],prefix)+'</head>',raw,flags=re.S)
    raw=re.sub(r'<script src="[^"]*design.js" defer></script>','',raw)
    raw=raw.replace('</body>',f'<script src="{prefix}/assets/js/design.js" defer></script></body>')
    path.write_text(raw)
print('Built 26 article pages and shared navigation/footer.')
