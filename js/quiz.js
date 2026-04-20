/* ── Qualiopi Quiz Engine v2 — Apprentissage par mise en situation ── */

const Quiz = {
  currentCriterion: null,
  questions: [],
  currentIndex: 0,
  answers: [],
  questionsPerRound: 7,

  /* Mélange Fisher-Yates */
  _shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  start(criterionId, options = {}) {
    this.currentCriterion = criterionId;
    const criterion = QUALIOPI_DATA.criteria.find(c => c.id === criterionId);
    if (!criterion) return;

    // Collecter toutes les questions du critère
    let pool = [];
    criterion.indicators.forEach(indId => {
      const ind = QUALIOPI_DATA.indicators[indId];
      if (ind && ind.quiz) {
        ind.quiz.forEach(q => {
          pool.push({ ...q, indicatorId: indId });
        });
      }
    });

    // Filtrer par difficulté si demandé
    if (options.difficulty) {
      const filtered = pool.filter(q => q.difficulty === options.difficulty);
      if (filtered.length >= 3) pool = filtered;
    }

    // Mélanger et limiter
    pool = this._shuffle(pool);
    this.questions = pool.slice(0, options.count || this.questionsPerRound);
    this.currentIndex = 0;
    this.answers = [];
  },

  startAll(options = {}) {
    this.currentCriterion = 'all';
    let pool = [];
    Object.values(QUALIOPI_DATA.indicators).forEach(ind => {
      if (ind.quiz) {
        ind.quiz.forEach(q => {
          pool.push({ ...q, indicatorId: ind.id });
        });
      }
    });
    if (options.difficulty) {
      const filtered = pool.filter(q => q.difficulty === options.difficulty);
      if (filtered.length >= 5) pool = filtered;
    }
    pool = this._shuffle(pool);
    this.questions = pool.slice(0, options.count || 10);
    this.currentIndex = 0;
    this.answers = [];
  },

  getCurrentQuestion() {
    return this.questions[this.currentIndex] || null;
  },

  submitAnswer(selectedIndex) {
    const q = this.questions[this.currentIndex];
    const isCorrect = selectedIndex === q.correct;
    this.answers.push({
      questionIndex: this.currentIndex,
      selected: selectedIndex,
      correct: isCorrect,
      question: q
    });
    return {
      isCorrect,
      correctIndex: q.correct,
      explanation: q.explanation,
      learnMore: q.learnMore || null
    };
  },

  next() {
    this.currentIndex++;
    return this.currentIndex < this.questions.length;
  },

  getResults() {
    const total = this.questions.length;
    const correct = this.answers.filter(a => a.correct).length;

    // Stats par difficulté
    const byDifficulty = {};
    this.answers.forEach(a => {
      const d = a.question.difficulty || 'normal';
      if (!byDifficulty[d]) byDifficulty[d] = { total: 0, correct: 0 };
      byDifficulty[d].total++;
      if (a.correct) byDifficulty[d].correct++;
    });

    // Indicateurs les plus ratés
    const missedByIndicator = {};
    this.answers.filter(a => !a.correct).forEach(a => {
      const id = a.question.indicatorId;
      if (!missedByIndicator[id]) missedByIndicator[id] = 0;
      missedByIndicator[id]++;
    });

    return {
      total,
      correct,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
      byDifficulty,
      missedByIndicator,
      details: this.answers.map(a => ({
        question: a.question.question,
        context: a.question.context || null,
        selected: a.selected,
        correctIndex: a.question.correct,
        isCorrect: a.correct,
        explanation: a.question.explanation,
        learnMore: a.question.learnMore || null,
        indicatorId: a.question.indicatorId,
        difficulty: a.question.difficulty || 'normal'
      }))
    };
  }
};
