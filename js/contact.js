/*
 * DEVOLUTION — Contact form
 * Custom website form → Google Forms
 */
(() => {
  'use strict';

  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const cfg = window.DEVOLUTION || {};
  const status = document.getElementById('formStatus');
  const submitBtn = form.querySelector('button[type="submit"]');

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Google Forms configuration
  const GOOGLE_FORM_URL =
    'https://docs.google.com/forms/d/e/1FAIpQLSfVBOFiXU02xkfvX0bfCL14GR1xko3eDHHaGh_OftgJq-i8Xw/formResponse';

  const GOOGLE_FIELDS = {
    name: 'entry.307253677',
    email: 'entry.762498327',
    phone: 'entry.1000438860',
    service: 'entry.982176092',
    message: 'entry.1942806822'
  };

  // Pre-select service from ?service=
  const preset = new URLSearchParams(location.search).get('service');

  if (
    preset &&
    form.service.querySelector(
      `option[value="${CSS.escape(preset)}"]`
    )
  ) {
    form.service.value = preset;
  }

  // Validation rules
  const rules = {
    name: v =>
      v.trim().length < 2
        ? 'Please enter your full name.'
        : '',

    email: v =>
      !v.trim()
        ? 'Please enter your email address.'
        : !EMAIL_RE.test(v.trim())
          ? 'Please enter a valid email address.'
          : '',

    service: v =>
      !v ? 'Please choose the service you need.' : '',

    phone: v =>
      v.trim() && !/^[+()\d.\s-]{7,25}$/.test(v.trim())
        ? 'Please enter a valid phone number.'
        : '',

    message: v =>
      v.trim().length < 20
        ? 'Please describe your project in at least 20 characters.'
        : ''
  };

  // Validate individual fields
  const validateField = name => {
    const input = form.elements[name];
    const msg = rules[name](input.value);
    const wrap = input.closest('.field');

    wrap.classList.toggle('invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');

    wrap.querySelector('.error-msg').textContent = msg;

    return !msg;
  };

  Object.keys(rules).forEach(name => {
    const input = form.elements[name];

    input.addEventListener('blur', () => validateField(name));

    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('invalid')) {
        validateField(name);
      }
    });

    input.addEventListener('change', () => {
      if (input.closest('.field').classList.contains('invalid')) {
        validateField(name);
      }
    });
  });

  // Display status messages
  const show = (type, message) => {
    status.hidden = false;
    status.className = 'form-status ' + type;
    status.textContent = message;

    status.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest'
    });
  };

  // Submit to Google Forms
  form.addEventListener('submit', async e => {
    e.preventDefault();

    status.hidden = true;

    const results = Object.keys(rules).map(name => [
      name,
      validateField(name)
    ]);

    const firstBad = results.find(([, valid]) => !valid);

    if (firstBad) {
      form.elements[firstBad[0]].focus();
      return;
    }

    // Honeypot protection
    if (form.company_website.value) return;

    const serviceLabel =
      form.service.options[form.service.selectedIndex].text;

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      service: serviceLabel,
      message: form.message.value.trim()
    };

    // Prepare Google Forms submission
    const googleData = new URLSearchParams();

    googleData.append(GOOGLE_FIELDS.name, data.name);
    googleData.append(GOOGLE_FIELDS.email, data.email);
    googleData.append(GOOGLE_FIELDS.phone, data.phone);
    googleData.append(GOOGLE_FIELDS.service, data.service);
    googleData.append(GOOGLE_FIELDS.message, data.message);

    // Prevent multiple submissions
    submitBtn.disabled = true;

    const original = submitBtn.firstChild.textContent;
    submitBtn.firstChild.textContent = 'Sending… ';

    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: googleData.toString()
      });

      form.reset();

      // Clear previous validation errors
      Object.keys(rules).forEach(name => {
        const input = form.elements[name];
        const wrap = input.closest('.field');

        wrap.classList.remove('invalid');
        input.setAttribute('aria-invalid', 'false');
        wrap.querySelector('.error-msg').textContent = '';
      });

      show(
        'ok',
        'Thank you! Your enquiry has been sent to DEVOLUTION. We will get back to you soon.'
      );

    } catch (err) {
      show(
        'err',
        'Unable to submit your enquiry. Please try again or contact us directly at ' +
        (cfg.email || 'our email address') + '.'
      );

    } finally {
      submitBtn.disabled = false;
      submitBtn.firstChild.textContent = original;
    }
  });
})();