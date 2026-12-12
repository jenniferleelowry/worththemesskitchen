// Preserve public WordPress upload URLs without duplicating originals in Git.
import fs from 'node:fs';import path from 'node:path';
const manifest=JSON.parse(fs.readFileSync('migration/media-manifest.json','utf8'));
let count=0;
for(const item of manifest){const url=new URL(item.sourceUrl);if(!url.pathname.startsWith('/wp-content/uploads/')||!item.path.startsWith('/images/wordpress/'))continue;const destination=path.join('dist',decodeURIComponent(url.pathname));const source=path.join('public',item.path);fs.mkdirSync(path.dirname(destination),{recursive:true});fs.copyFileSync(source,destination);count++;}
console.log(`Preserved ${count} historical public upload paths in build output.`);
