'use strict';

(function () {
  const D = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);

  // Safe storage wrapper (works in private mode / file://)
  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (_) { return null; }
    },
    set(key, val) {
      try { window.localStorage.setItem(key, val); } catch (_) {}
    }
  };

  // Initial state
  let lang = storage.get('ae_lang') === 'en' ? 'en' : 'es';
  let cat = 'all';
  let eventModality = 'all';
  let answers = {};
  let mapView = 'americas';
  let mapSelected = 'puebla';

  const savedTheme = storage.get('ae_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  const tr = (es, en) => (lang === 'es' ? es : en);
  const t = (obj) => (obj && typeof obj === 'object' ? obj[lang] : obj);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const cats = {
    all: ['Todo', 'All'],
    ai: ['IA aplicada', 'Applied AI'],
    learning: ['Diseño de aprendizaje', 'Learning design'],
    build: ['Desarrollo', 'Development'],
    community: ['Formación y comunidad', 'Training & community'],
    strategy: ['Estrategia e investigación', 'Strategy & research']
  };

  const statuses = {
    done: ['Realizado', 'Completed'],
    progress: ['En desarrollo', 'In progress'],
    proposal: ['Propuesta', 'Proposal'],
    review: ['Por confirmar', 'To confirm']
  };

  const credTypes = {
    review: ['Documentación por confirmar', 'Documentation to confirm'],
    confirmed: ['Certificación de inglés', 'English language certification'],
    role: ['Rol comunitario', 'Community role'],
    course: ['Curso / constancia', 'Course / completion record'],
    credential: ['Credencial histórica', 'Historical credential']
  };

  const eventModalities = {
    all: ['Todas', 'All'],
    physical: ['Presencial', 'In person'],
    virtual: ['Virtual', 'Virtual'],
    reported: ['Reportado / sede anunciada', 'Reported / announced venue']
  };

  const taglist = (items) =>
    `<div class="tags">${items.map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</div>`;

  // ---------- Theme ----------
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = theme === 'dark' ? '#101b19' : '#f6f5f0';
    const btn = $('theme');
    if (btn) {
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
      btn.setAttribute('aria-label', theme === 'dark'
        ? tr('Cambiar a tema claro', 'Switch to light theme')
        : tr('Cambiar a tema oscuro', 'Switch to dark theme'));
      btn.textContent = theme === 'dark' ? '☀' : '◐';
    }
    storage.set('ae_theme', theme);
  }

  // ---------- Projects ----------
  function renderProjects() {
    const searchEl = $('search');
    const yearEl = $('year');
    const statusEl = $('status-filter');
    const clearBtn = $('clear-search');
    const q = norm(searchEl.value.trim());
    const year = yearEl.value;
    const st = statusEl ? statusEl.value : 'all';

    if (clearBtn) clearBtn.classList.toggle('visible', searchEl.value.length > 0);

    const baseFiltered = D.projects.map((p, i) => ({ p, i })).filter(({ p }) => {
      const matchYear = year === 'all' || p.period.includes(year);
      const matchStatus = st === 'all' || p.status === st;
      const haystack = norm([p.title.es, p.title.en, p.org, p.desc.es, p.desc.en, p.tech.join(' ')].join(' '));
      return matchYear && matchStatus && haystack.includes(q);
    });

    const filtered = baseFiltered.filter(({ p }) => cat === 'all' || p.cat === cat);

    $('filters').innerHTML = Object.entries(cats).map(([k, v]) => {
      const count = k === 'all'
        ? baseFiltered.length
        : baseFiltered.filter(({ p }) => p.cat === k).length;
      return `<button type="button" class="filter" data-category="${k}" aria-pressed="${cat === k}">${esc(tr(...v))} <span class="filter-count">${count}</span></button>`;
    }).join('');

    $('result-count').textContent = tr(
      `${filtered.length} de ${D.projects.length} iniciativas`,
      `${filtered.length} of ${D.projects.length} initiatives`
    );

    const hasActiveFilter = cat !== 'all' || year !== 'all' || st !== 'all' || q.length > 0;
    const resetBtn = $('reset-projects');
    if (resetBtn) resetBtn.hidden = !hasActiveFilter;

    $('projects').innerHTML = filtered.length
      ? filtered.map(({ p, i }) => `
          <article class="project">
            <div class="project-head">
              <span class="index">${String(i + 1).padStart(2, '0')} / ${esc(p.period)}</span>
              <span class="status ${esc(p.status)}">${esc(tr(...statuses[p.status]))}</span>
            </div>
            <h3>${esc(t(p.title))}</h3>
            <p class="org">${esc(p.org)}</p>
            <p>${esc(t(p.desc))}</p>
            ${taglist(p.tech)}
            ${p.link ? `<a class="outlink" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${tr('Referencia pública ↗', 'Public reference ↗')}</a>` : ''}
          </article>`).join('')
      : `<div class="empty-state"><p>${tr('No hay iniciativas que coincidan con los filtros actuales.', 'No initiatives match the current filters.')}</p></div>`;
  }

  // ---------- Events ----------
  function classifyEvent(e) {
    const p = norm(e.place);
    const r = norm(e.role.es + ' ' + e.role.en);
    if (p.includes('virtual')) return 'virtual';
    if (p.includes('sede anunciada') || r.includes('reportad')) return 'reported';
    return 'physical';
  }

  const placeLabel = (p) => (lang === 'es'
    ? p
    : p.replace('México', 'Mexico')
       .replace('Brasil', 'Brazil')
       .replace('sede anunciada', 'announced venue')
       .replace('Virtual', 'Virtual')
       .replace('virtual', 'virtual'));

  function renderEvents() {
    const all = [...D.events].reverse();
    const list = eventModality === 'all'
      ? all
      : all.filter((e) => classifyEvent(e) === eventModality);

    const filtersEl = $('event-filters');
    if (filtersEl) {
      filtersEl.innerHTML = Object.entries(eventModalities).map(([k, v]) => {
        const count = k === 'all' ? all.length : all.filter((e) => classifyEvent(e) === k).length;
        return `<button type="button" class="filter" data-modality="${k}" aria-pressed="${eventModality === k}">${esc(tr(...v))} <span class="filter-count">${count}</span></button>`;
      }).join('');
    }

    const countEl = $('event-count');
    if (countEl) {
      countEl.textContent = tr(
        `${list.length} de ${all.length} registros`,
        `${list.length} of ${all.length} records`
      );
    }

    $('events').innerHTML = list.map((e) => `
      <article class="event">
        <span class="period">${esc(t(e.period))}</span>
        <div>
          <h3>${esc(t(e.title))}</h3>
          <p>${esc(t(e.role))}</p>
        </div>
        <p class="event-place">${esc(placeLabel(e.place))}</p>
      </article>`).join('');
  }

  // ---------- Demo 01: Prompt Calibration Builder ----------
  const steps = [
    ['Observé', 'I observed', 'Describe el problema concreto.', 'Describe the specific problem.'],
    ['Esperaba', 'I expected', 'Describe el resultado deseado.', 'Describe the desired result.'],
    ['Modifica', 'Modify', 'Especifica el cambio.', 'Specify the change.'],
    ['Conserva', 'Preserve', 'Indica lo que no debe cambiar.', 'Identify what should stay the same.']
  ];

  const exampleVals = {
    es: [
      'La tabla de proyectos se desborda horizontalmente en pantallas de 360 px.',
      'Que las tarjetas se apilen en una sola columna sin barra de desplazamiento horizontal.',
      'Ajusta el contenedor a grid de 1 columna por debajo de 600 px y asegura min-width: 0.',
      'Mantén la paleta verde profundo/lima, la tipografía y los botones de filtro actuales.'
    ],
    en: [
      'The project grid overflows horizontally on 360px mobile screens.',
      'Cards should stack in a single column with zero horizontal scrolling.',
      'Switch the grid to 1 column below 600px and set min-width: 0 on grid children.',
      'Keep the deep green/lime palette, typography and current filter pills unchanged.'
    ]
  };

  let promptVals = ['', '', '', ''];

  function renderPrompt() {
    $('prompt-fields').innerHTML = steps.map((s, i) => `
      <label class="field">
        <span>${i + 1}. ${esc(tr(s[0], s[1]))}</span>
        <textarea data-step="${i}" rows="2" placeholder="${esc(tr(s[2], s[3]))}">${esc(promptVals[i])}</textarea>
      </label>`).join('');
    updatePrompt();
  }

  function updatePrompt() {
    $('prompt-output').textContent = steps
      .map((s, i) => `${tr(s[0], s[1])}: ${promptVals[i].trim() || '…'}`)
      .join('\n');
  }

  // ---------- Demo 02: Interactive Assessment ----------
  const questions = [
    {
      q: [
        'Una IA genera una referencia académica. ¿Qué haces antes de citarla?',
        'An AI generates an academic reference. What do you do before citing it?'
      ],
      opts: [
        ['Verifico la fuente original.', 'Verify the original source.'],
        ['La cito sin revisarla.', 'Cite it without checking.'],
        ['Pido otra respuesta y elijo la más convincente.', 'Ask again and choose the most convincing answer.']
      ],
      correct: 0,
      why: [
        'Verificar la fuente permite detectar referencias inventadas y errores.',
        'Checking the source helps detect invented references and errors.'
      ]
    },
    {
      q: [
        '¿Cuál es un buen uso de IA en una actividad creativa?',
        'What is a good use of AI in a creative activity?'
      ],
      opts: [
        ['Entregar lo que genere sin cambios.', 'Submit the generated output unchanged.'],
        ['Usarla para explorar ideas y revisar mi propio trabajo.', 'Use it to explore ideas and revise my own work.'],
        ['Compartir datos personales de compañeros.', 'Share classmates’ personal data.']
      ],
      correct: 1,
      why: [
        'La IA debe apoyar tu criterio y autoría, no reemplazarlos.',
        'AI should support your judgment and authorship, not replace them.'
      ]
    },
    {
      q: [
        'Una aplicación funciona parcialmente. ¿Qué instrucción es más útil?',
        'An application partly works. Which instruction is most useful?'
      ],
      opts: [
        ['Hazlo mejor.', 'Make it better.'],
        ['Reescribe todo.', 'Rewrite everything.'],
        ['Describe el error, el resultado esperado, el cambio y lo que se conserva.', 'Describe the error, expected outcome, change and what to preserve.']
      ],
      correct: 2,
      why: [
        'Una instrucción específica permite iterar sin perder lo que funciona.',
        'A specific instruction enables iteration without losing what works.'
      ]
    }
  ];

  function renderQuiz() {
    const answeredCount = Object.keys(answers).length;
    const score = Object.entries(answers).filter(([i, a]) => questions[i].correct === a).length;
    const pct = Math.round((answeredCount / questions.length) * 100);

    $('quiz').innerHTML = `
      <div class="quiz-header">
        <p class="minor" role="status">${tr('Aciertos', 'Correct')}: <strong>${score}/${questions.length}</strong></p>
        <p class="minor">${tr('Respondidas', 'Answered')}: ${answeredCount}/${questions.length}</p>
      </div>
      <div class="quiz-bar" aria-hidden="true"><div class="quiz-bar-fill" style="width:${pct}%"></div></div>
      ${questions.map((q, i) => {
        const chosen = answers[i];
        const isCorrect = chosen === q.correct;
        return `
          <div class="question">
            <p class="q-text">${i + 1}. ${esc(tr(...q.q))}</p>
            ${q.opts.map((o, j) => `
              <button type="button" class="option ${chosen === j ? 'selected' : ''}" data-q="${i}" data-a="${j}" aria-pressed="${chosen === j}">
                ${esc(tr(...o))}
              </button>`).join('')}
            ${chosen !== undefined ? `
              <p class="feedback ${isCorrect ? 'ok' : 'warn'}">
                <strong>${isCorrect ? tr('✓ Correcto. ', '✓ Correct. ') : tr('✕ Revisa tu respuesta. ', '✕ Review your answer. ')}</strong>${esc(tr(...q.why))}
              </p>` : ''}
          </div>`;
      }).join('')}`;
  }

  // ---------- Interactive Geographic Atlas ----------
  const mapType = {
    base: ['Base profesional', 'Professional base'],
    physical: ['Participación presencial', 'In-person participation'],
    virtual: ['Colaboración virtual', 'Virtual collaboration'],
    reported: ['Sede anunciada / reportada', 'Announced / reported venue']
  };

  const markerText = {
    puebla: ['Puebla', 'Puebla'],
    toluca: ['Toluca', 'Toluca'],
    cdmx: ['Ciudad de México', 'Mexico City'],
    saopaulo: ['São Paulo', 'São Paulo'],
    santodomingo: ['Santo Domingo', 'Santo Domingo'],
    ontario: ['Ontario', 'Ontario']
  };

  function renderMap() {
    const v = window.MAP_VIEWS[mapView];
    const list = v.ids.map((id) => D.locations.find((l) => l.id === id)).filter(Boolean);
    if (!v.ids.includes(mapSelected)) mapSelected = list[0].id;

    const pos = (l) => [
      ((l.lon - v.bounds[0]) / (v.bounds[2] - v.bounds[0])) * v.width,
      ((v.bounds[3] - l.lat) / (v.bounds[3] - v.bounds[1])) * v.height
    ];

    const pts = list.map((l) => {
      const [x, y] = pos(l);
      const isSel = l.id === mapSelected;
      let dx = 12, dy = -11, anchor = 'start';
      if (l.id === 'saopaulo' || (mapView === 'americas' && l.id === 'puebla')) {
        dx = -12; anchor = 'end';
      }
      if (l.id === 'santodomingo') { dx = 12; dy = -11; anchor = 'start'; }
      if (mapView === 'mexico' && l.id === 'toluca') { dx = -12; dy = 24; anchor = 'end'; }
      if (mapView === 'mexico' && l.id === 'cdmx') { dx = 12; dy = -15; }
      if (mapView === 'mexico' && l.id === 'puebla') { dx = 12; dy = 22; }
      return `
        <g tabindex="0" role="button" data-pin="${esc(l.id)}"
           aria-label="${esc(t(l.name) + ': ' + t(l.title))}"
           aria-pressed="${isSel}"
           class="map-pin ${esc(l.type)} ${isSel ? 'active' : ''}"
           transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          <circle r="22" class="pin-hit"/>
          <circle r="14" class="pin-halo"/>
          <circle r="6.5" class="pin-center"/>
          <text x="${dx}" y="${dy}" text-anchor="${anchor}" class="map-pin-label">${esc(tr(...markerText[l.id]))}</text>
        </g>`;
    }).join('');

    let graticule = '';
    for (let i = 1; i < 6; i++) {
      graticule += `<path d="M${(v.width * i / 6).toFixed(1)},0 V${v.height}"/><path d="M0,${(v.height * i / 6).toFixed(1)} H${v.width}"/>`;
    }

    $('map-svg').innerHTML = `
      <svg viewBox="0 0 ${v.width} ${v.height}" xmlns="http://www.w3.org/2000/svg" role="group"
           aria-label="${esc(tr('Mapa interactivo de trayectoria profesional', 'Interactive professional footprint map'))}">
        <g class="map-grid">${graticule}</g>
        <g class="map-land">${v.paths.map((p) => `<path d="${p}" fill-rule="evenodd"/>`).join('')}</g>
        ${pts}
      </svg>`;

    const loc = D.locations.find((l) => l.id === mapSelected);
    const jumpBtn = mapView === 'americas' && loc.id === 'puebla'
      ? `<button type="button" class="map-jump" data-view="mexico">${tr('Explorar México (zona central) ↗', 'Explore Central Mexico ↗')}</button>`
      : mapView === 'mexico'
        ? `<button type="button" class="map-jump" data-view="americas">${tr('Ver vista internacional ↗', 'View international map ↗')}</button>`
        : '';

    $('map-detail').innerHTML = `
      <div class="map-detail-card">
        <p class="eyebrow">${esc(tr(...mapType[loc.type]))}</p>
        <h3>${esc(t(loc.name))}</h3>
        <p class="map-period">${esc(t(loc.period))}</p>
        <h4>${esc(t(loc.title))}</h4>
        <p>${esc(t(loc.desc))}</p>
        ${jumpBtn}
      </div>`;

    $('map-list').innerHTML = `
      <p class="map-list-title">${tr('Puntos en esta vista', 'Locations in this view')}</p>
      ${list.map((l) => `
        <button type="button" class="location-choice" data-pin="${esc(l.id)}" aria-pressed="${l.id === mapSelected}">
          <i class="legend-dot ${esc(l.type)}" aria-hidden="true"></i>
          <span>${esc(t(l.name))}</span>
          <span aria-hidden="true">›</span>
        </button>`).join('')}`;

    document.querySelectorAll('.map-tabs [data-view]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.view === mapView));
    });
  }

  // ---------- Main Render ----------
  function render() {
    document.documentElement.lang = lang;
    document.title = tr(
      'Adrián Escamilla | IA, innovación y aprendizaje digital',
      'Adrián Escamilla | AI & Digital Learning Innovation Specialist'
    );

    document.querySelectorAll('[data-es][data-en]').forEach((el) => {
      el.textContent = el.dataset[lang];
    });

    $('lang').textContent = tr('EN', 'ES');
    $('lang').setAttribute('aria-label', tr('Switch to English', 'Cambiar a español'));
    $('search').placeholder = tr('Buscar proyectos, herramientas…', 'Search projects, tools…');
    $('year').options[0].textContent = tr('Todos los años', 'All years');

    const statusSel = $('status-filter');
    if (statusSel) {
      statusSel.options[0].textContent = tr('Todos los estados', 'All statuses');
      statusSel.options[1].textContent = tr(...statuses.done);
      statusSel.options[2].textContent = tr(...statuses.progress);
      statusSel.options[3].textContent = tr(...statuses.proposal);
      statusSel.options[4].textContent = tr(...statuses.review);
    }

    $('project-count').textContent = D.projects.length;

    $('skills').innerHTML = D.skills.map((s, i) => `
      <article class="skill">
        <span class="index">0${i + 1} /</span>
        <h3>${esc(t(s.title))}</h3>
        ${taglist(s.tags)}
      </article>`).join('');

    $('roles').innerHTML = D.roles.map((r) => `
      <article class="role">
        <span class="period">${esc(r.period)}</span>
        <div>
          <h3>${esc(t(r.role))}</h3>
          <p class="role-org">${esc(r.org)}</p>
        </div>
        <p>${esc(t(r.desc))}</p>
      </article>`).join('');

    $('education').innerHTML = D.education.map((e) => `
      <article class="edu">
        <span class="period">${esc(e.period)}</span>
        <h3>${esc(t(e.title))}</h3>
        <p class="edu-org">${esc(e.org)}</p>
        <p>${esc(t(e.detail))}</p>
      </article>`).join('');

    $('creds').innerHTML = D.creds.map((c) => `
      <article class="credential">
        <span class="period">${esc(c.year || tr('Fecha no indicada', 'Date not provided'))}</span>
        <h3>${esc(c.title)}</h3>
        <p class="issuer">${esc(c.org)}</p>
        <p class="cred-type">${esc(tr(...(credTypes[c.status] || credTypes.credential)))}</p>
      </article>`).join('');

    $('articles').innerHTML = D.articles.map((a) => {
      const langBadge = a.lang === 'es'
        ? tr('Español · LinkedIn', 'Published in Spanish · LinkedIn')
        : tr('Inglés · LinkedIn', 'Published in English · LinkedIn');
      return `
        <a class="article" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">
          <div>
            <span class="minor">${esc(t(a.cat))} · ${esc(langBadge)}</span>
            <h3>${esc(a.title.es)}</h3>
            ${lang === 'en' && a.title.en && a.title.en !== a.title.es ? `<p class="article-gloss">${esc(a.title.en)}</p>` : ''}
          </div>
          <span class="arrow" aria-hidden="true">↗</span>
        </a>`;
    }).join('');

    $('journey').innerHTML = [...D.journey].reverse().map((j) => `
      <div class="milestone">
        <span class="period">${esc(j.period)}</span>
        <div>
          <h3>${esc(t(j.title))}</h3>
          <p>${esc(j.org)}</p>
        </div>
      </div>`).join('');

    const portraitImg = document.querySelector('.portrait img');
    if (portraitImg) {
      portraitImg.alt = tr('Retrato de Adrián Álvarez Escamilla', 'Portrait of Adrián Álvarez Escamilla');
    }

    renderProjects();
    renderEvents();
    renderPrompt();
    renderQuiz();
    renderMap();
    applyTheme(document.documentElement.dataset.theme || initialTheme);
  }

  // ---------- Event Listeners ----------
  $('filters').addEventListener('click', (e) => {
    const el = e.target.closest('[data-category]');
    if (!el) return;
    cat = el.dataset.category;
    renderProjects();
    $('filters').querySelector(`[data-category="${cat}"]`)?.focus();
  });

  $('search').addEventListener('input', renderProjects);
  $('year').addEventListener('change', renderProjects);
  $('status-filter')?.addEventListener('change', renderProjects);

  $('clear-search')?.addEventListener('click', () => {
    $('search').value = '';
    renderProjects();
    $('search').focus();
  });

  $('reset-projects')?.addEventListener('click', () => {
    cat = 'all';
    $('search').value = '';
    $('year').value = 'all';
    if ($('status-filter')) $('status-filter').value = 'all';
    renderProjects();
    $('search').focus();
  });

  $('event-filters')?.addEventListener('click', (e) => {
    const el = e.target.closest('[data-modality]');
    if (!el) return;
    eventModality = el.dataset.modality;
    renderEvents();
    $('event-filters').querySelector(`[data-modality="${eventModality}"]`)?.focus();
  });

  $('lang').addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    storage.set('ae_lang', lang);
    render();
  });

  $('theme').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  document.querySelectorAll('[data-print]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  // Mobile menu
  const menuToggle = $('menu-toggle');
  const mobileNav = $('mobile-nav');
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };
    menuToggle.addEventListener('click', () => {
      const willOpen = !mobileNav.classList.contains('open');
      mobileNav.classList.toggle('open', willOpen);
      menuToggle.setAttribute('aria-expanded', String(willOpen));
    });
    mobileNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Prompt Builder
  $('prompt-fields').addEventListener('input', (e) => {
    if (e.target.dataset.step !== undefined) {
      promptVals[Number(e.target.dataset.step)] = e.target.value;
      updatePrompt();
    }
  });

  $('load-example')?.addEventListener('click', () => {
    promptVals = [...exampleVals[lang]];
    renderPrompt();
    $('copy-status').textContent = tr('Ejemplo cargado.', 'Example loaded.');
  });

  $('clear-prompt')?.addEventListener('click', () => {
    promptVals = ['', '', '', ''];
    renderPrompt();
    $('copy-status').textContent = '';
  });

  $('copy-prompt').addEventListener('click', async () => {
    const text = $('prompt-output').textContent;
    try {
      await navigator.clipboard.writeText(text);
      $('copy-status').textContent = tr('Instrucción copiada al portapapeles.', 'Instruction copied to clipboard.');
    } catch (_) {
      const range = document.createRange();
      range.selectNodeContents($('prompt-output'));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      $('copy-status').textContent = tr('Texto seleccionado. Usa Ctrl/Cmd + C.', 'Text selected. Press Ctrl/Cmd + C.');
    }
  });

  // Quiz
  $('quiz').addEventListener('click', (e) => {
    const el = e.target.closest('[data-q]');
    if (!el) return;
    answers[el.dataset.q] = Number(el.dataset.a);
    renderQuiz();
    $('quiz').querySelector(`[data-q="${el.dataset.q}"][data-a="${el.dataset.a}"]`)?.focus();
  });

  $('reset-quiz').addEventListener('click', () => {
    answers = {};
    renderQuiz();
  });

  // Map interaction + keyboard arrow navigation
  function handleMap(e) {
    const target = e.target.closest('[data-view],[data-pin]');
    if (!target) return;
    if (target.dataset.view) {
      mapView = target.dataset.view;
      renderMap();
      document.querySelector(`.map-tabs [data-view="${mapView}"]`)?.focus();
    } else if (target.dataset.pin) {
      mapSelected = target.dataset.pin;
      const isSvg = target.namespaceURI === 'http://www.w3.org/2000/svg';
      renderMap();
      const selector = isSvg ? '#map-svg' : '#map-list';
      document.querySelector(`${selector} [data-pin="${mapSelected}"]`)?.focus();
    }
  }

  $('alcance').addEventListener('click', handleMap);
  $('map-svg').addEventListener('keydown', (e) => {
    const pin = e.target.closest('[data-pin]');
    if (!pin) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleMap(e);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const ids = window.MAP_VIEWS[mapView].ids;
      const idx = ids.indexOf(pin.dataset.pin);
      const step = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
      mapSelected = ids[(idx + step + ids.length) % ids.length];
      renderMap();
      document.querySelector(`#map-svg [data-pin="${mapSelected}"]`)?.focus();
    }
  });

  // Scroll-spy for active navigation highlighting
  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.primary-nav a, .section-index a, .mobile-nav a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => {
          const match = a.getAttribute('href') === `#${id}`;
          if (match) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
    sections.forEach((s) => io.observe(s));
  }

  // Boot
  applyTheme(initialTheme);
  render();
})();
