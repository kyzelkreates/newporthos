/* ============================================================
   4P3X Verse™ Portfolio — app.js  v3
   Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™
   ============================================================ */

const state = { projects: [], variants: [], activeCategory: 'All', searchQuery: '' };
const $ = (s) => document.querySelector(s);

/* ── PROOF STRIP ── */
function renderProofStrip() {
  const strip = $('#proofStrip');
  if (!strip) return;
  const stats = [
    { value: state.projects.length, label: 'Live projects', n: 1 },
    { value: '50+',   label: 'Screenshots', n: 2 },
    { value: '30+',   label: 'Variant directions', n: 3 },
    { value: 'Demo→Live', label: 'Product path', n: 4 }
  ];
  strip.innerHTML = stats.map(s =>
    `<div class="stat"><strong>${s.value}</strong><small>${s.label}</small></div>`
  ).join('');
}

/* ── FILTERS ── */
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

/* ── PROJECT CARDS ── */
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

  if (!projects.length) {
    grid.innerHTML = `<article class="project-card no-results"><div class="project-body"><h3 style="color:var(--gold-light)">No matching projects</h3><p class="card-short">Try a different filter or clear your search.</p></div></article>`;
    return;
  }

  grid.innerHTML = projects.map(project => {
    const heroShot = project.screenshots && project.screenshots[0];
    const heroHTML = heroShot
      ? `<div class="card-shot-wrap">
           <img src="assets/img/screenshots/${heroShot}"
                alt="${project.title}"
                class="card-hero-shot"
                loading="lazy"
                onerror="this.outerHTML='<div class=\\'card-shot-missing\\'><span>${project.title}</span></div>'" />
           <div class="card-shot-overlay">
             <span class="card-cat-badge">${project.category}</span>
           </div>
         </div>`
      : `<div class="card-shot-wrap"><div class="card-shot-missing"><span>${project.title}</span></div></div>`;

    const demoStatus = project.demoLiveStatus || 'Working hosted demo';
    const statusClass = demoStatus.toLowerCase().includes('live') ? 'status-live' : 'status-demo';

    return `
    <article class="project-card">
      ${heroHTML}
      <div class="project-body">
        <div class="card-meta-row">
          <span class="pill">${project.status}</span>
          <span class="status-badge ${statusClass}">${demoStatus}</span>
        </div>
        <h3>${project.title}</h3>
        ${project.branding ? `<p class="card-branding">${project.branding}</p>` : ''}
        <p class="card-tagline">${project.tagline}</p>
        <p class="card-short">${project.short}</p>
        <div class="feature-tags">
          ${(project.features || []).slice(0, 4).map(f => `<span class="feat-tag">${f}</span>`).join('')}
        </div>
        <div class="project-actions">
          <a class="small-btn primary-btn" href="${project.url}" target="_blank" rel="noopener noreferrer">↗ Open project</a>
          <button class="small-btn" data-project-id="${project.id}">📋 Case study</button>
        </div>
      </div>
    </article>`;
  }).join('');

  document.querySelectorAll('[data-project-id]').forEach(btn => {
    btn.addEventListener('click', () => openProject(btn.dataset.projectId));
  });
}

/* ── VARIANT CLOUD ── */
function renderVariants() {
  const cloud = $('#variantCloud');
  if (!cloud) return;
  cloud.innerHTML = state.variants.map(v => `<span>${v}</span>`).join('');
}

/* ── SCREENSHOT PLAN ── */
function renderScreenshotPlan() {
  const plan = $('#screenshotPlan');
  if (!plan) return;
  plan.innerHTML = state.projects.map(project => `
    <div class="screenshot-item">
      <h3>${project.title}</h3>
      <div class="shot-file-list">
        ${project.screenshots.map(name => `
          <div class="shot-file-entry">
            <code>${name}</code>
            <img src="assets/img/screenshots/${name}"
                 alt="${name}" class="shot-thumb" loading="lazy"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';" />
            <span class="shot-pending-label" style="display:none;">⏳ Pending</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* ── PROJECT MODAL ── */
function openProject(id) {
  const project = state.projects.find(p => p.id === id);
  if (!project) return;

  const galleryHTML = (project.screenshots || []).map(name =>
    `<div class="modal-shot-wrap">
       <img src="assets/img/screenshots/${name}" alt="${name}" class="modal-shot-img" loading="lazy"
            onerror="this.parentElement.innerHTML='<div class=\\'modal-shot-pending\\'>${name}</div>'" />
     </div>`
  ).join('');

  const content = $('#modalContent');
  if (!content) return;
  content.innerHTML = `
    <div class="modal-wrap">
      <p class="eyebrow">${project.category}</p>
      <h2 class="gold-text">${project.title}</h2>
      ${project.branding ? `<p class="modal-branding">${project.branding}</p>` : ''}
      <div class="modal-meta">
        <span>${project.type}</span>
        <span>${project.status}</span>
        <span>${project.demoLiveStatus || 'Working demo'}</span>
      </div>

      <h3>Screenshots</h3>
      <div class="modal-gallery">${galleryHTML || '<p style="color:var(--muted)">No screenshots yet</p>'}</div>

      <h3>Full write-up</h3>
      <p class="modal-writeup">${project.writeup}</p>

      ${project.caseStudyNotes ? `<h3>Case study notes</h3><p class="modal-writeup">${project.caseStudyNotes}</p>` : ''}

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

      <h3>Safety &amp; responsibility</h3>
      <p class="modal-writeup safety-note">${project.safetyNotes}</p>

      <div class="modal-cta">
        <a class="btn gold" href="${project.url}" target="_blank" rel="noopener noreferrer">↗ Open live project</a>
      </div>
    </div>
  `;
  const modal = $('#projectModal');
  if (modal) modal.showModal();
}

/* ── MODAL / NAV / SEARCH / SCROLL SPY ── */
function initModal() {
  const btn = $('#closeModal'), modal = $('#projectModal');
  if (btn) btn.addEventListener('click', () => modal && modal.close());
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  }
}

function initNav() {
  const toggle = $('#menuToggle'), nav = $('#nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }
}

function initSearch() {
  const input = $('#searchInput');
  if (!input) return;
  input.addEventListener('input', () => {
    state.searchQuery = input.value.trim();
    renderProjects();
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav a[href^="#"]');
  if (!sections.length || !links.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('nav-active', a.getAttribute('href') === `#${e.target.id}`));
    });
  }, { threshold: 0.3 });
  sections.forEach(s => obs.observe(s));
}

/* ── MAIN ── */
async function loadPortfolio() {
  try {
    const res = await fetch('assets/data/projects.json');
    if (!res.ok) throw new Error('projects.json failed to load');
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
    if (grid) grid.innerHTML = `<div class="project-card"><div class="project-body"><h3>Failed to load projects</h3><p class="card-short">${err.message}</p></div></div>`;
  }
}

loadPortfolio();

/* ══════════════════════════════════════════
   AI GUIDE TOGGLE — v4
   ══════════════════════════════════════════ */
function initAIToggle() {
  const btn      = document.getElementById('aiPowerBtn');
  const body     = document.getElementById('aiBody');
  const offline  = document.getElementById('aiOffline');
  const dot      = document.getElementById('aiStatusDot');
  const badge    = document.getElementById('aiBadge');
  const label    = document.getElementById('aiToggleLabel');
  if (!btn) return;

  let isOn = true;

  btn.addEventListener('click', () => {
    isOn = !isOn;
    if (isOn) {
      // Turn ON
      body.style.display    = '';
      offline.style.display = 'none';
      dot.classList.remove('offline');
      badge.textContent = 'ONLINE';
      badge.classList.remove('offline');
      label.textContent = 'AI Active';
      label.classList.remove('offline');
      btn.classList.remove('offline');
      btn.title = 'Turn AI Guide off';
    } else {
      // Turn OFF
      body.style.display    = 'none';
      offline.style.display = 'flex';
      dot.classList.add('offline');
      badge.textContent = 'OFFLINE';
      badge.classList.add('offline');
      label.textContent = 'AI Offline';
      label.classList.add('offline');
      btn.classList.add('offline');
      btn.title = 'Turn AI Guide on';
    }
  });
}

/* ══════════════════════════════════════════
   HUD READOUT — inject into hero panel
   ══════════════════════════════════════════ */
function injectHUD() {
  const panel = document.querySelector('.hero-panel');
  if (!panel) return;
  const hud = document.createElement('div');
  hud.className = 'hud-readout';
  const now = new Date();
  hud.innerHTML = `
    <div class="hud-row"><span class="hud-key">SYS</span><span class="hud-val">4P3X-VERSE-OS</span></div>
    <div class="hud-row"><span class="hud-key">VER</span><span class="hud-val">v3.0.0</span></div>
    <div class="hud-row"><span class="hud-key">MODE</span><span class="hud-val">DEMO</span></div>
    <div class="hud-row"><span class="hud-key">PROJECTS</span><span class="hud-val" id="hudProjects">--</span></div>
    <div class="hud-row"><span class="hud-key">STATUS</span><span class="hud-val">ALL SYSTEMS GO</span></div>
    <div class="hud-row"><span class="hud-key">TIME</span><span class="hud-val" id="hudClock">${now.toTimeString().slice(0,8)}</span></div>
  `;
  panel.appendChild(hud);
  // Live clock
  setInterval(() => {
    const el = document.getElementById('hudClock');
    if (el) el.textContent = new Date().toTimeString().slice(0,8);
  }, 1000);
}

// Patch project count into HUD after load
const _origRenderProofStrip = renderProofStrip;
function updateHUDCount() {
  const el = document.getElementById('hudProjects');
  if (el) el.textContent = state.projects.length;
}

// Re-run new inits after main load
const _origLoad = loadPortfolio;
loadPortfolio = async function() {
  await _origLoad();
  initAIToggle();
  injectHUD();
  updateHUDCount();
};
loadPortfolio();
