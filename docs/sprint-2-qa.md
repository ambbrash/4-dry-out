# Homepage design review — industrial premium direction

## Design system
- Mobile-first layout: single column at the base, expanded form/trust grids from 560px, split layouts from 780px, desktop navigation from 1024px.
- Deep navy and near-black blue, paper-toned sections, logo-orange accents, darker orange (#b74220) for accessible white-text calls to action.
- Self-hosted Manrope headings and Work Sans body; generous fluid section spacing; bounded layout; consistent button/focus/hover states.
- Hero explains the core offer and separates professional mitigation from DIY rental. Written contact is primary; emergency calls remain clearly labeled.
- Service rows replace repetitive cards. The rental section explains the separate customer-managed drying arrangement. The ZIP checker uses existing approved data and does not collect or send ZIP information.
- Existing drying equipment photo and flood reference photo are illustrative, not verified project photography. Replace with licensed/original documented photography before launch. The logo is untouched.
- IICRC claim is held pending credential verification; no invented claims, reviews or guarantees.

## SEO and launch
Homepage canonical/metadata and verified organization schema are centralized. Development output remains blocked from indexing and has no submission endpoint. Page URLs must be checked against historic site URLs before committing to paths/redirects. Keyword mapping for launch:
- Home: water damage restoration Greater Cincinnati; emergency water damage mitigation.
- Services: water damage mitigation services; link the three service pages.
- Water extraction: emergency water removal, water extraction Greater Cincinnati.
- Structural drying: structural drying services, water damage drying.
- Disinfection: professional disinfection service (confirm scope before writing).
- Equipment rental: drying equipment rental, water damage equipment rental.
- About: independent/local business identity and pricing.
- Contact: service request, service-area coverage.
- Geographic copy presents actual Southeastern Indiana base, naturally covers Greater Cincinnati, Southwest Ohio, Northern Kentucky and Southeastern Indiana; no fictitious city offices.

After design approval: create dedicated pages, verify all claims and historic URLs, configure redirects, create indexable sitemap and robots policy only for production, confirm HTTPS and launch headers, configure actual Formspree endpoint and spam protection, verify chat provider and handling, then test all contact paths. No live deployment authorized.

## Verification
Run `node --test tests/*.test.mjs` from the repository root; then `node tools/review.mjs` for standalone design review. Tests cover build, anchors, asset references, metadata/schema, key contrast pairs, form/coverage interaction and responsive CSS requirements. Actual browser visual inspection, keyboard accessibility, full contrast audit and Lighthouse/Core Web Vitals measurement are still required. No browser executable was available in this environment; responsive breakpoints are implemented but not visually verified. Performance and WCAG compliance are targets, not verified scores.

## Design review refinements
- Increased header breathing room and reduced logo width; hero emergency link uses subtle orange hover.
- Swapped service rows for three responsive cards with distinct disinfection accent and roomy tap targets.
- Added an illustrative, self-contained CSS territory schematic using selected communities in the approved territory records; it is not a drive-time boundary. ZIP checker remains the authoritative provisional lookup.
- Added a review link retained from the prior owner draft and a clearly labeled testimonial layout awaiting authentic, approved quotes. Never invent reviews or ratings.
- Added navy request-form panel and orange submission treatment; no functional contact changes. Review link still requires launch verification.
