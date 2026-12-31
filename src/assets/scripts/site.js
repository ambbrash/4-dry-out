'use strict';

// All coverage checks are local; no address, ZIP, or request details leave the page.
(() => {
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
    zipForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const zip = zipInput.value.trim();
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
    });
    zipForm.querySelector('button[type=submit]').disabled = false;
  }

  const requestService = document.querySelector('#request-service');
  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      if (requestService) requestService.value = link.dataset.service;
    });
  });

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
    requestForm.addEventListener('input', () => { requestStatus.textContent = ''; });
    requestForm.addEventListener('submit', (event) => {
      event.preventDefault();
      // Deliberately no network request, local storage, or fake success.
      requestStatus.textContent = 'Preview validated. No message was sent.';
    });
    requestForm.querySelector('button[type=submit]').disabled = false;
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
