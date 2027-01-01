import { business as b } from '../data/business.mjs';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const links = [
  ['Services', '/services/'], ['Equipment Rental', '/equipment-rental/'], ['About', '/about/'], ['Contact', '/contact-us/'],
];
const navigation = path => links.map(([label, href]) => `<a href="${href}"${(path === href || (href === '/services/' && path.startsWith('/services/'))) ? ' aria-current="page"' : ''}>${escapeHtml(label)}</a>`).join('');

export function layout({ title, description, path = "/", content }) {
  const prefix = "../".repeat(path.split("/").filter(Boolean).length - (path.endsWith("/") ? 0 : 1));
  const isHome = path === "/";
  const help = isHome ? "#request" : "/contact-us/#request";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#09092b">
  <link rel="canonical" href="${b.domain}${path}">
  <meta property="og:url" content="${b.domain}${path}">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <link rel="icon" type="image/webp" href="${prefix}assets/images/logo.webp">
  <link rel="preload" href="${prefix}assets/fonts/manrope-bold.woff" as="font" type="font/woff" crossorigin>
  ${isHome ? '<link rel="preload" as="image" href="assets/images/flood-720.webp" media="(max-width: 779px)"><link rel="preload" as="image" href="assets/images/flood-1320.webp" media="(min-width: 780px)">' : ''}
  <link rel="stylesheet" href="${prefix}assets/styles/site.css">
  <script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:b.name,legalName:b.legalName,url:b.domain,telephone:b.phone,email:b.email,areaServed:["Southwest Ohio","Northern Kentucky","Southeastern Indiana","Greater Cincinnati"]}).replace(/</g,"\\u003c")}</script>
  <script src="${prefix}assets/scripts/coverage-data.js" defer></script>
  <script src="${prefix}assets/scripts/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="utility">
      <div class="container utility-inner">
        <span class="availability"><span class="status-dot" aria-hidden="true"></span> Available 24/7/365</span>
        <a class="emergency-link" href="tel:${b.phone}">Immediate emergency? <span>${b.phoneDisplay}</span></a>
      </div>
  </div>
  <header class="site-header"${isHome ? ' data-home-hero' : ''}>
    <div class="container nav-shell">
      <a class="brand" href="/" aria-label="4 Dry Out home"><img src="${prefix}assets/images/logo.webp" width="520" height="183" alt="4 Dry Out — Emergency Property Damage Experts"></a>
      <nav class="desktop-nav" aria-label="Main navigation">${navigation(path)}</nav>
      <a href="${help}" class="button button-orange nav-cta">Get Help Now</a>
      <details class="mobile-nav">
        <summary aria-label="Main menu"><span class="menu-bars" aria-hidden="true"></span><span>Menu</span></summary>
        <nav aria-label="Mobile navigation">${navigation(path)}<a href="${help}" class="button button-orange">Get Help Now</a></nav>
      </details>
    </div>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div><a class="brand footer-brand" href="/" aria-label="4 Dry Out home"><img src="${prefix}assets/images/logo.webp" width="520" height="183" loading="lazy" alt="4 Dry Out — Emergency Property Damage Experts"></a>
        <p>Independent water damage specialists based in ${b.base}. Serving the ${b.region} area.</p>
      </div>
      <div><h2>Explore</h2><nav aria-label="Footer navigation">${navigation(path)}<a href="/contact-us/#coverage">Check service area</a><a href="/services/water-extraction/">Water extraction</a><a href="/services/structural-drying/">Structural drying</a><a href="/services/disinfection/">Disinfection</a></nav></div>
      <div><h2>Connect</h2><a href="mailto:${b.email}">${b.email}</a><a href="sms:${b.phone}">Send a text</a><a href="tel:${b.phone}">Emergency: ${b.phoneDisplay}</a></div>
    </div>
    <div class="container footer-bottom"><span>© ${new Date().getUTCFullYear()} ${b.legalName}</span><span>Design preview · Not yet launched. <a href="/privacy/">Privacy</a></span></div>
  </footer>
</body>
</html>`;
}
