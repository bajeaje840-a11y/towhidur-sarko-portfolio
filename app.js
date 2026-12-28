/* ==========================================================================
   TOWHIDUR RAHMAN WOALID — SARKO PORTFOLIO
   Clean vanilla JS modules · Zero dependencies · Zero tracking
   Modules: Theme & Lamp Physics · Scroll Progress · Reveal · Counters ·
            Card Glare · Work Filters · Case Study Modal · WhatsApp Brief
   ========================================================================== */

(() => {
  'use strict';

  const THEME_KEY = 'sarko-theme';
  const WA_NUMBER = '8801604148900';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     0. Low-power / Save-Data guard
     ------------------------------------------------------------------------ */
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const lowPower = Boolean(
    (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)
  );
  if (lowPower) document.documentElement.classList.add('low-power');

  /* ------------------------------------------------------------------------
     1. Theme helper
     ------------------------------------------------------------------------ */
  const getTheme = () => document.documentElement.getAttribute('data-theme') || 'light';

  const setTheme = (next) => {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    const handle = document.querySelector('[data-lamp-handle]');
    if (handle) {
      handle.setAttribute(
        'aria-label',
        next === 'dark' ? 'Pull cord to switch to light theme' : 'Pull cord to switch to dark theme'
      );
      handle.setAttribute('aria-pressed', String(next === 'dark'));
    }
  };

  const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark');

  /* ------------------------------------------------------------------------
     2. Hanging Lamp Pull-Cord — drag or tap only, rubber-band spring physics
     ------------------------------------------------------------------------ */
  const initLamp = () => {
    const widget = document.querySelector('.lamp-widget');
    const pathEl = document.querySelector('.lamp-cord-path');
    const handle = document.querySelector('[data-lamp-handle]');
    const hint = document.querySelector('.lamp-hint');
    if (!widget || !pathEl || !handle) return;

    setTheme(getTheme());

    const REST_Y = 46;
    const MAX_Y = 104;
    const MIN_Y = 26;
    const TRIGGER_PULL = 18;
    const ORIGIN_X = 23;

    let x = 0;
    let y = REST_Y;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let pointerId = null;
    let startClientX = 0;
    let startClientY = 0;
    let startCordY = REST_Y;
    let movedDist = 0;
    let toggledDuringDrag = false;
    let rafId = null;

    const render = () => {
      const cx = ORIGIN_X + x * 0.42;
      const cy = Math.max(12, y * 0.56);
      const ex = ORIGIN_X + x;
      const ey = y;
      pathEl.setAttribute('d', `M ${ORIGIN_X} 0 Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
      handle.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - 56).toFixed(1)}px, 0)`;
    };

    const tick = () => {
      if (dragging) {
        rafId = null;
        return;
      }
      const k = 0.16;     // rubber-band stiffness
      const damp = 0.78;  // spring damping
      vx += -x * k;
      vy += (REST_Y - y) * k;
      vx *= damp;
      vy *= damp;
      x += vx;
      y += vy;

      render();

      if (Math.abs(x) > 0.15 || Math.abs(y - REST_Y) > 0.15 || Math.abs(vx) > 0.15 || Math.abs(vy) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        x = 0;
        y = REST_Y;
        vx = 0;
        vy = 0;
        render();
        rafId = null;
      }
    };

    const startSpring = () => {
      if (prefersReduced) {
        x = 0;
        y = REST_Y;
        render();
        return;
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onDown = (e) => {
      dragging = true;
      pointerId = e.pointerId;
      startClientX = e.clientX;
      startClientY = e.clientY;
      startCordY = y;
      movedDist = 0;
      toggledDuringDrag = false;
      handle.setPointerCapture?.(e.pointerId);
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (hint) hint.classList.remove('is-visible');
    };

    const onMove = (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startClientX;
      const dy = e.clientY - startClientY;
      movedDist = Math.max(movedDist, Math.hypot(dx, dy));

      // Elastic rubber-band resistance past normal travel
      const rawY = startCordY + dy;
      const dampedY = rawY > REST_Y
        ? REST_Y + (rawY - REST_Y) * 0.72
        : rawY;
      y = Math.max(MIN_Y, Math.min(MAX_Y, dampedY));
      x = Math.max(-18, Math.min(18, dx * 0.45));

      render();

      if (!toggledDuringDrag && (y - REST_Y) >= TRIGGER_PULL) {
        toggledDuringDrag = true;
        toggleTheme();
        if (navigator.vibrate) navigator.vibrate(12);
      }
    };

    const onUp = (e) => {
      if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      dragging = false;
      handle.releasePointerCapture?.(e.pointerId);
      pointerId = null;

      // Simple tap also toggles theme cleanly
      if (!toggledDuringDrag && movedDist < 10) {
        toggleTheme();
        vy = 6.5;
      }
      startSpring();
    };

    handle.addEventListener('pointerdown', onDown);
    handle.addEventListener('pointermove', onMove);
    handle.addEventListener('pointerup', onUp);
    handle.addEventListener('pointercancel', onUp);
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTheme();
        vy = 6.5;
        startSpring();
      }
    });

    // Subtle one-time hint on first visit
    render();
    try {
      if (hint && !localStorage.getItem('sarko-lamp-seen')) {
        setTimeout(() => hint.classList.add('is-visible'), 900);
        setTimeout(() => hint.classList.remove('is-visible'), 4200);
        localStorage.setItem('sarko-lamp-seen', '1');
      }
    } catch (_) {}
  };

  /* ------------------------------------------------------------------------
     3. Scroll progress bar (rAF throttled, transform only)
     ------------------------------------------------------------------------ */
  const initScrollProgress = () => {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  };

  /* ------------------------------------------------------------------------
     4. Scroll reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const initReveal = () => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    items.forEach((el) => io.observe(el));
  };

  /* ------------------------------------------------------------------------
     5. Animated real-number counters
     ------------------------------------------------------------------------ */
  const initCounters = () => {
    const els = document.querySelectorAll('[data-count]');
    if (!els.length) return;

    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      if (prefersReduced) {
        el.innerHTML = `${target.toFixed(decimals)}<span class="accent">${suffix}</span>`;
        return;
      }
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.innerHTML = `${val.toFixed(decimals)}<span class="accent">${suffix}</span>`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      els.forEach(run);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    els.forEach((el) => io.observe(el));
  };

  /* ------------------------------------------------------------------------
     6. Subtle card glare on desktop pointer only
     ------------------------------------------------------------------------ */
  const initCardGlare = () => {
    if (!finePointer || lowPower || prefersReduced) return;
    document.querySelectorAll('.work-card').forEach((card) => {
      let raf = null;
      let gx = 50;
      let gy = 0;
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        gx = ((e.clientX - r.left) / r.width) * 100;
        gy = ((e.clientY - r.top) / r.height) * 100;
        if (!raf) {
          raf = requestAnimationFrame(() => {
            card.style.setProperty('--gx', `${gx.toFixed(1)}%`);
            card.style.setProperty('--gy', `${gy.toFixed(1)}%`);
            raf = null;
          });
        }
      }, { passive: true });
    });
  };

  /* ------------------------------------------------------------------------
     7. Work page category filters
     ------------------------------------------------------------------------ */
  const initFilters = () => {
    const btns = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('.work-card[data-cat]');
    if (!btns.length || !cards.length) return;

    const apply = (cat) => {
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
      cards.forEach((c) => {
        const match = cat === 'all' || c.dataset.cat === cat;
        c.classList.toggle('is-hidden', !match);
        if (match && !prefersReduced) {
          c.style.opacity = '0';
          c.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              c.style.opacity = '';
              c.style.transform = '';
            });
          });
        }
      });
    };

    btns.forEach((btn) => btn.addEventListener('click', () => apply(btn.dataset.filter)));
  };

  /* ------------------------------------------------------------------------
     8. Case Study Modal (<dialog>)
     ------------------------------------------------------------------------ */
  const CASES = {
    sarkocut: {
      title: 'SarkoCut',
      chip: 'Software · Windows',
      cover: 'assets/work-covers/cover-sarkocut-v3.svg',
      alt: 'SarkoCut Windows video editor interface preview',
      summary: 'A Windows video editor I built from the ground up with a green/black interface, original "S" logo, and "Developed by WOALID" branding. Designed for creators who want clean timeline editing, effects, captions, and fast exports on their PC.',
      tags: ['Windows Desktop', 'Timeline Editing', 'Effects & Captions', 'Public Releases'],
      links: [
        { label: 'Download Releases (GitHub)', href: 'https://github.com/bajeaje840-a11y/SarkoCut/releases', primary: true },
        { label: 'Source on GitHub', href: 'https://github.com/bajeaje840-a11y/SarkoCut', primary: false }
      ]
    },
    secret: {
      title: 'Sarko Secret Message',
      chip: 'Web Tool · Free',
      cover: 'assets/work-covers/cover-secret-message.svg',
      alt: 'Sarko Secret Message encryption web tool preview',
      summary: 'A free in-browser tool that hides text inside comma-separated numbers protected by a password, and decrypts it with the same password. Supports Bangla and English, dark/light themes, and a minimal black-and-white glass UI — nothing leaves your browser.',
      tags: ['Bangla & English', 'Dark / Light Theme', 'In-Browser Privacy', 'Open Source'],
      links: [
        { label: 'Use Live Tool', href: 'https://sarko-secret-message.vercel.app/', primary: true },
        { label: 'GitHub Repository', href: 'https://github.com/bajeaje840-a11y/sarko-secret-message', primary: false }
      ]
    },
    recover: {
      title: 'SarkoRecover',
      chip: 'Software · Windows',
      cover: 'assets/work-covers/cover-sarkorecover.svg',
      alt: 'SarkoRecover Windows data recovery software preview',
      summary: 'Windows data-recovery software I built featuring Quick, Deep, and Formatted scans with file preview before recovery. Honest promise: it is a maximum-power attempt to recover lost data — never a 100% guarantee. PC testing is currently in progress.',
      tags: ['Quick / Deep / Formatted', 'Preview Before Recover', 'PC Testing In Progress'],
      links: [
        { label: 'Ask for Source / Setup', href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hi Woalid, I would like to ask about SarkoRecover setup and PC testing.')}`, primary: true }
      ]
    },
    office: {
      title: 'Sarko Virtual Office',
      chip: 'Interactive · 3D',
      cover: 'assets/work-covers/cover-virtual-office-v3.svg',
      alt: 'Sarko Virtual Office 3D desk workflow concept preview',
      summary: 'A functional interactive 3D office concept where incoming tasks arrive at dedicated category desks — Designer, Developer, Cartoon, Shorts, and Teacher — with Muse acting as head agent and live work visibly marked across the room.',
      tags: ['Interactive 3D', 'Multi-Agent Workflow', '6 Dedicated Desks', 'Product Case Study'],
      links: [
        { label: 'Discuss on WhatsApp', href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hi Woalid, I saw Sarko Virtual Office in your portfolio and want to talk about a project.')}`, primary: true }
      ]
    },
    sugar: {
      title: 'Faridpur Sugar Mills Documentary',
      chip: 'Video · Documentary',
      cover: 'assets/work-covers/cover-sugar-mills-v3.svg',
      alt: 'Faridpur Sugar Mills 2026-27 cane season documentary cover',
      summary: 'The 2026–27 cane-season inauguration film for Faridpur Sugar Mills. Professionally edited at full resolution using only free elements, paced cleanly with continuous background music.',
      tags: ['Documentary Editing', 'Full Resolution', 'Free Elements Only', 'Continuous Music'],
      links: [
        { label: 'Watch Film on Facebook', href: 'https://www.facebook.com/share/v/1Qqf864wXE/?mibextid=wwXIfr', primary: true }
      ]
    },
    cartoon: {
      title: 'Bangla 2D Cartoon Stories',
      chip: 'Video · Animation',
      cover: 'assets/work-covers/cover-bangla-cartoon-v4.svg',
      alt: 'Bangla 2D Cartoon Stories animation artwork',
      summary: 'Emotional Bangla story videos produced end-to-end: original script, voiceover, illustrated scenes, and crisp subtitles. Published regularly on Skill by Woalid (YouTube) and Sarko Elevate (Facebook).',
      tags: ['Script & Voiceover', '2D Motion Scenes', 'Bangla Subtitles', 'Daily Publishing'],
      links: [
        { label: 'Skill by Woalid (YouTube)', href: 'https://www.youtube.com/@SkillByWoalidBD', primary: true },
        { label: 'Sarko Elevate (Facebook)', href: 'https://www.facebook.com/profile.php?id=61589049637546', primary: false }
      ]
    },
    tution: {
      title: 'Sarko Home Tution',
      chip: 'Web · Education',
      cover: 'assets/work-covers/cover-home-tution-v3.svg',
      alt: 'Sarko Home Tution bilingual education website preview',
      summary: 'My bilingual education website built for students in Madhukhali, Faridpur (Class 5–SSC). Opens in Bengali with a বাংলা/English toggle and provides PDF notes, class routines, notices, and subject breakdowns. Private student data always stays private.',
      tags: ['বাংলা / English Toggle', 'PDF Notes & Routines', 'Class 5–SSC', 'Education Product'],
      links: [
        { label: 'Visit Live Website', href: 'https://sarkohometution.vercel.app/', primary: true }
      ]
    },
    elevate: {
      title: 'Sarko Elevate Content System',
      chip: 'Content · Growth',
      cover: 'assets/work-covers/cover-sarko-elevate-v3.svg',
      alt: 'Sarko Elevate content publishing system visual',
      summary: 'A repeatable publishing workflow powering my AI, freelancing, and design content: Research → Script → Thumbnail → SEO → Publishing for both Shorts and long-form videos.',
      tags: ['Research & Script', 'Thumbnail Testing', 'SEO & Packaging', 'Shorts + Long Video'],
      links: [
        { label: 'Visit Sarko Elevate', href: 'https://www.facebook.com/profile.php?id=61589049637546', primary: true },
        { label: 'Ask for Similar System', href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hi Woalid, I want to ask about a content and thumbnail system like Sarko Elevate.')}`, primary: false }
      ]
    }
  };

  const initCaseModal = () => {
    const dialog = document.getElementById('caseDialog');
    if (!dialog) return;

    const imgEl = dialog.querySelector('[data-d-img]');
    const chipEl = dialog.querySelector('[data-d-chip]');
    const titleEl = dialog.querySelector('[data-d-title]');
    const descEl = dialog.querySelector('[data-d-desc]');
    const tagsEl = dialog.querySelector('[data-d-tags]');
    const actionsEl = dialog.querySelector('[data-d-actions]');
    const closeBtn = dialog.querySelector('[data-d-close]');

    const openCase = (id) => {
      const data = CASES[id];
      if (!data) return;
      imgEl.src = data.cover;
      imgEl.alt = data.alt;
      chipEl.textContent = data.chip;
      titleEl.textContent = data.title;
      descEl.textContent = data.summary;
      tagsEl.innerHTML = data.tags.map((t) => `<span class="case-tag">${t}</span>`).join('');
      actionsEl.innerHTML = data.links
        .map((l) => `<a class="btn ${l.primary ? 'btn--primary' : 'btn--ghost'} btn--sm" href="${l.href}" target="_blank" rel="noopener">${l.label} →</a>`)
        .join('');
      dialog.showModal();
    };

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-case]');
      if (trigger) {
        e.preventDefault();
        openCase(trigger.dataset.openCase);
      }
    });

    closeBtn?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  };

  /* ------------------------------------------------------------------------
     9. WhatsApp 30-second Project Brief Form (stores nothing)
     ------------------------------------------------------------------------ */
  const initBriefForm = () => {
    const form = document.getElementById('briefForm');
    if (!form) return;

    const nameIn = form.elements.name;
    const serviceIn = form.elements.service;
    const projectIn = form.elements.project;
    const deadlineIn = form.elements.deadline;
    const budgetIn = form.elements.budget;
    const statusEl = document.getElementById('briefStatus');

    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = (nameIn.value || '').trim();
      const service = (serviceIn.value || '').trim();
      const project = (projectIn.value || '').trim();
      const deadline = (deadlineIn.value || '').trim();
      const budget = (budgetIn.value || '').trim();

      setErr('errName', '');
      setErr('errService', '');
      setErr('errProject', '');

      if (name.length < 2) {
        setErr('errName', 'Please enter your name.');
        valid = false;
      }
      if (!service) {
        setErr('errService', 'Please pick a service.');
        valid = false;
      }
      if (project.length < 8) {
        setErr('errProject', 'Share a short sentence about your project.');
        valid = false;
      }

      if (!valid) return;

      const lines = [
        `Hi Woalid, I'm ${name}.`,
        `Service: ${service}`,
        `Project: ${project}`,
        deadline ? `Deadline: ${deadline}` : null,
        budget ? `Budget (optional): ${budget}` : null,
        '',
        'Sent from your portfolio brief form.'
      ].filter((line) => line !== null);

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
      if (statusEl) {
        statusEl.textContent = 'Opening WhatsApp with your pre-filled brief. Nothing is stored on this site.';
      }
    });
  };

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  const boot = () => {
    initLamp();
    initScrollProgress();
    initReveal();
    initCounters();
    initCardGlare();
    initFilters();
    initCaseModal();
    initBriefForm();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
