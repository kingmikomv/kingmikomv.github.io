// script.js - glassmorphism edition
// Utilities
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // ---------- AOS init ----------
  if (window.AOS) AOS.init({ duration: 700, offset: 100, once: true });

  // ---------- GSAP micro animations ----------
  if (window.gsap) {
    // hero entrance
    gsap.from('#home h1', { y: 18, opacity: 0, duration: 0.9, ease: 'power3.out' });
    gsap.from('#home p, #home .inline', { y: 10, opacity: 0, duration: 0.8, delay: 0.18, stagger: 0.06 });
    gsap.from('#home a', { y: 10, opacity: 0, duration: 0.8, delay: 0.34, stagger: 0.06 });
  }

  // ---------- year ----------
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- mobile menu ----------
  const mobileOpen = $('#mobile-open');
  const mobileMenu = $('#mobile-menu');
  if (mobileOpen && mobileMenu) {
    mobileOpen.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // simple aria handling
      const expanded = mobileOpen.getAttribute('aria-expanded') === 'true';
      mobileOpen.setAttribute('aria-expanded', (!expanded).toString());
    });
    // close when clicking link
    $$('#mobile-menu a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));
  }

  // ---------- smooth scroll ----------
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ---------- contact form (demo) ----------
  const contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = (fd.get('name') || '').toString().trim();
      const email = (fd.get('email') || '').toString().trim();
      const message = (fd.get('message') || '').toString().trim();
      if (!name || !email || !message) return toast('Please fill all fields', false);
      // demo: show toast and reset
      toast('Message sent — I will contact you soon!', true);
      contactForm.reset();
    });
  }

  // ---------- toast ----------
  function toast(msg, ok = true) {
    const el = document.createElement('div');
    el.textContent = msg;
    el.className = 'fixed right-6 bottom-6 px-4 py-2 rounded shadow z-50';
    el.style.background = ok ? '#00eaff' : '#ef4444';
    el.style.color = ok ? '#000' : '#fff';
    document.body.appendChild(el);
    setTimeout(() => el.style.opacity = '0', 2000);
    setTimeout(() => el.remove(), 2500);
  }

  // ---------- nav highlight ----------
  const navLinks = $$('header a[href^="#"]');
  function highlightNav() {
    const pos = window.scrollY + 160;
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const sec = document.querySelector(href);
      if (!sec) return;
      if (sec.offsetTop <= pos && sec.offsetTop + sec.offsetHeight > pos) link.classList.add('text-cyan-300');
      else link.classList.remove('text-cyan-300');
    });
  }
  highlightNav();
  window.addEventListener('scroll', highlightNav);

  // ---------- hover micro interactions (GSAP) ----------
  $$('.rounded-2xl').forEach(card => {
    card.addEventListener('mouseenter', () => { if (window.gsap) gsap.to(card, { scale: 1.02, duration: 0.16 }); });
    card.addEventListener('mouseleave', () => { if (window.gsap) gsap.to(card, { scale: 1, duration: 0.16 }); });
  });

  // ---------- tsParticles ----------
  if (window.tsParticles) {
    tsParticles.load('tsparticles', {
      fpsLimit: 60,
      interactivity: { events: { onHover: { enable: true, mode: 'repulse' }, onClick: { enable: true, mode: 'push' }, resize: true } },
      particles: {
        number: { value: 40, density: { enable: true, area: 800 } },
        color: { value: '#00eaff' },
        shape: { type: 'circle' },
        opacity: { value: 0.06 },
        size: { value: { min: 1, max: 4 } },
        move: { enable: true, speed: 0.6, direction: 'none', outModes: { default: 'bounce' } },
        links: { enable: true, distance: 120, color: '#00eaff', opacity: 0.06, width: 1 }
      },
      detectRetina: true
    });
  }

  // ---------- typing effect ----------
  const typingEl = $('#typing-text');
  if (typingEl) {
    const phrases = ['Network Engineer', 'MikroTik Automation Specialist', 'Laravel Developer', 'API Integration'];
    let pI = 0, cI = 0, deleting = false;
    const tick = () => {
      const cur = phrases[pI];
      if (!deleting) {
        cI++;
        typingEl.textContent = cur.slice(0, cI);
        if (cI === cur.length) { deleting = true; setTimeout(tick, 1000); return; }
      } else {
        cI--;
        typingEl.textContent = cur.slice(0, cI);
        if (cI === 0) { deleting = false; pI = (pI + 1) % phrases.length; }
      }
      setTimeout(tick, deleting ? 60 : 110);
    };
    tick();
  }

  // ---------- theme toggle (works with localStorage) ----------
  const themeToggle = $('#theme-toggle');
  const themeIcon = $('#theme-icon');
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');

  function applyTheme(mode) {
    if (mode === 'light') {
      root.classList.remove('dark');
      if (themeIcon) themeIcon.className = 'fa fa-sun text-yellow-300';
    } else {
      root.classList.add('dark');
      if (themeIcon) themeIcon.className = 'fa fa-moon text-cyan-300';
    }
  }

  // initialize: prefer stored -> prefers-color-scheme -> default dark
  if (stored) applyTheme(stored);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyTheme('light'); localStorage.setItem('theme', 'light');
  } else { applyTheme('dark'); localStorage.setItem('theme', 'dark'); }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const now = root.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(now);
      localStorage.setItem('theme', now);
    });
  }

  // refresh AOS after possible dynamic changes
  setTimeout(() => { if (window.AOS) AOS.refresh(); }, 700);
});
