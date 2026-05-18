/* ══════════════════════════════════════════
   GUARDIAN AI — OFFICIAL WEBSITE
   JavaScript: Nav · Particles · Scroll Animations · Form
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAV SCROLL ──
  const nav = document.getElementById('nav');
  const scrolled = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', scrolled, { passive: true });
  scrolled();

  // ── MOBILE NAV TOGGLE ──
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    const open = links.classList.contains('open');
    toggle.setAttribute('aria-expanded', open);
    const bars = toggle.querySelectorAll('span');
    if (open) {
      bars[0].style.transform = 'translateY(7px) rotate(45deg)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });

  // close nav on link click (mobile)
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    });
  });

  // ── PARTICLES ──
  const pContainer = document.getElementById('particles');
  if (pContainer) {
    const count = 30;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size  = Math.random() * 2 + 1;
      const left  = Math.random() * 100;
      const delay = Math.random() * 12;
      const dur   = Math.random() * 10 + 8;
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${left}%;
        bottom: ${Math.random() * 30}%;
        animation-delay:${delay}s;
        animation-duration:${dur}s;
        opacity:0;
      `;
      pContainer.appendChild(p);
    }
  }

  // ── SCROLL REVEAL ──
  const revealEls = [];

  function addReveal(selector, baseDelay = 0) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (baseDelay + i * 0.08) + 's';
      revealEls.push(el);
    });
  }

  addReveal('.metric-card');
  addReveal('.problem-card');
  addReveal('.sys-card');
  addReveal('.feat-card');
  addReveal('.team-card');
  addReveal('.rt-card');
  addReveal('.flow-step');
  addReveal('.vt-item');
  addReveal('.contact-card');
  addReveal('.proto-card');
  addReveal('.insight-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ── COUNTER ANIMATION ──
  function animateCounter(el, target, suffix = '', duration = 1800) {
    const isFloat = target % 1 !== 0;
    const start = performance.now();
    function update(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = isFloat ? (target * ease).toFixed(1) : Math.round(target * ease);
      el.textContent = val + suffix;
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const raw = el.dataset.count;
        const suffix = el.dataset.suffix || '';
        animateCounter(el, parseFloat(raw), suffix);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  // ── SMOOTH ANCHOR SCROLL ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
        const y = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // ── ACTIVE NAV LINK ──
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function updateActiveNav() {
    const navH = 80;
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - navH - 60) {
        current = sec.id;
      }
    });
    navAnchors.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === '#' + current) {
        a.style.color = 'var(--blue)';
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ── WAITLIST FORM ──
  const form = document.getElementById('waitlistForm');
  const successMsg = document.getElementById('wf-success');
  const errorMsg   = document.getElementById('wf-error');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '⏳ Submitting…';
      submitBtn.disabled = true;

      const data = {
        name:    form.querySelector('#wf-name').value.trim(),
        email:   form.querySelector('#wf-email').value.trim(),
        role:    form.querySelector('#wf-role').value,
        message: form.querySelector('#wf-message').value.trim(),
        timestamp: new Date().toISOString(),
      };

      // Validate
      if (!data.name || !data.email) {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        errorMsg.textContent = '⚠️ Please fill in your name and email.';
        errorMsg.style.display = 'block';
        setTimeout(() => { errorMsg.style.display = 'none'; }, 4000);
        return;
      }

      /* ──────────────────────────────────────────
         FORM SUBMISSION OPTIONS (uncomment one):

         OPTION A — Formspree (easiest, free):
         1. Go to formspree.io and create a form
         2. Replace YOUR_FORM_ID below with your form ID
         3. Uncomment Option A block

         OPTION B — Supabase:
         1. Create a Supabase project
         2. Create table: waitlist (id, name, email, role, message, created_at)
         3. Replace SUPABASE_URL and SUPABASE_KEY below
         4. Uncomment Option B block

         OPTION C — Simple email fallback (always works):
         Already active below.
         ────────────────────────────────────────── */

      // OPTION A — Formspree
      // const FORMSPREE_ID = 'YOUR_FORM_ID'; // <-- replace this
      // try {
      //   const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      //     body: JSON.stringify(data),
      //   });
      //   if (res.ok) { showSuccess(); } else { showError(); }
      // } catch { showError(); }

      // OPTION B — Supabase
      // const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
      // const SUPABASE_KEY = 'YOUR_ANON_KEY';
      // try {
      //   const res = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
      //     method: 'POST',
      //     headers: {
      //       'Content-Type': 'application/json',
      //       'apikey': SUPABASE_KEY,
      //       'Authorization': `Bearer ${SUPABASE_KEY}`,
      //       'Prefer': 'return=minimal',
      //     },
      //     body: JSON.stringify(data),
      //   });
      //   if (res.ok || res.status === 201) { showSuccess(); } else { showError(); }
      // } catch { showError(); }

      // OPTION C — Local storage + success (default until backend connected)
      try {
        const existing = JSON.parse(localStorage.getItem('gai_waitlist') || '[]');
        existing.push(data);
        localStorage.setItem('gai_waitlist', JSON.stringify(existing));
        showSuccess();
      } catch {
        showError();
      }

      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      function showSuccess() {
        form.reset();
        successMsg.style.display = 'block';
        errorMsg.style.display = 'none';
        setTimeout(() => { successMsg.style.display = 'none'; }, 8000);
      }

      function showError() {
        errorMsg.textContent = '⚠️ Something went wrong. Please email us directly at ceo.almarzooqi@nemabite-ae.com';
        errorMsg.style.display = 'block';
        successMsg.style.display = 'none';
        setTimeout(() => { errorMsg.style.display = 'none'; }, 8000);
      }
    });
  }

  // ── HERO TITLE ENTRANCE ──
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.style.opacity = '0';
    heroTitle.style.transform = 'translateY(20px)';
    setTimeout(() => {
      heroTitle.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
      heroTitle.style.opacity = '1';
      heroTitle.style.transform = 'translateY(0)';
    }, 100);
  }

  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) {
    heroBadge.style.opacity = '0';
    setTimeout(() => {
      heroBadge.style.transition = 'opacity 0.6s ease';
      heroBadge.style.opacity = '1';
    }, 200);
  }

  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc) {
    heroDesc.style.opacity = '0';
    setTimeout(() => {
      heroDesc.style.transition = 'opacity 0.8s ease';
      heroDesc.style.opacity = '1';
    }, 500);
  }

  const heroActions = document.querySelector('.hero-actions');
  if (heroActions) {
    heroActions.style.opacity = '0';
    heroActions.style.transform = 'translateY(12px)';
    setTimeout(() => {
      heroActions.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      heroActions.style.opacity = '1';
      heroActions.style.transform = 'translateY(0)';
    }, 700);
  }

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    heroStats.style.opacity = '0';
    setTimeout(() => {
      heroStats.style.transition = 'opacity 0.8s ease';
      heroStats.style.opacity = '1';
    }, 1000);
  }

});
