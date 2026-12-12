"""Read-only published-content importer. Requires existing local Kitchen Console authentication.
Run: python3 scripts/import-wordpress.py --dashboard /absolute/path/to/wtm-ga-dashboard
No credentials or subscriber records are copied to this repository.
"""
import argparse,sys,json,re,html,hashlib,subprocess
from pathlib import Path
from urllib.parse import urlparse
from html.parser import HTMLParser
ap=argparse.ArgumentParser();ap.add_argument('--dashboard',required=True);ap.add_argument('--all',action='store_true');ap.add_argument('--slugs',nargs='*',default=['dutch-apple-pie-with-homemade-salted-caramel','potato-pancetta-croquettes-with-thyme']);args=ap.parse_args()
root=Path(__file__).resolve().parents[1];sys.path.insert(0,args.dashboard);import server as wp
wp.load_local_env();wp.login();nonce=wp.rest_nonce()
def api(path):return wp.wp_json('GET','/wp-json/wp/v2/'+path,nonce)
def allrows(typ,extra=''):
 rows=[];page=1
 while True:
  batch=api(f'{typ}?per_page=100&page={page}{extra}');rows+=batch
  if len(batch)<100:return rows
  page+=1
def save(path,value):
 p=root/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n')
posts=allrows('posts','&context=edit&status=publish');pages=allrows('pages','&context=edit&status=publish');recipes=allrows('wprm_recipe','&context=edit&status=publish');media=allrows('media');categories=allrows('categories');tags=allrows('tags')
save(Path('migration/url-inventory.json'),[{'wordpressId':p['id'],'type':p['type'],'slug':p['slug'],'url':p['link'],'imported':False} for p in posts+pages])
for typ,rows in [('categories',categories),('tags',tags)]:save(Path(f'content/taxonomies/{typ}.json'),[{k:x.get(k) for k in ['id','slug','name','description','parent']} for x in rows])
# Third seed is a cocktail selected by its actual WordPress category.
cocktail_ids={c['id'] for c in categories if 'cocktail' in c['slug']}
cocktail=next((p for p in posts if cocktail_ids.intersection(p['categories'])),None)
slugs=set(args.slugs+([cocktail['slug']] if cocktail else []));selected=posts if args.all else [p for p in posts if p['slug'] in slugs]
if args.all:slugs={p['slug'] for p in posts}
assets={};manifest=[]
def local_asset(url):
 if not url or urlparse(url).hostname!='worththemesskitchen.com' or '/wp-content/uploads/' not in url:return url
 if url in assets:return assets[url]
 path=urlparse(url).path;ext=Path(path).suffix.lower()
 if ext not in ['.png','.jpg','.jpeg','.webp','.gif','.svg']:return url
 dest=Path('public/images/wordpress')/(hashlib.sha256(url.encode()).hexdigest()[:12]+ext);(root/dest).parent.mkdir(parents=True,exist_ok=True)
 if not (root/dest).exists():subprocess.run(['curl','--fail','--location','--silent','--show-error','--max-time','60',url,'-o',str(root/dest)],check=True)
 local='/images/wordpress/'+dest.name;assets[url]=local;manifest.append({'sourceUrl':url,'path':local});return local
class Head(HTMLParser):
 def __init__(self):super().__init__();self.meta={};self.in_title=False;self.title=''
 def handle_starttag(self,t,a):
  d=dict(a)
  if t=='meta':self.meta[d.get('name',d.get('property',''))]=d.get('content','')
  if t=='title':self.in_title=True
 def handle_endtag(self,t):
  if t=='title':self.in_title=False
 def handle_data(self,d):
  if self.in_title:self.title+=d
home=wp.run_curl([wp.BASE+'/'])
class HomeData(HTMLParser):
 def __init__(self):super().__init__();self.cards=[];self.labels={};self.images=[]
 def handle_starttag(self,t,a):
  d=dict(a)
  if 'data-recipes' in d:self.cards=json.loads(d['data-recipes']);self.labels=json.loads(d.get('data-tag-labels','{}'))
  if t=='img' and d.get('src'):self.images.append({'src':d['src'],'alt':d.get('alt','')})
hd=HomeData();hd.feed(home)
for card in hd.cards:card['image']=local_asset(card.get('image'))
save(Path('content/discovery.json'),{'cards':hd.cards,'labels':hd.labels,'source':'Public homepage displayed values; plugin defaults may be included.'})
site_images=[]
for im in hd.images:
 if not im['src'].startswith(wp.BASE+'/wp-content/uploads/'):continue
 site_images.append({'src':local_asset(im['src']),'alt':im['alt']})
save(Path('content/site-images.json'),site_images)
for pg in pages:
 save(Path(f'content/pages/{pg["slug"]}.json'),{'wordpressId':pg['id'],'slug':pg['slug'],'title':html.unescape(pg['title']['rendered']),'originalUrl':pg['link'],'sourceHtml':pg['content']['raw']})
for p in selected:
 raw=p['content']['raw'];ids=[int(x) for x in re.findall(r'\[wprm-recipe[^\]]*id=["\']?(\d+)',raw)];related=[r for r in recipes if r['id'] in ids or r.get('wprm_parent_post_id')==p['id']]
 featured=next((m for m in media if m['id']==p['featured_media']),None)
 image=local_asset(featured['source_url']) if featured else None
 article=raw
 for u in set(re.findall(r'https://worththemesskitchen.com/wp-content/uploads/[^\s"<>]+',raw)):
  # URLs embedded in srcset include comma delimiters; strip only delimiter.
  u=html.unescape(u.rstrip(','));article=article.replace(u,local_asset(u))
 for r in related:
  data=r['recipe'];allowed=['name','summary','type','servings','servings_unit','prep_time','cook_time','total_time','custom_time','custom_time_label','tags','equipment','ingredients','instructions','notes','nutrition','image_url']
  card={k:data.get(k) for k in allowed};card['image_url']=local_asset(data.get('image_url'));card['wordpressId']=r['id'];card['schemaVersion']=1
  def images(v):
   if isinstance(v,dict):
    out={k:images(x) for k,x in v.items()}
    if v.get('image'):
     m=next((m for m in media if m['id']==v['image']),None)
     if m:out['image_url']=local_asset(m['source_url'])
    return out
   if isinstance(v,list):return [images(x) for x in v]
   if isinstance(v,str):
    for u in set(re.findall(r'https://worththemesskitchen.com/wp-content/uploads/[^\s\"<>]+',v)):
     u=html.unescape(u.rstrip(','));v=v.replace(u,local_asset(u))
   return v
  save(Path(f'content/recipes/{r["id"]}.json'),images(card))
 article=re.sub(r'\[wprm-recipe[^\]]*\]','',article)
 (root/f'content/articles/{p["slug"]}.html').write_text(article)
 head=Head();head.feed(wp.run_curl([p['link']]).split('</head>')[0])
 save(Path(f'content/articles/{p["slug"]}.json'),{'schemaVersion':1,'wordpressId':p['id'],'slug':p['slug'],'title':html.unescape(p['title']['rendered']),'author':json.loads((root/f'content/articles/{p["slug"]}.json').read_text()).get('author','') if (root/f'content/articles/{p["slug"]}.json').exists() else '', 'excerpt':p['excerpt']['rendered'],'date':p['date'],'modified':p['modified'],'originalUrl':p['link'],'categories':p['categories'],'tags':p['tags'],'recipeIds':[r['id'] for r in related],'images':{'hero':image,'heroAlt':featured.get('alt_text','') if featured else ''},'seo':{'title':head.title,'description':head.meta.get('description',''),'socialImage':local_asset(head.meta.get('og:image',''))},'discovery':next((c for c in hd.cards if c['id']==p['id']),{'migrationStatus':'not in current homepage carousel'})})
 print('Imported',p['slug'],flush=True)
save(Path('migration/media-manifest.json'),manifest)
inv=json.loads((root/'migration/url-inventory.json').read_text())
for x in inv:x['imported']=x['slug'] in slugs and x['type']=='post'
save(Path('migration/url-inventory.json'),inv)
save(Path('migration/status.json'),{'source':'https://worththemesskitchen.com','publishedPosts':len(posts),'publishedPages':len(pages),'publishedRecipeRecords':len(recipes),'mediaRecords':len(media),'seedArticles':len(selected),'downloadedAssets':len(manifest),'scope':'All published posts imported; page and feature parity tracked separately.' if args.all else 'Representative seeds only; remaining URL inventory is not migrated.'})
