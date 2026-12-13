(() => {
  'use strict';

  const GITHUB_USER = 'tec-ritam';
  const EMAIL_ADDR = 'britam0099@gmail.com';
  const DRIVE_CV_URL = 'https://drive.google.com/file/d/17HomoFFE7atnHoKQ_m1QRoerOWU-dCPV/view?usp=sharing';
  const DRIVE_CERTS_URL = 'https://drive.google.com/drive/folders/17vBCbzudNODMPz4g6kh-DZgrmezmUNBO?usp=sharing';

  /* --------------------------------------------------------------------------
     Data: Verified Projects & Credentials
     -------------------------------------------------------------------------- */
  const FLAGSHIP_PROJECTS = [
    {
      id: 'forgefit',
      category: 'web',
      kindLabel: 'Live web app',
      meta: 'React · MediaPipe',
      title: 'ForgeFit — Strength & Physique Logbook',
      shortDesc:
        'Full-stack fitness and physique logbook with weekly split planning, live MediaPipe webcam rep counting, physique symmetry scan, and Recharts analytics.',
      liveUrl: 'https://forgefit-ritamb.netlify.app/',
      repoUrl: 'https://github.com/tec-ritam/ForgeFit-Ritam',
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'MediaPipe', 'Recharts', 'Framer Motion'],
      metrics: [
        { val: '3', lbl: 'Pose rep exercises' },
        { val: 'RLS', lbl: 'Supabase isolation' },
        { val: 'Live', lbl: 'Netlify deploy' }
      ],
      highlights: [
        'On-device Google MediaPipe pose estimation tracks joint angles and counts curls, squats, and push-ups via webcam.',
        'Weekly split planner (Monday–Sunday) with set, rep, load, and rest-timer controls.',
        'Before-and-after progress photo archive with split comparison slider and physique symmetry scan.',
        'Strength progressive overload, working sets per muscle group, and adherence analytics built with Recharts.'
      ]
    },
    {
      id: 'pixverse',
      category: 'web',
      kindLabel: 'Live web app',
      meta: 'React · Express · Supabase',
      title: 'PixVerse — Private Photo Archive',
      shortDesc:
        'Multi-user cloud photo gallery with chronological timeline, Memories stories viewer, built-in photo editor, custom albums, EXIF lightbox, and trash recovery.',
      liveUrl: 'https://pixverse-gallery.netlify.app/',
      repoUrl: 'https://github.com/tec-ritam/photogalary',
      stack: ['React 18', 'Vite', 'Node.js', 'Express', 'Supabase Postgres', 'Supabase Storage', 'RLS'],
      metrics: [
        { val: '7', lbl: 'Core media modules' },
        { val: '2-step', lbl: 'Soft-delete recovery' },
        { val: 'Live', lbl: 'Netlify deploy' }
      ],
      highlights: [
        'Chronological masonry timeline with date separators, lazy loading, and multi-select batch actions.',
        'Full-screen Memories stories modal with auto-advance and touch swipe gestures.',
        'In-browser photo editor with real-time brightness, contrast, saturation, and preset filters.',
        'Light-box EXIF metadata inspection plus Supabase PostgreSQL Row-Level Security for private multi-user storage.'
      ]
    },
    {
      id: 'pneumonia',
      category: 'ml',
      kindLabel: 'Deep learning',
      meta: 'PyTorch · ResNet-18',
      title: 'Pneumonia Detection CNN & Grad-CAM',
      shortDesc:
        'Transfer-learning chest X-ray classifier using ResNet-18 with class-weighted loss and Grad-CAM visual heatmaps highlighting pulmonary infiltrates.',
      liveUrl: '',
      repoUrl: 'https://github.com/tec-ritam/Pneumonia-Detection',
      stack: ['Python', 'PyTorch', 'ResNet-18', 'Grad-CAM', 'AdamW', 'Google Colab'],
      metrics: [
        { val: '88.14%', lbl: 'Test accuracy' },
        { val: '99.23%', lbl: 'Recall (387/390)' },
        { val: '0.9621', lbl: 'ROC-AUC' }
      ],
      highlights: [
        'Evaluated on 624 independent Kaggle chest X-ray test images (Kermany et al.), achieving 0.9127 F1-score.',
        'Custom classification head (512 -> 128 -> 1) with Batch Normalization, ReLU, and Dropout (0.4).',
        'Trained with AdamW (lr 1e-4), ReduceLROnPlateau, and class-weighted BCE loss (pos_weight = 0.340).',
        'Grad-CAM overlays on layer4[-1].conv2 provide visual localization of diagnostic regions.'
      ]
    },
    {
      id: 'lstm',
      category: 'ml',
      kindLabel: 'Time-series ML',
      meta: 'Python · Stacked LSTM',
      title: 'Patient Health Vital-Sign Forecasting',
      shortDesc:
        'Multivariate stacked LSTM network (64 -> 32 units) forecasting next-step patient heart rate across 6 time-steps and 5 physiological features.',
      liveUrl: '',
      repoUrl: 'https://github.com/tec-ritam/Patient-Health-LSTM',
      stack: ['Python', 'LSTM', 'Time-Series', 'Jupyter', 'Physiological Data'],
      metrics: [
        { val: '6x5', lbl: 'Input sequence window' },
        { val: '64->32', lbl: 'Stacked LSTM units' },
        { val: 't+1', lbl: 'Next-step inference' }
      ],
      highlights: [
        'Leakage-free temporal windowing pipeline processing 6 time-steps across 5 multivariate vital sign features.',
        'Stacked LSTM architecture (64 -> Dropout 0.2 -> 32 -> Dropout 0.2 -> Dense 16 ReLU -> Linear output).',
        'Includes baseline benchmarks, diagnostic plots, and a real-time clinical inference function.'
      ]
    }
  ];

  const CERTIFICATES = {
    python: {
      title: 'Python Essentials 1',
      issuer: 'Cisco Networking Academy',
      date: '03 Jan 2025',
      summary: 'Foundational Python programming covering control flow, data collections, functions, exceptions, and modular scripting.',
      topics: ['Data types & expressions', 'Lists, tuples & dictionaries', 'Functions & recursion', 'Exception handling'],
      url: DRIVE_CERTS_URL
    },
    cyberops: {
      title: 'CyberOps Associate',
      issuer: 'Cisco Networking Academy',
      date: '20 Jan 2026',
      summary: 'Security operations fundamentals including network intrusion analysis, endpoint monitoring, cryptography, and incident response.',
      topics: ['SOC workflows & triage', 'Network protocol security', 'Host & log analysis', 'Threat classification'],
      url: DRIVE_CERTS_URL
    },
    datascience: {
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
      date: '03 Aug 2026',
      summary: 'Data collection, cleaning, exploratory analysis, ethical data governance, and machine learning workflow basics.',
      topics: ['Data pipelines & preparation', 'Exploratory analysis', 'Supervised vs unsupervised ML', 'Model evaluation basics'],
      url: DRIVE_CERTS_URL
    },
    deployments: {
      title: 'Production Web Deployments',
      issuer: 'Netlify & GitHub',
      date: '2025 – 2026',
      summary: 'Continuous and atomic static/SPA hosting for PixVerse, ForgeFit, and personal developer portfolio with SPA routing rules.',
      topics: ['Netlify CDN & SPA redirects', 'Supabase auth & RLS wiring', 'Git version control', 'Performance & responsive testing'],
      url: 'https://github.com/tec-ritam'
    }
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function showToast(message) {
    const container = $('#toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg);
    }
  }

  /* --------------------------------------------------------------------------
     Animated Sliding Pill Indicators (Nav, Workbench, Filter Tabs)
     -------------------------------------------------------------------------- */
  const indicatorUpdaters = [];

  function attachTabIndicator(container, itemSelector) {
    if (!container) return () => {};
    const indicator = document.createElement('span');
    indicator.className = 'tab-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    container.prepend(indicator);

    function sync() {
      const items = $$(itemSelector, container);
      items.forEach((el) => el.classList.add('has-indicator'));
      const active = items.find((el) => el.classList.contains('is-active'));
      if (!active || container.offsetParent === null) {
        indicator.style.opacity = '0';
        return;
      }
      indicator.style.opacity = '1';
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.height = `${active.offsetHeight}px`;
      indicator.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
    }

    indicatorUpdaters.push(sync);
    requestAnimationFrame(sync);
    return sync;
  }

  window.addEventListener(
    'resize',
    () => {
      indicatorUpdaters.forEach((fn) => fn());
    },
    { passive: true }
  );

  /* --------------------------------------------------------------------------
     Hero Code-Glyph Matrix Canvas (unslop/effects.md compliant: 12fps, paused offscreen)
     -------------------------------------------------------------------------- */
  function initHeroGlyphCanvas() {
    const canvas = $('#heroGlyphCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chars = '.:/{}<>=#';
    const cell = 12;
    let cols = 0;
    let rows = 0;
    let cells = [];
    let visible = true;
    let rafId = 0;
    let lastTick = 0;
    let step = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    const ripples = [];

    const heroSection = $('#hero');
    if (heroSection) {
      heroSection.addEventListener(
        'pointermove',
        (e) => {
          const rect = canvas.getBoundingClientRect();
          pointerX = e.clientX - rect.left;
          pointerY = e.clientY - rect.top;
        },
        { passive: true }
      );
      heroSection.addEventListener(
        'pointerdown',
        (e) => {
          const rect = canvas.getBoundingClientRect();
          ripples.push({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            born: performance.now()
          });
          if (ripples.length > 5) ripples.shift();
        },
        { passive: true }
      );
      heroSection.addEventListener('pointerleave', () => {
        pointerX = -9999;
        pointerY = -9999;
      });
    }

    function buildGrid() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `500 10px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      cols = Math.floor(w / cell);
      rows = Math.floor(h / cell);
      cells = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const nx = x / Math.max(cols, 1);
          const ny = y / Math.max(rows, 1);
          const wave = Math.sin(nx * 5.2 + ny * 3.1) * 0.5 + 0.5;
          cells.push({
            x,
            y,
            base: wave,
            seed: (x * 37 + y * 91) % 97,
            accent: ((x * 13 + y * 7) % 29) === 0
          });
        }
      }
    }

    function drawFrame(t) {
      const now = performance.now();
      for (let r = ripples.length - 1; r >= 0; r--) {
        if (now - ripples[r].born > 950) ripples.splice(r, 1);
      }

      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const cx = c.x * cell + cell / 2;
        const cy = c.y * cell + cell / 2;
        const pulse = Math.sin(c.seed * 0.4 + t * 0.35 + c.x * 0.12) * 0.5 + 0.5;
        let lum = c.base * 0.55 + pulse * 0.45;

        let rippleHit = false;
        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const age = (now - rp.born) / 950;
          const radius = age * 360;
          const dist = Math.hypot(cx - rp.x, cy - rp.y);
          if (Math.abs(dist - radius) < 28) {
            lum = Math.min(1, lum + (1 - age) * 0.6);
            rippleHit = true;
          }
        }

        if (lum < 0.24) continue;

        const dx = cx - pointerX;
        const dy = cy - pointerY;
        const nearPointer = dx * dx + dy * dy < 150 * 150;

        const idx = Math.min(chars.length - 1, Math.floor(lum * chars.length));
        if (rippleHit || nearPointer || (c.accent && lum > 0.7)) {
          ctx.fillStyle = rippleHit || nearPointer ? 'rgba(76, 195, 138, 0.78)' : 'rgba(76, 195, 138, 0.55)';
        } else {
          const alpha = (0.16 + lum * 0.28).toFixed(2);
          ctx.fillStyle = `rgba(161, 166, 179, ${alpha})`;
        }
        ctx.fillText(chars[idx], cx, cy);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => {
      buildGrid();
      drawFrame(step);
    };
    window.addEventListener('resize', onResize, { passive: true });
    buildGrid();
    drawFrame(0);

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      if (!visible || now - lastTick < 80) return;
      lastTick = now;
      drawFrame(step++);
    }
    rafId = requestAnimationFrame(loop);
  }

  /* --------------------------------------------------------------------------
     Hero Rotating Role Descriptor
     -------------------------------------------------------------------------- */
  function initRoleRotator() {
    const container = $('#roleRotator');
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = $$('.role-item', container);
    if (items.length < 2) return;
    let idx = 0;
    let paused = false;

    container.addEventListener('mouseenter', () => { paused = true; });
    container.addEventListener('mouseleave', () => { paused = false; });

    setInterval(() => {
      if (paused || document.hidden) return;
      const current = items[idx];
      idx = (idx + 1) % items.length;
      const next = items[idx];

      current.classList.remove('is-active');
      current.classList.add('is-leaving');
      next.classList.remove('is-leaving');
      next.classList.add('is-active');

      setTimeout(() => {
        current.classList.remove('is-leaving');
      }, 450);
    }, 3000);
  }

  /* --------------------------------------------------------------------------
     Hero Interactive Workbench
     -------------------------------------------------------------------------- */
  function initWorkbench() {
    const body = $('#workbenchBody');
    const tabContainer = $('.workbench-tabs');
    const tabs = $$('.wb-tab');
    if (!body || !tabs.length) return;
    const syncWbIndicator = attachTabIndicator(tabContainer, '.wb-tab');

    function render(projectId) {
      const proj = FLAGSHIP_PROJECTS.find((p) => p.id === projectId) || FLAGSHIP_PROJECTS[0];
      tabs.forEach((t) => {
        const active = t.dataset.wb === proj.id;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      syncWbIndicator();

      const primaryHref = proj.liveUrl || proj.repoUrl;
      const primaryLabel = proj.liveUrl ? 'Open live app' : 'Open GitHub';

      let previewHtml = '';
      if (proj.id === 'forgefit') {
        const bars = [
          { day: 'Mon', h: 65, note: 'Mon · 65% vol · Push' },
          { day: 'Tue', h: 80, note: 'Tue · 80% vol · Pull' },
          { day: 'Wed', h: 45, note: 'Wed · 45% vol · Core' },
          { day: 'Thu', h: 90, note: 'Thu · 90% vol · Legs' },
          { day: 'Fri', h: 72, note: 'Fri · 72% vol · Upper' },
          { day: 'Sat', h: 85, accent: true, note: 'Sat · 85% vol · MediaPipe' },
          { day: 'Sun', h: 28, note: 'Sun · 28% vol · Recovery' }
        ];
        previewHtml = `
          <div class="wb-visual">
            <div class="wb-visual-head">
              <span>Weekly volume log</span>
              <span id="wbLiveNote">Sat · 85% vol · MediaPipe</span>
            </div>
            <div class="wb-bars">
              ${bars
                .map(
                  (b, i) => `
                <button type="button" class="wb-bar-col ${b.accent ? 'is-selected' : ''}" data-bar-note="${escapeHtml(b.note)}" aria-label="${escapeHtml(b.note)}">
                  <div class="wb-bar-fill ${b.accent ? 'is-accent' : ''}" style="height:${Math.round(b.h * 0.36)}px;animation-delay:${i * 45}ms"></div>
                  <span class="wb-bar-lbl">${b.day}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (proj.id === 'pixverse') {
        previewHtml = `
          <div class="wb-visual">
            <div class="wb-visual-head">
              <span>Archive pipeline</span>
              <span id="wbLiveNote">Supabase RLS · Active</span>
            </div>
            <div class="wb-frames">
              <button type="button" class="wb-frame is-selected" data-frame-note="Masonry timeline · Lazy load">
                <div class="wb-frame-title">Timeline</div>
                <div class="wb-frame-meta">Masonry &amp; EXIF</div>
              </button>
              <button type="button" class="wb-frame" data-frame-note="Canvas filters · Brightness & Noir">
                <div class="wb-frame-title">Editor</div>
                <div class="wb-frame-meta">Canvas filters</div>
              </button>
              <button type="button" class="wb-frame" data-frame-note="2-step soft delete & restore">
                <div class="wb-frame-title">Recovery</div>
                <div class="wb-frame-meta">2-step trash</div>
              </button>
            </div>
          </div>
        `;
      } else {
        const rows = [
          { lbl: 'Recall', pct: 99.23, val: '99.23%', note: '387 / 390 pneumonia cases detected' },
          { lbl: 'ROC-AUC', pct: 96.21, val: '0.9621', note: 'Separability across thresholds' },
          { lbl: 'Accuracy', pct: 88.14, val: '88.14%', note: '550 / 624 test images correct' }
        ];
        previewHtml = `
          <div class="wb-visual">
            <div class="wb-visual-head">
              <span>Test set (624 X-rays)</span>
              <span id="wbLiveNote">Grad-CAM layer4[-1].conv2</span>
            </div>
            <div class="wb-eval-list">
              ${rows
                .map(
                  (r, i) => `
                <div class="wb-eval-row" data-eval-note="${escapeHtml(r.note)}">
                  <span style="color:var(--text-secondary)">${r.lbl}</span>
                  <div class="wb-eval-track"><div class="wb-eval-fill" style="width:${r.pct}%;animation-delay:${i * 65}ms"></div></div>
                  <span style="text-align:right;color:var(--text)">${r.val}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      }

      const telemetryLogs = {
        forgefit: 'mediapipe/tasks-vision: 30fps pose landmark pipeline ready',
        pixverse: 'supabase/postgres: rls user-isolation policies active',
        pneumonia: 'resnet18/layer4.conv2: grad-cam heatmap hook attached'
      };

      body.innerHTML = `
        <div class="wb-panel">
          <div class="wb-head">
            <div>
              <div class="wb-kind">${escapeHtml(proj.kindLabel)} · ${escapeHtml(proj.meta)}</div>
              <h2 class="wb-name">${escapeHtml(proj.title)}</h2>
            </div>
            <span class="wb-badge">${proj.liveUrl ? 'Production' : 'Benchmark'}</span>
          </div>
          <p class="wb-summary">${escapeHtml(proj.shortDesc)}</p>
          ${previewHtml}
          <div class="wb-stack">
            ${proj.stack
              .slice(0, 6)
              .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
              .join('')}
          </div>
          <div class="wb-telemetry">
            <span class="prompt">&gt;</span>
            <span id="wbStreamText"></span>
          </div>
        </div>
        <div class="wb-footer">
          <span class="wb-hint">Switch tabs to inspect</span>
          <div class="wb-actions">
            <button type="button" class="btn btn-sm btn-secondary" data-inspect-proj="${escapeHtml(proj.id)}">Details</button>
            <a href="${escapeHtml(primaryHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
              <span>${escapeHtml(primaryLabel)}</span>
              <svg class="icon icon-arrow-up-right" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          </div>
        </div>
      `;

      const streamEl = $('#wbStreamText', body);
      const targetLog = telemetryLogs[proj.id] || 'build verified';
      if (streamEl) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          streamEl.textContent = targetLog;
        } else {
          let charIdx = 0;
          streamEl.textContent = '';
          const stepLog = () => {
            if (!streamEl.isConnected) return;
            charIdx += 2;
            streamEl.textContent = targetLog.slice(0, charIdx);
            if (charIdx < targetLog.length) {
              requestAnimationFrame(stepLog);
            }
          };
          requestAnimationFrame(stepLog);
        }
      }

      const noteEl = $('#wbLiveNote', body);
      $$('[data-bar-note]', body).forEach((bar) => {
        bar.addEventListener('click', () => {
          $$('[data-bar-note]', body).forEach((b) => {
            b.classList.remove('is-selected');
            $('.wb-bar-fill', b)?.classList.remove('is-accent');
          });
          bar.classList.add('is-selected');
          $('.wb-bar-fill', bar)?.classList.add('is-accent');
          if (noteEl) noteEl.textContent = bar.dataset.barNote;
        });
      });

      $$('[data-frame-note]', body).forEach((frame) => {
        frame.addEventListener('click', () => {
          $$('[data-frame-note]', body).forEach((f) => f.classList.remove('is-selected'));
          frame.classList.add('is-selected');
          if (noteEl) noteEl.textContent = frame.dataset.frameNote;
        });
      });

      $$('[data-eval-note]', body).forEach((row) => {
        row.addEventListener('mouseenter', () => {
          if (noteEl) noteEl.textContent = row.dataset.evalNote;
        });
      });

      const inspectBtn = $('[data-inspect-proj]', body);
      if (inspectBtn) {
        inspectBtn.addEventListener('click', () => openProjectModal(proj));
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => render(tab.dataset.wb));
    });

    render('forgefit');
  }

  /* --------------------------------------------------------------------------
     Scroll Progress Rail & Nav Scrollspy
     -------------------------------------------------------------------------- */
  function initScrollControls() {
    const progress = $('#scrollProgress');
    const navContainer = $('#navLinks');
    const navLinks = $$('.nav-link');
    const syncNavIndicator = attachTabIndicator(navContainer, '.nav-link');
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.section))
      .filter(Boolean);

    let ticking = false;

    function updateScroll() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progress) {
        progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      const marker = window.scrollY + 140;
      let activeId = 'hero';
      for (const sec of sections) {
        if (sec.offsetTop <= marker) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === activeId);
      });
      $$('.rail-link').forEach((r) => {
        r.classList.toggle('is-active', r.dataset.rail === activeId);
      });
      syncNavIndicator();
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );
    updateScroll();

    const backTop = $('#backToTopBtn');
    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Reveals & Stat Number Count-Up
     -------------------------------------------------------------------------- */
  function animateStatCount(el) {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.innerHTML = `${target}<span class="stat-accent">${escapeHtml(suffix)}</span>`;
      return;
    }

    const duration = 680;
    const start = performance.now();

    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(eased * target);
      el.innerHTML = `${current}<span class="stat-accent">${escapeHtml(suffix)}</span>`;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function animateSkillPct(card) {
    const pctEl = $('.skill-pct[data-pct]', card);
    if (!pctEl) return;
    const target = Number(pctEl.dataset.pct || 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pctEl.textContent = `${target}%`;
      return;
    }
    const duration = 620;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      pctEl.textContent = `${Math.round(eased * target)}%`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initReveals() {
    const revealEls = $$('.reveal');
    const statEls = $$('.stat-num[data-count]');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const parent = el.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter((ch) => ch.classList.contains('reveal'));
            const idx = Math.max(0, siblings.indexOf(el));
            el.style.transitionDelay = `${Math.min(idx, 5) * 45}ms`;
          }
          el.classList.add('revealed');
          if (el.classList.contains('skill-card')) {
            animateSkillPct(el);
          }
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateStatCount(entry.target);
          statObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    statEls.forEach((el) => statObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     Card Surface Catchlight + 3D Tilt + Magnetic Buttons (Fine Pointer Only)
     -------------------------------------------------------------------------- */
  function initCardCatchlight() {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest('.card-surface');
        if (card) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
          if (finePointer && !reduced) {
            const rx = (((y / Math.max(rect.height, 1)) - 0.5) * -5.5).toFixed(2);
            const ry = (((x / Math.max(rect.width, 1)) - 0.5) * 5.5).toFixed(2);
            card.style.setProperty('--rx', `${rx}deg`);
            card.style.setProperty('--ry', `${ry}deg`);
          }
        }

        if (finePointer && !reduced) {
          const wb = e.target.closest('.workbench');
          if (wb) {
            const r = wb.getBoundingClientRect();
            const rx = (((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * -3).toFixed(2);
            const ry = (((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 3).toFixed(2);
            wb.style.setProperty('--rx', `${rx}deg`);
            wb.style.setProperty('--ry', `${ry}deg`);
          }

          const mag = e.target.closest('.btn-magnetic');
          if (mag) {
            const r = mag.getBoundingClientRect();
            const bx = (((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 8).toFixed(1);
            const by = (((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 6).toFixed(1);
            mag.style.setProperty('--bx', `${bx}px`);
            mag.style.setProperty('--by', `${by}px`);
          }
        }
      },
      { passive: true }
    );

    if (finePointer && !reduced) {
      document.addEventListener(
        'pointerout',
        (e) => {
          const card = e.target.closest('.card-surface');
          if (card && !card.contains(e.relatedTarget)) {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
          }
          const wb = e.target.closest('.workbench');
          if (wb && !wb.contains(e.relatedTarget)) {
            wb.style.setProperty('--rx', '0deg');
            wb.style.setProperty('--ry', '0deg');
          }
          const mag = e.target.closest('.btn-magnetic');
          if (mag && !mag.contains(e.relatedTarget)) {
            mag.style.setProperty('--bx', '0px');
            mag.style.setProperty('--by', '0px');
          }
        },
        { passive: true }
      );
    }
  }

  /* --------------------------------------------------------------------------
     Skills Filter
     -------------------------------------------------------------------------- */
  function initSkillsFilter() {
    const tabGroup = $('#skills .tabs-group');
    const tabs = $$('[data-skill-cat]');
    const cards = $$('#skillsGrid .skill-card');
    const syncSkillIndicator = attachTabIndicator(tabGroup, '[data-skill-cat]');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.skillCat;
        tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
        syncSkillIndicator();
        let visibleIdx = 0;
        cards.forEach((card) => {
          const match = cat === 'all' || card.dataset.cat === cat;
          card.classList.toggle('is-hidden', !match);
          card.classList.remove('filter-enter');
          if (match) {
            card.classList.remove('revealed');
            void card.offsetWidth;
            card.style.animationDelay = `${Math.min(visibleIdx++, 6) * 40}ms`;
            card.classList.add('revealed', 'filter-enter');
            animateSkillPct(card);
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Projects Explorer + Live GitHub Repos + Detail Modal
     -------------------------------------------------------------------------- */
  let activeProjCat = 'all';
  let searchQuery = '';
  let githubRepos = [];

  function renderFeaturedProjects() {
    const grid = $('#featuredProjectsGrid');
    if (!grid) return;

    const showFeatured = activeProjCat === 'all' || activeProjCat === 'web' || activeProjCat === 'ml';
    if (!showFeatured) {
      grid.innerHTML = '';
      grid.style.display = 'none';
      return;
    }

    const q = searchQuery.trim().toLowerCase();
    const list = FLAGSHIP_PROJECTS.filter((p) => {
      const catMatch = activeProjCat === 'all' || p.category === activeProjCat;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.shortDesc} ${p.stack.join(' ')} ${p.kindLabel}`.toLowerCase();
      return hay.includes(q);
    });

    grid.style.display = 'grid';

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">No featured projects match "${escapeHtml(searchQuery)}"</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (p, idx) => `
      <article class="card-surface project-card reveal revealed filter-enter" style="animation-delay:${idx * 50}ms">
        <div class="project-head">
          <span class="project-kind">
            <span class="dot" aria-hidden="true"></span>
            <span>${escapeHtml(p.kindLabel)}</span>
          </span>
          <span class="project-meta">${escapeHtml(p.meta)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
        <div class="project-tags">
          ${p.stack
            .slice(0, 5)
            .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
            .join('')}
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-sm btn-secondary" data-open-project="${escapeHtml(p.id)}">Inspect</button>
          <div class="project-links">
            ${
              p.repoUrl
                ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost">GitHub</a>`
                : ''
            }
            ${
              p.liveUrl
                ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                    <span>Live app</span>
                    <svg class="icon icon-arrow-up-right" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                  </a>`
                : ''
            }
          </div>
        </div>
      </article>
    `
      )
      .join('');

    $$('[data-open-project]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = FLAGSHIP_PROJECTS.find((item) => item.id === btn.dataset.openProject);
        if (proj) openProjectModal(proj);
      });
    });
  }

  function renderGitHubRepos() {
    const grid = $('#githubReposGrid');
    const header = $('#githubHeader');
    const countEl = $('#githubCount');
    if (!grid || !header || !countEl) return;

    const showRepos = activeProjCat === 'all' || activeProjCat === 'repos';
    header.style.display = showRepos ? 'flex' : 'none';
    grid.style.display = showRepos ? 'grid' : 'none';
    if (!showRepos) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = githubRepos.filter((r) => {
      if (!q) return true;
      const hay = `${r.name} ${r.description || ''} ${r.language || ''}`.toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'repository' : 'repositories'}`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">No public GitHub repositories match "${escapeHtml(searchQuery)}"</div>`;
      return;
    }

    const repoDescFallback = {
      'Pneumonia-Detection': 'Chest X-ray pneumonia classification with ResNet-18 transfer learning and Grad-CAM explainability.'
    };

    grid.innerHTML = filtered
      .map(
        (repo, idx) => `
      <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="card-surface repo-card reveal revealed filter-enter" style="animation-delay:${idx * 45}ms">
        <div class="project-head">
          <span class="project-kind">
            <span class="dot repo" aria-hidden="true"></span>
            <span>${escapeHtml(repo.language || 'Repository')}</span>
          </span>
          <span class="project-meta" style="display:inline-flex;align-items:center;gap:4px;"><svg class="icon" style="width:14px;height:14px;" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> ${Number(repo.stargazers_count || 0)}</span>
        </div>
        <h4 class="project-title" style="font-size:16px;">${escapeHtml(repo.name)}</h4>
        <p class="project-desc" style="font-size:13px;">${escapeHtml(repo.description || repoDescFallback[repo.name] || 'Source repository on GitHub.')}</p>
      </a>
    `
      )
      .join('');
  }

  async function fetchGitHubRepos() {
    const countEl = $('#githubCount');
    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=20`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      githubRepos = data
        .filter((r) => !r.fork)
        .slice(0, 12);
    } catch {
      githubRepos = [
        {
          name: 'my-portfolio',
          description: 'Developer portfolio with Graphite-Ink design system, interactive workbench, and full motion suite.',
          language: 'HTML',
          stargazers_count: 1,
          html_url: 'https://github.com/tec-ritam/my-portfolio'
        },
        {
          name: 'ForgeFit-Ritam',
          description: 'Strength & physique logbook with React, TypeScript, Supabase, and MediaPipe pose tracking.',
          language: 'TypeScript',
          stargazers_count: 1,
          html_url: 'https://github.com/tec-ritam/ForgeFit-Ritam'
        },
        {
          name: 'photogalary',
          description: 'PixVerse — Private Photo Archive built with React, Vite, Express, Supabase, and Netlify.',
          language: 'JavaScript',
          stargazers_count: 1,
          html_url: 'https://github.com/tec-ritam/photogalary'
        },
        {
          name: 'Patient-Health-LSTM',
          description: 'Patient Health Time-Series Forecasting Using LSTM — Deep Learning Vital Signs Forecasting.',
          language: 'Jupyter Notebook',
          stargazers_count: 1,
          html_url: 'https://github.com/tec-ritam/Patient-Health-LSTM'
        },
        {
          name: 'Pneumonia-Detection',
          description: 'Chest X-ray pneumonia classification with ResNet-18 transfer learning and Grad-CAM explainability.',
          language: 'Jupyter Notebook',
          stargazers_count: 1,
          html_url: 'https://github.com/tec-ritam/Pneumonia-Detection'
        }
      ];
      if (countEl) countEl.textContent = 'Offline fallback';
    }
    renderGitHubRepos();
  }

  function initProjects() {
    const projTabGroup = $('.projects-controls .tabs-group');
    const filterTabs = $$('[data-proj-cat]');
    const searchInput = $('#projectSearch');
    const syncProjIndicator = attachTabIndicator(projTabGroup, '[data-proj-cat]');

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeProjCat = tab.dataset.projCat;
        filterTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
        syncProjIndicator();
        renderFeaturedProjects();
        renderGitHubRepos();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderFeaturedProjects();
        renderGitHubRepos();
      });
    }

    // About tech-stack chips filter projects
    $$('#aboutStackTags .stack-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const term = chip.dataset.filterTerm || '';
        const wasSelected = chip.classList.contains('is-selected');
        $$('#aboutStackTags .stack-chip').forEach((c) => c.classList.remove('is-selected'));

        if (wasSelected) {
          searchQuery = '';
          if (searchInput) searchInput.value = '';
        } else {
          chip.classList.add('is-selected');
          activeProjCat = 'all';
          filterTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.projCat === 'all'));
          syncProjIndicator();
          searchQuery = term.split('&')[0].trim();
          if (searchInput) searchInput.value = searchQuery;
          const section = $('#projects');
          if (section) section.scrollIntoView({ behavior: 'smooth' });
        }
        renderFeaturedProjects();
        renderGitHubRepos();
      });
    });

    renderFeaturedProjects();
    fetchGitHubRepos();
  }

  /* --------------------------------------------------------------------------
     Modals: Project Detail, Certificate Detail, CV Preview, Command Palette
     -------------------------------------------------------------------------- */
  function openModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.remove('open');
    if (!$$('.modal-backdrop.open').length) {
      document.body.style.overflow = '';
    }
  }

  function openProjectModal(proj) {
    $('#projModalTitle').textContent = proj.title;
    $('#projModalSub').textContent = `${proj.kindLabel} · ${proj.meta}`;

    $('#projModalBody').innerHTML = `
      <p style="font-size:14px;line-height:22px;color:var(--text-secondary);">${escapeHtml(proj.shortDesc)}</p>
      <div class="wb-metrics" style="margin-bottom:0;">
        ${proj.metrics
          .map(
            (m) => `
          <div class="wb-metric">
            <div class="wb-metric-val">${escapeHtml(m.val)}</div>
            <div class="wb-metric-lbl">${escapeHtml(m.lbl)}</div>
          </div>
        `
          )
          .join('')}
      </div>
      <div>
        <div class="panel-heading"><span>Architecture &amp; highlights</span></div>
        <ul class="modal-list">
          ${proj.highlights.map((h) => `<li><span>${escapeHtml(h)}</span></li>`).join('')}
        </ul>
      </div>
      <div>
        <div class="panel-heading"><span>Technology stack</span></div>
        <div class="wb-stack">
          ${proj.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
    `;

    $('#projModalFooter').innerHTML = `
      ${
        proj.repoUrl
          ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">View repository</a>`
          : ''
      }
      ${
        proj.liveUrl
          ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
              <span>Open live app</span>
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </a>`
          : ''
      }
    `;

    openModal('projectModal');
  }

  function initCertificates() {
    $$('[data-cert]').forEach((card) => {
      card.addEventListener('click', () => {
        const cert = CERTIFICATES[card.dataset.cert];
        if (!cert) return;

        $('#projModalTitle').textContent = cert.title;
        $('#projModalSub').textContent = `${cert.issuer} · ${cert.date}`;
        $('#projModalBody').innerHTML = `
          <p style="font-size:14px;line-height:22px;color:var(--text-secondary);">${escapeHtml(cert.summary)}</p>
          <div>
            <div class="panel-heading"><span>Covered competencies</span></div>
            <ul class="modal-list">
              ${cert.topics.map((t) => `<li><span>${escapeHtml(t)}</span></li>`).join('')}
            </ul>
          </div>
        `;
        $('#projModalFooter').innerHTML = `
          <a href="${escapeHtml(cert.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
            <span>Open credential folder</span>
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        `;
        openModal('projectModal');
      });
    });
  }

  function initCommandPalette() {
    const input = $('#cmdInput');
    const results = $('#cmdResults');
    if (!input || !results) return;

    const actions = [
      { label: 'Jump to About', hint: '01', run: () => $('#about').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Skills', hint: '02', run: () => $('#skills').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Projects', hint: '03', run: () => $('#projects').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Certificates', hint: '04', run: () => $('#certificates').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to Contact', hint: '05', run: () => $('#contact').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Open ForgeFit (Live App)', hint: 'External', run: () => window.open('https://forgefit-ritamb.netlify.app/', '_blank', 'noopener') },
      { label: 'Open PixVerse (Live App)', hint: 'External', run: () => window.open('https://pixverse-gallery.netlify.app/', '_blank', 'noopener') },
      { label: 'Preview Curriculum Vitae', hint: 'Modal', run: () => openModal('cvModal') },
      { label: 'Copy email address', hint: EMAIL_ADDR, run: () => copyText(EMAIL_ADDR, 'Email copied to clipboard') },
      { label: 'Open GitHub profile', hint: '@tec-ritam', run: () => window.open(`https://github.com/${GITHUB_USER}`, '_blank', 'noopener') }
    ];

    let selectedIdx = 0;
    let currentItems = actions;

    function renderList() {
      const q = input.value.trim().toLowerCase();
      currentItems = actions.filter((a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));
      selectedIdx = Math.min(selectedIdx, Math.max(0, currentItems.length - 1));

      if (!currentItems.length) {
        results.innerHTML = `<div class="empty-state" style="padding:20px;">No matching command</div>`;
        return;
      }

      results.innerHTML = currentItems
        .map(
          (item, i) => `
        <button type="button" class="cmd-item ${i === selectedIdx ? 'is-selected' : ''}" data-cmd-idx="${i}">
          <span class="cmd-item-left">${escapeHtml(item.label)}</span>
          <span class="cmd-item-hint">${escapeHtml(item.hint)}</span>
        </button>
      `
        )
        .join('');

      $$('.cmd-item', results).forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = currentItems[Number(btn.dataset.cmdIdx)];
          closeModal('cmdModal');
          if (item) item.run();
        });
      });
    }

    input.addEventListener('input', () => {
      selectedIdx = 0;
      renderList();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % Math.max(1, currentItems.length);
        renderList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + Math.max(1, currentItems.length)) % Math.max(1, currentItems.length);
        renderList();
      } else if (e.key === 'Enter' && currentItems[selectedIdx]) {
        e.preventDefault();
        const item = currentItems[selectedIdx];
        closeModal('cmdModal');
        item.run();
      }
    });

    const openCmd = () => {
      input.value = '';
      selectedIdx = 0;
      renderList();
      openModal('cmdModal');
      setTimeout(() => input.focus(), 40);
    };

    $('#openCmdBtn')?.addEventListener('click', openCmd);
    $('#mobileCmdBtn')?.addEventListener('click', () => {
      closeMobileDrawer();
      openCmd();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if ($('#cmdModal').classList.contains('open')) {
          closeModal('cmdModal');
        } else {
          openCmd();
        }
      } else if (e.key === 'Escape') {
        $$('.modal-backdrop.open').forEach((m) => closeModal(m.id));
        closeMobileDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Drawer & Modal Close Wiring
     -------------------------------------------------------------------------- */
  function closeMobileDrawer() {
    $('#mobileDrawer')?.classList.remove('open');
    $('#mobileBackdrop')?.classList.remove('open');
    $('#hamburgerBtn')?.setAttribute('aria-expanded', 'false');
  }

  function initOverlays() {
    $('#hamburgerBtn')?.addEventListener('click', () => {
      const drawer = $('#mobileDrawer');
      const isOpen = drawer.classList.toggle('open');
      $('#mobileBackdrop')?.classList.toggle('open', isOpen);
      $('#hamburgerBtn')?.setAttribute('aria-expanded', String(isOpen));
    });

    $('#mobileBackdrop')?.addEventListener('click', closeMobileDrawer);
    $$('[data-mobile-link]').forEach((a) => a.addEventListener('click', closeMobileDrawer));

    $('#openCvBtn')?.addEventListener('click', () => openModal('cvModal'));
    $('#heroCvBtn')?.addEventListener('click', () => openModal('cvModal'));
    $('#certCvBtn')?.addEventListener('click', () => openModal('cvModal'));
    $('#mobileCvBtn')?.addEventListener('click', () => {
      closeMobileDrawer();
      openModal('cvModal');
    });
    $('#printCvBtn')?.addEventListener('click', () => window.print());

    $$('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    $$('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Contact Composer
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = $('#contactForm');
    if (!form) return;

    const fname = $('#fname');
    const femail = $('#femail');
    const fmsg = $('#fmsg');
    const msgCount = $('#msgCount');
    const feedback = $('#formFeedback');
    let selectedTopic = 'Project inquiry';

    $$('#topicPills .topic-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        selectedTopic = pill.dataset.topic;
        $$('#topicPills .topic-pill').forEach((p) => p.classList.toggle('is-active', p === pill));
      });
    });

    fmsg.addEventListener('input', () => {
      msgCount.textContent = `${fmsg.value.length} / 600`;
      fmsg.classList.remove('has-error');
    });
    fname.addEventListener('input', () => fname.classList.remove('has-error'));
    femail.addEventListener('input', () => femail.classList.remove('has-error'));

    $('#copyEmailBtn')?.addEventListener('click', () => {
      copyText(EMAIL_ADDR, 'Email copied to clipboard');
    });

    function validateAndBuild() {
      const name = fname.value.trim();
      const email = femail.value.trim();
      const message = fmsg.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      fname.classList.toggle('has-error', !name);
      femail.classList.toggle('has-error', !emailValid);
      fmsg.classList.toggle('has-error', !message);

      if (!name || !emailValid || !message) {
        feedback.className = 'form-feedback is-error';
        feedback.textContent = !emailValid && email
          ? 'Enter a valid email address before sending'
          : 'Complete your name, email, and message';
        return null;
      }

      const subject = `[${selectedTopic}] Portfolio inquiry from ${name}`;
      const body = `Topic: ${selectedTopic}\nFrom: ${name} (${email})\n\n${message}`;
      return { name, email, message, subject, body };
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = validateAndBuild();
      if (!payload) return;

      const mailtoUrl = `mailto:${EMAIL_ADDR}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.location.href = mailtoUrl;

      feedback.className = 'form-feedback is-success';
      feedback.innerHTML = `
        <span>Draft prepared for ${escapeHtml(EMAIL_ADDR)}</span>
        <button type="button" class="btn btn-sm btn-secondary" id="inlineCopyDraft">Copy draft</button>
      `;
      $('#inlineCopyDraft')?.addEventListener('click', () => {
        copyText(`${payload.subject}\n\n${payload.body}`, 'Message draft copied');
      });
      showToast('Email draft opened');
    });

    $('#openGmailBtn')?.addEventListener('click', () => {
      const payload = validateAndBuild();
      if (!payload) return;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL_ADDR)}&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      feedback.className = 'form-feedback is-success';
      feedback.textContent = 'Opened Gmail compose window in a new tab';
    });

    $('#copyMsgBtn')?.addEventListener('click', () => {
      const payload = validateAndBuild();
      if (!payload) return;
      copyText(`To: ${EMAIL_ADDR}\nSubject: ${payload.subject}\n\n${payload.body}`, 'Formatted message copied');
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  initHeroGlyphCanvas();
  initRoleRotator();
  initWorkbench();
  initScrollControls();
  initReveals();
  initCardCatchlight();
  initSkillsFilter();
  initProjects();
  initCertificates();
  initCommandPalette();
  initOverlays();
  initContactForm();
})();
