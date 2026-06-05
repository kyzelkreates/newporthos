/* ============================================================
   4P3X Verse™ Portfolio — app.js
   Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™
   ============================================================ */

const state = { projects: [], variants: [], activeCategory: 'All', searchQuery: '' };

const $ = (selector) => document.querySelector(selector);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

/* ----------------------------------------------------------
   SCREENSHOT HELPER
   Returns <img> if screenshot file exists, else placeholder.
   We use a real <img> with onerror fallback to placeholder.
   ---------------------------------------------------------- */
function shotHTML(filename, alt, cls = '') {
  return `<div class="shot-wrap ${cls}">
    <img
      src="assets/img/screenshots/${filename}"
      alt="${alt}"
      class="shot-img"
      loading="lazy"
      onerror="this.parentElement.classList.add('shot-missing'); this.style.display='none'; this.parentElement.innerHTML += '<div class=\\'shot-placeholder-inner\\'><span>${filename}</span><small>Screenshot pending</small></div>';"
    />
  </div>`;
}

/* ----------------------------------------------------------
   PROOF STRIP
   ---------------------------------------------------------- */
function renderProofStrip() {
  const stats = [
    { value: state.projects.length, label: 'Live projects' },
    { value: '50+', label: 'Screenshots captured' },
    { value: '30+', label: 'Variant directions' },
    { value: 'Demo→Live', label: 'Product path' }
  ];
  const strip = $('#proofStrip');
  if (strip) {
    strip.innerHTML = stats.map(s =>
      `<div class="stat"><strong>${s.value}</strong><small>${s.label}</small></div>`
    ).join('');
  }
}

/* ----------------------------------------------------------
   FILTERS + SEARCH
   ---------------------------------------------------------- */
function renderFilters() {
  const categories = ['All', ...new Set(state.projects.map(p => p.category))];
  const bar = $('#filterBar');
  if (!bar) return;
  bar.innerHTML = categories.map(cat =>
    `<button class="filter-btn ${cat === state.activeCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>`
  ).join('');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.category;
      renderFilters();
      renderProjects();
    });
  });
}

/* ----------------------------------------------------------
   PROJECT CARDS
   ---------------------------------------------------------- */
function renderProjects() {
  let projects = state.activeCategory === 'All'
    ? state.projects
    : state.projects.filter(p => p.category === state.activeCategory);

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    projects = projects.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.short.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.features || []).some(f => f.toLowerCase().includes(q)) ||
      (p.targetUsers || []).some(u => u.toLowerCase().includes(q))
    );
  }

  const grid = $('#projectGrid');
  if (!grid) return;

  if (projects.length === 0) {
    grid.innerHTML = `<article class="project-card no-results"><div class="project-body"><h3>No matching projects</h3><p>Try a different filter or clear your search.</p></div></article>`;
    return;
  }

  grid.innerHTML = projects.map(project => {
    const hero = project.screenshots && project.screenshots[0]
      ? `<div class="card-shot-wrap">
           <img src="assets/img/screenshots/${project.screenshots[0]}"
                alt="${project.title} screenshot"
                class="card-hero-shot"
                loading="lazy"
                onerror="this.parentElement.classList.add('shot-missing-card'); this.remove();" />
           <div class="card-shot-overlay">
             <span class="card-cat-badge">${project.category}</span>
           </div>
         </div>`
      : `<div class="shot-placeholder card-shot-placeholder"><strong>${project.title}</strong><small>Screenshot pending</small></div>`;

    const demoStatus = project.demoLiveStatus || 'Demo mode';
    const statusColor = demoStatus.toLowerCase().includes('live') ? 'status-live' : 'status-demo';

    return `
    <article class="project-card" data-id="${project.id}">
      ${hero}
      <div class="project-body">
        <div class="card-meta-row">
          <span class="pill">${project.status}</span>
          <span class="status-badge ${statusColor}">${demoStatus}</span>
        </div>
        <h3>${project.title}</h3>
        ${project.branding ? `<p class="card-branding">${project.branding}</p>` : ''}
        <p class="card-tagline"><strong>${project.tagline}</strong></p>
        <p class="card-short">${project.short}</p>
        <div class="feature-tags">
          ${(project.features || []).slice(0, 4).map(f => `<span class="feat-tag">${f}</span>`).join('')}
        </div>
        <div class="project-actions">
          <a class="small-btn primary-btn" href="${project.url}" target="_blank" rel="noopener noreferrer">
            ↗ Open live project
          </a>
          <button class="small-btn" data-project-id="${project.id}">📋 Case study</button>
        </div>
      </div>
    </article>`;
  }).join('');

  document.querySelectorAll('[data-project-id]').forEach(btn => {
    btn.addEventListener('click', () => openProject(btn.dataset.projectId));
  });
}

/* ----------------------------------------------------------
   VARIANT CLOUD
   ---------------------------------------------------------- */
function renderVariants() {
  const cloud = $('#variantCloud');
  if (!cloud) return;
  cloud.innerHTML = state.variants.map(v => `<span>${v}</span>`).join('');
}

/* ----------------------------------------------------------
   SCREENSHOT PLAN
   ---------------------------------------------------------- */
function renderScreenshotPlan() {
  const plan = $('#screenshotPlan');
  if (!plan) return;
  plan.innerHTML = state.projects.map(project => `
    <article class="screenshot-item">
      <h3>${project.title}</h3>
      <p><strong>URL:</strong> <a href="${project.url}" target="_blank" rel="noopener noreferrer">${project.url}</a></p>
      <p><strong>Required files (${project.screenshots.length}):</strong></p>
      <div class="shot-file-list">
        ${project.screenshots.map(name => `
          <div class="shot-file-entry">
            <code>${name}</code>
            <img src="assets/img/screenshots/${name}"
                 alt="${name}"
                 class="shot-thumb"
                 loading="lazy"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';" />
            <span class="shot-pending-label" style="display:none;">⏳ Pending</span>
          </div>
        `).join('')}
      </div>
    </article>
  `).join('');
}

/* ----------------------------------------------------------
   PROJECT MODAL (Case Study)
   ---------------------------------------------------------- */
function openProject(id) {
  const project = state.projects.find(p => p.id === id);
  if (!project) return;

  const galleryHTML = (project.screenshots || []).map(name =>
    `<div class="modal-shot-wrap">
       <img src="assets/img/screenshots/${name}"
            alt="${project.title} — ${name}"
            class="modal-shot-img"
            loading="lazy"
            onerror="this.parentElement.classList.add('modal-shot-pending'); this.remove(); this.parentElement.innerHTML='<span class=\\'modal-shot-label\\'>${name}<br/><small>Screenshot pending</small></span>';" />
     </div>`
  ).join('');

  const content = $('#modalContent');
  if (!content) return;

  content.innerHTML = `
    <div class="modal-wrap">
      <p class="eyebrow">${project.category}</p>
      <h2>${project.title}</h2>
      ${project.branding ? `<p class="modal-branding">${project.branding}</p>` : ''}
      <p class="lead-small">${project.tagline}</p>
      <div class="modal-meta">
        <span>${project.type}</span>
        <span>${project.status}</span>
        <span>${project.baseSystem || 'Modular base refactor'}</span>
        <span>${project.demoLiveStatus || 'Demo mode'}</span>
      </div>

      <h3>Screenshots</h3>
      <div class="modal-gallery">${galleryHTML}</div>

      <h3>Full write-up</h3>
      <p class="modal-writeup">${project.writeup}</p>

      <h3>Core features</h3>
      <div class="feature-list">
        ${(project.features || []).map(f => `<span>${f}</span>`).join('')}
      </div>

      <h3>Target users</h3>
      <div class="feature-list target-list">
        ${(project.targetUsers || []).map(u => `<span>${u}</span>`).join('')}
      </div>

      <h3>Backend readiness</h3>
      <p class="modal-writeup">${project.backendReadiness}</p>

      <h3>Safety & responsibility notes</h3>
      <p class="modal-writeup safety-note">${project.safetyNotes}</p>

      ${project.caseStudyNotes ? `<h3>Case study notes</h3><p class="modal-writeup">${project.caseStudyNotes}</p>` : ''}

      <div class="modal-cta">
        <a class="btn primary" href="${project.url}" target="_blank" rel="noopener noreferrer">↗ Open live project</a>
      </div>
    </div>
  `;

  const modal = $('#projectModal');
  if (modal) modal.showModal();
}

/* ----------------------------------------------------------
   MODAL CONTROLS
   ---------------------------------------------------------- */
function initModal() {
  const closeBtn = $('#closeModal');
  const modal = $('#projectModal');
  if (closeBtn) closeBtn.addEventListener('click', () => modal && modal.close());
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') modal.close();
    });
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modal.close();
    });
  }
}

/* ----------------------------------------------------------
   MOBILE MENU
   ---------------------------------------------------------- */
function initNav() {
  const toggle = $('#menuToggle');
  const nav = $('#nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    document.querySelectorAll('.nav a').forEach(a =>
      a.addEventListener('click', () => nav.classList.remove('open'))
    );
  }
}

/* ----------------------------------------------------------
   SEARCH
   ---------------------------------------------------------- */
function initSearch() {
  const input = $('#searchInput');
  if (!input) return;
  input.addEventListener('input', () => {
    state.searchQuery = input.value.trim();
    renderProjects();
  });
}

/* ----------------------------------------------------------
   SMOOTH SCROLL SECTION OBSERVER (highlight active nav)
   ---------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('nav-active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
}

/* ----------------------------------------------------------
   MAIN LOADER
   ---------------------------------------------------------- */
async function loadPortfolio() {
  try {
    const res = await fetch('assets/data/projects.json');
    if (!res.ok) throw new Error('Could not load projects.json');
    const data = await res.json();
    state.projects = data.projects || [];
    state.variants = data.futureVariants || [];

    renderProofStrip();
    renderFilters();
    renderProjects();
    renderVariants();
    renderScreenshotPlan();
    initModal();
    initNav();
    initSearch();
    initScrollSpy();
  } catch (err) {
    console.error('[4P3X Portfolio]', err);
    const grid = $('#projectGrid');
    if (grid) {
      grid.innerHTML = `<article class="project-card"><div class="project-body">
        <h3>Portfolio data failed to load</h3>
        <p>Please check <code>assets/data/projects.json</code>.</p>
        <p>Error: ${err.message}</p>
      </div></article>`;
    }
  }
}

loadPortfolio();
