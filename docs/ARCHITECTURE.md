# Architecture and porting map

Local Kitchen Console → reviewed content changes → GitHub → Astro static build → GitHub Pages → readers.

WordPress currently separates posts from WP Recipe Maker custom post records. This repository keeps the same relationship: each article has one or more `recipeIds`, and recipe records retain their WordPress identity. Original slugs become route paths, so a production custom domain can preserve existing article addresses. WordPress upload URLs map to local assets through `migration/media-manifest.json`; a later migration pass must address historic image URLs and attachment routes explicitly.

## Source mapping

- WordPress post → article JSON plus source HTML. Original URL, dates, category/tag IDs and featured hero are retained.
- WPRM recipe → recipe JSON keyed by original ID. Source groups, amounts/units as strings, images, times, servings and nutrition remain intact. Do not recalculate recipe amounts during migration.
- Featured media → hero image; WPRM image → recipe image; process images stay in story order with original captions/alt text.
- Rank Math/public head → stored SEO title, description and social image. Canonicals, robots rules, redirects and complete plugin metadata still need migration validation.
- Discovery plugin → current public carousel payload for yumminess, effort, score, time and tags. These values match what readers see, including any defaults the WordPress plugin applies. Recipes excluded from the source carousel remain excluded; no new editorial scores are invented.
- Kadence blocks → retained source HTML with sanitized rendering for the prototype; final templates replace plugin-specific layout behavior. Shortcodes require explicit conversion, not blind copying.
- Categories/tags → ID-preserving taxonomy JSON; hierarchy retained for archive routes.

HTML is a transitional format because it preserves existing stories and photos more faithfully than automatic Markdown conversion. New authoring may use Markdown once the dashboard and format have been agreed. Astro renders static output only; no WordPress request occurs during a build or reader visit. Imported image bytes are in the repo.

Submission endpoints and private storage are outside GitHub Pages. Their implementation is undecided and no Cloudflare dependency is required. Store no subscriber data in this repository.
