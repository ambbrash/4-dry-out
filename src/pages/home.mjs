import { business as b } from '../data/business.mjs';
import { layout, escapeHtml } from '../layouts/site.mjs';

const services = [
  { id: 'extraction', title: 'Water extraction', category: 'Remove standing water', description: 'Get unwanted water out of your property so the drying process can begin. From leaks to flooding, we focus on limiting further water damage.', mark: 'water', choice: 'Water extraction' },
  { id: 'drying', title: 'Structural drying', category: 'Address remaining moisture', description: 'Professional drying focuses on the moisture left behind in affected building materials after water removal.', mark: 'air', choice: 'Structural drying' },
  { id: 'disinfection', title: 'Disinfection', category: 'A dedicated service', description: 'Request disinfection as part of water damage cleanup or as a standalone service. We’ll confirm the appropriate scope for your property.', mark: 'clean', choice: 'Disinfection' },
];

const photoPlaceholder = (label, extra = '') => `<figure class="photo-placeholder ${extra}"><figcaption><span class="placeholder-icon" aria-hidden="true"></span>${escapeHtml(label)} <span>Photo placeholder</span></figcaption></figure>`;

const serviceMarkup = services.map((item) => `<article class="service-card" id="${item.id}">
  ${photoPlaceholder(item.title)}
  <div class="service-top"><span class="service-category">${escapeHtml(item.category)}</span></div>
  <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>
  <a class="button button-outline action-link" href="#request" data-service="${escapeHtml(item.choice)}">Request ${escapeHtml(item.title.toLowerCase())}</a>
</article>`).join('');

export function home() {
  return layout({
    title: '24/7 Water Damage Restoration | Greater Cincinnati Tri-State | 4 Dry Out',
    description: 'Independent water damage specialists serving Greater Cincinnati, Southwest Ohio, Northern Kentucky and Southeastern Indiana. Water extraction, structural drying, disinfection and equipment rental.',
    content: `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Greater Cincinnati Tri-State</p>
      <h1 id="hero-title">Water damage.<br><span>Handled.</span></h1>
      <p class="hero-intro">24/7 water damage restoration, structural drying and disinfection. Or rent professional drying equipment and handle the work yourself.</p>
      <div class="hero-actions">
        <a href="#contact" class="button button-orange">Get help now</a>
        <a href="#rental" class="button button-outline">Equipment rental</a>
      </div>
    </div>
    <figure class="hero-figure">
      <img src="assets/images/flood-1320.webp" srcset="assets/images/flood-720.webp 720w, assets/images/flood-1320.webp 1320w" sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 690px" width="1320" height="741" fetchpriority="high" alt="Aerial view of a residential neighborhood affected by flooding">
      <figcaption>Flooding and water damage <span>Illustrative imagery</span></figcaption>
    </figure>
  </div>
</section>
<section class="trust" aria-label="What you can expect">
  <div class="container trust-grid">
    <div><strong>24/7</strong><span>Emergency availability</span></div>
    <div><strong>2011</strong><span>Serving the region since</span></div>
    <div><strong>IICRC</strong><span>Certified crew</span></div>
    <div><strong>No extra fees</strong><span>For nights, weekends or holidays</span></div>
  </div>
</section>
<section class="section services-section" id="services" aria-labelledby="services-title">
  <div class="container">
    <div class="section-heading"><div><p class="eyebrow"><span></span> Our services</p><h2 id="services-title">We don’t try to do it all.</h2></div><p>We specialize in water damage mitigation and disinfection, with a clear path from the first request to the right service.</p></div>
    <div class="service-grid">${serviceMarkup}</div>
    <div class="service-bottom"><p>Not sure which service you need? Tell us what happened and we’ll help you determine the next step.</p><a href="#request" class="button button-outline action-link" data-service="Not sure">Request an assessment</a></div>
  </div>
</section>
<section class="rental" id="rental" aria-labelledby="rental-title">
  <div class="container rental-grid">
    <div class="rental-copy"><p class="eyebrow"><span></span> Equipment rental</p><h2 id="rental-title">Your project.<br>Our equipment.</h2><p>Prefer to handle the cleanup and drying yourself? Rent professional drying equipment with delivery, setup and pickup.</p><a class="button button-primary" href="#request" data-service="Equipment rental">Request equipment</a></div>
    <div class="rental-visual">${photoPlaceholder("Professional drying equipment", "rental-photo")}<ol class="rental-process">
      <li><span class="process-dot" aria-hidden="true"></span><div><h3>Deliver</h3><p>Request equipment for your property and confirm availability.</p></div></li>
      <li><span class="process-dot" aria-hidden="true"></span><div><h3>Set up</h3><p>We deliver and set up the rental equipment. You handle the cleanup and drying.</p></div></li>
      <li><span class="process-dot" aria-hidden="true"></span><div><h3>Pick up</h3><p>We coordinate pickup at the end of your rental.</p></div></li>
    </ol></div>
  </div>
</section>
<section class="section about" id="about" aria-labelledby="about-title">
  <div class="container about-grid">
    <div class="about-photo-wrap">${photoPlaceholder("Our team or completed drying setup", "about-photo")}</div>
    <div><p class="eyebrow"><span></span> About 4 Dry Out</p><h2 id="about-title">Local. Independent.<br>Focused on water.</h2><p class="lead">One company. One coordinated response.</p><p>Based in Southeastern Indiana, 4 Dry Out serves homeowners throughout the Greater Cincinnati Tri-State area. We’re an independent business, not a franchise, and we focus on water extraction, drying and disinfection.</p><div class="about-points"><span>Free estimates</span><span>Clear, itemized pricing</span><span>No off-hours surcharge</span></div><a href="#contact" class="button button-outline action-link">Connect with our team</a></div>
  </div>
</section>
<section class="coverage-section" id="coverage" aria-labelledby="coverage-title">
  <div class="container coverage-grid">
    <div><p class="eyebrow"><span></span> Service area</p><h2 id="coverage-title">Do we serve<br>your area?</h2><p>Serving Greater Cincinnati, including Southwest Ohio, Northern Kentucky and Southeastern Indiana. We can consider jobs beyond our usual service area, too.</p><p class="response-note"><span class="response-mark" aria-hidden="true"></span><span>We aim to respond within an hour, often much sooner. Arrival depends on location and availability.</span></p></div>
    <div class="coverage-panel">
      <form id="coverage-form">
        <label for="coverage-zip">Property ZIP code</label>
        <div class="zip-fields"><input id="coverage-zip" name="zip" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" placeholder="e.g. 45030" required><button class="button button-primary" type="submit" disabled>Check area</button></div>
        <p class="field-hint">Coverage is an estimate, not a guaranteed arrival time.</p>
      </form>
      <div class="coverage-result" id="coverage-result" role="status" aria-live="polite"></div>
      <a id="coverage-contact" class="button button-outline action-link" href="#request" hidden>Request help for this ZIP</a>
      <noscript><p>Contact us with your ZIP code to confirm availability.</p><a href="#contact" class="button button-outline action-link">Contact options</a></noscript>
    </div>
  </div>
</section>
<section class="section contact-section" id="contact" aria-labelledby="contact-title">
  <div class="container">
    <div class="section-heading"><div><p class="eyebrow"><span></span> Get in touch</p><h2 id="contact-title">Let’s get to work.</h2></div><p>Choose the way that works best for you. For an active emergency requiring immediate assistance, call us directly.</p></div>
    <div class="request-grid" id="request">
      <div class="request-main">
        <div class="request-head"><h3>Request assistance</h3><p>Tell us what you need and how you prefer to hear back.</p></div>
      <form id="request-form" class="request-form">
        <div class="field"><label for="request-name">Full name</label><input id="request-name" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div>
        <div class="field"><label for="request-zip">Property ZIP code</label><input id="request-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" required placeholder="ZIP code"></div>
        <div class="field full"><label for="request-service">What do you need?</label><select id="request-service" name="service" required><option value="">Choose a service</option>${[...services.map(s => s.choice), 'Equipment rental', 'Not sure'].map(s => `<option>${escapeHtml(s)}</option>`).join('')}</select></div>
        <div class="field"><label for="reply-method">Preferred reply</label><select id="reply-method" name="reply-method"><option value="email">Email</option><option value="text">Text message</option><option value="callback">Callback</option></select></div>
        <div class="field" id="email-field"><label for="request-email">Email address</label><input id="request-email" name="email" type="email" autocomplete="email" required placeholder="name@example.com"></div>
        <div class="field" id="phone-field" hidden><label for="request-phone">Phone number</label><input id="request-phone" name="phone" type="tel" autocomplete="tel" placeholder="(555) 555-0100" disabled></div>
        <div class="field full"><label for="request-details">Tell us what happened <span>(optional)</span></label><textarea id="request-details" name="details" rows="3" maxlength="1000" placeholder="A brief description of your property damage or rental needs"></textarea></div>
        <div class="full request-submit"><button class="button button-primary" type="submit" disabled>Preview request</button><p class="preview-note">Preview only. No message will be sent. Use fictional test information.</p><p id="request-status" class="form-status" role="status" aria-live="polite"></p></div>
        <noscript><p>Request form is unavailable in this preview without JavaScript. Use the contact links above.</p></noscript>
      </form>
      </div>
      <aside class="contact-sidebar" aria-label="Other ways to contact us">
        <h3>Prefer to message?</h3>
        <div class="contact-links">
          <a href="sms:${b.phone}" class="button contact-method"><strong>Text us</strong><span>${b.phoneDisplay}</span></a>
          <a href="mailto:${b.email}" class="button contact-method"><strong>Email us</strong><span>${b.email}</span></a>
          <div class="contact-method unavailable"><strong>Live chat</strong><span>Pending setup in this preview</span></div>
        </div>
        <div class="urgent-box"><strong>Immediate emergency?</strong><p>Call us for urgent water damage assistance.</p><a class="button button-primary" href="tel:${b.phone}">Call ${b.phoneDisplay}</a></div>
      </aside>
    </div>
  </div>
</section>`,
  });
}
