"""Refresh approved public comments only; no credentials or subscriber information.
Run manually while WordPress remains the source of approved comments.
"""
import json,re,urllib.request
from pathlib import Path
root=Path(__file__).resolve().parents[1]
rows=[]
for page in range(1,101):
 with urllib.request.urlopen(f'https://worththemesskitchen.com/wp-json/wp/v2/comments?per_page=100&page={page}',timeout=30) as response:batch=json.load(response)
 rows+=batch
 if len(batch)<100:break
else:raise RuntimeError('Comment pagination exceeded expected bounds')
items=[]
for c in rows:
 author=c['author_name'];author='Jennifer' if '@' in author else author
 body=c['content']['rendered'];rating=5 if 'alt="5 stars"' in body else None
 items.append(dict(id=c['id'],postId=c['post'],author=author,date=c['date'],body=re.sub(r'<img[^>]*>','',body),rating=rating))
(root/'content/comments.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n')
print(f'Imported {len(items)} public approved comments; email-style display names anonymized.')
