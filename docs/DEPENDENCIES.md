# Dependency review

Astro 7.5.1 and sanitize-html are used for static generation and safe rendering of imported HTML. Node 24 is used in GitHub Actions; local runtime must meet Astro's Node >=22.23.4 requirement.

December 12, 2026: production build passes. npm audit reports four moderate advisory entries in the Astro → SVGO → css-select/css-what build-tool chain. The current latest Astro release still includes this transitive path; npm suggests a major downgrade rather than a compatible repair. No force downgrade or untested major dependency override was applied. The site uses a static build and does not accept reader-provided SVG/CSS for processing. Recheck these advisories before production deployment and when upstream releases change. Initial older Astro high/critical findings were removed by upgrading.
