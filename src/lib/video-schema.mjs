import fs from 'node:fs';
import {decodeHTML} from 'entities';

const plain = value => decodeHTML(String(value || '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const oneOrMany = items => items.length ? (items.length === 1 ? items[0] : items) : undefined;
export function loadVideoMetadata() {
  return fs.existsSync('content/video-metadata.json') ? JSON.parse(fs.readFileSync('content/video-metadata.json', 'utf8')) : {};
}
export function videoObject(media, {absolute, metadata = {}, name, description}) {
  // Only actual visible, locally hosted clips with complete factual metadata qualify.
  if (media?.type !== 'video' || !media.src?.startsWith('/videos/')) return undefined;
  const details = {...metadata[media.src], ...media};
  const thumbnail = details.poster;
  const uploadDate = details.uploadDate;
  const title = plain(media.name || name || media.caption);
  if (!title || !thumbnail || !uploadDate || Number.isNaN(Date.parse(uploadDate))) return undefined;
  const seconds = Number(details.duration);
  return {
    '@type': 'VideoObject',
    '@id': absolute(media.src) + '#video',
    name: title,
    description: plain(media.description || media.caption || description || title),
    thumbnailUrl: [absolute(thumbnail)],
    contentUrl: absolute(media.src),
    uploadDate,
    ...(Number.isFinite(seconds) && seconds > 0 ? {duration: `PT${Math.round(seconds * 1000) / 1000}S`} : {})
  };
}
export function stepVideoObjects(step, {recipeName, stepName, ...options}) {
  return (step.media || []).filter(m => m.type === 'video').map(m => videoObject(m, {
    ...options, name: `${plain(recipeName)}: ${plain(stepName || step.text || step.name)}`,
    description: step.text || step.name
  })).filter(Boolean);
}
export function blogVideoMedia(html) {
  const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)].map(m => [m[1].toLowerCase(), decodeHTML(m[3])]));
  return [...html.matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/gi)].map(match => {
    const attrs = attributes(match[1]);
    const source = attributes(match[2].match(/<source\b[^>]*>/i)?.[0] || '');
    return {type: 'video', src: attrs.src || source.src, ...(attrs.poster ? {poster: attrs.poster} : {}), name: attrs['aria-label'] || attrs.title};
  });
}
export function recipeVideoObjects(recipe, html, {includeBlog = true, ...options}) {
  const clips = (recipe.instructions || []).flatMap(g => (g.instructions || []).flatMap(step => stepVideoObjects(step, {
    ...options, recipeName: recipe.name,
    stepName: plain(step.text?.match(/<strong>(.*?)<\/strong>/i)?.[1] || step.name || step.text)
  })));
  if (includeBlog) clips.push(...blogVideoMedia(html).map((m, i) => videoObject(m, {
    ...options, name: `${plain(recipe.name)}: cooking video ${i + 1}`, description: `Cooking demonstration for ${plain(recipe.name)}.`
  })).filter(Boolean));
  return clips.filter((v,i) => clips.findIndex(other => other.contentUrl === v.contentUrl) === i);
}
export {oneOrMany};
