# Live website comparison and implementation

Reviewed December 12, 2026 against the public homepage and recipe index, live page source, current carousel payload, and published WordPress records. The first scaffold did not recreate these reader-facing features; this pass replaces that placeholder homepage.

| Existing feature | New implementation |
| --- | --- |
| Illustrated logo, tagline, five navigation links and Let's Cook CTA | Original logo asset, full desktop navigation and collapsible mobile menu |
| Split-layout recipe discovery hero | Original title, description, colors, serif headings, rounded image card and handwritten note |
| Carousel navigation | Previous/next, Keep Looking, Make This, transition, keyboard arrows and touch-swipe handlers |
| Recipe scores and badges | Current public carousel payload: yumminess, effort, time, score and discovery tags; preserves displayed plugin defaults |
| Quick filters | All current labels and tag memberships; active state, accessible pressed state, result count and explicit empty state |
| Recipe shortcut links | Under 30 Minutes, 6:15 Dinner, Comfort Food, Small Batch, Cocktails and Seasonal Favorites |
| Small Bites feature | Original photo and introduction, collection CTA and category-driven recipes |
| Image-based category tiles | Small Batch, Dinner, Desserts, Cocktails and Sides |
| Six homepage photo features | Original photos/captions; safe navigation in place of the old admin-edit link and unlinked tile |
| Kitchen introduction | Original kitchen artwork and author introduction |
| Latest recipes | Date-sorted recipe listing |
| Recipe index search | Static browser-side title/description search; immediate results and empty state |
| Seasonal folders | Halloween, Christmas and holiday archive links |
| Collection pages | Dinner, Small Batch, Cocktails and Small Bites at original paths with source introductions |
| Category/tag archives | All imported category hierarchies and tag paths; working recipe links |
| Recipe articles/cards | All 70 public articles imported; associated published WPRM data, process images, captions, grouped instructions, printing and Jump to Recipe |
| Related recipes | Category-based similar recipes on article pages |
| Subscribe CTA | Explicit handoff to current live signup; no pretend local signup or storage |

## Verified

- Static build generates 435 pages.
- All generated local href/src targets resolve; no rendered image source depends on the WordPress host.
- Next carousel control advances from pie to lemon tart; Cocktails filter returns the two recipes tagged Cocktails by the current homepage data. Category collection may contain more cocktails than that editorial filter.
- Make This opens the matching local recipe.
- Search for croquettes returns one matching recipe; unmatched input shows the empty state.
- At 390px, the mobile menu opens and its Cocktails link opens the collection.
- Desktop and mobile homepage were visually reviewed. Touch handlers are implemented but a physical-device swipe was not tested.

## Remaining gaps

- Private submission backend, signup popup form/storage/export, new comments/ratings and contact forms are not migrated. Current signup remains available through the visible live-site link.
- Sidebars, previous/next post navigation and related carousel are implemented. Advertising is intentionally not integrated.
- SEO/schema/sitemap and imported upload-path compatibility are implemented. Unknown historical URLs, dashboard publishing and production deployment remain launch work.
- One source card, WordPress recipe 170 (Structural Gingerbread for Building), has empty ingredients and instructions. Its article is preserved; missing recipe data is not invented.
- All imported content requires editorial reconciliation, including legacy notes and source-only shortcodes. This build does not mean every recipe is approved for production. See READER-EXPERIENCE-AUDIT.md for the implementation follow-up.
- Preview remains noindex and no DNS or live-site changes were made.

### Recipe index sidebar (December 12)
- `/recipes/` now includes the production-style right column with search, the five newest posts, and recent public comments.
- Recent posts derive from article dates at build time. Existing public comments are preserved in `content/comments.json` (snapshot imported December 12, 2026); their links target read-only comments on the matching local article.
- Comment author website links are not imported. New comment submission and automatic comment synchronization remain pending.
- On narrow screens the sidebar stacks below the recipe index. Verified sidebar search and a comment anchor in the browser; static build and local link validation pass.
