import { business as b } from '../data/business.mjs';
import { pages } from '../data/pages.mjs';
import { testimonials } from '../data/testimonials.mjs';
import { layout, escapeHtml } from '../layouts/site.mjs';

export const services = [
  { id: 'extraction', path: '/services/water-extraction/', title: 'Water extraction', description: 'Remove standing water from your property so the drying process can begin.', detail: 'Leaks, flooding and unwanted water', icon: 'water', action: 'Get water removal' },
  { id: 'drying', path: '/services/structural-drying/', title: 'Structural drying', description: 'Address moisture left behind in affected building materials after water removal.', detail: 'Professional drying of affected materials', icon: 'air', action: 'Get drying help' },
  { id: 'disinfection', path: '/services/disinfection/', title: 'Disinfection', description: 'Antimicrobial fogging for standalone disinfection, including COVID-19-related inquiries. Also available alongside water mitigation.', detail: 'Additional property service', icon: 'clean', action: 'Explore disinfection' },
];

// Simple CSS marks are purely decorative; service names are always text.
const serviceMarkup = services.map(s => `<article class="service-card" id="${s.id}">
  <span class="service-mark mark-${s.icon}" aria-hidden="true"></span>
  <div class="service-info"><h3><a class="service-title-link" href="${s.path}">${escapeHtml(s.title)}</a></h3><p>${escapeHtml(s.description)}</p></div>
  <div class="service-action"><a class="button button-outline" href="#request" data-service="${escapeHtml(s.title)}">${escapeHtml(s.action)}</a></div>
</article>`).join('');

export function home() {
  return layout({
    ...pages.home,
    content: `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Water damage restoration · Greater Cincinnati</p>
      <h1 id="hero-title">Water damage.<br><span>Handled.</span></h1>
      <p class="hero-intro">Independent, owner-led water extraction and structural drying specialists. Here when you need us, day or night.</p>
      <div class="hero-actions">
        <a href="#inspection" class="button button-orange">Get an inspection</a>
        <a href="/equipment-rental/" class="button button-light-outline">Explore equipment rental</a>
      </div>
      <p class="hero-note">For an immediate emergency, <a href="tel:${b.phone}">call ${b.phoneDisplay}</a>.</p>
    </div>
    <div class="inspection-card" id="inspection" tabindex="-1">
      <h2>Request an inspection</h2>
      <p>Tell us a little about your property to get started.</p>
      <form id="inspection-form" class="inspection-form">
        <div class="field"><label for="inspection-name">Full name</label><input id="inspection-name" autocomplete="name" maxlength="100" placeholder="Your name" required></div>
        <div class="field"><label for="inspection-zip">Property ZIP code</label><input id="inspection-zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" placeholder="ZIP code" required></div>
        <div class="field"><label for="inspection-service">What do you need?</label><select id="inspection-service"><option>Not sure</option>${[...services.map(s=>s.title), 'Equipment rental'].map(s=>`<option>${escapeHtml(s)}</option>`).join('')}</select></div>
        <button class="button button-orange" type="submit" disabled>Continue</button>
        <p class="inspection-note">Next, choose how you'd like us to contact you.</p>
        <noscript><p>Use the <a href="#contact">contact options</a> if JavaScript is unavailable.</p></noscript>
      </form>
    </div>
  </div>
  <div class="container trust-grid" aria-label="What you can expect">
    <div><strong>24/7/365</strong><span>Emergency availability</span></div>
    <div><strong>${b.ownerExperience}</strong><span>Industry experience</span></div>
    <div><strong>Owner on every job</strong><span>Independent, not a franchise</span></div>
    <div><strong>No surcharge</strong><span>Nights, weekends or holidays</span></div>
  </div>
  <div class="container hero-photo-note">Illustrative flood imagery</div>
</section>
<section class="section services-section" id="services" aria-labelledby="services-title">
  <div class="container">
    <div class="section-heading"><div><p class="eyebrow">Professional services</p><h2 id="services-title">We don’t try to do it all.</h2></div><p>Water extraction and structural drying are our specialty. We also offer standalone disinfection.</p></div>
    <div class="service-grid">${serviceMarkup}</div>
    <div class="service-bottom"><p>Not sure what you need? Tell us what happened and we’ll help determine the next step.</p><a href="#request" class="button button-navy" data-service="Not sure">Get an assessment</a></div>
  </div>
</section>
<section class="section rental" id="rental" aria-labelledby="rental-title">
  <div class="container rental-grid">
    <div class="rental-copy"><p class="eyebrow">DIY equipment rental</p><h2 id="rental-title">Your project.<br>Our equipment.</h2><p class="lead">Prefer to handle the cleanup and drying yourself? Rent professional drying equipment with delivery, setup and pickup.</p><a class="button button-orange" href="#request" data-service="Equipment rental">Check rental availability</a><a class="button button-light-outline" href="/equipment-rental/">Rental details</a></div>
    <div class="rental-details">
      <div class="rental-label"><span class="tag">DIY option</span><h3>We supply the equipment.<br>You handle the drying.</h3></div>
      <ol class="rental-process">
        <li><strong>01</strong><div><h4>Delivery</h4><p>Confirm your equipment needs and availability.</p></div></li>
        <li><strong>02</strong><div><h4>Setup</h4><p>We deliver and set up the rental equipment.</p></div></li>
        <li><strong>03</strong><div><h4>Pickup</h4><p>We coordinate collection at the end of the rental.</p></div></li>
      </ol>
      <p class="rental-note">You remain responsible for the cleanup and drying when choosing DIY rental.</p>
    </div>
  </div>
</section>
<section class="section about" id="about" aria-labelledby="about-title">
  <div class="container about-grid">
    <figure class="about-photo"><img src="assets/images/drying-equipment.webp" width="508" height="337" loading="lazy" alt="Blue air movers positioned on a wet floor inside a residential property"><figcaption>Professional drying equipment · illustrative reference image</figcaption></figure>
    <div class="about-copy"><p class="eyebrow">About 4 Dry Out</p><h2 id="about-title">Our name.<br>Our responsibility.</h2><p>With more than 20 years of industry experience, we built 4 Dry Out around a simple principle: do the work right, be honest about costs, and take personal responsibility for every job. Our owner is on-site for every mitigation job, so you work directly with someone who has a stake in the outcome.</p><ul class="about-points"><li>${b.bbbRating}</li><li>${b.complaintHistory}</li><li>Free estimates and clear, itemized pricing</li></ul><a href="/about/" class="button button-outline">About our team</a></div>
  </div>
</section>
${coverageSection()}
<section class="section testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
  <div class="container">
    <div class="section-heading"><div><p class="eyebrow">Customer experiences</p><h2 id="testimonials-title">What our customers say.</h2></div><p>Feedback from homeowners who have worked with 4 Dry Out.</p></div>
    <div class="testimonial-grid">
      ${testimonials.map(t=>`<article class="testimonial-card">
        <div class="review-stars" role="img" aria-label="Rated ${t.stars} out of 5">${'★'.repeat(t.stars)}</div>
        <blockquote><p>“${escapeHtml(t.quote)}”</p></blockquote>
        <div class="review-person"><span class="review-initials" aria-hidden="true">${escapeHtml(t.name.split(' ').map(n=>n[0]).join(''))}</span><div><strong>${escapeHtml(t.name)}</strong><span>${escapeHtml(t.city)}</span></div></div>
      </article>`).join('')}
    </div>
    <div class="review-platforms">
      <div class="review-platform-intro"><h3>We value your feedback.</h3><p>Share your experience or read more reviews.</p></div>
      <a class="review-platform" href="https://share.google/N0aZ0VvMJr8zo7j50" target="_blank" rel="noopener noreferrer"><span class="platform-mark platform-google" aria-hidden="true">G</span><span><strong>Rate us on Google</strong><small>Share your experience</small></span></a>
      <a class="review-platform" href="https://www.yelp.com/search?find_desc=4+Dry+Out&amp;find_loc=Rising+Sun%2C+IN" target="_blank" rel="noopener noreferrer"><span class="platform-mark platform-yelp" aria-hidden="true">Yelp</span><span><strong>Find us on Yelp</strong><small>Search for our listing</small></span></a>
    </div>
  </div>
</section>
${contactSection()}`,
  });
}

export function coverageSection() { return `<section class="section coverage-section" id="coverage" aria-labelledby="coverage-title">
  <div class="container coverage-grid">
    <div><p class="eyebrow">Service area</p><h2 id="coverage-title">Do we serve<br>your area?</h2><p>Greater Cincinnati, Southwest Ohio, Northern Kentucky and Southeastern Indiana. Enter your property ZIP code to check our usual service area.</p><p class="response-note">We respond within the hour.</p></div>
    <figure class="territory-figure">
      <iframe class="territory-map" title="Interactive map of the Greater Cincinnati Tri-State region" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" src="https://www.openstreetmap.org/export/embed.html?bbox=-85.30%2C38.83%2C-84.10%2C39.55&amp;layer=mapnik" width="630" height="400"></iframe>
      <figcaption>
        <div><strong>Explore the Tri-State area</strong><p>Map view is regional, not a service boundary. Check your ZIP code to confirm coverage.</p></div>
        <a class="button button-light-outline" href="https://www.google.com/maps/search/?api=1&amp;query=Greater+Cincinnati" target="_blank" rel="noopener noreferrer">Open Google Maps</a>
        <small>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></small>
      </figcaption>
    </figure>
    <div class="coverage-panel">
      <form id="coverage-form">
        <label for="coverage-zip">Property ZIP code</label>
        <div class="zip-fields"><input id="coverage-zip" name="zip" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" placeholder="e.g. 45030" required><button class="button button-orange" type="submit" disabled>Check coverage</button></div>
        <p class="field-hint">Outside our usual area? We can still check availability.</p>
      </form>
      <div class="coverage-result" id="coverage-result" role="status" aria-live="polite"></div>
      <a id="coverage-contact" class="button button-light-outline" href="#request" hidden>Get help in this area</a>
      <noscript><p>Contact us with your ZIP code to confirm availability.</p><a href="#contact" class="button button-light-outline">Contact options</a></noscript>
    </div>
  </div>
</section>`; }

export function contactSection({standalone=false}={}) { return `<section class="section contact-section" id="contact" aria-labelledby="contact-title">
  <div class="container">
    <div class="section-heading"><div><p class="eyebrow">Contact 4 Dry Out</p><${standalone ? 'h1' : 'h2'} id="contact-title">${standalone ? 'Contact 4 Dry Out.' : 'Let’s get to work.'}</${standalone ? 'h1' : 'h2'}></div><p>Reach out by form, text or email. For an immediate emergency, call us directly.</p></div>
    <div class="request-grid" id="request">
      <div class="request-main">
        <div class="request-head"><h3>Tell us what you need</h3><p>Choose a service and your preferred contact method.</p></div>
        <form id="request-form" class="request-form" action="${b.formEndpoint}" method="post">
          <div hidden><label>Leave this field empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
          <div class="field"><label for="request-name">Full name</label><input id="request-name" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div>
          <div class="field"><label for="request-zip">Property ZIP code</label><input id="request-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{5}" required placeholder="ZIP code"></div>
          <div class="field full"><label for="request-service">How can we help?</label><select id="request-service" name="service" required><option value="">Choose a service</option>${[...services.map(s => s.title), 'Equipment rental', 'Not sure'].map(s => `<option>${escapeHtml(s)}</option>`).join('')}</select></div>
          <div class="field"><label for="reply-method">Preferred reply</label><select id="reply-method" name="reply-method"><option value="email">Email</option><option value="text">Text message</option><option value="callback">Callback</option></select></div>
          <div class="field" id="email-field"><label for="request-email">Email address</label><input id="request-email" name="email" type="email" autocomplete="email" required placeholder="name@example.com"></div>
          <div class="field" id="phone-field" hidden><label for="request-phone">Phone number</label><input id="request-phone" name="phone" type="tel" autocomplete="tel" placeholder="Your phone number" disabled></div>
          <div class="field full"><label for="request-details">Tell us what happened <span>(optional)</span></label><textarea id="request-details" name="details" rows="3" maxlength="1000" placeholder="Briefly describe the damage or rental needs"></textarea></div>
          <div class="full request-submit"><button class="button button-orange" type="submit" disabled>Send message</button><p class="preview-note">You may be asked to verify that you’re human before your message is sent. <a href="/privacy/">Privacy</a></p><p id="request-status" class="form-status" role="status" aria-live="polite"></p></div>
          <noscript><p>Use the direct contact options to get in touch.</p></noscript>
        </form>
      </div>
      <aside class="contact-sidebar" aria-label="Other ways to contact us">
        <h3>Other ways to reach us</h3>
        <div class="contact-links">
          <a href="sms:${b.phone}" class="contact-method"><strong>Text us</strong><span>${b.phoneDisplay}</span></a>
          <a href="mailto:${b.email}" class="contact-method"><strong>Email us</strong><span>${b.email}</span></a>
          ${b.chatUrl ? `<a class="contact-method" href="${escapeHtml(b.chatUrl)}"><strong>Live chat</strong><span>Start a conversation</span></a>` : ''}
        </div>
        <div class="urgent-box"><p class="eyebrow">Immediate emergency?</p><p>Call for urgent water damage assistance.</p><a class="button button-orange" href="tel:${b.phone}">Call ${b.phoneDisplay}</a></div>
      </aside>
    </div>
  </div>
</section>`; }
