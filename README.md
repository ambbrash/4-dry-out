# 4 Dry Out — Multi-page development preview

Responsive development website using semantic HTML, custom CSS, vanilla JavaScript and Node built-ins for build-time templates. No packages, server runtime, database, tracking or external font calls. The optional lazy-loaded regional OpenStreetMap embed is the only map integration.

## Run locally
Requires Node 20+.

```sh
node src/build.mjs
node --test tests/*.test.mjs
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. The generated dist/ is not committed to GitHub; the downloadable backup includes a prebuilt copy for local review. Serve dist/ from a local HTTP server; do not open individual nested pages as file:// URLs. Preview only: noindex, robots disallow, Formspree contact enabled (use fictional information if testing). Do not deploy. Main remains the previous website history.

## Structure
- src/layouts/site.mjs — reusable document, header/footer and navigation.
- src/pages/home.mjs — homepage content and reusable service row template.
- src/data/business.mjs — business details and integration endpoints.
- src/data/pages.mjs — centralized page metadata.
- src/data/coverage.json — derived ZIP classifications (113 usual, 23 extended, unlisted handled manually). Owner worksheet and travel estimates intentionally omitted from the public repo.
- src/assets/styles/site.css — tokens, components, responsive styles, focus/reduced motion.
- src/assets/scripts/site.js — local ZIP lookup, service preselection, menu and contact submission.
- src/assets/images/ — original transparent logo and illustrative drying equipment/flood images, optimized WebP variants.
- src/assets/fonts/ — self-hosted licensed Manrope/Work Sans WOFF subsets, licenses included.
- tests/ — dependency-free static build tests; see docs/ for browser QA and launch requirements.

## Sprint 3
The eight core routes are now built, with a preview privacy page and custom 404 file. Formspree is connected to the owner-provided endpoint. Inbox delivery confirmed by owner; Formspree-hosted reCAPTCHA and Formshield enabled. Native POST supports the hosted verification flow. The interior pages include distinct service descriptions, processes, FAQs, selected professional line-item prices, the owner-confirmed no-after-hours-surcharge policy, and a quote-only air mover/dehumidifier rental catalog. Floor mats are not offered. IICRC certification and Angi Pro affiliation are owner-confirmed; no badge assets or unverified credentials were added. Live chat is deferred and hidden until configured. Finalize the privacy notice and verify imagery and credential details before launch. Complete sitemap, canonicals, schema, legacy redirects and production build gates in final launch sprint. The online contact form submits real requests to Formspree; the standalone offline review does not send anything. Direct SMS/email/phone links target owner-confirmed contacts, but delivery has not been tested. Do not upload the repository to public_html; only approved static output at launch.

The original logo is preserved visually, cropped and compressed, not redesigned. Aerial flood image from prior owner draft is illustrative, not presented as a 4 Dry Out job; confirm usage rights or replace before launch. The existing equipment photo is also illustrative and relatively low-resolution; replace both references with verified original or licensed high-quality photographs before launch.

For the offline design review, run `node src/build.mjs` followed by `node tools/review.mjs /path/to/review.html`. Archived font comparisons in design/fonts are not published or used by the current design.

Owner-confirmed copy: owner on every mitigation job, 20+ years industry experience, A+ BBB rating, 15 years with no customer complaints, and antimicrobial fogging as a disinfection offering. Verify current BBB rating and complaint record before production; confirm product-label scope for fogging and do not claim COVID-19 efficacy.
