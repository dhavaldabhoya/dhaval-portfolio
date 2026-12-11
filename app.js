(function () {
  const CATEGORIES = ['All', 'Enterprise & ERP', 'Web Platforms', 'Healthcare', 'E-Commerce & Mobile', '3D & Configurators'];
  const SERVICES = window.PORTFOLIO_SERVICES || { groups: [], process: [] };
  const BY_PROJECT = window.PORTFOLIO_PROJECT_SERVICES || {};
  const GROUP_LABEL = { software: 'Software & Apps', business: 'Business & Commerce', uiux: 'UI/UX', brand: 'Brand identity' };
  const projects = (window.PORTFOLIO_PROJECTS || []).slice().sort((a, b) => Number(a.number) - Number(b.number));

  let activeCategory = 'All';
  let activeService = 'all';
  let searchQuery = '';

  const filtersEl = document.getElementById('categoryFilters');
  const serviceFiltersEl = document.getElementById('serviceFilters');
  const searchInput = document.getElementById('searchInput');
  const resultsNote = document.getElementById('resultsNote');
  const gridEl = document.getElementById('workGrid');

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const groupsOf = (p) => {
    const d = (BY_PROJECT[p.id] && BY_PROJECT[p.id].delivered) || [];
    return Array.from(new Set(d.map((x) => x.group)));
  };
  const hasBrand = (p) => !!(BY_PROJECT[p.id] && BY_PROJECT[p.id].brand);

  function getFiltered() {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (activeService !== 'all' && !groupsOf(p).includes(activeService)) return false;
      if (!q) return true;
      return [p.title, p.client, p.type, p.category, p.summary, ...(p.techStack || [])].join(' ').toLowerCase().includes(q);
    });
  }

  /* ---------- Services and process (top of page) ---------- */
  function renderServices() {
    const el = document.getElementById('serviceGrid');
    if (!el) return;
    el.innerHTML = SERVICES.groups.map((g) => {
      const count = projects.filter((p) => groupsOf(p).includes(g.id)).length;
      return `<button type="button" class="service-card" data-service="${esc(g.id)}" aria-label="${esc(g.title)}: show ${count} projects">
        <span class="service-num">${esc(g.number)}</span>
        <span class="service-title">${esc(g.title)}</span>
        <span class="service-blurb">${esc(g.blurb)}</span>
        <ul class="service-items">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <span class="service-count">${count} projects →</span>
      </button>`;
    }).join('');
    el.querySelectorAll('.service-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeService = btn.dataset.service;
        syncFilters();
        renderGrid();
        document.getElementById('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    const proc = document.getElementById('processList');
    if (proc) {
      proc.innerHTML = SERVICES.process.map((s, i) => `<li class="process-step"><span class="process-num">${String(i + 1).padStart(2, '0')}</span><strong>${esc(s.title)}</strong><span>${esc(s.text)}</span></li>`).join('');
    }
    const lead = document.getElementById('workLead');
    if (lead) {
      const brandCount = projects.filter(hasBrand).length;
      lead.textContent = `${projects.length} client projects. ${brandCount} of them include a full brand identity (logo, colours, typography and guidelines) alongside the software. Open any project to see every service we delivered.`;
    }
  }

  /* ---------- Filters ---------- */
  function syncFilters() {
    filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.category === activeCategory));
    });
    serviceFiltersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.service === activeService));
    });
  }

  function renderFilters() {
    const svc = [['all', 'All services', projects.length]].concat(SERVICES.groups.map((g) => [g.id, GROUP_LABEL[g.id] || g.title, projects.filter((p) => groupsOf(p).includes(g.id)).length]));
    serviceFiltersEl.innerHTML = svc.map(([id, label, n]) => `<button type="button" class="filter-btn" data-service="${esc(id)}" aria-pressed="${id === activeService}">${esc(label)} (${n})</button>`).join('');
    serviceFiltersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => { activeService = btn.dataset.service; syncFilters(); renderGrid(); });
    });

    filtersEl.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
      return `<button type="button" class="filter-btn" data-category="${esc(cat)}" aria-pressed="${cat === activeCategory}">${esc(cat)} (${count})</button>`;
    }).join('');
    filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => { activeCategory = btn.dataset.category; syncFilters(); renderGrid(); });
    });
  }

  /* ---------- Project cards ---------- */
  function renderGrid() {
    const list = getFiltered();
    const bits = [];
    if (activeService !== 'all') bits.push(GROUP_LABEL[activeService] || activeService);
    if (activeCategory !== 'All') bits.push(activeCategory);
    resultsNote.textContent = `Showing ${list.length} of ${projects.length} projects${bits.length ? ' in ' + bits.join(' + ') : ''}`;

    if (list.length === 0) {
      gridEl.innerHTML = `<div class="empty-state"><p>No projects match these filters.</p></div>`;
      return;
    }

    gridEl.innerHTML = list.map((p) => {
      const cover = p.gallery[0];
      const hasLinks = p.links && p.links.length > 0;
      const badgeLabel = p.demoNote ? 'Live demo · sample data' : hasLinks ? 'Live website' : 'Private client project';
      const chips = groupsOf(p).map((g) => `<span class="svc-chip svc-${esc(g)}">${esc(GROUP_LABEL[g] || g)}</span>`).join('');
      const logo = hasBrand(p) ? `<span class="logo-tile" title="Brand identity designed for this project"><img src="assets/${esc(p.id)}/brand/logo.png" alt="${esc(BY_PROJECT[p.id].brand.name)} logo" width="64" height="64" loading="lazy" /></span>` : '';
      return `<a href="project.html?id=${encodeURIComponent(p.id)}" class="work-card">
        <div class="work-cover">
          <img src="${esc(cover.src)}" alt="${esc(cover.caption)}" width="1600" height="1000" loading="lazy" />
          ${logo}
        </div>
        <div class="work-body">
          <span class="work-meta">#${esc(p.number)} · ${esc(p.category)}</span>
          <h3 class="work-title">${esc(p.title)}</h3>
          <p class="work-desc">${esc(p.summary)}</p>
          <div class="svc-chips">${chips}</div>
          <div class="work-status">
            <span class="status-badge ${hasLinks ? 'is-live' : ''}">${esc(badgeLabel)}</span>
          </div>
        </div>
      </a>`;
    }).join('');
  }

  renderServices();
  renderFilters();
  renderGrid();
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });
  }
})();
