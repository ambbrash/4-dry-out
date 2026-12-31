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

## Interactive map refinement
- Seven keyboard-operable community markers expose representative ZIP examples from the owner-provided territory data, with usual/extended classification taken from the same local lookup. A chosen ZIP can be checked using the existing form. No third-party maps, tracking, coordinates or private travel estimates.
- The map is explicitly a schematic, not a navigational map, route planner or citywide coverage boundary. Unlisted ZIPs continue to receive manual confirmation.
- Service cards have distinct action labels; emergency box uses a soft warm tint and navy CTA. Google reviews retain the prior owner-supplied link; sample testimonials remain unfilled until genuine quotes/names are supplied. Link verification and browser layout checks remain launch tasks.

## Owner-supplied testimonials
- Three owner-provided quotes, names, locations and individual five-star ratings reproduced verbatim. No aggregate rating claims, stock customer portraits or review schema.
- Google review button uses the prior owner-provided URL. Yelp button is explicitly a business search link pending the exact profile URL; not a request for Yelp reviews.
- Confirm authenticity, consent, review links and production browser layout before launch.

## Photo-led hero refinement
- The original illustrative aerial flood photo is now a responsive full-width hero backdrop with a dark contrast overlay. The existing equipment photo moves to the About section.
- Navigation overlays the hero transparently at the top, changes to solid brand navy when sticky, and remains solid without JS. Desktop fixed-background effect is limited to hover-capable screens and disabled for reduced-motion preferences.
- Compact inspection entry collects name, property ZIP and service choice, then transfers to the existing full request form for reply details. It does not send, persist or independently process customer data; Formspree still needs production configuration.
- The rest of the approved homepage, including service cards, map, reviews and rental, stays intact. Browser-level rendering and Lighthouse verification are still launch tasks.

## Regional map and unified contact color
- User requested an actual embedded map instead of the schematic. OpenStreetMap's iframe is lazy-loaded and keyless, with attribution and an external Google Maps link; this is a regional map, not an office marker or service boundary. The ZIP checker retains the exact approved local records and does not send ZIP or contact data to the map. Offline review omits the network iframe. Google Maps Embed API needs a restricted API key if chosen later.
- User shortened response wording to "We respond within the hour." This is a response promise, not an arrival guarantee; confirm operational ability before public launch.
- Contact section uses brand navy around a white form and cohesive dark-blue contact panel, with white emergency block and orange CTA.
