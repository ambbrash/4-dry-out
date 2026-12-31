# Sprint 2 handoff and QA

## Completed
- Responsive homepage, shared layout, design tokens and contact components; main navigation uses valid homepage anchors until dedicated pages exist.
- Homepage coverage checker (136 ZIPs: 113 usual, 23 extended; unknown ZIPs invite contact). Only classifications committed, not worksheet URLs or travel estimates.
- Original transparent logo retained; bold contemporary typography, original electric-blue / deep navy / crisp white color direction with restrained roof-orange accents, locally hosted fonts. Five explicitly labeled photo placeholders for owner imagery.
- Service selection and coverage ZIP carry through to the demo request form; preferred reply toggles corresponding required field.
- Form and chat explicitly preview-only; no real customer information is transmitted. Email, text and urgent call are direct links.
- Build includes noindex, robots disallow and no runtime dependencies.

## Evidence
- Node built-in tests: 11 passing, covering static assets/anchors, preview safeguards, labels, contact links, ZIP data, and interaction event handlers (minimal DOM harness, NOT a browser).
- Main text contrast checked numerically for the revised palette; full WCAG audit pending.
- Estimated raw first-load bytes using one responsive hero image plus all three font files and source assets: approximately 256 KB desktop / 164 KB mobile, before compression. Not a measured Lighthouse score or actual network waterfall.
- Browser validation attempted; local Chromium executable was unavailable and cloud browser could not reach local server. Visual inspection, native validation, keyboard/screen-reader testing, and Lighthouse remain pending.

## Before launch
- Owner review on desktop and mobile; test 320, 375, 390, 430, 768, 1024 and 1440.
- Verify IICRC credential status, photo usage rights, and disinfection scope. Existing flood photo is illustrative.
- Build full page set and stable routing; actual Formspree and chat account settings + real test message delivery; privacy policy.
- Add canonical, sitemap, schema, real location metadata, legacy redirects, HTTPS/security headers only during approved production phase.
- Keep main unchanged and do not deploy to Hostinger until explicit approval.

## Revision 2
Original logo blue restored as primary accent. Removed decorative arrows, replaced heavy service cards with open image-led layout, increased banner and section padding. Added five placeholder image slots until genuine job/equipment/team photography is available.

## Revision 3
Barlow Condensed/Inter default, alternate Manrope/Inter and Jost/Work Sans review-only choices. Stronger colored sections and a single streamlined form with alternate communication sidebar. 11 automated tests pass; live browser validation remains pending.

## Revision 4
Darker logo-blue navigation/footer, native CSS sticky translucent header (utility strip scrolls away), inverse button hovers and restrained orange urgent hover, subtle interaction states. Manrope/Work Sans provisional default, Jost, Poppins and Work Sans heading comparisons in offline review only. Visual browser validation remains pending.

## Revision 5
Brand navy #000054, dominant logo-orange pixel #D65A2D for accents, accessible darker orange #C34F26 with white normal-size button text (4.70:1), exact navy with white (18.62:1). Dark hero and dominant dark page sections, light service section and form panels, button-styled action links; response clarification moved to coverage section. Browser visual validation remains pending.
