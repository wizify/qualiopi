/* ── Qualiopi App — Router & Views ── */

const App = {
  init() {
    this.contentArea = document.getElementById('contentArea');
    this.breadcrumb = document.getElementById('breadcrumb');
    this.globalScore = document.getElementById('globalScore');
    this.sidebarNav = document.getElementById('sidebarNav');
    this.sidebarSearch = document.getElementById('sidebarSearch');
    this.filterApplicable = document.getElementById('filterApplicable');

    this.buildSidebar();
    this.bindEvents();
    this.route();
  },

  /* ── Helpers ── */
  isApplicable(ind) {
    const profile = Storage.getProfile();
    if (ind.type === 'cfa') return false;
    if (ind.type === 'certifiant' && !profile.certifiant) return false;
    if (ind.id === 27 && !profile.formateursExternes) return false;
    if (ind.id === 28) return false; // AFEST/alternance
    return true;
  },

  getApplicableIndicators() {
    return Object.values(QUALIOPI_DATA.indicators).filter(ind => this.isApplicable(ind));
  },

  computeStats() {
    const applicable = this.getApplicableIndicators();
    let conforme = 0, enCours = 0, nonConforme = 0, nonDemarre = 0;
    applicable.forEach(ind => {
      const s = Storage.getIndicator(ind.id).status;
      if (s === 'conforme') conforme++;
      else if (s === 'en_cours') enCours++;
      else if (s === 'non_conforme') nonConforme++;
      else nonDemarre++;
    });
    return { total: applicable.length, conforme, enCours, nonConforme, nonDemarre };
  },

  computeCriterionStats(criterionId) {
    const criterion = QUALIOPI_DATA.criteria.find(c => c.id === criterionId);
    const indicators = criterion.indicators
      .map(id => QUALIOPI_DATA.indicators[id])
      .filter(ind => this.isApplicable(ind));
    let conforme = 0;
    indicators.forEach(ind => {
      if (Storage.getIndicator(ind.id).status === 'conforme') conforme++;
    });
    return { total: indicators.length, conforme };
  },

  preuveStats(indicatorId) {
    const ind = QUALIOPI_DATA.indicators[indicatorId];
    if (!ind || !ind.preuves) return { total: 0, done: 0 };
    const stored = Storage.getIndicator(indicatorId).preuves;
    const total = ind.preuves.length;
    const done = ind.preuves.filter(p => stored[p.id]).length;
    return { total, done };
  },

  statusLabel(s) {
    const map = { non_demarre: 'Non demarre', en_cours: 'En cours', conforme: 'Conforme', non_conforme: 'Non conforme' };
    return map[s] || s;
  },

  typeLabel(t) {
    const map = { commun: 'Commun', certifiant: 'Certifiant', cfa: 'CFA' };
    return map[t] || t;
  },

  /* ── Sidebar ── */
  buildSidebar() {
    const onlyApplicable = this.filterApplicable.checked;
    const search = this.sidebarSearch.value.toLowerCase().trim();
    let html = '';
    QUALIOPI_DATA.criteria.forEach(c => {
      const indicators = c.indicators
        .map(id => QUALIOPI_DATA.indicators[id])
        .filter(ind => {
          if (onlyApplicable && !this.isApplicable(ind)) return false;
          if (search && !ind.intitule.toLowerCase().includes(search) && !ind.explication.toLowerCase().includes(search)) return false;
          return true;
        });

      if (search && indicators.length === 0) return;

      const isOpen = search || this._openCriteria?.has(c.id);
      html += `<div class="nav-section" data-criterion="${c.id}">
        <div class="nav-criterion" data-toggle="${c.id}">
          <span class="arrow ${isOpen ? 'open' : ''}">&#9654;</span>
          <span class="c-num">${c.id}</span>
          <span>${c.title}</span>
        </div>
        <div class="nav-indicators ${isOpen ? 'open' : ''}">`;
      indicators.forEach(ind => {
        const status = Storage.getIndicator(ind.id).status;
        const active = this._activeIndicator === ind.id ? ' active' : '';
        const na = !this.isApplicable(ind) ? ' non-applicable' : '';
        html += `<a class="nav-indicator${active}${na}" href="#/indicateur/${ind.id}">
          <span class="status-dot ${status}"></span>
          ${ind.id}. ${ind.intitule}
        </a>`;
      });
      html += '</div></div>';
    });
    this.sidebarNav.innerHTML = html;

    // Highlight footer links
    document.querySelectorAll('.sidebar-footer a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#/' + this._currentView);
    });
  },

  /* ── Events ── */
  bindEvents() {
    window.addEventListener('hashchange', () => this.route());

    this.sidebarNav.addEventListener('click', e => {
      const toggle = e.target.closest('[data-toggle]');
      if (toggle) {
        const id = parseInt(toggle.dataset.toggle);
        if (!this._openCriteria) this._openCriteria = new Set();
        if (this._openCriteria.has(id)) this._openCriteria.delete(id);
        else this._openCriteria.add(id);
        this.buildSidebar();
      }
    });

    this.sidebarSearch.addEventListener('input', () => this.buildSidebar());
    this.filterApplicable.addEventListener('change', () => this.buildSidebar());

    // Hamburger
    document.getElementById('hamburger').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarOverlay').classList.toggle('open');
    });
    document.getElementById('sidebarOverlay').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarOverlay').classList.remove('open');
    });
  },

  /* ── Router ── */
  route() {
    const hash = window.location.hash || '#/dashboard';
    const parts = hash.replace('#/', '').split('/');
    const view = parts[0];
    const param = parts[1] ? parseInt(parts[1]) : null;

    this._currentView = view;
    this._activeIndicator = view === 'indicateur' ? param : null;

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');

    this.updateGlobalScore();
    this.buildSidebar();

    switch (view) {
      case 'dashboard': case '': this.renderDashboard(); break;
      case 'critere': this.renderCriterion(param); break;
      case 'indicateur': this.renderIndicator(param); break;
      case 'quiz': this.renderQuiz(param); break;
      case 'glossaire': this.renderGlossary(); break;
      case 'parametres': this.renderSettings(); break;
      default: this.renderDashboard();
    }

    window.scrollTo(0, 0);
  },

  updateGlobalScore() {
    const stats = this.computeStats();
    const pct = stats.total > 0 ? Math.round((stats.conforme / stats.total) * 100) : 0;
    const r = 14, c = 2 * Math.PI * r;
    const offset = c - (pct / 100) * c;
    const color = pct >= 80 ? 'var(--green)' : pct >= 40 ? 'var(--orange)' : 'var(--red)';

    this.globalScore.innerHTML = `
      <div class="circular-progress">
        <svg width="36" height="36" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="${r}" fill="none" stroke="var(--border)" stroke-width="3"/>
          <circle cx="18" cy="18" r="${r}" fill="none" stroke="${color}" stroke-width="3"
            stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round"/>
        </svg>
        <span class="progress-text">${pct}%</span>
      </div>
      <span>${stats.conforme}/${stats.total}</span>
    `;
  },

  setBreadcrumb(items) {
    let html = '<a href="#/dashboard">Dashboard</a>';
    items.forEach((item, i) => {
      html += ' <span class="sep">&#9654;</span> ';
      if (i < items.length - 1) {
        html += `<a href="${item.href}">${item.label}</a>`;
      } else {
        html += `<span class="current">${item.label}</span>`;
      }
    });
    this.breadcrumb.innerHTML = html;
  },

  /* ── Views ── */

  renderDashboard() {
    this.setBreadcrumb([]);
    const stats = this.computeStats();
    const pct = stats.total > 0 ? Math.round((stats.conforme / stats.total) * 100) : 0;

    let html = `
      <div class="kpi-grid mb-16">
        <div class="kpi"><div class="kpi-value">${stats.total}</div><div class="kpi-label">Indicateurs applicables</div></div>
        <div class="kpi"><div class="kpi-value text-green">${stats.conforme}</div><div class="kpi-label">Conformes</div></div>
        <div class="kpi"><div class="kpi-value text-orange">${stats.enCours}</div><div class="kpi-label">En cours</div></div>
        <div class="kpi"><div class="kpi-value text-red">${stats.nonConforme}</div><div class="kpi-label">Non conformes</div></div>
      </div>
      <div class="criteria-grid">`;

    QUALIOPI_DATA.criteria.forEach(c => {
      const cs = this.computeCriterionStats(c.id);
      const cpct = cs.total > 0 ? Math.round((cs.conforme / cs.total) * 100) : 0;
      const color = cpct >= 80 ? 'green' : cpct > 0 ? 'orange' : 'grey';

      html += `
        <a class="criterion-card" href="#/critere/${c.id}">
          <div class="criterion-card-header">
            <div class="criterion-card-num">${c.id}</div>
            <div class="criterion-card-title">${c.title}</div>
          </div>
          <div class="criterion-card-progress">
            <div class="progress-bar"><div class="progress-fill ${color}" style="width:${cpct}%"></div></div>
          </div>
          <div class="criterion-card-stats">
            <span>${cs.conforme}/${cs.total} conformes</span>
            <span>${cpct}%</span>
          </div>
        </a>`;
    });

    html += '</div>';
    this.contentArea.innerHTML = html;
  },

  renderCriterion(id) {
    const c = QUALIOPI_DATA.criteria.find(x => x.id === id);
    if (!c) return this.renderDashboard();

    this.setBreadcrumb([{ label: `Critere ${c.id} — ${c.title}` }]);

    // Open this criterion in sidebar
    if (!this._openCriteria) this._openCriteria = new Set();
    this._openCriteria.add(c.id);
    this.buildSidebar();

    let html = `
      <h2 style="font-size:18px;font-weight:700;margin-bottom:4px;">Critere ${c.id}</h2>
      <p style="font-size:15px;color:var(--muted);margin-bottom:24px;">${c.title}</p>
      <p style="margin-bottom:24px;font-size:13px;line-height:1.6;">${c.description}</p>`;

    // Quiz link
    const hasQuiz = c.indicators.some(indId => {
      const ind = QUALIOPI_DATA.indicators[indId];
      return ind && ind.quiz && ind.quiz.length > 0;
    });
    if (hasQuiz) {
      html += `<a href="#/quiz/${c.id}" class="btn btn-primary mb-16">Lancer le quiz du critere ${c.id}</a>`;
    }

    html += '<div class="indicator-cards">';
    c.indicators.forEach(indId => {
      const ind = QUALIOPI_DATA.indicators[indId];
      if (!ind) return;
      const applicable = this.isApplicable(ind);
      const onlyApplicable = this.filterApplicable.checked;
      if (onlyApplicable && !applicable) return;

      const stored = Storage.getIndicator(ind.id);
      const ps = this.preuveStats(ind.id);

      html += `
        <a class="indicator-card${!applicable ? ' non-applicable' : ''}" href="#/indicateur/${ind.id}" style="${!applicable ? 'opacity:.5' : ''}">
          <div class="indicator-card-num">${ind.id}</div>
          <div class="indicator-card-content">
            <div class="indicator-card-title">${ind.intitule}</div>
            <div class="indicator-card-meta">
              <span class="badge badge-${ind.type}">${this.typeLabel(ind.type)}</span>
              <span class="badge badge-status-${stored.status}">${this.statusLabel(stored.status)}</span>
            </div>
          </div>
          <div class="indicator-card-right">
            <span class="preuve-progress">${ps.done}/${ps.total}</span>
            <span class="status-dot ${stored.status}"></span>
          </div>
        </a>`;
    });
    html += '</div>';
    this.contentArea.innerHTML = html;
  },

  renderIndicator(id) {
    const ind = QUALIOPI_DATA.indicators[id];
    if (!ind) return this.renderDashboard();
    const c = QUALIOPI_DATA.criteria.find(x => x.id === ind.criterionId);
    const stored = Storage.getIndicator(id);

    this.setBreadcrumb([
      { label: `Critere ${c.id}`, href: `#/critere/${c.id}` },
      { label: `Indicateur ${id}` }
    ]);

    // Open criterion in sidebar
    if (!this._openCriteria) this._openCriteria = new Set();
    this._openCriteria.add(ind.criterionId);
    this.buildSidebar();

    let html = `
      <div class="indicator-header">
        <div class="indicator-num">Indicateur ${id} — Critere ${c.id}</div>
        <h1 class="indicator-title">${ind.intitule}</h1>
        <div class="indicator-badges">
          <span class="badge badge-${ind.type}">${this.typeLabel(ind.type)}</span>
          <span class="badge badge-status-${stored.status}">${this.statusLabel(stored.status)}</span>
        </div>
      </div>

      <!-- COMPRENDRE -->
      <div class="card mb-16">
        <div class="card-header"><span class="card-title">Comprendre cet indicateur</span></div>
        <div class="card-body">
          <div class="callout callout-quote">${ind.officiel || ind.intitule}</div>

          <h3 class="section-title">Explication</h3>
          <p style="font-size:13px;line-height:1.7;">${ind.explication}</p>

          <h3 class="section-title">Pourquoi c'est important</h3>
          <p style="font-size:13px;line-height:1.7;">${ind.importance}</p>

          <h3 class="section-title">Ce que l'auditeur verifie</h3>
          <ul class="check-list">
            ${ind.auditeurVerifie.map(x => `<li>${x}</li>`).join('')}
          </ul>

          <h3 class="section-title">Elements de preuve attendus</h3>
          <ul class="check-list">
            ${ind.preuves.map(p => `<li>${p.label}</li>`).join('')}
          </ul>

          <h3 class="section-title">Exemples concrets (contexte DDA/IOBSP)</h3>
          <div class="callout callout-info">${ind.exemplesDDA}</div>

          <h3 class="section-title">Erreurs frequentes</h3>
          ${ind.erreurs.map(e => `<div class="callout callout-warning">${e}</div>`).join('')}

          ${ind.ressources && ind.ressources.length > 0 ? `
          <h3 class="section-title">Ressources</h3>
          <ul class="bullet-list">
            ${ind.ressources.map(r => `<li><a href="${r.url}" target="_blank" rel="noopener">${r.label}</a></li>`).join('')}
          </ul>` : ''}
        </div>
      </div>

      <!-- MISE EN APPLICATION -->
      ${ind.miseEnApplication ? `
      <div class="card mb-16">
        <div class="card-header"><span class="card-title" style="color:var(--green);">Mise en application</span><span class="card-desc">Concretement, comment faire</span></div>
        <div class="card-body">
          <h3 class="section-title" style="margin-top:0">Concretement, que faire ?</h3>
          <ol class="action-steps">
            ${ind.miseEnApplication.actions.map(a => `<li>${a}</li>`).join('')}
          </ol>

          <h3 class="section-title">Comment le faire ?</h3>
          <div style="font-size:13px;line-height:1.7;">${ind.miseEnApplication.comment}</div>

          <h3 class="section-title">Comment verifier que c'est bien fait ?</h3>
          <ul class="check-list verify-list">
            ${ind.miseEnApplication.verification.map(v => `<li>${v}</li>`).join('')}
          </ul>
        </div>
      </div>` : ''}

      <!-- SUIVI -->
      <div class="card">
        <div class="card-header"><span class="card-title">Suivi de conformite</span></div>
        <div class="card-body">
          <h3 class="section-title" style="margin-top:0">Statut</h3>
          <div class="status-selector" id="statusSelector">
            ${['non_demarre', 'en_cours', 'conforme', 'non_conforme'].map(s =>
              `<button class="status-btn ${stored.status === s ? 'active-' + s : ''}" data-status="${s}">${this.statusLabel(s)}</button>`
            ).join('')}
          </div>

          <h3 class="section-title">Preuves a reunir</h3>
          <ul class="preuves-list" id="preuvesList">
            ${ind.preuves.map(p => {
              const checked = stored.preuves[p.id] || false;
              return `<li class="preuve-item">
                <input type="checkbox" id="p-${p.id}" data-preuve="${p.id}" ${checked ? 'checked' : ''}>
                <label for="p-${p.id}" class="${checked ? 'checked' : ''}">${p.label}</label>
              </li>`;
            }).join('')}
          </ul>

          <h3 class="section-title">Notes internes</h3>
          <textarea class="notes-area" id="notesArea" placeholder="Vos remarques, points d'attention...">${stored.notes}</textarea>

          ${stored.lastUpdated ? `<div class="last-updated">Derniere mise a jour : ${new Date(stored.lastUpdated).toLocaleString('fr-FR')}</div>` : ''}
        </div>
      </div>`;

    this.contentArea.innerHTML = html;

    // Bind status buttons
    document.getElementById('statusSelector').addEventListener('click', e => {
      const btn = e.target.closest('[data-status]');
      if (!btn) return;
      Storage.updateIndicatorStatus(id, btn.dataset.status);
      this.renderIndicator(id);
      this.updateGlobalScore();
    });

    // Bind preuves checkboxes
    document.getElementById('preuvesList').addEventListener('change', e => {
      const cb = e.target;
      if (!cb.dataset.preuve) return;
      Storage.togglePreuve(id, cb.dataset.preuve);
      cb.nextElementSibling.classList.toggle('checked', cb.checked);
      this.buildSidebar();
    });

    // Bind notes
    let notesTimeout;
    document.getElementById('notesArea').addEventListener('input', e => {
      clearTimeout(notesTimeout);
      notesTimeout = setTimeout(() => Storage.updateNotes(id, e.target.value), 500);
    });
  },

  _diffLabel(d) {
    return { decouverte: 'Decouverte', mise_en_situation: 'Mise en situation', piege: 'Piege', expert: 'Expert' }[d] || 'Normal';
  },

  _diffColor(d) {
    return { decouverte: 'var(--green)', mise_en_situation: 'var(--accent)', piege: 'var(--orange)', expert: 'var(--red)' }[d] || 'var(--muted)';
  },

  renderQuiz(criterionId) {
    const c = QUALIOPI_DATA.criteria.find(x => x.id === criterionId);
    if (!c) return this.renderDashboard();

    this.setBreadcrumb([
      { label: `Critere ${c.id}`, href: `#/critere/${c.id}` },
      { label: 'Quiz' }
    ]);

    // Compter les questions disponibles
    let totalPool = 0;
    c.indicators.forEach(indId => {
      const ind = QUALIOPI_DATA.indicators[indId];
      if (ind && ind.quiz) totalPool += ind.quiz.length;
    });

    if (totalPool === 0) {
      this.contentArea.innerHTML = `
        <div class="card"><div class="card-body">
          <p>Aucune question disponible pour ce critere.</p>
          <a href="#/critere/${criterionId}" class="btn mt-16">Retour</a>
        </div></div>`;
      return;
    }

    // Écran de lancement du quiz
    this.contentArea.innerHTML = `
      <div class="quiz-container" style="max-width:640px;">
        <h2 style="font-size:18px;font-weight:700;margin-bottom:4px;">Quiz — Critere ${c.id}</h2>
        <p style="color:var(--muted);margin-bottom:24px;">${c.title}</p>

        <div class="card mb-16">
          <div class="card-body">
            <p style="font-size:13px;margin-bottom:16px;"><strong>${totalPool} questions</strong> disponibles dans la banque. A chaque lancement, un tirage aleatoire de 7 questions maximum. Vous ne tomberez jamais sur le meme quiz.</p>

            <h3 class="section-title" style="margin-top:0;">Niveau de difficulte</h3>
            <div class="quiz-diff-selector" id="diffSelector">
              <button class="quiz-diff-btn active" data-diff="all">
                <strong>Tous niveaux</strong>
                <span>Melange de tout</span>
              </button>
              <button class="quiz-diff-btn" data-diff="decouverte">
                <strong style="color:var(--green);">Decouverte</strong>
                <span>Questions factuelles pour demarrer</span>
              </button>
              <button class="quiz-diff-btn" data-diff="mise_en_situation">
                <strong style="color:var(--accent);">Mise en situation</strong>
                <span>Cas concrets DDA/IOBSP</span>
              </button>
              <button class="quiz-diff-btn" data-diff="piege">
                <strong style="color:var(--orange);">Pieges</strong>
                <span>Erreurs frequentes et confusions</span>
              </button>
              <button class="quiz-diff-btn" data-diff="expert">
                <strong style="color:var(--red);">Expert</strong>
                <span>Cas complexes, nuances d'audit</span>
              </button>
            </div>
          </div>
        </div>

        <button class="btn btn-primary" id="startQuizBtn" style="width:100%;justify-content:center;padding:14px;">Lancer le quiz</button>
      </div>`;

    let selectedDiff = null;

    document.getElementById('diffSelector').addEventListener('click', e => {
      const btn = e.target.closest('[data-diff]');
      if (!btn) return;
      document.querySelectorAll('.quiz-diff-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDiff = btn.dataset.diff === 'all' ? null : btn.dataset.diff;
    });

    document.getElementById('startQuizBtn').addEventListener('click', () => {
      Quiz.start(criterionId, { difficulty: selectedDiff });
      if (Quiz.questions.length === 0) {
        this.contentArea.innerHTML = `
          <div class="card"><div class="card-body">
            <p>Pas assez de questions pour ce niveau. Essayez « Tous niveaux ».</p>
            <a href="#/quiz/${criterionId}" class="btn mt-16">Retour</a>
          </div></div>`;
        return;
      }
      this._renderQuizQuestion();
    });
  },

  _renderQuizQuestion() {
    const q = Quiz.getCurrentQuestion();
    if (!q) return this._renderQuizResults();

    const diffBadge = q.difficulty ? `<span class="badge" style="background:${this._diffColor(q.difficulty)}20;color:${this._diffColor(q.difficulty)};font-size:10px;">${this._diffLabel(q.difficulty)}</span>` : '';
    const indLabel = QUALIOPI_DATA.indicators[q.indicatorId] ? `Ind. ${q.indicatorId}` : '';

    this.contentArea.innerHTML = `
      <div class="quiz-container" style="max-width:700px;">
        <div class="flex items-center justify-between mb-8">
          <div class="quiz-progress">Question ${Quiz.currentIndex + 1} / ${Quiz.questions.length}</div>
          <div class="flex items-center gap-16">${diffBadge} <span class="text-sm text-muted">${indLabel}</span></div>
        </div>
        <div class="progress-bar mb-16"><div class="progress-fill green" style="width:${((Quiz.currentIndex + 1) / Quiz.questions.length) * 100}%"></div></div>

        ${q.context ? `<div class="callout callout-info" style="margin-bottom:16px;"><div class="callout-title">Situation</div>${q.context}</div>` : ''}

        <div class="quiz-question">${q.question}</div>
        <ul class="quiz-options" id="quizOptions">
          ${q.options.map((opt, i) => `<li class="quiz-option" data-index="${i}">${opt}</li>`).join('')}
        </ul>
        <div id="quizFeedback"></div>
        <div class="quiz-actions" id="quizActions"></div>
      </div>`;

    let answered = false;
    document.getElementById('quizOptions').addEventListener('click', e => {
      const opt = e.target.closest('[data-index]');
      if (!opt || answered) return;
      answered = true;

      const selected = parseInt(opt.dataset.index);
      const result = Quiz.submitAnswer(selected);

      document.querySelectorAll('.quiz-option').forEach((el, i) => {
        el.classList.add('disabled');
        if (i === result.correctIndex) el.classList.add('correct');
        if (i === selected && !result.isCorrect) el.classList.add('incorrect');
      });

      let feedbackHtml = `<div class="quiz-explanation">${result.explanation}</div>`;
      if (result.learnMore) {
        feedbackHtml += `<div class="callout callout-success" style="margin-top:12px;"><div class="callout-title">Pour aller plus loin</div>${result.learnMore}</div>`;
      }
      document.getElementById('quizFeedback').innerHTML = feedbackHtml;

      document.getElementById('quizActions').innerHTML = `
        <button class="btn btn-primary" id="quizNext">${Quiz.currentIndex + 1 < Quiz.questions.length ? 'Question suivante' : 'Voir les resultats'}</button>`;

      document.getElementById('quizNext').addEventListener('click', () => {
        if (Quiz.next()) this._renderQuizQuestion();
        else this._renderQuizResults();
      });
    });
  },

  _renderQuizResults() {
    const r = Quiz.getResults();
    const color = r.percentage >= 80 ? 'var(--green)' : r.percentage >= 50 ? 'var(--orange)' : 'var(--red)';
    const criterionId = Quiz.currentCriterion;

    let html = `
      <div class="quiz-container" style="max-width:700px;">
        <h2 style="font-size:18px;font-weight:700;margin-bottom:8px;">Resultats</h2>
        <p style="font-size:48px;font-weight:700;color:${color};margin:16px 0;">${r.percentage}%</p>
        <p style="margin-bottom:8px;color:var(--muted);">${r.correct} bonne${r.correct > 1 ? 's' : ''} reponse${r.correct > 1 ? 's' : ''} sur ${r.total}</p>`;

    // Indicateurs à retravailler
    if (Object.keys(r.missedByIndicator).length > 0) {
      html += '<div class="callout callout-warning" style="margin:16px 0;"><div class="callout-title">Indicateurs a retravailler</div><ul style="margin:8px 0 0;padding-left:20px;">';
      Object.entries(r.missedByIndicator).forEach(([id, count]) => {
        const ind = QUALIOPI_DATA.indicators[id];
        if (ind) html += `<li><a href="#/indicateur/${id}" style="color:inherit;">Indicateur ${id} — ${ind.intitule}</a> (${count} erreur${count > 1 ? 's' : ''})</li>`;
      });
      html += '</ul></div>';
    }

    // Détail question par question
    html += '<h3 class="section-title mt-24">Detail des reponses</h3>';
    r.details.forEach((d, i) => {
      html += `
        <div class="card mb-16">
          <div class="card-body">
            <div class="flex items-center justify-between mb-8">
              <span class="badge" style="background:${this._diffColor(d.difficulty)}20;color:${this._diffColor(d.difficulty)};font-size:10px;">${this._diffLabel(d.difficulty)}</span>
              <span class="text-sm text-muted">Ind. ${d.indicatorId}</span>
            </div>
            ${d.context ? `<div class="callout callout-info" style="margin-bottom:8px;font-size:12px;">${d.context}</div>` : ''}
            <p style="font-weight:600;margin-bottom:8px;">${i + 1}. ${d.question}</p>
            <p style="color:${d.isCorrect ? 'var(--green)' : 'var(--red)'}; font-weight:500;margin-bottom:4px;">
              ${d.isCorrect ? '&#10003; Correct' : '&#10007; Incorrect'}
            </p>
            <div style="font-size:13px;color:var(--muted);margin-top:4px;line-height:1.6;">${d.explanation}</div>
            ${d.learnMore ? `<div style="font-size:12px;margin-top:8px;padding:8px 12px;background:var(--green-light);border-radius:6px;">${d.learnMore}</div>` : ''}
          </div>
        </div>`;
    });

    html += `
        <div class="flex gap-16" style="margin-top:24px;">
          <a href="#/quiz/${criterionId}" class="btn btn-primary">Relancer un quiz</a>
          <a href="#/critere/${criterionId}" class="btn">Retour au critere</a>
        </div>
      </div>`;

    this.contentArea.innerHTML = html;
  },

  renderGlossary() {
    this.setBreadcrumb([{ label: 'Glossaire' }]);
    const terms = QUALIOPI_DATA.glossary.sort((a, b) => a.term.localeCompare(b.term));

    let html = `
      <h2 style="font-size:18px;font-weight:700;margin-bottom:4px;">Glossaire Qualiopi</h2>
      <p style="color:var(--muted);margin-bottom:16px;">Termes cles pour comprendre le referentiel et l'audit.</p>
      <input type="text" id="glossarySearch" placeholder="Filtrer..." style="width:100%;padding:10px 14px;border:1px solid var(--border);border-radius:var(--radius-sm);font-size:14px;margin-bottom:16px;outline:none;">
      <div class="card"><div class="card-body" id="glossaryList">`;

    terms.forEach(t => {
      html += `
        <div class="glossary-item" data-term="${t.term.toLowerCase()}">
          <div class="glossary-term">${t.term} <span class="arrow">&#9654;</span></div>
          <div class="glossary-def">${t.definition}</div>
        </div>`;
    });

    html += '</div></div>';
    this.contentArea.innerHTML = html;

    // Toggle
    document.getElementById('glossaryList').addEventListener('click', e => {
      const term = e.target.closest('.glossary-term');
      if (!term) return;
      const def = term.nextElementSibling;
      def.classList.toggle('open');
      term.querySelector('.arrow').classList.toggle('open');
    });

    // Filter
    document.getElementById('glossarySearch').addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.glossary-item').forEach(el => {
        el.style.display = el.dataset.term.includes(q) ? '' : 'none';
      });
    });
  },

  renderSettings() {
    this.setBreadcrumb([{ label: 'Parametres' }]);
    const profile = Storage.getProfile();

    this.contentArea.innerHTML = `
      <h2 style="font-size:18px;font-weight:700;margin-bottom:4px;">Parametres</h2>
      <p style="color:var(--muted);margin-bottom:24px;">Configurez votre profil et gerez vos donnees.</p>

      <div class="card mb-16">
        <div class="card-header"><span class="card-title">Profil de l'organisme</span></div>
        <div class="card-body">
          <div class="setting-row">
            <div>
              <div class="setting-label">Formations certifiantes</div>
              <div class="setting-desc">Activez si vous proposez des formations inscrites au RNCP ou RS. Ajoute les indicateurs 3, 7 et 16.</div>
            </div>
            <label class="toggle">
              <input type="checkbox" id="toggleCertifiant" ${profile.certifiant ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="setting-row" style="border-bottom:none;">
            <div>
              <div class="setting-label">Formateurs externes</div>
              <div class="setting-desc">Activez si vous faites appel a des sous-traitants ou formateurs externes. Ajoute l'indicateur 27.</div>
            </div>
            <label class="toggle">
              <input type="checkbox" id="toggleFormateurs" ${profile.formateursExternes ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div class="card mb-16">
        <div class="card-header"><span class="card-title">Donnees</span></div>
        <div class="card-body">
          <p style="font-size:13px;color:var(--muted);margin-bottom:16px;">
            Vos donnees sont stockees localement dans votre navigateur. Exportez regulierement pour eviter toute perte.
          </p>
          <div class="flex gap-16" style="flex-wrap:wrap;">
            <button class="btn" id="btnExport">Exporter (JSON)</button>
            <label class="btn" style="cursor:pointer;">
              Importer
              <input type="file" accept=".json" id="btnImport" style="display:none;">
            </label>
            <button class="btn btn-danger" id="btnReset">Reinitialiser</button>
          </div>
          <div id="settingsMsg" class="mt-8" style="font-size:13px;"></div>
        </div>
      </div>`;

    // Bind toggles
    document.getElementById('toggleCertifiant').addEventListener('change', e => {
      Storage.updateProfile({ certifiant: e.target.checked });
      this.buildSidebar();
      this.updateGlobalScore();
    });

    document.getElementById('toggleFormateurs').addEventListener('change', e => {
      Storage.updateProfile({ formateursExternes: e.target.checked });
      this.buildSidebar();
      this.updateGlobalScore();
    });

    // Export
    document.getElementById('btnExport').addEventListener('click', () => {
      Storage.exportData();
      document.getElementById('settingsMsg').innerHTML = '<span class="text-green">Export telecharge.</span>';
    });

    // Import
    document.getElementById('btnImport').addEventListener('change', async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        await Storage.importData(file);
        document.getElementById('settingsMsg').innerHTML = '<span class="text-green">Import reussi. Rechargement...</span>';
        setTimeout(() => location.reload(), 500);
      } catch (err) {
        document.getElementById('settingsMsg').innerHTML = `<span class="text-red">Erreur: ${err.message}</span>`;
      }
    });

    // Reset
    document.getElementById('btnReset').addEventListener('click', () => {
      if (confirm('Reinitialiser toutes les donnees de suivi ? Cette action est irreversible.')) {
        Storage.reset();
        location.reload();
      }
    });
  }
};

// Boot
document.addEventListener('DOMContentLoaded', () => App.init());
