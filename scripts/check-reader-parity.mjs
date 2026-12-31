import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=p=>fs.readFileSync(`dist/${p}/index.html`,'utf8');
for(const [path,phrases] of Object.entries({'small-batch-recipes':['Small Batch Recipes','archive-card'],'dinner-recipes':['Dinner Recipes','id="615-dinner"','archive-card'],'cocktails':['Cocktail Recipes','archive-card'],'small-bites-big-impressions':['Small Bites, Big Impressions','archive-card']}))for(const phrase of phrases)assert.ok(html(path).includes(phrase),`${path}: missing ${phrase}`);
for(const path of ['small-batch-recipes','dinner-recipes','cocktails','small-bites-big-impressions']){const page=html(path);assert.equal((page.match(/type="search"/g)||[]).length,1,`${path}: expected only the general search field`);assert.ok(page.includes('header-recipe-search'),`${path}: general search is missing`);}

const pie=html('dutch-apple-pie-with-homemade-salted-caramel');
assert.ok(pie.includes('5 hours 55 minutes'));
assert.ok(pie.includes('510 kcal'));
assert.ok(pie.includes('id="recipe-1148-equipment"'));
assert.ok(!pie.includes('Recipe reference details'), 'Editorial SEO notes must not appear in the recipe');
assert.ok(pie.includes('post-navigation')&&pie.includes('data-slide="5"'));
const schema=JSON.parse(pie.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(schema[0]['@type'],'Recipe');assert.equal(schema[0].totalTime,'PT355M');assert.ok(schema[0].recipeIngredient.length>10);
assert.ok(html('print/dutch-apple-pie-with-homemade-salted-caramel').includes('print-page'));
assert.ok(html('category/recipes/desserts/page/2').includes('Previous Page'));
const publicSite=process.env.PUBLIC_INDEX_SITE==='true';
const robots=fs.readFileSync('dist/robots.txt','utf8');
assert.ok(robots.includes(publicSite?'Allow: /':'Disallow: /'),'Indexing must match the deployment mode');
assert.ok(pie.includes(publicSite?'content="index,follow,max-image-preview:large"':'content="noindex,nofollow"'),'Recipe indexing must match deployment mode');
if(publicSite){
 const site=process.env.SITE_URL;
 assert.ok(site,'Production checks require SITE_URL');
 assert.ok(pie.includes(`rel="canonical" href="${site}/dutch-apple-pie-with-homemade-salted-caramel/"`),'Production canonical must preserve the recipe path');
 assert.ok(!pie.includes('/worththemesskitchen/'),'Production HTML must not retain the preview subdirectory');
 assert.ok(robots.includes(`${site}/sitemap.xml`),'Production robots must reference the production sitemap');
}
assert.ok(!fs.readFileSync('content/comments.json','utf8').includes('@'),'Public comment display must not expose email-style names');
console.log('Reader parity checks passed: complete hubs, recipe anchors/durations/nutrition, post-recipe ordering, related controls, schema, print routes, pagination and preview privacy.');
