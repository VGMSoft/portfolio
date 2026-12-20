(() => {
  const S = window.SITE;
  const P = S.profile;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagsHTML = (tags = []) => `<div class="tags">${tags.map((t) => `<button class="tag" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  const dataTags = (tags = []) => esc(tags.join('|'));
  let activeTag = null;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero ---------- */
  $('#hero-name').textContent = P.name;
  $('#hero-tagline').textContent = P.tagline;
  (function typeRoles() {
    const el = $('#hero-typed');
    if (reduceMotion) { el.textContent = P.roles[0]; return; }
    let r = 0, i = 0, deleting = false;
    (function tick() {
      const word = P.roles[r];
      i += deleting ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 1800; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % P.roles.length; delay = 300; }
      setTimeout(tick, delay);
    })();
  })();

  /* ---------- Profil ---------- */
  $('#about').innerHTML = `
    ${S.about.map((p) => `<p>${esc(p)}</p>`).join('')}
    <div class="about-meta">
      <span class="status">${esc(P.availability)}</span>
      <span>📍 ${esc(P.location)}</span>
    </div>
    <div class="about-meta">
      <span><strong>Langues :</strong> ${S.languages.map((l) => `${esc(l.name)} <span class="mono">(${esc(l.level)})</span>`).join(' · ')}</span>
    </div>
    <div class="about-meta">
      <span><strong>En dehors du travail :</strong> ${S.interests.map(esc).join(' · ')}</span>
    </div>`;

  $('#stats').innerHTML = P.stats
    .map((s) => `<div class="stat"><span class="stat-value" data-value="${s.value}" data-suffix="${esc(s.suffix || '')}">0</span><span class="stat-label">${esc(s.label)}</span></div>`)
    .join('');

  function countUp(el) {
    const target = +el.dataset.value, suffix = el.dataset.suffix;
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const start = performance.now(), dur = 1400;
    (function step(now) {
      const k = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix;
      if (k < 1) requestAnimationFrame(step);
    })(start);
  }

  /* ---------- Parcours (CV interactif) ---------- */
  function renderTimeline(kind) {
    const items = S[kind];
    $('#timeline').innerHTML = items
      .map((e, i) => {
        const hasBody = e.summary || (e.sections && e.sections.length) || (e.tags && e.tags.length);
        return `
      <li class="tl-item${i === 0 && hasBody ? ' open' : ''}" data-tags="${dataTags(e.tags)}">
        <button class="tl-head" aria-expanded="${i === 0 && hasBody}" ${hasBody ? '' : 'disabled'}>
          <span class="tl-period">${esc(e.period)}</span>
          <span class="tl-title"><strong>${esc(e.role)}</strong><span>${esc(e.org)}</span></span>
          ${hasBody ? '<span class="tl-toggle" aria-hidden="true">+</span>' : ''}
        </button>
        ${hasBody ? `
        <div class="tl-body"><div><div class="tl-body-inner">
          ${e.summary ? `<p>${esc(e.summary)}</p>` : ''}
          ${(e.sections || []).map((s) => `<h4 class="mono tl-sub">${esc(s.title)}</h4><ul>${s.items.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>`).join('')}
          ${e.tags && e.tags.length ? tagsHTML(e.tags) : ''}
        </div></div></div>` : ''}
      </li>`;
      })
      .join('');
    applyFilter();
  }
  renderTimeline('experience');

  $('#timeline').addEventListener('click', (e) => {
    const head = e.target.closest('.tl-head');
    if (!head || e.target.closest('.tag')) return;
    const item = head.parentElement;
    item.classList.toggle('open');
    head.setAttribute('aria-expanded', item.classList.contains('open'));
  });

  $$('.tab').forEach((tab) =>
    tab.addEventListener('click', () => {
      $$('.tab').forEach((t) => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', t === tab); });
      renderTimeline(tab.dataset.tab);
    })
  );

  const cv = $('#cv-download');
  if (P.cvPdf) cv.href = P.cvPdf;
  else { cv.setAttribute('aria-disabled', 'true'); cv.title = 'PDF bientôt disponible'; cv.removeAttribute('href'); }

  /* ---------- Missions ---------- */
  $('#missions-intro').textContent = S.missionsIntro;
  $('#missions-grid').innerHTML = S.missions
    .map((m, i) => `
    <article class="card mission reveal" data-index="${i}" data-tags="${dataTags(m.tags)}" tabindex="0" role="button" aria-label="Voir le détail : ${esc(m.client)}">
      <div class="card-kicker"><span>${esc(m.period)}</span><span>#${String(i + 1).padStart(2, '0')}</span></div>
      <h3>${esc(m.client)}</h3>
      <div class="role">${esc(m.role)}</div>
      <p>${esc(m.summary)}</p>
      <span class="more">Voir le détail →</span>
      ${tagsHTML(m.tags)}
    </article>`)
    .join('');

  const dialog = $('#mission-dialog');
  function openMission(i) {
    const m = S.missions[i];
    $('#dialog-content').innerHTML = `
      <div class="card-kicker"><span>${esc(m.period)}</span></div>
      <h3>${esc(m.client)}</h3>
      <div class="role" style="color:var(--accent)">${esc(m.role)}</div>
      <h4>Contexte</h4><p>${esc(m.context)}</p>
      <h4>Réalisations</h4><ul>${m.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      <h4>Outils</h4>${tagsHTML(m.tags)}`;
    dialog.showModal();
  }
  $('#missions-grid').addEventListener('click', (e) => {
    if (e.target.closest('.tag')) return;
    const card = e.target.closest('.mission');
    if (card) openMission(+card.dataset.index);
  });
  $('#missions-grid').addEventListener('keydown', (e) => {
    const card = e.target.closest('.mission');
    if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openMission(+card.dataset.index); }
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
    const tag = e.target.closest('.tag');
    if (tag) { dialog.close(); setFilter(tag.dataset.tag); }
  });

  /* ---------- Portfolio ---------- */
  const cats = ['Tous', ...new Set(S.portfolio.map((p) => p.category))];
  $('#portfolio-filters').innerHTML = cats
    .map((c, i) => `<button class="filter${i === 0 ? ' active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`)
    .join('');
  $('#portfolio-grid').innerHTML = S.portfolio
    .map((p) => `
    <article class="card project reveal" data-cat="${esc(p.category)}" data-tags="${dataTags(p.tags)}">
      <div class="project-thumb${p.imageFit === 'contain' ? ' contain' : ''}" ${p.image ? `style="background-image:url('${esc(p.image)}')"` : ''}>${p.image ? '' : `&lt;${esc(p.category.toLowerCase())} /&gt;`}</div>
      <div class="card-kicker"><span>${esc(p.category)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      ${p.link || p.repo ? `<div class="project-links">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">Voir le projet ↗</a>` : ''}${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Code ↗</a>` : ''}</div>` : ''}
      ${tagsHTML(p.tags)}
    </article>`)
    .join('');
  $('#portfolio-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    $$('.filter').forEach((b) => b.classList.toggle('active', b === btn));
    $$('.project').forEach((p) => p.classList.toggle('hidden', btn.dataset.cat !== 'Tous' && p.dataset.cat !== btn.dataset.cat));
  });

  /* ---------- Compétences ---------- */
  const used = new Set([...S.experience, ...S.education, ...S.missions, ...S.portfolio].flatMap((x) => x.tags || []));
  $('#skills').innerHTML = S.skills
    .map((g) => `
    <div class="card skill-group reveal">
      <h3>${esc(g.category)}</h3>
      ${g.items
        .map((s) => `
        <button class="skill${used.has(s.name) ? '' : ' unused'}" data-tag="${esc(s.name)}" title="Niveau ${s.level}/5">
          <span>${esc(s.name)}</span>
          <span class="leds" aria-label="Niveau ${s.level} sur 5">${[1, 2, 3, 4, 5].map((n) => `<span class="led${n <= s.level ? ' on' : ''}" style="--i:${n}"></span>`).join('')}</span>
        </button>`)
        .join('')}
    </div>`)
    .join('');

  /* ---------- Filtre global par compétence ---------- */
  function applyFilter() {
    let counts = { missions: 0, parcours: 0, projets: 0 };
    $$('[data-tags]').forEach((el) => {
      const tags = el.dataset.tags ? el.dataset.tags.split('|') : [];
      const hit = activeTag && tags.includes(activeTag);
      el.classList.toggle('dim', !!activeTag && !hit);
      el.classList.toggle('match', !!hit);
      if (hit) {
        if (el.classList.contains('mission')) counts.missions++;
        else if (el.classList.contains('project')) counts.projets++;
        else counts.parcours++;
      }
    });
    $$('.tag, .skill').forEach((el) => el.classList.toggle('active', el.dataset.tag === activeTag));
    const chip = $('#filter-chip');
    chip.hidden = !activeTag;
    if (activeTag) {
      $('#filter-name').textContent = activeTag;
      const parts = [];
      if (counts.missions) parts.push(`${counts.missions} mission${counts.missions > 1 ? 's' : ''}`);
      if (counts.parcours) parts.push(`${counts.parcours} étape${counts.parcours > 1 ? 's' : ''} du parcours`);
      if (counts.projets) parts.push(`${counts.projets} projet${counts.projets > 1 ? 's' : ''}`);
      $('#filter-count').textContent = parts.length ? '· ' + parts.join(', ') : '· pas encore lié';
    }
  }
  function setFilter(tag) {
    activeTag = activeTag === tag ? null : tag;
    applyFilter();
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('.tag, .skill');
    if (t && !t.closest('dialog')) { e.stopPropagation(); setFilter(t.dataset.tag); }
  });
  $('#filter-clear').addEventListener('click', () => { activeTag = null; applyFilter(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && activeTag && !dialog.open) { activeTag = null; applyFilter(); } });

  /* ---------- Contact ---------- */
  const links = [
    `<a class="btn btn-primary" href="mailto:${esc(P.email)}">✉ ${esc(P.email)}</a>`,
    P.linkedin && `<a class="btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`,
    P.github && `<a class="btn" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub ↗</a>`,
  ].filter(Boolean);
  $('#contact-card').innerHTML = `
    <div><h3>Un projet, une question ?</h3><p>Écris-moi, je réponds rapidement.</p></div>
    <div class="contact-links">${links.join('')}</div>`;

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Navigation ---------- */
  const toggle = $('.nav-toggle'), nav = $('#nav-links');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', (e) => { if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); } });

  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) $$('nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  $$('main section').forEach((s) => spy.observe(s));

  const reveal = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('.stat-value', en.target).forEach(countUp);
      reveal.unobserve(en.target);
    }),
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el) => reveal.observe(el));
})();
