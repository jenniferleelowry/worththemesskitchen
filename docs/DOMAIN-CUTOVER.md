# Official domain cutover

Prepared December 16, 2026. Target: https://www.worththemesskitchen.com.
DNS has not been changed. SiteGround account login is required to continue.

## Verified starting point

- GitHub Pages is enabled using GitHub Actions. The Pages settings report a live preview at https://jenniferleelowry.github.io/worththemesskitchen/.
- Nameservers: ns1.siteground.net and ns2.siteground.net.
- Apex A record: 35.209.107.58. Capture all current A, AAAA, CNAME and TTL values in the DNS panel before modifying them; this is not a complete zone backup.
- Mail uses mx10, mx20 and mx30.antispam.mailspamprotection.com. Preserve MX, SPF, DKIM, DMARC, mail-related hosts and verification TXT records.

## Cutover order

1. Review any WordPress edits or new recipes since the last import before launch. Keep SiteGround hosting available during verification and rollback.
2. In GitHub repository Actions variables set SITE_URL=https://www.worththemesskitchen.com, BASE_PATH=/ and PUBLIC_INDEX_SITE=true. The workflow retains preview defaults when variables are absent.
3. In repository Settings > Pages, set the custom domain to www.worththemesskitchen.com before pointing DNS at GitHub. Verify domain ownership in account Pages settings if available.
4. Run the deployment workflow and confirm it succeeds. Root URLs, production canonical tags, indexing and sitemap must pass checks. Changing the root build makes the old preview subdirectory unsuitable until the custom domain is serving it.
5. In SiteGround DNS, replace the www web record with CNAME jenniferleelowry.github.io (no repository path). Replace apex web A records with all four GitHub addresses: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. Remove conflicting apex/www web records, including stale AAAA entries; preserve unrelated records. If IPv6 is retained, use GitHub's documented AAAA addresses instead.
6. Wait for GitHub's DNS check and certificate issuance, then enable Enforce HTTPS when available. DNS and certificates may take up to 24 hours. Verify both www and the apex redirect.
7. Check homepage, collections, several recipe slugs, images including historical /wp-content/uploads paths, search, print, newsletter, canonical tags, sitemap and robots.txt over HTTPS.
8. New comments and ratings remain deferred. Production omits the preview link to the WordPress comment form because that same domain will now point back to the static site. Existing imported comments remain visible.
9. Keep hosting active until live verification is complete. DNS migration does not transfer domain registration, mail hosting, or WordPress administration to GitHub.

## Rollback

Restore the exact previous apex/www web records captured in the DNS panel. Leave mail records unchanged. Restore the three GitHub Actions variables to their previous values and redeploy if returning to the preview. WordPress remains on SiteGround while hosting is retained.

Reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
