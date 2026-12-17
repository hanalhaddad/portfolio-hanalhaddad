/* ==========================================================
   Hana Haddad portfolio, revamp 2026
   Content lives in projects.js. This file renders and animates it.
   ========================================================== */

(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = window.matchMedia('(min-width: 801px)');
  const canHover = window.matchMedia('(hover: hover)');

  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const url = (s) => encodeURI(s);

  /* ---------- Rolling role word ---------- */
  function startRoles() {
    const el = document.getElementById('roleWord');
    if (!el || reduceMotion.matches) return;
    let i = 0;
    setInterval(() => {
      el.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % ROLES.length;
        el.textContent = ROLES[i];
        el.classList.remove('out');
        el.classList.add('in-start');
        void el.offsetWidth;            // restart the transition
        el.classList.remove('in-start');
      }, 450);
    }, 3200);
  }

  /* ---------- Homepage cards ---------- */
  // Horizontal offsets that recreate the staggered Desktop-1 layout
  const JITTER_A = ['0%', '24%', '4%', '28%', '10%', '20%', '2%'];
  const JITTER_B = ['18%', '0%', '24%', '6%', '26%', '12%', '20%'];

  function cardHTML(p) {
    const c = p.card;
    const style = c.coverBg ? ` style="background:${esc(c.coverBg)}"` : '';
    return `
      <article class="card" data-slug="${esc(p.slug)}">
        <a class="card-link" href="#/work/${esc(p.slug)}">
          <div class="card-cover${c.coverFit ? ' fit' : ''}"${style}>
            <img src="${url(c.cover)}" alt="" loading="lazy">
          </div>
          <div class="card-rule"></div>
          <div class="card-caption">
            <span class="card-title">${esc(c.title)}</span>
            <span class="card-cat">
              <span class="base-label">${esc(c.category)}</span>
              <span class="hover-label" aria-hidden="true">View case study →</span>
            </span>
          </div>
        </a>
      </article>`;
  }

  function renderCards(filter) {
    const colA = document.querySelector('.col-a');
    const colB = document.querySelector('.col-b');
    colA.innerHTML = '';
    colB.innerHTML = '';
    const visible = PROJECTS.filter((p) => filter === 'all' || p.filter === filter);
    visible.forEach((p, i) => {
      const col = i % 2 === 0 ? colA : colB;
      const jit = i % 2 === 0 ? JITTER_A : JITTER_B;
      col.insertAdjacentHTML('beforeend', cardHTML(p));
      const card = col.lastElementChild;
      card.style.setProperty('--jx', jit[Math.floor(i / 2) % jit.length]);
      if (!reduceMotion.matches) {
        card.classList.add('entering');
        setTimeout(() => card.classList.remove('entering'), 40 + i * 50);
      }
    });
    watchImages(document.querySelector('.grid'));
    updateParallax();
  }

  function renderFilters() {
    const bar = document.getElementById('filters');
    bar.innerHTML = FILTERS.map((f, i) =>
      `<button class="filter" type="button" data-filter="${f.id}" aria-pressed="${i === 0}">${esc(f.label)}</button>`
    ).join('');
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter');
      if (!btn) return;
      bar.querySelectorAll('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderCards(btn.dataset.filter);
    });
  }

  /* Missing images show a soft placeholder instead of a broken icon */
  function watchImages(root) {
    root.querySelectorAll('img').forEach((img) => {
      const mark = () => img.parentElement.classList.add('missing');
      if (img.complete && img.naturalWidth === 0 && img.src) mark();
      img.addEventListener('error', mark, { once: true });
    });
  }

  /* ---------- Parallax ---------- */
  let ticking = false;
  const hero = document.querySelector('.hero');

  function updateParallax() {
    ticking = false;
    const on = wide.matches && !reduceMotion.matches && !document.body.classList.contains('case-open');
    const y = window.scrollY;
    const vh = window.innerHeight;

    if (hero) {
      hero.style.transform = on ? `translate3d(0, ${y * 0.4}px, 0)` : '';
      hero.style.opacity = on ? String(Math.max(0, 1 - y / 520)) : '';
    }
    document.querySelectorAll('.col-b, .scratch').forEach((el) => {
      if (!on) { el.style.transform = ''; return; }
      const speed = parseFloat(el.dataset.speed || '1');
      const top = el.offsetTop + (el.offsetParent ? el.offsetParent.offsetTop : 0);
      const shift = (y + vh / 2 - top) * (1 - speed);
      const max = el.classList.contains('col-b') ? 120 : 400;
      el.style.transform = `translate3d(0, ${Math.max(-max, Math.min(max, shift))}px, 0)`;
    });
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); }
  }

  /* ---------- Case study ---------- */
  const panel = document.getElementById('case');
  const inner = document.getElementById('caseInner');
  const baseTitle = document.title;
  let lastFocus = null;
  let circleObserver = null;

  function mediaHTML(m, alt, extra = '') {
    const classes = ['media', extra, m.fit ? 'fit' : '', m.type === 'video' ? 'is-video' : ''].filter(Boolean).join(' ');
    const style = `--ratio:${m.ratio || 16 / 9};${m.bg ? `--bg:${m.bg};background:${m.bg};` : ''}`;
    if (m.type === 'video') {
      return `<div class="${classes}" style="${style}" tabindex="0" role="button" aria-label="Play video: ${esc(alt)}">
        <video muted playsinline loop preload="none" poster="${url(m.poster)}">
          <source src="${url(m.src)}" type="video/mp4">
        </video></div>`;
    }
    return `<div class="${classes}" style="${style}"><img src="${url(m.src)}" alt="${esc(alt)}" loading="lazy"></div>`;
  }

  function blockHTML(b, title) {
    switch (b.type) {
      case 'text':
      case 'quote':
        return `<section class="block text-block${b.type === 'quote' ? ' quote' : ''}">
          <h2>${esc(b.label)}</h2><p>${esc(b.body)}</p></section>`;

      case 'approach':
        return `<section class="block approach">
          <h2 class="section-title">How I approached it</h2>
          <div class="circles">${b.items.map(([h, p]) => `
            <div class="circle" tabindex="0">
              <svg viewBox="0 0 280 280" aria-hidden="true"><circle cx="140" cy="140" r="139"/></svg>
              <h3>${esc(h)}</h3><p>${esc(p)}</p>
            </div>`).join('')}
          </div></section>`;

      case 'stats':
        return `<section class="block">
          <h2 class="section-title">${esc(b.title)}</h2>
          <div class="stats">${b.items.map(([n, c]) =>
            `<p><span class="stat-num">${esc(n)}</span><span class="stat-cap">${esc(c)}</span></p>`).join('')}
          </div></section>`;

      case 'gallery': {
        const hasVideo = b.rows.some((r) => r.some((m) => m.type === 'video'));
        const rows = b.rows.map((row) => `
          <div class="gallery-row${row.length > 1 ? ' pair' : ''}">${row.map((m) => `
            <figure class="gallery-item">
              ${mediaHTML(m, m.caption || `${title} preview`)}
              ${m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ''}
            </figure>`).join('')}
          </div>`).join('');
        return `<section class="block gallery">
          ${b.title === '' ? '' : `<h2 class="section-title">${esc(b.title || 'Project previews')}</h2>`}
          ${hasVideo ? '<p class="section-note"><span class="mouse">▶&nbsp; Hover to view videos</span><span class="touch">▶&nbsp; Tap to play videos</span></p>' : ''}
          ${rows}
          ${b.note ? `<p class="gallery-foot">${esc(b.note)}</p>` : ''}
        </section>`;
      }
      default:
        return '';
    }
  }

  function infoValue(v) {
    if (typeof v === 'object') return `<a href="${esc(v.href)}" target="_blank" rel="noopener">${esc(v.text)}</a>`;
    return esc(v);
  }

  function caseHTML(p, idx) {
    const s = p.study;
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    return `
      <header class="cs-header">
        <a class="logo" href="#" data-close aria-label="Back to all work"><img src="assets/Logo/logo.png" alt="Hana Haddad"></a>
        <nav class="site-nav" aria-label="Contact">
          <a href="https://www.linkedin.com/in/hanalhaddad/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://www.behance.net/hanahaddad" target="_blank" rel="noopener">Behance</a>
          <a href="mailto:hana.haddad@nyu.edu">Email</a>
        </nav>
      </header>
      <article class="cs">
        <button class="cs-back" type="button" data-close>← All work</button>
        <p class="cs-category">${esc(s.category)}</p>
        <h1 class="cs-title" id="caseTitle" tabindex="-1">${esc(s.title)}</h1>
        <p class="cs-lead">${esc(s.lead)}</p>
        <dl class="cs-info">${s.info.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${infoValue(v)}</dd></div>`).join('')}</dl>
        ${mediaHTML(s.hero, `${s.title} cover`, 'cs-hero')}
        ${s.blocks.map((b) => blockHTML(b, s.title)).join('')}
        <nav class="cs-nav" aria-label="More projects">
          <a class="prev" href="#/work/${esc(prev.slug)}">← ${esc(prev.card.title)}</a>
          <a class="next" href="#/work/${esc(next.slug)}">Next: ${esc(next.card.title)} →</a>
        </nav>
      </article>`;
  }

  function setupVideos(root) {
    root.querySelectorAll('.media.is-video').forEach((box) => {
      const v = box.querySelector('video');
      const play = () => {
        if (v.preload === 'none') v.preload = 'auto';
        const pr = v.play();
        if (pr && pr.catch) pr.catch(() => {});
        box.classList.add('playing');
        box.setAttribute('aria-label', box.getAttribute('aria-label').replace('Play', 'Pause'));
      };
      const pause = () => {
        v.pause();
        box.classList.remove('playing');
        box.setAttribute('aria-label', box.getAttribute('aria-label').replace('Pause', 'Play'));
      };
      if (canHover.matches) {
        box.addEventListener('mouseenter', play);
        box.addEventListener('mouseleave', pause);
      }
      box.addEventListener('click', () => (v.paused ? play() : pause()));
      box.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); v.paused ? play() : pause(); }
      });
      box.addEventListener('blur', pause);
      v.addEventListener('error', () => box.classList.add('missing'), true);
    });
  }

  function setupCircles(root) {
    if (circleObserver) circleObserver.disconnect();
    const groups = root.querySelectorAll('.circles');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      groups.forEach((g) => g.classList.add('in-view'));
      return;
    }
    circleObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in-view'); circleObserver.unobserve(en.target); }
      });
    }, { root: panel, threshold: 0.25 });
    groups.forEach((g) => circleObserver.observe(g));
  }

  function openCase(slug) {
    const idx = PROJECTS.findIndex((p) => p.slug === slug);
    if (idx < 0) { closeCase(true); return; }
    const p = PROJECTS[idx];
    if (!document.body.classList.contains('case-open')) lastFocus = document.activeElement;

    inner.innerHTML = caseHTML(p, idx);
    watchImages(inner);
    setupVideos(inner);
    panel.hidden = false;
    panel.scrollTop = 0;
    document.body.classList.add('case-open');
    requestAnimationFrame(() => panel.classList.add('open'));
    setupCircles(inner);
    document.title = `${p.study.title} | Hana Haddad`;
    const h = document.getElementById('caseTitle');
    if (h) h.focus({ preventScroll: true });
  }

  function closeCase(replace) {
    if (panel.hidden) return;
    panel.querySelectorAll('video').forEach((v) => v.pause());
    panel.classList.remove('open');
    document.body.classList.remove('case-open');
    document.title = baseTitle;
    setTimeout(() => { panel.hidden = true; inner.innerHTML = ''; }, reduceMotion.matches ? 0 : 350);
    if (location.hash.startsWith('#/work/')) {
      const clean = location.pathname + location.search;
      replace ? history.replaceState(null, '', clean) : history.pushState(null, '', clean);
    }
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    updateParallax();
  }

  function route() {
    const m = location.hash.match(/^#\/work\/([\w-]+)/);
    if (m) openCase(m[1]); else closeCase(true);
  }

  panel.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { e.preventDefault(); closeCase(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('case-open')) closeCase();
  });
  // A sideways two-finger swipe on a trackpad can trigger the browser's "back".
  // While a case study is open, ignore mostly-horizontal scrolls so it stays put.
  panel.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
  }, { passive: false });

  /* ---------- Start ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderCards('all');
    startRoles();
    document.querySelectorAll('.scratch').forEach((img) =>
      img.addEventListener('error', () => img.remove(), { once: true }));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);
    route();
  });
})();
