/* ═══════════════════════════════════════════════════════════════════════════
   Stavya PORTFOLIO — script.js
   All animations, interactions, and easter eggs
   ════════════════════════════════════════════════════════════════════════ */

'use strict';

/* ── Loader ───────────────────────────────────────────────────────────── */
(function initLoader() {
  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loader-bar');
  const pct     = document.getElementById('loader-pct');
  let progress  = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) { progress = 100; clearInterval(interval); finishLoad(); }
    bar.style.width = progress + '%';
    pct.textContent = Math.floor(progress) + '%';
  }, 80);

  function finishLoad() {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.transform = 'scale(1.04)';
      loader.style.pointerEvents = 'none';
      setTimeout(() => { loader.style.display = 'none'; }, 700);
    }, 300);
  }
})();

/* ── Custom Cursor ────────────────────────────────────────────────────── */
(function initCursor() {
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  if (!cursor || window.matchMedia('(max-width: 768px)').matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';

    // Move glow
    const glow = document.getElementById('mouse-glow');
    if (glow) { glow.style.left = mx + 'px'; glow.style.top = my + 'px'; }
  });

  // Laggy ring follow
  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover states
  document.querySelectorAll('a, button, .project-card, .cert-card, .filter-btn, .skill-pill').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('clicking'));
})();

/* ── Mouse Trail ──────────────────────────────────────────────────────── */
(function initMouseTrail() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  let lastTrail = 0;
  document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - lastTrail < 40) return;
    lastTrail = now;
    const dot = document.createElement('div');
    dot.className = 'trail-dot';
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 600);
  });
})();

/* ── Scroll Progress ─────────────────────────────────────────────────── */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  const updateProgress = () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
})();

/* ── Navbar scroll state ─────────────────────────────────────────────── */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Active section highlighting
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const observer  = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => observer.observe(s));

  // Mobile menu
  const menuBtn    = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.nav-link-mobile').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
})();

/* ── Typing Animation ─────────────────────────────────────────────────── */
(function initTyping() {
  const el    = document.getElementById('typing-text');
  if (!el) return;
  const roles = ['AI Engineer', 'ML Engineer', 'Agentic AI Developer', 'Data Scientist', 'GenAI Developer'];
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const role    = roles[roleIdx];
    const display = deleting ? role.slice(0, charIdx--) : role.slice(0, charIdx++);
    el.textContent = display;

    let delay = deleting ? 60 : 90;
    if (!deleting && charIdx > role.length) { deleting = true; delay = 1800; }
    else if (deleting && charIdx < 0)       { deleting = false; roleIdx = (roleIdx + 1) % roles.length; charIdx = 0; delay = 400; }
    setTimeout(type, delay);
  }
  type();
})();

/* ── Particle Canvas ─────────────────────────────────────────────────── */
(function initParticles() {
  const canvas  = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - .5) * .3;
      this.vy = (Math.random() - .5) * .3;
      this.r  = Math.random() * 1.5 + .5;
      this.alpha = Math.random() * .4 + .1;
      this.color = Math.random() > .5 ? '168,85,247' : '59,130,246';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 80) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(168,85,247,${.08 * (1 - dist/80)})`;
          ctx.lineWidth   = .5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ── Scroll Reveal (IntersectionObserver) ────────────────────────────── */
(function initReveal() {
  const els      = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger based on delay style
        const delay = parseFloat(entry.target.style.animationDelay || 0) * 1000;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
})();

/* ── Animated Counters ────────────────────────────────────────────────── */
(function initCounters() {
  const counterEls = document.querySelectorAll('.stat-number[data-target]');
  const observer   = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el       = entry.target;
      const target   = parseFloat(el.dataset.target);
      const decimals = Number.isInteger(target) ? 0 : 2;
      let start      = 0;
      const step     = target / 40;
      const timer    = setInterval(() => {
        start += step;
        if (start >= target) { start = target; clearInterval(timer); }
        el.textContent = Number(start.toFixed(decimals));
      }, 40);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => observer.observe(el));
})();

/* ── Counter bars ─────────────────────────────────────────────────────── */
(function initBars() {
  const bars     = document.querySelectorAll('.counter-bar[data-width]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.style.width = entry.target.dataset.width + '%';
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  bars.forEach(b => observer.observe(b));
})();

/* ── Live Clock ───────────────────────────────────────────────────────── */
(function initClock() {
  const el = document.getElementById('live-time');
  if (!el) return;
  const update = () => {
    const now = new Date();
    el.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Kolkata' }) + ' IST';
  };
  update();
  setInterval(update, 1000);
})();

/* ── Project Filter & Search ──────────────────────────────────────────── */
(function initProjects() {
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const cards       = document.querySelectorAll('.project-card');
  const searchInput = document.getElementById('project-search');
  const noResults   = document.getElementById('no-results');

  let activeFilter  = 'all';
  let searchQuery   = '';

  function applyFilters() {
    let visible = 0;
    cards.forEach(card => {
      const tags  = card.dataset.tags || '';
      const title = card.querySelector('.project-title')?.textContent.toLowerCase() || '';
      const desc  = card.querySelector('.project-desc')?.textContent.toLowerCase() || '';

      const matchFilter = activeFilter === 'all' || tags.includes(activeFilter);
      const matchSearch = !searchQuery || title.includes(searchQuery) || desc.includes(searchQuery) || tags.includes(searchQuery);

      if (matchFilter && matchSearch) {
        card.style.display = '';
        visible++;
      } else {
        card.style.display = 'none';
      }
    });
    noResults.classList.toggle('hidden', visible > 0);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  let searchTimer;
  searchInput?.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = e.target.value.toLowerCase().trim();
      applyFilters();
    }, 250);
  });
})();

/* ── Tilt Cards (3D hover) ────────────────────────────────────────────── */
(function initTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const rotX   = ((e.clientY - cy) / (rect.height / 2)) * -8;
      const rotY   = ((e.clientX - cx) / (rect.width  / 2)) *  8;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ── Magnetic Buttons ─────────────────────────────────────────────────── */
(function initMagnetic() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const dx   = (e.clientX - (rect.left + rect.width  / 2)) * 0.35;
      const dy   = (e.clientY - (rect.top  + rect.height / 2)) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* ── Certificate Modal ────────────────────────────────────────────────── */
(function initCertModal() {
  const modal      = document.getElementById('cert-modal');
  const modalImg   = document.getElementById('cert-modal-img');
  const modalBg    = document.getElementById('cert-modal-bg');
  const modalClose = document.getElementById('cert-modal-close');

  const certPaths  = [
    'assets/certificates/oracle.jpg',
    'assets/certificates/linkedin.jpg',
    'assets/certificates/aws.jpg',
    'assets/certificates/ibm.jpg',
    'assets/certificates/tableau.jpg',
    'assets/certificates/google.jpg',
    'assets/certificates/mern.jpg',
  ];

  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx  = parseInt(card.dataset.cert);
      const path = certPaths[idx];
      modalImg.src = path;
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  modalBg?.addEventListener('click', closeModal);
  modalClose?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();

/* ── Back to Top ──────────────────────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── Keyboard shortcut: G → Projects ─────────────────────────────────── */
(function initKeyboardShortcuts() {
  const hint = document.getElementById('shortcut-hint');

  // Show hint after 3s on first scroll
  let hintShown = false;
  window.addEventListener('scroll', () => {
    if (hintShown) return;
    hintShown = true;
    hint.style.opacity = '1';
    setTimeout(() => { hint.style.opacity = '0'; }, 4000);
  }, { once: true });

  document.addEventListener('keydown', e => {
    // Only when not in an input
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (e.key === 'g' || e.key === 'G') {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
})();

/* ── Konami Code Easter Egg ──────────────────────────────────────────── */
(function initKonami() {
  const CODE  = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let idx     = 0;

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id    = 'konami-overlay';
  overlay.innerHTML = `
    <div style="font-size:4rem; margin-bottom:1rem;">🚀✨🤖</div>
    <h2>You found the Easter Egg!</h2>
    <p style="font-family:'JetBrains Mono',monospace;color:rgba(255,255,255,.5);margin-top:.5rem;">Secret unlocked: Stavya's hidden power level</p>
    <div style="margin-top:1.5rem;font-family:'Space Grotesk',sans-serif;font-size:1.5rem;font-weight:700;background:linear-gradient(135deg,#a855f7,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
      OVER 9000 🌊
    </div>
    <p style="margin-top:2rem;font-size:.8rem;color:rgba(255,255,255,.3);font-family:'JetBrains Mono',monospace;">Press ESC to close</p>
  `;
  document.body.appendChild(overlay);

  document.addEventListener('keydown', e => {
    if (e.key === CODE[idx]) {
      idx++;
      if (idx === CODE.length) {
        idx = 0;
        overlay.classList.add('active');
      }
    } else {
      idx = 0;
    }
  });

  overlay.addEventListener('click', () => overlay.classList.remove('active'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') overlay.classList.remove('active');
  });
})();

/* ── Smooth section entrance with stagger ────────────────────────────── */
(function initSectionFade() {
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.05 });
  sections.forEach(s => {
    s.style.transition = 'opacity .5s ease';
    observer.observe(s);
  });
})();

/* ── Parallax on hero blobs ────────────────────────────────────────────── */
(function initParallax() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  const blobs = document.querySelectorAll('.aurora-blob');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    blobs.forEach((blob, i) => {
      const speed = (i + 1) * 0.15;
      blob.style.transform = `translateY(${sy * speed}px)`;
    });
  }, { passive: true });
})();

/* ── Nav smooth scroll ─────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Debounce utility ──────────────────────────────────────────────────── */
function debounce(fn, delay) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

/* ── GitHub-inspired section (placeholder data) ─────────────────────── */
// If you want to connect GitHub API, add your username here:
const GITHUB_USERNAME = 'Stavya98';
// Then fetch: https://api.github.com/users/${GITHUB_USERNAME}
// and: https://api.github.com/users/${GITHUB_USERNAME}/repos

console.log('%c Hey Recruiter! 👋 ', 'background: linear-gradient(135deg, #7c3aed, #3b82f6); color: white; font-size: 16px; padding: 8px 16px; border-radius: 8px; font-weight: bold;');
console.log('%c Built by Stavya — AI Engineer ', 'color: #a855f7; font-size: 12px; font-family: monospace;');
console.log('%c Try the Konami Code for a surprise! ↑↑↓↓←→←→BA', 'color: rgba(255,255,255,.5); font-size: 11px; font-family: monospace;');
