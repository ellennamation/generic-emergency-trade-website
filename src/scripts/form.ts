// Shared demo form: validates, then shows a thank-you. Nothing leaves the browser.
// To go live, replace the marked line with a POST to your form service.
type Ctl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const message = (c: Ctl): string => {
  if (c.validity.valueMissing) return c.dataset.missing || 'Please fill this in.';
  if (c.type === 'tel' && c.value && c.value.replace(/\D/g, '').length < 10) return 'Enter a 10-digit phone number.';
  if (c.validity.typeMismatch) return 'Enter an email address like name@example.com.';
  if (c.validity.patternMismatch) return 'Enter a 5-digit ZIP code.';
  return '';
};

export function setupForm(form: HTMLFormElement) {
  const done = document.getElementById(form.dataset.done!)!;
  const ctls = [...form.querySelectorAll<Ctl>('input:not([type=radio]):not([type=file]), select, textarea')];
  const check = (c: Ctl) => {
    const err = document.getElementById(`${c.id}-e`);
    const m = message(c);
    c.setAttribute('aria-invalid', String(!!m));
    if (err) { err.textContent = m; err.hidden = !m; }
    return !m;
  };
  ctls.forEach((c) => c.addEventListener('input', () => { if (c.getAttribute('aria-invalid') === 'true') check(c); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = ctls.filter((c) => !check(c));
    if (bad.length) { bad[0].focus(); return; }
    // LIVE SITE: await fetch('/your-endpoint', { method: 'POST', body: new FormData(form) });
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim().split(' ')[0];
    done.querySelector('[data-name]')!.textContent = name;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
}
