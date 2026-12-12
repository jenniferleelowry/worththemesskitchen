import fs from 'node:fs';import assert from 'node:assert/strict';
const files=fs.readdirSync('content/articles').filter(x=>x.endsWith('.json'));assert(files.length,'Import at least one recipe article');const slugs=new Set();
for(const f of files){const p=JSON.parse(fs.readFileSync('content/articles/'+f));assert(p.schemaVersion===1);assert(p.slug&&p.title&&p.originalUrl);assert(!slugs.has(p.slug),'Duplicate slug');slugs.add(p.slug);assert(fs.existsSync('content/articles/'+p.slug+'.html'));for(const id of p.recipeIds){const r=JSON.parse(fs.readFileSync(`content/recipes/${id}.json`));assert(r.ingredients?.length&&r.instructions?.length,'Recipe missing groups');}}
for(const m of JSON.parse(fs.readFileSync('migration/media-manifest.json'))){assert(m.path.startsWith('/images/'));assert(fs.existsSync('public'+m.path),'Missing image '+m.path);}
console.log(`Validated ${files.length} articles and all imported media references.`);
