(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const params = new URLSearchParams(window.location.search);
  const idx = projects.findIndex((p) => p.id === params.get('id'));
  const currentIdx = idx >= 0 ? idx : 0;
  const project = projects[currentIdx];
  const root = document.getElementById('caseStudy');

  let lastTrigger = null;
  let lbIndex = 0;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function setMeta(p) {
    document.title = `${p.title} — Dhaval Dabhoya`;
    const setTag = (selector, attr, val) => {
      const el = document.querySelector(selector);
      if (el && val) el.setAttribute(attr, val);
    };
    setTag('meta[name="description"]', 'content', p.summary);
    setTag('meta[property="og:title"]', 'content', p.title);
    setTag('meta[property="og:description"]', 'content', p.summary);
    if (p.gallery && p.gallery[0]) setTag('meta[property="og:image"]', 'content', p.gallery[0].src);
  }

  const SVC = window.PORTFOLIO_PROJECT_SERVICES || {};
  const GROUPS = (window.PORTFOLIO_SERVICES && window.PORTFOLIO_SERVICES.groups) || [];
  const GROUP_LABEL = { software: 'Software & Apps', business: 'Business & Commerce', uiux: 'UI/UX', brand: 'Brand identity' };

  function renderChips(p) {
    const d = (SVC[p.id] && SVC[p.id].delivered) || [];
    const groups = Array.from(new Set(d.map((x) => x.group)));
    if (!groups.length) return '';
    return `<div class="svc-chips hero-chips" aria-label="Services delivered">${groups.map((g) => `<span class="svc-chip svc-${esc(g)}">${esc(GROUP_LABEL[g] || g)}</span>`).join('')}</div>`;
  }

  function renderDelivered(p) {
    const d = (SVC[p.id] && SVC[p.id].delivered) || [];
    if (!d.length) return '';
    const cards = d.map((x) => {
      const g = GROUPS.find((q) => q.id === x.group) || {};
      return `<li class="deliver-card svc-${esc(x.group)}">
        <span class="deliver-kind">${esc(g.number || '')} · ${esc(GROUP_LABEL[x.group] || x.group)}</span>
        <strong>${esc(x.name)}</strong>
        <span>${esc(x.text)}</span>
      </li>`;
    }).join('');
    return `<section class="case-section" aria-labelledby="deliveredHeading">
      <h2 id="deliveredHeading" class="section-label">What we delivered</h2>
      <p class="section-intro detail-col">From planning to launch, this project covered ${d.length} services under one roof.</p>
      <ul class="deliver-grid">${cards}</ul>
    </section>`;
  }

  function renderBrand(p) {
    const b = SVC[p.id] && SVC[p.id].brand;
    if (!b) return '';
    const base = `assets/${p.id}/brand/`;
    const img = (file, label, cls) => `<button type="button" class="brand-shot ${cls || ''}" data-src="${base}${file}" data-caption="${esc(b.name + ' ' + label)}" aria-label="Enlarge ${esc(label)}"><img src="${base}${file}" alt="${esc(b.name + ' ' + label)}" loading="lazy" /></button>`;
    return `<section class="case-section" aria-labelledby="brandHeading">
      <h2 id="brandHeading" class="section-label">Brand identity</h2>
      <p class="section-intro detail-col">${esc(b.intro)}</p>
      <div class="brand-board">
        <div class="brand-main">
          <span class="brand-cap">Logo</span>
          ${img('logo.png', 'logo', 'is-logo')}
        </div>
        <div class="brand-side">
          <span class="brand-cap">Logo concept</span>
          ${img('concept.png', 'logo concept board', 'is-wide')}
          <ul class="concept-list">${(b.concept || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="brand-row">
        <div>
          <span class="brand-cap">Colour palette</span>
          <div class="swatch-grid">${(b.palette || []).map((c) => `<div class="swatch"><span class="swatch-dot" style="background:${esc(c[1])}"></span><strong>${esc(c[0])}</strong><code>${esc(c[1])}</code><span>${esc(c[2])}</span></div>`).join('')}</div>
        </div>
      </div>
      <div class="brand-row two">
        <div>
          <span class="brand-cap">Typography</span>
          ${img('typography.png', 'typography sheet', 'is-wide')}
          <p class="brand-note">${esc(b.font || '')}</p>
        </div>
        <div>
          <span class="brand-cap">Colour sheet</span>
          ${img('colours.png', 'colour sheet', 'is-wide')}
          <p class="brand-note">Full guidelines include logo variations, safe area, colour use and typography.</p>
        </div>
      </div>
    </section>`;
  }

  function renderLinkBar(p) {
    if (!p.links || p.links.length === 0) {
      return '<div class="link-bar"><span class="status-badge">Private client project</span></div>';
    }
    const buttons = p.links.map((link, i) => {
      const label = i === 0 && p.demoNote ? 'Open live demo ↗' : `${link.label} ↗`;
      return `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" class="btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}">${esc(label)}</a>`;
    }).join('');
    const note = p.demoNote ? `<p class="demo-note">Live demo · sample data — ${esc(p.demoNote)}</p>` : '';
    return `<div class="link-bar"><div class="btn-row">${buttons}</div>${note}</div>`;
  }

  function renderPairs(p) {
    const issues = p.issuePoints || [];
    const solutions = p.solutionPoints || [];
    const count = Math.max(issues.length, solutions.length);
    const rows = [];
    for (let i = 0; i < count; i++) {
      rows.push(`<div class="pair-row">
        <div><span class="pair-label">Problem</span><p>${esc(issues[i] || 'Operational bottleneck addressed in this workflow.')}</p></div>
        <div><span class="pair-label is-accent">What I built</span><p>${esc(solutions[i] || p.solutionSummary)}</p></div>
      </div>`);
    }
    return rows.join('');
  }

  function showLightboxAt(index) {
    const gallery = project.gallery || [];
    if (!gallery.length) return;
    lbIndex = (index + gallery.length) % gallery.length;
    const item = gallery[lbIndex];
    const lbImg = document.getElementById('lightboxImg');
    const lbCap = document.getElementById('lightboxCaption');
    if (lbImg) { lbImg.src = item.src; lbImg.alt = item.caption; }
    if (lbCap) lbCap.textContent = `${lbIndex + 1} / ${gallery.length} — ${item.caption}`;
  }

  function openLightbox(src, caption, trigger, indexHint) {
    const lb = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightboxClose');
    if (!lb) return;
    lastTrigger = trigger || document.activeElement;
    const gallery = project.gallery || [];
    const found = typeof indexHint === 'number' ? indexHint : gallery.findIndex((g) => g.src === src);
    if (found >= 0) {
      showLightboxAt(found);
    } else {
      document.getElementById('lightboxImg').src = src;
      document.getElementById('lightboxImg').alt = caption;
      document.getElementById('lightboxCaption').textContent = caption;
    }
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  if (!project) {
    root.innerHTML = '<div class="empty-state"><p>Project not found. <a href="index.html#work">Return to all work</a>.</p></div>';
    return;
  }

  setMeta(project);

  const prev = projects[(currentIdx - 1 + projects.length) % projects.length];
  const next = projects[(currentIdx + 1) % projects.length];
  const gallery = project.gallery || [];
  const heroCover = gallery[0];
  const industry = project.industry || project.category;
  const businessText = project.businessContext || `${project.client} operates in ${industry} (${project.type}). ${project.summary}`;

  const featuresHtml = project.mainFeatures && project.mainFeatures.length
    ? project.mainFeatures.map((f, i) => `
        <div class="screen-row ${i % 2 === 1 ? 'is-flipped' : ''}">
          <div class="screen-frame">
            <div class="frame-bar" aria-hidden="true"><span></span><span></span><span></span></div>
            <button type="button" class="frame-trigger" data-src="${esc(f.src)}" data-caption="${esc(f.caption)}" aria-label="Enlarge ${esc(f.title)} screenshot">
              <img src="${esc(f.src)}" alt="${esc(f.caption)}" width="1600" height="1000" loading="lazy" />
            </button>
          </div>
          <div>
            <h3 class="feature-title">${esc(f.title)}</h3>
            <p class="screen-caption">${esc(f.description)}</p>
          </div>
        </div>`).join('')
    : gallery.map((item, i) => `
        <div class="screen-row ${i % 2 === 1 ? 'is-flipped' : ''}">
          <div class="screen-frame">
            <div class="frame-bar" aria-hidden="true"><span></span><span></span><span></span></div>
            <button type="button" class="frame-trigger" data-src="${esc(item.src)}" data-caption="${esc(item.caption)}" data-index="${i}" aria-label="Enlarge screen ${i + 1} of ${gallery.length}">
              <img src="${esc(item.src)}" alt="${esc(item.caption)}" width="1600" height="1000" loading="lazy" />
            </button>
          </div>
          <div>
            <p class="screen-count">Screen ${i + 1} of ${gallery.length}</p>
            <p class="screen-caption">${esc(item.caption)}</p>
          </div>
        </div>`).join('');

  root.innerHTML = `
    <header class="case-hero" aria-label="Project overview">
      <div>
        <h1>${esc(project.title)}</h1>
        <p class="lead-summary">${esc(project.summary)}</p>
        ${renderChips(project)}

        <div class="client-facts">
          <div class="client-fact-grid">
            <div><span class="fact-label">Client</span><span class="fact-value">${esc(project.client)}</span></div>
            <div><span class="fact-label">Industry</span><span class="fact-value">${esc(industry)}</span></div>
          </div>
          <div><span class="fact-label">Work &amp; system</span><span class="fact-value">${esc(project.type)}</span></div>
          <div><span class="fact-label">About the client's work</span><p class="fact-value">${esc(businessText)}</p></div>
        </div>
      </div>

      <div>
        ${heroCover ? `
          <div class="screen-frame">
            <div class="frame-bar" aria-hidden="true"><span></span><span></span><span></span></div>
            <button type="button" class="frame-trigger" data-src="${esc(heroCover.src)}" data-caption="${esc(heroCover.caption)}" data-index="0" aria-label="Enlarge main screenshot">
              <img src="${esc(heroCover.src)}" alt="${esc(heroCover.caption)}" width="1600" height="1000" />
            </button>
          </div>
          <p class="hero-preview-note">Click screenshot to enlarge</p>` : ''}
        ${renderLinkBar(project)}
      </div>
    </header>

    ${renderDelivered(project)}
    ${renderBrand(project)}

    <section class="case-section detail-col" aria-labelledby="problemHeading">
      <h2 id="problemHeading" class="section-label">The problem they faced</h2>
      <p>${esc(project.issueSummary)}</p>
      <ul class="issue-list">
        ${(project.issuePoints || []).map((pt) => `
          <li class="issue-item">
            <svg class="issue-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 8v4M12 16h.01"></path>
            </svg>
            <span>${esc(pt)}</span>
          </li>`).join('')}
      </ul>
    </section>

    <section class="case-section" aria-labelledby="featuresHeading">
      <h2 id="featuresHeading" class="section-label">${project.mainFeatures ? 'Main features &amp; live screens' : 'Screens, one by one'}</h2>
      <div class="screens-stack">${featuresHtml}</div>
    </section>

    <section class="case-section detail-col" aria-labelledby="solutionHeading">
      <h2 id="solutionHeading" class="section-label">How it solved the problem</h2>
      <div class="pair-list">${renderPairs(project)}</div>
      <p class="closing-summary">${esc(project.solutionSummary)}</p>
    </section>

    ${project.impact && project.impact.length ? `
      <section class="case-section detail-col" aria-labelledby="resultsHeading">
        <h2 id="resultsHeading" class="section-label">Results</h2>
        <div class="results-grid">
          ${project.impact.map((m) => `
            <div class="result-tile">
              <span class="result-value">${esc(m.value)}</span>
              <span class="result-label">${esc(m.label)}</span>
            </div>`).join('')}
        </div>
      </section>` : ''}

    <section class="case-section detail-col" aria-labelledby="builtHeading">
      <h2 id="builtHeading" class="section-label">Built with</h2>
      <div class="chip-row">
        ${(project.techStack || []).map((t) => `<span class="tech-chip">${esc(t)}</span>`).join('')}
      </div>
    </section>

    ${gallery.length > 1 ? `
      <section class="case-section" aria-labelledby="galleryHeading">
        <h2 id="galleryHeading" class="section-label">All important section screenshots</h2>
        <div class="section-gallery-grid">
          ${gallery.map((item, i) => `
            <button type="button" class="gallery-card" data-src="${esc(item.src)}" data-caption="${esc(item.caption)}" data-index="${i}">
              <div class="gallery-card-media">
                <img src="${esc(item.src)}" alt="${esc(item.caption)}" width="640" height="400" loading="lazy" />
              </div>
              <div class="gallery-card-body">
                <span class="gallery-card-step">Screen ${i + 1} of ${gallery.length}</span>
                <span class="gallery-card-cap">${esc(item.caption)}</span>
              </div>
            </button>`).join('')}
        </div>
      </section>` : ''}

    <section class="case-section detail-col" aria-label="Next steps">
      ${renderLinkBar(project)}
      <nav class="pager-grid" aria-label="Previous and next projects">
        <a href="project.html?id=${encodeURIComponent(prev.id)}" class="pager-card">
          <span class="pager-dir">← Previous project</span>
          <strong>${esc(prev.title)}</strong>
        </a>
        <a href="project.html?id=${encodeURIComponent(next.id)}" class="pager-card is-next">
          <span class="pager-dir">Next project →</span>
          <strong>${esc(next.title)}</strong>
        </a>
      </nav>
    </section>
  `;

  root.querySelectorAll('.frame-trigger, .gallery-card, .brand-shot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idxAttr = btn.dataset.index !== undefined ? Number(btn.dataset.index) : undefined;
      openLightbox(btn.dataset.src, btn.dataset.caption, btn, idxAttr);
    });
  });

  const lb = document.getElementById('lightbox');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxAt(lbIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxAt(lbIndex + 1));
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    else if (lb && !lb.hidden && e.key === 'ArrowLeft') showLightboxAt(lbIndex - 1);
    else if (lb && !lb.hidden && e.key === 'ArrowRight') showLightboxAt(lbIndex + 1);
  });
})();
