import {readdirSync,existsSync} from 'node:fs';
import {articles,categories,categoryIds,categoryPath,tags,base} from '../lib/content';

export function GET({site}) {
  const posts = articles();
  // Empty archives remain available to visitors but are not useful sitemap suggestions.
  const populatedCategories = categories().filter(category => {
    const ids = categoryIds(category.id);
    return posts.some(post => post.categories.some(id => ids.includes(id)));
  });
  const populatedTags = tags().filter(tag => posts.some(post => post.tags.includes(tag.id)));
  const paths = [
    ...((existsSync('content/clusters') ? readdirSync('content/clusters') : []).filter(name => name.endsWith('.json')).map(name => '/' + name.slice(0,-5) + '/')),
    '/', '/recipes/', '/dinner-recipes/', '/small-batch-recipes/', '/cocktails/',
    '/small-bites-big-impressions/', '/category/holidays/new-years/', '/about/', '/contact/', '/privacy-policy/',
    ...posts.map(post => '/' + post.slug + '/'),
    ...populatedCategories.map(category => categoryPath(category.id)),
    ...populatedTags.map(tag => '/tag/' + tag.slug + '/')
  ];
  const urls = [...new Set(paths)].map(path => '<url><loc>' + new URL(base(path), site).href.replaceAll('&', '&amp;') + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', {headers: {'Content-Type': 'application/xml'}});
}
