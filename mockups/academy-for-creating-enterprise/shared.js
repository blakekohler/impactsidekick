// Mock-up behaviour only: nothing is sent or charged.
document.addEventListener('click', e => {
  const b = e.target.closest('.amts button, .chips button');
  if (b) {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const out = document.querySelector('[data-amt-out]');
    if (out && b.dataset.amt) out.textContent = b.dataset.amt;
    const c = document.querySelector('[data-country-out]');
    if (c && b.dataset.country) c.textContent = b.dataset.country;
  }
  const g = e.target.closest('[data-mock-give]');
  if (g) { e.preventDefault(); g.textContent = 'Mock-up: this opens the secure giving form'; }
});
