# Worth the Mess Kitchen

GitHub Pages migration foundation for https://worththemesskitchen.com.

The live WordPress site is unchanged. This repository contains an Astro migration preview with all 70 published articles, their associated recipe data, locally stored images, and recreated homepage/browsing features. It is not production-ready; see docs/FEATURE-PARITY.md for remaining gaps.

## Local use

Use Node 24 (or Node 22.23.4+) and npm. Run `npm ci`, then `npm run dev`. `npm run build` validates content and generates `dist/`. `npm run preview` serves that output.

## Structure

| Directory | Purpose |
| --- | --- |
| `src/pages` | Homepage, recipe index and original-slug article routes |
| `src/layouts`, `src/styles` | Shared website templates and presentation |
| `content/articles/<slug>.json` | Article identity, dates, taxonomy, image roles, SEO and recipe links |
| `content/articles/<slug>.html` | WordPress article body, separate from recipe-card data |
| `content/recipes/<wordpress-id>.json` | Grouped WP Recipe Maker ingredients/instructions, nutrition and timing |
| `content/taxonomies` | Current category/tag identities and hierarchy |
| `public/images/wordpress` | Imported images; media manifest maps back to original URLs |
| `migration` | Public URL inventory, media mapping and import progress |
| `scripts` | Read-only WordPress importer and content validation |
| `docs` | Architecture, migration mapping and release checklist |

## Publishing

Pushes and pull requests build and upload a preview artifact. Deployment is **manual only**: select the Publish reviewed preview workflow in GitHub Actions after reviewing its output. Enable GitHub Pages with Actions as the source first. Private-repository Pages availability depends on the account plan; do not change visibility without review. A publicly served Pages preview can expose content from a private repository.

Default URLs use `/worththemesskitchen/` on `jenniferleelowry.github.io`. No custom domain or CNAME is configured. When ready for production, set `SITE_URL=https://worththemesskitchen.com` and `BASE_PATH=/` for the build, review canonical/schema output, remove preview noindex, then configure the custom domain separately. Do not switch DNS during scaffold review.

## Importing

`python3 scripts/import-wordpress.py --dashboard /absolute/path/to/wtm-ga-dashboard`

The importer reuses authentication from the existing local dashboard, performs read-only WordPress requests, and exports only selected public-content fields. It seeds pie/croquettes plus the latest cocktail by category. `--slugs slug-one slug-two` changes article selection. Use `--all` for all published posts. Run `python3 scripts/localize-assets.py` afterward to preserve legacy HTTP images and homepage photo features. The importer refreshes the manifest for that run; it is a batch importer, not an incremental publishing system. Review diffs before committing imports.

It never exports subscribers, comments, users, cookies or passwords. Do not copy `.env.local` or WordPress/database backups here. The HTML is sanitized before rendering. Content remains the author's work; this repository does not grant a license to recipe text or photos.

## Current scope

The preview includes the full article library, current carousel and filters, original branding, category tiles, Small Bites feature, collection pages, searchable recipe index, taxonomy archives and related recipes. Source introductions and original article slugs are retained. Signup currently links to the original live site. Production SEO, submissions, advertising, dashboard publishing, and deployment remain future work. See `docs/FEATURE-PARITY.md` for verification and source issues. Analytics is P2, backup/rollback P1, domain email P2.
