"""Localize legacy HTTP image links and page artwork without changing public WordPress."""
from pathlib import Path
from html.parser import HTMLParser
import json,re,hashlib,subprocess,html
root=Path(__file__).resolve().parents[1];manifest=json.loads((root/'migration/media-manifest.json').read_text());mapping={m['sourceUrl']:m['path'] for m in manifest}
def asset(u):
 if 'worththemesskitchen.com/wp-content/uploads/' not in u:return u
 if u in mapping:return mapping[u]
 ext=Path(u.split('?')[0]).suffix.lower()
 if ext not in ['.png','.jpg','.jpeg','.webp','.gif']:return u
 rel='/images/wordpress/'+hashlib.sha256(u.encode()).hexdigest()[:12]+ext;p=root/('public'+rel)
 if not p.exists():subprocess.run(['curl','--fail','--location','--silent','--show-error','--max-time','60',u.replace('http://','https://'),'-o',str(p)],check=True)
 mapping[u]=rel;manifest.append({'sourceUrl':u,'path':rel});return rel
def localize(s):
 for u in set(re.findall(r'https?://worththemesskitchen.com/wp-content/uploads/[^\s"<>\\]+',s)):
  u=u.rstrip(',');s=s.replace(u,asset(u))
 return s
def walk(v):
 if isinstance(v,str):return localize(v)
 if isinstance(v,list):return [walk(x) for x in v]
 if isinstance(v,dict):return {k:walk(x) if k not in ['sourceUrl','originalUrl'] else x for k,x in v.items()}
 return v
for p in (root/'content/pages').glob('*.json'):p.write_text(json.dumps(walk(json.loads(p.read_text())),ensure_ascii=False,indent=2)+'\n')
for p in (root/'content/articles').glob('*.html'):p.write_text(localize(p.read_text()))
for p in (root/'content/recipes').glob('*.json'):p.write_text(json.dumps(walk(json.loads(p.read_text())),ensure_ascii=False,indent=2)+'\n')
home=json.loads((root/'content/pages/home.json').read_text())['sourceHtml'];features=[]
for fig in re.findall(r'<figure\b[\s\S]*?</figure>',home):
 caption=re.search(r'<figcaption>([\s\S]*?)</figcaption>',fig);img=re.search(r'<img[^>]+src="([^"]+)"',fig);link=re.search(r'<a[^>]+href="([^"]+)"',fig)
 if caption and img:
  features.append({'title':html.unescape(re.sub('<[^>]*>','',caption[1])),'image':asset(img[1]),'url':link[1] if link and '/wp-admin/' not in link[1] else ('https://worththemesskitchen.com/gingerbread-for-humans/' if 'Gingerbread for Humans' in caption[1] else None)})
cover=re.search(r'<img class="wp-block-cover__image-background[^>]+src="([^"]+)"',home)
(root/'content/home-artwork.json').write_text(json.dumps({'features':features,'aboutImage':asset(cover[1]) if cover else None},indent=2)+'\n')
(root/'migration/media-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Localized legacy images; imported',len(features),'homepage photo features')
