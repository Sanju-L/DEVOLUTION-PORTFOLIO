/* ==========================================================================
   DEVOLUTION — Portfolio gallery, filtering and project detail view
   ========================================================================== */
(() => {
  'use strict';

  const CATEGORIES = window.DEVOLUTION_CATEGORIES;
  const PROJECTS = window.DEVOLUTION_PROJECTS;

  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const PLAY = '<span class="play-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>';

  const cardHTML = (p, delay = 0) => `
    <a class="project-card reveal" href="project.html?id=${p.id}" data-category="${p.category}" style="transition-delay:${delay}ms" aria-label="View project: ${p.title}">
      <div class="media tone-${p.tone}">
        ${p.video ? `<video class="project-preview-video" src="${p.video}" poster="${p.image}" muted loop playsinline preload="none" aria-label="${p.title} video preview"></video>` : ''}
        <img src="${p.image}" alt="${p.title} — preview" loading="lazy" width="800" height="600">
        ${p.category === 'video-editing' ? PLAY : ''}
        <span class="view-pill">View Project ${ARROW}</span>
      </div>
      <div class="info">
        <span class="cat">${CATEGORIES[p.category]}</span>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <span class="more">View Project ${ARROW}</span>
      </div>
    </a>`;

  const enableVideoPreviews = (root) => {
    root.querySelectorAll('.project-preview-video').forEach((video) => {
      const card = video.closest('.project-card');
      if (!card) return;
      card.addEventListener('pointerenter', () => {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          video.play().then(() => card.classList.add('is-previewing')).catch(() => {});
        }
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-previewing');
        video.pause();
        video.currentTime = 0;
      });
    });
  };

  /* ---------------- Home: featured previews ---------------- */
  const featured = document.getElementById('featuredProjects');
  if (featured) {
    const ids = ['video-editing-01', 'website-development-01', 'posters-thumbnails-02', 'ui-ux-design-02'];
    featured.innerHTML = ids.map((id, i) => cardHTML(PROJECTS.find((p) => p.id === id), i * 120)).join('');
    enableVideoPreviews(featured);
    if (window.observeReveals) window.observeReveals(featured);
  }

  /* ---------------- Work: gallery + filtering ---------------- */
  const grid = document.getElementById('workGrid');
  if (grid) {
    const filterBtns = [...document.querySelectorAll('.filter-btn')];
    const count = document.getElementById('resultCount');
    const empty = document.getElementById('emptyState');

    grid.innerHTML = PROJECTS.map((p, i) => cardHTML(p, (i % 2) * 100)).join('');
    enableVideoPreviews(grid);
    if (window.observeReveals) window.observeReveals(grid);
    const cards = [...grid.children];
    let timer = null;

    const layout = () => {
      let n = 0;
      cards.filter((c) => !c.hidden).forEach((c, i) => { c.classList.toggle('is-offset', i % 2 === 1); n++; });
      count.textContent = `Showing ${n} ${n === 1 ? 'project' : 'projects'}`;
      empty.hidden = n !== 0;
    };

    const applyFilter = (cat, animate = true) => {
      filterBtns.forEach((b) => {
        const on = b.dataset.filter === cat;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      clearTimeout(timer);
      const run = () => {
        cards.forEach((c) => { c.hidden = !(cat === 'all' || c.dataset.category === cat); });
        layout();
        requestAnimationFrame(() => requestAnimationFrame(() => {
          cards.forEach((c, i) => { c.style.transitionDelay = ''; c.classList.remove('is-fading'); });
        }));
      };
      if (animate) {
        cards.forEach((c) => c.classList.add('is-fading'));
        timer = setTimeout(run, 300);
      } else { run(); }
    };

    filterBtns.forEach((b) => b.addEventListener('click', () => {
      const cat = b.dataset.filter;
      applyFilter(cat);
      const url = new URL(window.location.href);
      if (cat === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', cat);
      history.replaceState(null, '', url);
    }));

    const initial = new URLSearchParams(location.search).get('category');
    applyFilter(initial && CATEGORIES[initial] ? initial : 'all', false);
  }

  /* ---------------- Project detail page ---------------- */
  const detail = document.getElementById('projectDetail');
  if (detail) {
    const id = new URLSearchParams(location.search).get('id');
    const index = PROJECTS.findIndex((p) => p.id === id);

    if (index === -1) {
      detail.innerHTML = `
        <div class="container not-found">
          <p class="eyebrow">Project not found</p>
          <h1 class="h1" style="margin:1.4rem 0 2rem">We couldn't find that project.</h1>
          <a class="btn btn-dark" href="work.html">Back to all work ${ARROW}</a>
        </div>`;
    } else {
      const p = PROJECTS[index];
      const next = PROJECTS[(index + 1) % PROJECTS.length];
      document.title = `${p.title} — DEVOLUTION`;

      const cover = p.video
        ? `<video src="${p.video}" poster="${p.image}" controls playsinline preload="metadata"></video>`
        : `<img src="${p.image}" alt="${p.title} — cover image" width="1600" height="900">`;
      const coverClass = p.portrait ? ' cover-portrait' : '';
      const coverSection = p.detailCover === false ? '' : `
        <section class="container reveal">
          <div class="cover${coverClass} tone-${p.tone}">${cover}</div>
        </section>`;
      const highlights = p.highlights && p.highlights.length
        ? `<div class="detail-row reveal"><h2>Displayed highlights</h2><ul class="check-list" style="max-width:40em">${p.highlights.map((item) => `<li>${item}</li>`).join('')}</ul></div>`
        : '';
      const brief = p.brief ? `<div class="detail-row reveal"><h2>Client brief</h2><p>${p.brief}</p></div>` : '';
      const galleryItems = p.gallery && p.gallery.length
        ? p.gallery.map((item, i) =>
          `<figure class="tone-${item.tone}"><img src="${item.src}" alt="${item.caption || `${p.title} — gallery image ${i + 1}`}" loading="lazy" width="800" height="600"><figcaption>${item.caption || `Gallery image 0${i + 1}`}</figcaption></figure>`).join('')
        : '';
      const galleryClass = p.galleryLayout === 'portrait' ? ' gallery-portrait' : '';
      const gallery = galleryItems
        ? `<div class="detail-row reveal"><h2>Project gallery</h2></div><div class="gallery${galleryClass} reveal">${galleryItems}</div>`
        : '';

      detail.innerHTML = `
        <section class="page-hero">
          <div class="container">
            <nav class="crumbs" aria-label="Breadcrumb">
              <a href="work.html">Work</a><span aria-hidden="true">/</span>
              <a href="work.html?category=${p.category}">${CATEGORIES[p.category]}</a>
            </nav>
            <p class="eyebrow">${CATEGORIES[p.category]}</p>
            <h1 class="h1" style="margin-top:1.4rem">${p.title}</h1>
            <dl class="meta-row">
              <div><dt>Category</dt><dd>${CATEGORIES[p.category]}</dd></div>
              <div><dt>Client</dt><dd>${p.client}</dd></div>
              ${p.year && p.year !== 'Not shown' ? `<div><dt>Year</dt><dd>${p.year}</dd></div>` : ''}
            </dl>
          </div>
        </section>

        ${coverSection}

        <section class="section-tight">
          <div class="container">
            <div class="detail-row reveal"><h2>Project overview</h2><p>${p.overview}</p></div>
            ${brief}
            ${highlights}
            <div class="detail-row reveal"><h2>Final output</h2><p>${p.output}</p></div>
            ${gallery}
          </div>
        </section>

        <section class="section-tight" style="padding-top:0">
          <div class="container reveal">
            ${PROJECTS.length > 1 ? `<a class="next-project" href="project.html?id=${next.id}">
              <span class="eyebrow">Next project</span>
              <h2>${next.title}</h2>
              <svg class="arrow-big" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>` : ''}
            <p style="margin-top:1.6rem"><a class="link-arrow" href="work.html">Back to all work ${ARROW}</a></p>
          </div>
        </section>`;
      if (window.observeReveals) window.observeReveals(detail);
    }
  }
})();
