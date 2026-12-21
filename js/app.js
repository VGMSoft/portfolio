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
  const ICONS = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>',
  };
  const social = (url, icon, label) =>
    url && `<a class="btn btn-social" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${label}">${ICONS[icon]}<span>${label}</span></a>`;
  const links = [
    `<a class="btn btn-primary btn-social" href="mailto:${esc(P.email)}">${ICONS.mail}<span>${esc(P.email)}</span></a>`,
    social(P.linkedin, 'linkedin', 'LinkedIn'),
    social(P.github, 'github', 'GitHub'),
    social(P.google, 'google', 'Google'),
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
