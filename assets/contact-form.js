(() => {
  const form = document.querySelector('#concierge-form');
  if (!form) return;

  const status = form.querySelector('#form-status');
  const fields = {
    'full-name': {
      validate: (value) => value.trim().length >= 2 ? '' : 'Please enter at least 2 characters.'
    },
    'email-address': {
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim())
        ? ''
        : 'Please enter a valid email address.'
    },
    'guest-count': {
      validate: (value) => {
        const guests = Number(value);
        return Number.isInteger(guests) && guests >= 1 && guests <= 20
          ? ''
          : 'Guests must be a whole number between 1 and 20.';
      }
    },
    'message': {
      validate: (value) => value.trim().length >= 10
        ? ''
        : 'Please include at least 10 characters about your request.'
    }
  };

  const showError = (field, message) => {
    const error = form.querySelector(`[data-error-for="${field.id}"]`);
    if (error) {
      error.textContent = message;
      error.classList.toggle('hidden', !message);
    }
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.classList.toggle('border-destructive', Boolean(message));
  };

  const validateField = (field) => {
    const config = fields[field.id];
    if (!config) return true;
    const message = config.validate(field.value);
    showError(field, message);
    return !message;
  };

  Object.keys(fields).forEach((id) => {
    const field = form.querySelector(`#${id}`);
    if (!field) return;
    field.setAttribute('aria-describedby', `error-${id}`);
    const error = form.querySelector(`[data-error-for="${id}"]`);
    if (error) error.id = `error-${id}`;
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      if (status) status.classList.add('hidden');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const valid = Object.keys(fields)
      .map((id) => validateField(form.querySelector(`#${id}`)))
      .every(Boolean);

    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      if (status) status.classList.add('hidden');
      return;
    }

    form.reset();
    form.querySelectorAll('[aria-invalid]').forEach((field) => {
      field.setAttribute('aria-invalid', 'false');
      field.classList.remove('border-destructive');
    });
    const existingModal = document.querySelector('#request-success-modal');
    if (existingModal) existingModal.remove();

    const modal = document.createElement('div');
    modal.id = 'request-success-modal';
    modal.setAttribute('role', 'status');
    modal.setAttribute('aria-live', 'polite');
    modal.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-background/70 px-6 py-8 backdrop-blur-sm';
    modal.innerHTML = `
      <div class="w-full max-w-md rounded-xl border border-primary/40 bg-card px-8 py-10 text-center shadow-2xl sm:px-12 sm:py-12">
        <img src="favicon.svg" alt="" width="40" height="40" class="mx-auto mb-7" style="width: 40px; height: 40px;" />
        <h2 class="font-display text-2xl font-medium text-foreground">Request Received</h2>
        <p class="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">We have received your request and will get back to you shortly.</p>
      </div>
    `;
    document.body.appendChild(modal);

    window.setTimeout(() => {
      modal.style.opacity = '0';
      modal.style.transition = 'opacity 300ms ease';
      window.setTimeout(() => modal.remove(), 300);
    }, 4000);
  });
})();
