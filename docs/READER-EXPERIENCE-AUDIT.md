# Production versus new website: reader experience audit

Reviewed December 12, 2026. Production: https://worththemesskitchen.com/ . New preview: http://127.0.0.1:4321/worththemesskitchen/ . Repository baseline: 854eaf8.

## Scope and limits

Compared desktop browser views and rendered page structure, the current local templates, and imported production page content. Directly inspected the live homepage, Small Batch, Dinner, Cocktails, Desserts archive, newsletter popup, and the Dutch Apple Pie recipe (the recipe was inspected during the preceding layout work). Compared local homepage and Small Batch screenshots; recipe/index desktop and mobile checks from the preceding work remain relevant. This is a template-level audit, not a claim that every paragraph, image or interaction on all 70 recipes has been individually checked. No forms were submitted, ratings posted, or production content changed. Physical-device swipes, email delivery and print-dialog output were not tested.

P0 = resolve before replacing the live site; P1 = next refinement; P2 = optional. These are proposed reader-facing priorities; analytics remains P2 and backups/rollbacks P1 as previously agreed.

## Differences and missing functionality

| Priority | Area | Production | New website | Recommended action |
| --- | --- | --- | --- | --- |
| P0 | Small Batch hub | Large muffin hero, subtitle, search, What Counts as Small Batch?, three illustrated ideas, category links, latest listing and sidebar | Introduction and eight category-filtered cards; supporting sections, hero, search and sidebar omitted | Restore the complete hub structure from imported source, then style it |
| P0 | Dinner hub | Hero, Browse 6:15 Dinner / All Dinner Recipes links, search, Dinner Ideas to Start With list, latest listing and sidebar | Generic introduction and category grid | Restore hero, useful links, explanatory list, search and sidebar |
| P0 | Cocktails hub | Landslide hero, archive/index links, cocktail search, Cocktails to Build First list, latest listing and sidebar | Generic introduction and category grid | Restore omitted content and controls |
| P0 | Newsletter | Subscribe opens a popup with optional first name, email and Join the list | Navigates to the production homepage; no local form or subscriber storage | Build the chosen signup service before retiring WordPress; verify consent, storage, failure state and unsubscribe path. Visiting the production hash alone did not open its popup during this check; clicking Subscribe did |
| P0 | Comment submission / ratings | Leave a Reply with recipe star rating, comment, name, email, website and optional remember-me checkbox | Three imported read-only comments; no reply or rating controls | Implement a moderated submission flow, or explicitly decide to retire submissions |
| P0 | Search coverage | WordPress search form and results route; collection-specific search prompts | Recipe index filters only recipe titles/card descriptions; collections have no search; sidebar sends q to recipe index | Add search to hubs and decide whether matching recipe body/ingredients is required. Test identical queries against both sites |
| P0 | Search-engine presentation | Production page titles and recipe output | Preview is deliberately noindex; no migrated recipe JSON-LD, canonical/social head tags or sitemap | Complete production SEO configuration before launch; keep preview noindex until approved |
| P0 | Historical URLs | WordPress archive pagination, search and attachment URLs can be visited/bookmarked | Main article/category/tag routes exist, but no complete historical redirect plan | Audit historical entry URLs and create hosting-compatible redirects or replacement pages; GitHub Pages has no server-side WordPress redirect engine |
| P1 | Collection recipe selection | Small Batch latest list currently shows the six newest general posts, including pie/tart/stuffing | Lists only Small Batch category members, starting with French Onion Soup | Explicit decision: category accuracy is preferable, but this is not identical to production. Dinner/Cocktails also use local category-driven complete lists rather than the same limited live query blocks |
| P1 | Recipe index categories | Five illustrated categories with explanatory descriptions | Illustrated tiles without those descriptions | Restore descriptions and production grouping/spacing |
| P1 | Recipe index seasons | Halloween and Christmas image tiles | Text shortcut links | Restore image tiles, retaining useful all-holidays link if desired |
| P1 | Recipe index listing | Latest Recipes section with six entries | Searchable complete library of 70 recipes | Keep full-library search if desired, but use matching Latest section plus a separate complete-library view |
| P1 | Sidebars beyond index | Recent Posts / Recent Comments / Search appear on Small Batch, Dinner and Cocktails | Sidebar exists only on /recipes/ | Reuse RecipeSidebar on those hub templates |
| P1 | Recipe post navigation | Previous/next post links after the article; apple pie has Previous Meyer Lemon Tart | Missing | Add chronological navigation using original post dates |
| P1 | Related posts | Six-item carousel with previous/next controls and slide selectors, plus author/date | Three-item static grid, different matching/order, no author/date | Recreate related carousel and metadata; specify matching rules rather than reproducing random selection |
| P1 | Recipe tags | Post Tags links after recipe | Category links rendered instead; post tag links omitted | Render the post's actual tags and keep categories separately if useful |
| P1 | Recipe section navigation | Apple pie includes Equipment shortcut | Ingredients, Instructions and Notes only | Add Equipment link and anchor when equipment exists |
| P1 | Recipe time / nutrition display | Human-readable hours/minutes; apple pie shows Calories 510 kcal near servings | Times show raw minutes (75, 355); full nutrition hidden in details; calories not shown beside servings | Match readable durations and available calorie summary without inventing values |
| P1 | Recipe reference details ordering | Apple pie reference details appear after the recipe card | Imported story places those details before the separately rendered card | Preserve the original insertion point or split post-recipe content from introduction |
| P1 | Print experience | Dedicated WPRM print page | Browser print with custom CSS | Compare actual print previews, including multi-recipe posts, ingredients, steps and page breaks; this audit did not certify print output |
| P1 | Homepage geometry | Larger vertical spacing; different discovery image/card widths, arrow styling and text wraps | Similar sections but different sizing, spacing and crops | Align desktop and mobile measurements section by section; do not assume the recipe-heading font fix covered all homepage headings |
| P1 | Header across page types | Live homepage has large navigation; hubs/articles use compact logo in slate-colored bar | Same large navigation on every page | Decide whether to reproduce contextual headers or deliberately retain the improved consistent navigation |
| P1 | Homepage lower sections | Original photo layout, author block and latest excerpt formatting | Added From the kitchen / Latest Recipes headings, different card layout and excerpt lengths | Recreate source arrangement where visual parity is wanted |
| P1 | Card descriptions | Original recipe excerpts/headnotes | SEO descriptions are used as visible excerpts and truncated | Store visible excerpt separately from SEO description; preserve actual editorial copy |
| P1 | Text rendering | Source already has some legacy markdown artifacts | Local plain-text helper can display encoded entities such as &amp; literally in card descriptions; raw markdown remains in some recipe instructions | Decode text safely and format legacy markdown; distinguish existing source defects from migration regressions |
| P1 | Category and tag archives | Desserts has category labels, author/date, READ MORE and pages 1–3 with Next Page | Generic grid, no dates/author/category labels or pagination; tag order not explicitly date-sorted | Restore archive presentation and preserve pagination URLs, or document an intentional all-results replacement |
| P1 | Comment freshness | WordPress supplies current approved comments | Static December 12 snapshot | Add a repeatable import/build path or chosen comment backend before promising current comments |
| P2 | Advertising | Ads are present in recipe prose | No ad integration | Restore only if monetization is required; do not leave accidental empty ad gaps |
| P2 | Footer branding | Kadence/WordPress credit | Simplified footer and Recipe Index link | Intentional platform change; no need to keep Kadence credit |

## What is already present

- Original recipe images stored locally, all 70 public articles and associated structured recipe records.
- Homepage discovery carousel, navigation controls, quick-filter labels and Make This links. Earlier browser checks confirmed next/filter/navigation behavior. Physical-device swipe remains unverified.
- Main navigation, collections and category/tag routes, index search and empty state.
- Recipe hero, centered white article panel, 200px circular secondary image, production Cormorant SC blog heading font, grouped ingredients/instructions and process photos.
- Recipe index sidebar with recent posts and existing comment destinations.
- Existing comment content/rating display for the three imported comments.
- Local link validation currently reports no missing generated file targets and no rendered images loading from WordPress. This does not validate every fragment, historical URL, form or outbound link.
- Local Small Batch page fits a 390px viewport without horizontal overflow. Earlier recipe/index mobile checks also passed width checks; full responsive parity remains open.

## Source issues to avoid copying blindly

- The live homepage contains a Gingerbread tile pointing to wp-admin and an unlinked Potato Crisplets tile. The new site replaces these with public destinations; this is deliberate rather than a missing feature.
- The live Small Batch latest query is not limited to Small Batch; see the selection decision above.
- Some category assignments include savory dishes under Desserts. Taxonomy was imported, not editorially corrected.
- Legacy recipe notes include publishing reminders; one imported recipe (170) has empty ingredient/instruction groups. These need editorial review independently of visual parity.
- External comment-author website links were intentionally not imported; recipe comment destinations are preserved.

## Recommended implementation order

1. Restore complete Small Batch, Dinner and Cocktail hub layouts, images, useful links, search and sidebars.
2. Finish recipe tools and layout details: tags, previous/next, equipment anchor, readable times/calories, reference-detail ordering and related carousel.
3. Align recipe index, homepage and archives visually; explicitly approve intentional listing/header differences.
4. Implement newsletter and moderated comment/rating decisions.
5. Verify print, mobile/touch, search coverage, historical URLs and production SEO; then publish a public test URL and repeat the comparison there.

## Visual comparison evidence

Production Small Batch: /Users/jenniferleelowry/Downloads/wtm-audit-live-small-batch.png

New Small Batch: /Users/jenniferleelowry/Downloads/wtm-audit-new-small-batch.png

The side-by-side difference is substantial: production begins with a large muffin photo and right sidebar; the new page begins with an oversized text heading and has no sidebar.

## Implementation follow-up — December 12, 2026

Implemented after approval of this audit:

- Restored complete imported collection content and local artwork for Small Batch, Dinner, Cocktails and Small Bites. Hubs now share recent-post/comment sidebars and ingredient/body-aware search.
- Kept category-accurate collections rather than copying the live Small Batch query's unrelated recent posts. Search results include all matching category members.
- Restored recipe-index category descriptions, illustrated seasonal folders and six latest recipes; retained a separate searchable complete library.
- Added chronological previous/next recipe navigation, post tags, Equipment navigation, original section anchors, readable durations, calories, post-recipe reference details and a six-item related carousel with arrow and numbered controls.
- Added dedicated print pages and compatibility routes at `/wprm_print/<slug>/`. Print CSS suppresses website chrome; desktop print-page rendering was checked, but physical printer output is not certified.
- Replaced visible SEO-description excerpts with imported public WordPress excerpts. Imported public bylines and dates for archives/related cards; email-style display names remain anonymized as Jennifer. Added safe entity decoding and formatting for legacy bold/link markdown.
- Added archive metadata, date sorting and 10-entry pagination with original category/tag page paths.
- Restored compact contextual headers on hubs/articles while keeping navigation available via Menu. Refined homepage discovery geometry/arrows and lower-section headings. This is a shared-layout correction, not a claim of pixel identity on every screen.
- Added canonical/social metadata, recipe JSON-LD, sitemap and robots output. Preview stays noindex by default. Set `PUBLIC_INDEX_SITE=true` only for an approved production build, with the correct `SITE_URL` and `BASE_PATH`.
- Preserve imported historical upload file paths in build output, without duplicate source assets in Git; added legacy `?p=<published-id>` and `?s=<search>` navigation. Unknown historic slugs, attachment metadata pages and server-side redirect rules still require the eventual host/domain decision.
- Added `scripts/import-public-comments.py` for repeatable approved-comment refreshes while WordPress remains the source. This is manual refresh, not live synchronization.
- User explicitly chose to select a submission backend later. Newsletter and comment/rating links therefore continue to the existing WordPress site. No inactive local submission forms are presented.

Validation: default static build, generated links/media checks and `npm run check:parity`; browser checks for restored hub/recipe views, ingredient search (`raisins` => one Small Batch result), empty search, mobile menu/width, Equipment anchor, print page and related-carousel scrolling. Ads and analytics are intentionally not added. DNS/production WordPress unchanged.
