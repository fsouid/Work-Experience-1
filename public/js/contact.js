const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const loadedInput = document.getElementById('form_loaded_at');

if (form && loadedInput) {
  loadedInput.value = Date.now().toString();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const data = Object.fromEntries(new FormData(form));

    const honeypot = document.getElementById('website').value;
    const tooFast = Date.now() - Number(loadedInput.value) < 3000;

    if (honeypot || tooFast) {
      form.reset();
      loadedInput.value = Date.now().toString();
      statusEl.textContent = "Thanks, we'll be in touch within one business day.";
      statusEl.classList.add('form-status--success');
      button.disabled = false;
      return;
    }

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!result.ok) {
        throw new Error(result.error || 'Something went wrong.');
      }

      form.reset();
      loadedInput.value = Date.now().toString();
      statusEl.textContent = "Thanks, we'll be in touch within one business day.";
      statusEl.classList.add('form-status--success');
    } catch (error) {
      statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
      statusEl.classList.add('form-status--error');
    } finally {
      button.disabled = false;
    }
  });
}