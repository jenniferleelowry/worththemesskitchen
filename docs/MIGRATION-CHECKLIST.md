# Migration status

## Foundation completed

- [x] Separate code, articles, recipe data and images.
- [x] Import all 70 public articles and associated recipe data, retaining original slugs/IDs.
- [x] Inventory remaining public post/page URLs and taxonomy.
- [x] Add validation, static build and manual Pages workflow.
- [x] Exclude secrets, private database backups and runtime state.

## P0 before production

- [ ] Review representative pages against WordPress, including print and mobile presentation.
- [x] Import articles/recipe data, build collection and taxonomy pages, and localize image assets. Editorial reconciliation remains open.
- [x] Preserve the live public carousel dataset; displayed plugin defaults are identified as such.
- [ ] Preserve title/meta/canonical/social metadata; generate validated recipe JSON-LD and sitemap.
- [ ] Resolve remaining WordPress shortcodes, block-specific layouts and internal links.
- [ ] Adapt reliable local editing/publishing flow.
- [ ] Verify Pages private-repository plan eligibility, size limits and monetization suitability.
- [ ] Verify custom domain, HTTPS, URL coverage and necessary redirect implementation.
- [ ] Remove noindex only for production launch; no DNS cutover until review.

## P1 after core launch

- Completed in reader-experience pass: discovery carousel, search/filters and related recipes.
- Remaining: ads, signup backend, existing comments/ratings display and dashboard automation.
- Backups and rollback (per user priority).

## P2 optional

- Analytics, subscriber reports, contact forms, new comments/ratings, serving conversion and newsletter sending.
- Existing domain email (per user priority); separately review any real dependencies before terminating the hosting account.
