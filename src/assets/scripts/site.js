'use strict';

// Coverage checks are local. Only the final contact form sends information to Formspree.
(() => {
  // The homepage navigation overlays the hero, then gains a solid background once sticky.
  const header = document.querySelector('.site-header');
  const utility = document.querySelector('.utility');
  if (header && utility && header.hasAttribute('data-home-hero') && typeof window.addEventListener === 'function') {
    const updateHeader = () => header.classList.toggle('is-stuck', window.scrollY >= utility.offsetHeight);
    header.classList.add('is-overlay');
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader);
  }

  const zipForm = document.querySelector('#coverage-form');
  const zipInput = document.querySelector('#coverage-zip');
  const result = document.querySelector('#coverage-result');
  const coverageContact = document.querySelector('#coverage-contact');
  const requestZip = document.querySelector('#request-zip');
  const messages = {
    usual: ['You’re in our usual service area!', 'Contact us to confirm availability and arrange service.'],
    extended: ['Extended service area', 'You’re just outside our usual service area. Contact us to check availability.'],
    unknown: ['Let’s check your location.', 'We may still serve your area. Contact us to confirm.'],
  };

  function clearCoverage() {
    result.replaceChildren();
    result.removeAttribute('data-status');
    coverageContact.hidden = true;
  }

  if (zipForm && zipInput && result && coverageContact) {
    zipInput.addEventListener('input', clearCoverage);
    function showCoverage(zip) {
      if (!/^\d{5}$/.test(zip)) return;
      const records = window.FOUR_DRY_OUT_COVERAGE || {};
      const status = Object.hasOwn(records, zip) ? records[zip] : 'unknown';
      const [title, details] = messages[status] || messages.unknown;
      const heading = document.createElement('strong');
      heading.textContent = title;
      const paragraph = document.createElement('p');
      paragraph.textContent = details;
      result.replaceChildren(heading, paragraph);
      result.dataset.status = status;
      coverageContact.hidden = false;
      if (requestZip) requestZip.value = zip;
    }
    zipForm.addEventListener('submit', (event) => {
      event.preventDefault();
      showCoverage(zipInput.value.trim());
    });
    zipForm.querySelector('button[type=submit]').disabled = false;

  }

  const requestService = document.querySelector('#request-service');
  if (requestService && window.location && typeof URLSearchParams !== 'undefined') {
    const selected = new URLSearchParams(window.location.search).get('service');
    const allowed = ['Water extraction', 'Structural drying', 'Disinfection', 'Equipment rental', 'Not sure'];
    if (allowed.includes(selected)) requestService.value = selected;
  }
  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      if (requestService) requestService.value = link.dataset.service;
    });
  });

  // A quick inspection entry is not a second submission; it fills the existing request.
  const inspectionForm = document.querySelector('#inspection-form');
  const inspectionName = document.querySelector('#inspection-name');
  const inspectionZip = document.querySelector('#inspection-zip');
  const inspectionService = document.querySelector('#inspection-service');
  const requestName = document.querySelector('#request-name');
  if (inspectionForm && inspectionName && inspectionZip && inspectionService && requestName && requestZip && requestService) {
    inspectionForm.addEventListener('submit', event => {
      event.preventDefault();
      const name = inspectionName.value.trim();
      const zip = inspectionZip.value.trim();
      if (!name || !/^\d{5}$/.test(zip)) return;
      requestName.value = name;
      requestZip.value = zip;
      requestService.value = inspectionService.value;
      requestName.focus();
    });
    inspectionForm.querySelector('button[type=submit]').disabled = false;
  }

  const requestForm = document.querySelector('#request-form');
  const replyMethod = document.querySelector('#reply-method');
  const email = document.querySelector('#request-email');
  const phone = document.querySelector('#request-phone');
  const emailField = document.querySelector('#email-field');
  const phoneField = document.querySelector('#phone-field');
  const requestStatus = document.querySelector('#request-status');

  if (requestForm && replyMethod && email && phone && emailField && phoneField && requestStatus) {
    const updateReply = () => {
      const byEmail = replyMethod.value === 'email';
      emailField.hidden = !byEmail;
      phoneField.hidden = byEmail;
      email.disabled = !byEmail;
      email.required = byEmail;
      phone.disabled = byEmail;
      phone.required = !byEmail;
    };
    replyMethod.addEventListener('change', updateReply);
    updateReply();
    const submitButton = requestForm.querySelector('button[type=submit]');
    let sending = false;
    const label = submitButton.textContent;
    const restoreSubmission = () => {
      sending = false;
      submitButton.disabled = false;
      submitButton.textContent = label;
      requestForm.removeAttribute('aria-busy');
      requestStatus.textContent = '';
    };
    requestForm.addEventListener('input', () => { if (!sending) requestStatus.textContent = ''; });
    requestForm.addEventListener('submit', (event) => {
      if (requestForm.dataset.previewOnly === 'true') {
        event.preventDefault();
        requestStatus.textContent = 'Preview validated. No message was sent.';
        return;
      }
      if (sending) {
        event.preventDefault();
        return;
      }
      // Allow the native POST: Formspree handles its hosted CAPTCHA and confirmation.
      sending = true;
      submitButton.disabled = true;
      requestForm.setAttribute('aria-busy', 'true');
      submitButton.textContent = 'Sending…';
      requestStatus.textContent = 'Opening secure verification…';
    });
    // Returning from the provider using Back must restore the original button.
    window.addEventListener('pageshow', restoreSubmission);
    submitButton.disabled = false;
  }

  const menu = document.querySelector('.mobile-nav');
  menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { menu.open = false; }));
  menu?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
})();
