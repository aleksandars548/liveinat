"""Regression tests: run python3 scripts/test.py [original-directory]."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import json,re,sys,hashlib
root=Path(__file__).resolve().parents[1]
class Page(HTMLParser):
 def __init__(self,text):
  super().__init__();self.meta=[];self.links=[];self.ids=[];self.h1=0;self.feed(text)
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='meta':self.meta.append(sorted(attrs))
  if 'id' in a:self.ids.append(a['id'])
  if tag=='h1':self.h1+=1
  if tag in ['a','link','script','img']:
   value=a.get('href',a.get('src',''))
   if value:self.links.append(value)
def pages(r):return {str(p.relative_to(r)):p for p in r.rglob('*.html') if not set(p.relative_to(r).parts)&{'dist','templates'}}
def broken(r):
 result=set()
 for name,p in pages(r).items():
  for href in Page(p.read_text()).links:
   u=urlsplit(href)
   if u.scheme or u.netloc or not u.path:continue
   dest=(r/u.path.lstrip('/')) if u.path.startswith('/') else p.parent/unquote(u.path)
   if not dest.exists():result.add((name,href))
 return result
count=0
for p in (root/'content/articles').glob('*.json'):
 d=json.loads(p.read_text());out=(root/'articles'/f'{p.stem}.html').read_text()
 assert d['content'] in out, f'Article content altered: {p}'
 assert d['header'] in out and d['breadcrumbs'] in out
 assert Page(out).h1==1
 assert not len(Page(out).ids)!=len(set(Page(out).ids)),f'Duplicate IDs {p}'
 for script in re.findall(r'<script type="application/ld\+json">(.*?)</script>',out,re.S):json.loads(script)
 count+=1
assert count==26
baseline=Path(sys.argv[1]) if len(sys.argv)>1 else None
result={'article_content_checks':count,'article_template_checks':count}
if baseline:
 old=pages(baseline);new=pages(root)
 assert set(old)<=set(new),'Missing URLs'
 for name,p in old.items():
  a=p.read_text();b=new[name].read_text()
  assert Page(a).meta==Page(b).meta,f'Metadata changed {name}'
  for pattern in [r'<title>.*?</title>',r'<link rel="canonical"[^>]*>',r'<script type="application/ld\+json">.*?</script>']:
   assert re.findall(pattern,a,re.S)==re.findall(pattern,b,re.S),f'SEO changed {name}'
  if name!='index.html':
   assert set(Page(a).ids)<=set(Page(b).ids),f'Lost anchors {name}'
 for name in ['CNAME','robots.txt','sitemap.xml']:
  assert (root/name).read_bytes()==(baseline/name).read_bytes()
 new_broken=broken(root)-broken(baseline)
 assert not new_broken, f'New broken links: {new_broken}'
 result.update(preserved_page_urls=len(old),preserved_seo_pages=len(old),new_broken_internal_links=0,preexisting_broken_internal_links=sorted(broken(baseline)))
print(json.dumps(result,indent=2))
