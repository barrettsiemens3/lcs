const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}

// Header gets more solid once you scroll
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Reveal on scroll, lightly staggered within each group
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 5) * 0.08}s`);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

// Hide the floating mobile CTA while the hero buttons or the quote form are on screen
const cta = document.querySelector('.mobile-cta');
const watched = [document.querySelector('.hero-ctas'), document.getElementById('quote')].filter(Boolean);
if (cta && watched.length && 'IntersectionObserver' in window) {
  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    cta.classList.toggle('hide', visible.size > 0);
  }, { threshold: 0.1 });
  watched.forEach((el) => io.observe(el));
}

// Hero "wipe the glass" window
const glass = document.querySelector('[data-glass]');
const canvas = glass && glass.querySelector('.glass-grime');
const ctx = canvas && canvas.getContext && canvas.getContext('2d');
if (glass && ctx) {
  const resetBtn = glass.querySelector('.glass-reset');
  let w = 0, h = 0, dpr = 1, last = null, touched = false, done = false, checkTimer = 0, down = false, brush = 0.2;

  // Small seeded random so the grime looks the same each time
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  function drawGrime() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.round(rect.width * dpr); h = Math.round(rect.height * dpr);
    if (!w || !h) return;
    canvas.width = w; canvas.height = h;
    seed = 7;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;

    // Salt-air haze
    const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
    g.addColorStop(0, 'rgba(226, 231, 238, 0.93)');
    g.addColorStop(0.5, 'rgba(206, 214, 224, 0.95)');
    g.addColorStop(1, 'rgba(190, 196, 204, 0.96)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Pollen and dust speckles
    for (let i = 0; i < 1400; i++) {
      const r = (rand() * 1.6 + 0.4) * dpr;
      ctx.fillStyle = rand() > 0.55 ? `rgba(196, 170, 96, ${0.12 + rand() * 0.25})` : `rgba(120, 128, 140, ${0.08 + rand() * 0.18})`;
      ctx.beginPath(); ctx.arc(rand() * w, rand() * h, r, 0, Math.PI * 2); ctx.fill();
    }
    // Hard-water spots
    for (let i = 0; i < 90; i++) {
      const x = rand() * w, y = rand() * h, r = (1.5 + rand() * 4.5) * dpr;
      const sg = ctx.createRadialGradient(x, y, 0, x, y, r);
      sg.addColorStop(0, 'rgba(160, 168, 180, 0.05)');
      sg.addColorStop(0.75, 'rgba(160, 168, 180, 0.12)');
      sg.addColorStop(1, `rgba(255, 255, 255, ${0.25 + rand() * 0.3})`);
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    // Rain streaks
    for (let i = 0; i < 26; i++) {
      const x = rand() * w, y = rand() * h * 0.7, len = (40 + rand() * 120) * dpr;
      const sg = ctx.createLinearGradient(x, y, x, y + len);
      sg.addColorStop(0, 'rgba(140, 148, 160, 0)');
      sg.addColorStop(1, 'rgba(140, 148, 160, 0.28)');
      ctx.strokeStyle = sg; ctx.lineWidth = (1 + rand() * 2) * dpr;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 8 * dpr, y + len); ctx.stroke();
    }
  }

  function wipe(from, to) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = w * brush;
    ctx.shadowColor = '#000';
    ctx.shadowBlur = 10 * dpr;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    if (!checkTimer) checkTimer = setTimeout(checkProgress, 250);
  }

  function checkProgress() {
    checkTimer = 0;
    if (done || !w) return;
    const data = ctx.getImageData(0, 0, w, h).data;
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 61) { total++; if (data[i] < 60) clear++; }
    if (touched && clear / total > 0.5) finish();
  }

  function finish() {
    done = true;
    canvas.style.transition = 'opacity .8s ease';
    canvas.style.opacity = '0';
    canvas.style.pointerEvents = 'none';
    if (resetBtn) resetBtn.hidden = false;
  }

  function reset() {
    done = false; touched = false; last = null;
    glass.classList.remove('wiping');
    canvas.style.transition = 'none';
    canvas.style.opacity = '1';
    canvas.style.pointerEvents = '';
    drawGrime();
    if (resetBtn) resetBtn.hidden = true;
  }

  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  };

  canvas.addEventListener('pointerdown', (e) => {
    down = true;
    brush = e.pointerType === 'mouse' ? 0.2 : 0.26; // a wider squeegee for fingers
    if (e.pointerType !== 'mouse' && canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    touched = true; glass.classList.add('wiping');
    last = point(e); wipe(last, last);
  });
  canvas.addEventListener('pointermove', (e) => {
    // Mouse wipes on hover; touch and pen wipe while the finger or pen is down.
    // (Don't rely on e.pressure: many phones, iPhones included, report 0 for touch.)
    if (e.pointerType !== 'mouse' && !down) return;
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    (events.length ? events : [e]).forEach((ev) => {
      const p = point(ev);
      if (last) wipe(last, p);
      last = p;
    });
    touched = true; glass.classList.add('wiping');
  });
  const lift = () => { down = false; last = null; };
  ['pointerup', 'pointercancel'].forEach((t) => canvas.addEventListener(t, lift));
  canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') last = null; });
  if (resetBtn) resetBtn.addEventListener('click', reset);

  drawGrime();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!touched && !done) drawGrime(); }, 150);
  });

  // A gentle demo swipe the first time the window comes into view
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const demo = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      demo.disconnect();
      setTimeout(() => {
        if (touched) return;
        const start = performance.now(), dur = 1300;
        let prev = null;
        const step = (now) => {
          if (touched) return;
          const t = Math.min((now - start) / dur, 1);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          const p = { x: w * (0.12 + 0.76 * e), y: h * (0.42 + Math.sin(e * Math.PI) * -0.1) };
          if (prev) wipe(prev, p);
          prev = p;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 900);
    }, { threshold: 0.5 });
    demo.observe(glass);
  }
}

// Quote form: send to Web3Forms with fetch so the service checkboxes arrive as one
// line, then go to the thank-you page. Without JS, the form still posts normally.
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
  const status = document.getElementById('form-status');
  const button = quoteForm.querySelector('button[type="submit"]');
  const fail = () => {
    status.textContent = "Sorry, that didn't send. Please call (559) 217-2330 or email info@lowcountryshinehomeservices.com.";
    button.disabled = false;
  };
  quoteForm.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const data = new FormData(quoteForm);
    const services = data.getAll('services');
    data.delete('services');
    data.set('services', services.join(', ') || 'None selected');
    const payload = Object.fromEntries(data);
    if (!payload.botcheck) delete payload.botcheck;
    delete payload.redirect;
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) window.location.href = '/thanks';
      else fail();
    } catch {
      fail();
    }
  });
}
