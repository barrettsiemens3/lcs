// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    })
  );
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Hide the floating mobile CTA while the quote form is on screen
const cta = document.querySelector('.mobile-cta');
const quote = document.getElementById('quote');
if (cta && quote && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => cta.classList.toggle('hide', entry.isIntersecting), {
    threshold: 0.1,
  }).observe(quote);
}
