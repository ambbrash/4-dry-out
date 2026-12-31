import { business as b } from '../data/business.mjs';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const links = [
  ['Services', '#services'], ['Equipment Rental', '#rental'], ['About', '#about'], ['Contact', '#contact'],
];
const navigation = () => links.map(([label, href]) => `<a href="${href}">${escapeHtml(label)}</a>`).join('');

export function layout({ title, description, content }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#101636">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <link rel="icon" type="image/webp" href="assets/images/logo.webp">
  <link rel="preload" href="assets/fonts/barlow-condensed-bold.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="assets/styles/site.css">
  <script src="assets/scripts/coverage-data.js" defer></script>
  <script src="assets/scripts/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="utility">
      <div class="container utility-inner">
        <span class="availability"><span class="status-dot" aria-hidden="true"></span> 24/7 emergency response</span>
        <a class="emergency-link" href="tel:${b.phone}">Emergency call <span>${b.phoneDisplay}</span></a>
      </div>
    </div>
    <div class="container nav-shell">
      <a class="brand" href="./" aria-label="4 Dry Out home"><img src="assets/images/logo.webp" width="520" height="183" alt="4 Dry Out — Emergency Property Damage Experts"></a>
      <nav class="desktop-nav" aria-label="Main navigation">${navigation()}</nav>
      <a href="#contact" class="button button-primary nav-cta">Get help</a>
      <details class="mobile-nav">
        <summary aria-label="Main menu"><span class="menu-bars" aria-hidden="true"></span><span>Menu</span></summary>
        <nav aria-label="Mobile navigation">${navigation()}<a href="#contact" class="button button-primary">Get help</a></nav>
      </details>
    </div>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div><a class="brand footer-brand" href="./" aria-label="4 Dry Out home"><img src="assets/images/logo.webp" width="520" height="183" loading="lazy" alt="4 Dry Out — Emergency Property Damage Experts"></a>
        <p>Independent water damage specialists based in ${b.base}. Serving the ${b.region} area.</p>
      </div>
      <div><h2>Explore</h2><nav aria-label="Footer navigation">${navigation()}<a href="#coverage">Check service area</a></nav></div>
      <div><h2>Connect</h2><a href="mailto:${b.email}">${b.email}</a><a href="sms:${b.phone}">Send a text</a><a href="tel:${b.phone}">Emergency: ${b.phoneDisplay}</a></div>
    </div>
    <div class="container footer-bottom"><span>© ${new Date().getUTCFullYear()} ${b.legalName}</span><span>Development preview · No messages are sent by the demo form.</span></div>
  </footer>
</body>
</html>`;
}
