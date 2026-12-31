'use strict';

// All coverage checks are local; no address, ZIP, or request details leave the page.
(() => {
  // The homepage navigation overlays the hero, then gains a solid background once sticky.
  const header = document.querySelector('.site-header');
  const utility = document.querySelector('.utility');
  if (header && utility && typeof window.addEventListener === 'function') {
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

    // Map markers supply illustrative ZIP examples without guessing the visitor's location.
    const markers = document.querySelectorAll('[data-map-city]');
    const mapSelection = document.querySelector('#map-selection');
    const mapDescription = document.querySelector('#map-description');
    const mapLookup = document.querySelector('#map-lookup');
    const mapZip = document.querySelector('#map-zip');
    const mapCheck = document.querySelector('#map-check');
    if (markers.length && mapSelection && mapDescription && mapLookup && mapZip && mapCheck) {
      const records = window.FOUR_DRY_OUT_COVERAGE || {};
      markers.forEach(marker => {
        marker.disabled = false;
        marker.addEventListener('click', () => {
          markers.forEach(m => m.setAttribute('aria-pressed', String(m === marker)));
          mapSelection.textContent = marker.dataset.mapCity;
          mapDescription.textContent = 'Example ZIPs from our territory data. Check your exact property ZIP below; coverage can vary by ZIP.';
          const options = marker.dataset.mapZips.split(',').filter(zip => Object.hasOwn(records, zip)).map(zip => {
            const option = document.createElement('option');
            option.value = zip;
            option.textContent = zip + ' — ' + (records[zip] === 'usual' ? 'Usual area' : 'Extended area');
            return option;
          });
          mapZip.replaceChildren(...options);
          mapZip.value = options[0]?.value || '';
          mapLookup.hidden = !options.length;
        });
      });
      mapCheck.addEventListener('click', () => {
        if (!/^\d{5}$/.test(mapZip.value) || !Object.hasOwn(records, mapZip.value)) return;
        zipInput.value = mapZip.value;
        showCoverage(mapZip.value);
        // Focus the existing checker; on mobile it is below the map.
        zipInput.focus();
      });
    }
  }

  const requestService = document.querySelector('#request-service');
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
