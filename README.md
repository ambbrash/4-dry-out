# 4 Dry Out — Sprint 2

Responsive development homepage using semantic HTML, custom CSS, vanilla JavaScript and Node built-ins for build-time templates. No packages, server runtime, database, tracking, external font calls, or third-party widgets.

## Run locally
Requires Node 20+.

```sh
node src/build.mjs
node --test tests/*.test.mjs
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. The generated dist/ is not committed. Preview only: noindex, robots disallow, no production contact endpoint. Do not deploy. Main remains the previous website history.

## Structure
- src/layouts/site.mjs — reusable document, header/footer and navigation.
- src/pages/home.mjs — homepage content and service card template.
- src/data/business.mjs — business details and future integrations.
- src/data/coverage.json — derived ZIP classifications (113 usual, 23 extended, unlisted handled manually). Owner worksheet and travel estimates intentionally omitted from the public repo.
- src/assets/styles/site.css — tokens, components, responsive styles, focus/reduced motion.
- src/assets/scripts/site.js — local ZIP lookup, service preselection, menu and form preview.
- src/assets/images/ — original transparent logo from owner draft and existing illustrative flood image, optimized WebP variants.
- src/assets/fonts/ — self-hosted licensed Barlow Condensed/Inter WOFF subsets, licenses included.
- tests/ — dependency-free static build tests; see docs/ for browser QA and launch requirements.

## Sprint 3
Build dedicated service, rental, about and contact pages; update preview anchor navigation to real URLs; add verified Formspree and live-chat integrations, privacy notice, real delivery verification, verified credentials and imagery. Complete sitemap, canonicals, schema, legacy redirects and production build gates in final launch sprint. No customer data from the preview form is submitted or persisted. Direct SMS/email/phone links target owner-confirmed contacts, but delivery has not been tested. Do not upload the repository to public_html; only approved static output at launch.

The original logo is preserved visually, cropped and compressed, not redesigned. Aerial flood image from prior owner draft is illustrative, not presented as a 4 Dry Out job; confirm usage rights or replace before launch. Five marked placeholders are ready to be replaced with service, equipment and team photos.

For the offline typography review, run `node src/build.mjs` followed by `node tools/review.mjs /path/to/review.html`. Alternate typefaces are in design/fonts, are not published by the normal build, and are loaded only by the review.
