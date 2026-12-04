(() => {
  "use strict";

  const STORAGE_KEY = "admin_guia_memoria_v2";
  const LEGACY_KEY = "admin_guia_memoria_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const BOX_LABELS = ["Nueva / Repasar", "Aprendiendo", "Consolidando", "Dominada"];
  const BOX_GAPS = [3, 8, 18, 42];
  const SMART_BATCH_SIZE = 25;

  let store = loadStore();

  // Estado de vista y sesión
  let activeView = "menu"; // "menu" | "study" | "flashcards" | "topics"
  let currentMode = "smart";
  let queue = [];
  let queueIndex = 0;
  let sessionAnswered = 0;
  let sessionCorrect = 0;
  let sessionWrong = 0;
  let currentItem = null;
  let currentResolved = false;
  let requeuedInSession = {};
  let hasActiveSession = false;
  let activeSessionKind = "study"; // "study" | "flashcards"

  // Estado de flashcards
  let fcRevealed = false;

  // Estado de resúmenes
  let currentTopicId = TOPIC_SUMMARIES[0].id;
  let clozeActive = false;

  const el = {
    btnBackMenu: document.getElementById("btn-back-menu"),
    sessionMeta: document.getElementById("session-meta"),
    btnStats: document.getElementById("btn-stats"),
    masteryPill: document.getElementById("mastery-pill"),
    progressFill: document.getElementById("progress-fill"),
    drawer: document.getElementById("drawer"),
    statMastered: document.getElementById("stat-mastered"),
    statLearning: document.getElementById("stat-learning"),
    statUnseen: document.getElementById("stat-unseen"),
    statAccuracy: document.getElementById("stat-accuracy"),
    drawerStreak: document.getElementById("drawer-streak"),
    btnResetAsk: document.getElementById("btn-reset-ask"),
    resetConfirm: document.getElementById("reset-confirm"),
    btnResetYes: document.getElementById("btn-reset-yes"),
    btnResetNo: document.getElementById("btn-reset-no"),

    // Vistas
    viewMenu: document.getElementById("view-menu"),
    viewStudy: document.getElementById("view-study"),
    viewFlashcards: document.getElementById("view-flashcards"),
    viewTopics: document.getElementById("view-topics"),

    // Menú
    menuStatusLine: document.getElementById("menu-status-line"),
    menuStreakPill: document.getElementById("menu-streak-pill"),
    menuBarFill: document.getElementById("menu-bar-fill"),
    menuBarText: document.getElementById("menu-bar-text"),
    btnResume: document.getElementById("btn-resume"),
    menuWeakBadge: document.getElementById("menu-weak-badge"),
    menuTopicList: document.getElementById("menu-topic-list"),

    // Estudio
    questionCard: document.getElementById("question-card"),
    summaryCard: document.getElementById("summary-card"),
    qCounter: document.getElementById("q-counter"),
    qMemoryState: document.getElementById("q-memory-state"),
    btnFlag: document.getElementById("btn-flag"),
    qText: document.getElementById("q-text"),
    optionsList: document.getElementById("options-list"),
    recallBox: document.getElementById("recall-box"),
    recallInput: document.getElementById("recall-input"),
    btnRecallHint: document.getElementById("btn-recall-hint"),
    btnRecallCheck: document.getElementById("btn-recall-check"),
    recallHint: document.getElementById("recall-hint"),
    recallResult: document.getElementById("recall-result"),
    chunkChecklist: document.getElementById("chunk-checklist"),
    officialConceptText: document.getElementById("official-concept-text"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackStatus: document.getElementById("feedback-status"),
    feedbackCue: document.getElementById("feedback-cue"),
    confidenceRow: document.getElementById("confidence-row"),
    btnMarkDoubt: document.getElementById("btn-mark-doubt"),
    summaryTitle: document.getElementById("summary-title"),
    summarySub: document.getElementById("summary-sub"),
    sumCorrect: document.getElementById("sum-correct"),
    sumWrong: document.getElementById("sum-wrong"),
    sumRate: document.getElementById("sum-rate"),
    btnContinueSmart: document.getElementById("btn-continue-smart"),
    btnReviewMistakes: document.getElementById("btn-review-mistakes"),
    btnSummaryMenu: document.getElementById("btn-summary-menu"),
    bottomBar: document.getElementById("bottom-bar"),
    btnSkip: document.getElementById("btn-skip"),
    btnNext: document.getElementById("btn-next"),

    // Flashcards
    fcCounter: document.getElementById("fc-counter"),
    fcMemoryState: document.getElementById("fc-memory-state"),
    fcBtnFlag: document.getElementById("fc-btn-flag"),
    flashcardBtn: document.getElementById("flashcard-btn"),
    fcSideLabel: document.getElementById("fc-side-label"),
    fcQuestion: document.getElementById("fc-question"),
    fcAnswerWrap: document.getElementById("fc-answer-wrap"),
    fcAnswer: document.getElementById("fc-answer"),
    fcCue: document.getElementById("fc-cue"),
    fcRevealBtn: document.getElementById("fc-reveal-btn"),
    fcGradeRow: document.getElementById("fc-grade-row"),

    // Temas / resúmenes
    topicTabs: document.getElementById("topic-tabs"),
    btnToggleCloze: document.getElementById("btn-toggle-cloze"),
    topicContent: document.getElementById("topic-content"),
    btnTopicStudy: document.getElementById("btn-topic-study")
  };

  function defaultStore() {
    return { turn: 0, streak: 0, records: {} };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || typeof parsed.records !== "object") {
        return defaultStore();
      }
      return {
        turn: Number(parsed.turn) || 0,
        streak: Number(parsed.streak) || 0,
        records: parsed.records
      };
    } catch {
      return defaultStore();
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function getRecord(id) {
    if (!store.records[id]) {
      store.records[id] = {
        box: 0,
        attempts: 0,
        correct: 0,
        dueAt: 0,
        flagged: false,
        lastWrong: false
      };
    }
    return store.records[id];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getWeakIds() {
    return QUESTIONS.filter((q) => {
      const r = store.records[q.id];
      return r && (r.lastWrong || r.flagged || (r.attempts > 0 && r.box === 0));
    }).map((q) => q.id);
  }

  // ==================== NAVEGACIÓN ENTRE VISTAS ====================
  function showView(viewName, metaLabel) {
    activeView = viewName;
    el.viewMenu.classList.toggle("hidden", viewName !== "menu");
    el.viewStudy.classList.toggle("hidden", viewName !== "study");
    el.viewFlashcards.classList.toggle("hidden", viewName !== "flashcards");
    el.viewTopics.classList.toggle("hidden", viewName !== "topics");

    const onMenu = viewName === "menu";
    el.btnBackMenu.classList.toggle("hidden", onMenu);

    const showStudyBottom =
      viewName === "study" && !el.questionCard.classList.contains("hidden");
    el.bottomBar.classList.toggle("hidden", !showStudyBottom);

    if (metaLabel) {
      el.sessionMeta.textContent = metaLabel;
    } else if (onMenu) {
      el.sessionMeta.textContent = "Menú principal";
    }

    el.drawer.classList.add("hidden");
    el.btnStats.setAttribute("aria-expanded", "false");
    updateStatsUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateStatsUI() {
    let mastered = 0;
    let learning = 0;
    let unseen = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    for (const q of QUESTIONS) {
      const r = store.records[q.id];
      if (!r || r.attempts === 0) {
        unseen++;
      } else {
        if (r.box >= 3) mastered++;
        else learning++;
        totalAttempts += r.attempts;
        totalCorrect += r.correct;
      }
    }

    const weakCount = getWeakIds().length;
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const masteredPct = Math.round((mastered / QUESTIONS.length) * 100);

    el.masteryPill.textContent = `${mastered}/${QUESTIONS.length}`;
    el.statMastered.textContent = String(mastered);
    el.statLearning.textContent = String(learning);
    el.statUnseen.textContent = String(unseen);
    el.statAccuracy.textContent = `${accuracy}%`;
    el.drawerStreak.textContent = `Racha actual: ${store.streak}`;

    el.menuWeakBadge.textContent = String(weakCount);
    el.menuStreakPill.textContent = `Racha: ${store.streak}`;
    el.menuBarFill.style.width = `${masteredPct}%`;
    el.menuBarText.textContent = `${masteredPct}% dominado`;
    el.menuStatusLine.textContent = `${QUESTIONS.length} preguntas combinadas · ${unseen} sin ver`;

    const canResume = hasActiveSession && queueIndex < queue.length;
    el.btnResume.classList.toggle("hidden", !canResume);

    if (activeView === "menu") {
      el.progressFill.style.width = `${masteredPct}%`;
    } else if (activeView === "topics") {
      el.progressFill.style.width = "100%";
    } else {
      const pct = queue.length > 0 ? Math.min(100, Math.round((queueIndex / queue.length) * 100)) : 100;
      el.progressFill.style.width = `${pct}%`;
    }
  }

  // ==================== CONSTRUCCIÓN DE COLAS ====================
  function buildQueue(mode) {
    requeuedInSession = {};
    const allIds = QUESTIONS.map((q) => q.id);

    if (mode === "all") return shuffle(allIds);
    if (mode === "sprint") return shuffle(allIds).slice(0, 20);
    if (mode === "weak") return shuffle(getWeakIds());
    if (mode === "concept") return ["q001"];

    // Modo smart (espaciado e intercalado)
    const urgent = [];
    const due = [];
    const unseen = [];
    const rest = [];

    for (const q of QUESTIONS) {
      const r = store.records[q.id];
      if (!r || r.attempts === 0) {
        unseen.push(q.id);
      } else if (r.lastWrong || r.flagged || r.box === 0) {
        urgent.push(q.id);
      } else if (r.dueAt <= store.turn) {
        due.push(q.id);
      } else {
        rest.push({ id: q.id, dueAt: r.dueAt, box: r.box });
      }
    }

    const picked = [];
    const pushUpTo = (list) => {
      for (const id of list) {
        if (picked.length >= SMART_BATCH_SIZE) break;
        if (!picked.includes(id)) picked.push(id);
      }
    };

    const conceptRec = store.records["q001"];
    const conceptNeeded =
      !conceptRec ||
      conceptRec.attempts === 0 ||
      conceptRec.dueAt <= store.turn ||
      conceptRec.lastWrong;

    pushUpTo(shuffle(urgent));
    pushUpTo(shuffle(due));
    pushUpTo(shuffle(unseen));

    if (picked.length < SMART_BATCH_SIZE) {
      rest.sort((a, b) => a.box - b.box || a.dueAt - b.dueAt);
      pushUpTo(rest.map((x) => x.id));
    }

    const finalQueue = shuffle(picked);
    if (conceptNeeded && !finalQueue.includes("q001") && finalQueue.length > 0) {
      finalQueue[Math.floor(Math.random() * Math.min(5, finalQueue.length))] = "q001";
    }
    return finalQueue;
  }

  function startStudySession(mode) {
    currentMode = mode;
    activeSessionKind = "study";
    queue = buildQueue(mode);
    queueIndex = 0;
    sessionAnswered = 0;
    sessionCorrect = 0;
    sessionWrong = 0;
    hasActiveSession = queue.length > 0;

    const modeNames = {
      smart: "Repaso inteligente",
      weak: "Errores y difíciles",
      sprint: "Sesión corta (20)",
      concept: "Concepto de Administración",
      all: "Banco completo"
    };

    if (queue.length === 0) {
      showView("study", modeNames[mode] || "Estudio");
      showSummary(true);
      return;
    }

    el.summaryCard.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    showView("study", modeNames[mode] || "Estudio");
    renderCurrentQuestion();
  }

  function startFlashcardSession() {
    currentMode = "smart";
    activeSessionKind = "flashcards";
    queue = buildQueue("smart");
    queueIndex = 0;
    sessionAnswered = 0;
    sessionCorrect = 0;
    sessionWrong = 0;
    hasActiveSession = queue.length > 0;

    showView("flashcards", "Tarjetas rápidas");
    renderCurrentFlashcard();
  }

  // ==================== MODO ESTUDIO (MCQ + CONCEPTO) ====================
  function renderCurrentQuestion() {
    if (queueIndex >= queue.length) {
      hasActiveSession = false;
      showSummary(false);
      return;
    }

    const qId = queue[queueIndex];
    currentItem = QUESTIONS.find((q) => q.id === qId);
    currentResolved = false;

    const rec = getRecord(currentItem.id);
    el.qCounter.textContent = `${queueIndex + 1} / ${queue.length}`;
    el.qMemoryState.textContent = rec.attempts === 0 ? "Nueva" : BOX_LABELS[rec.box];
    el.qMemoryState.className = `memory-dot level-${rec.box}`;

    el.btnFlag.setAttribute("aria-pressed", rec.flagged ? "true" : "false");
    el.btnFlag.textContent = rec.flagged ? "Difícil ✓" : "Difícil";

    el.qText.textContent = currentItem.q;

    el.feedbackBox.classList.add("hidden");
    el.feedbackBox.classList.remove("is-ok", "is-err");
    el.confidenceRow.classList.add("hidden");
    el.btnMarkDoubt.classList.remove("active");
    el.btnMarkDoubt.textContent = "Repasar pronto";
    el.btnNext.disabled = true;
    el.btnSkip.disabled = false;

    updateStatsUI();

    if (currentItem.type === "recall") {
      renderRecallQuestion();
    } else {
      renderMcqQuestion();
    }
  }

  function renderMcqQuestion() {
    el.recallBox.classList.add("hidden");
    el.optionsList.classList.remove("hidden");
    el.optionsList.innerHTML = "";

    const shuffledIndices = shuffle([0, 1, 2, 3]);
    shuffledIndices.forEach((origIdx, posIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.origIdx = String(origIdx);
      btn.dataset.posIdx = String(posIdx);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[posIdx];

      const label = document.createElement("span");
      label.className = "option-label";
      label.textContent = currentItem.options[origIdx];

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener("click", () => handleMcqAnswer(btn, origIdx));
      el.optionsList.appendChild(btn);
    });
  }

  function handleMcqAnswer(selectedBtn, origIdx) {
    if (currentResolved) return;
    currentResolved = true;

    const isCorrect = origIdx === currentItem.correct;
    const buttons = Array.from(el.optionsList.querySelectorAll(".option-btn"));

    buttons.forEach((btn) => {
      btn.disabled = true;
      const idx = Number(btn.dataset.origIdx);
      if (idx === currentItem.correct) {
        btn.classList.add("correct");
      } else if (btn === selectedBtn && !isCorrect) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dimmed");
      }
    });

    recordOutcome(currentItem.id, isCorrect);

    el.feedbackBox.classList.remove("hidden");
    el.feedbackBox.classList.toggle("is-ok", isCorrect);
    el.feedbackBox.classList.toggle("is-err", !isCorrect);
    el.feedbackStatus.textContent = isCorrect ? "Correcto" : "Incorrecto — volverá pronto";
    el.feedbackCue.textContent = currentItem.cue;

    if (isCorrect) {
      el.confidenceRow.classList.remove("hidden");
    }

    el.btnNext.disabled = false;
    el.btnSkip.disabled = true;
    updateStatsUI();
    el.feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderRecallQuestion() {
    el.optionsList.classList.add("hidden");
    el.recallBox.classList.remove("hidden");
    el.recallInput.value = "";
    el.recallInput.disabled = false;
    el.recallHint.classList.add("hidden");
    el.recallResult.classList.add("hidden");
    el.btnRecallCheck.disabled = false;
    el.btnRecallHint.textContent = "Ver estructura (7 partes)";

    document.querySelectorAll(".grade-btn[data-grade]").forEach((b) => {
      b.classList.remove("selected");
      b.disabled = false;
    });
  }

  function checkRecallAnswer() {
    const userNorm = normalizeText(el.recallInput.value);
    el.chunkChecklist.innerHTML = "";

    currentItem.chunks.forEach((chunk) => {
      const chip = document.createElement("span");
      const matched =
        userNorm.length > 0 &&
        chunk.keywords.some((kw) => userNorm.includes(normalizeText(kw)));
      chip.className = `chunk-chip ${userNorm.length === 0 ? "" : matched ? "hit" : "miss"}`;
      chip.textContent = matched ? `✓ ${chunk.label}` : chunk.label;
      el.chunkChecklist.appendChild(chip);
    });

    el.officialConceptText.textContent = currentItem.answer;
    el.recallResult.classList.remove("hidden");
    el.btnRecallCheck.disabled = true;
    el.recallResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function handleRecallGrade(grade) {
    if (currentResolved) return;
    currentResolved = true;

    document.querySelectorAll(".grade-btn[data-grade]").forEach((b) => {
      b.classList.toggle("selected", b.dataset.grade === grade);
      b.disabled = true;
    });

    el.recallInput.disabled = true;
    const isCorrect = grade === "good";
    recordOutcome(currentItem.id, isCorrect, grade === "hard");

    el.feedbackBox.classList.remove("hidden");
    el.feedbackBox.classList.toggle("is-ok", isCorrect);
    el.feedbackBox.classList.toggle("is-err", !isCorrect);
    el.feedbackStatus.textContent =
      grade === "good"
        ? "Dominado en esta ronda"
        : grade === "hard"
        ? "Anotado para reforzar pronto"
        : "Reprogramado para repaso inmediato";
    el.feedbackCue.textContent = currentItem.cue;

    el.btnNext.disabled = false;
    el.btnSkip.disabled = true;
    updateStatsUI();
    el.feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function scheduleRequeue(id, offset) {
    if (currentMode === "concept") return;
    const count = requeuedInSession[id] || 0;
    if (count >= 2) return;
    requeuedInSession[id] = count + 1;

    const targetPos = Math.min(queue.length, queueIndex + offset);
    const nextSlice = queue.slice(queueIndex + 1, queueIndex + offset + 2);
    if (!nextSlice.includes(id)) {
      queue.splice(targetPos, 0, id);
    }
  }

  function recordOutcome(id, isCorrect, partialHard = false) {
    store.turn += 1;
    const rec = getRecord(id);
    rec.attempts += 1;
    sessionAnswered += 1;

    if (isCorrect) {
      rec.correct += 1;
      rec.lastWrong = false;
      rec.box = Math.min(3, rec.box + 1);
      rec.dueAt = store.turn + BOX_GAPS[rec.box];
      store.streak += 1;
      sessionCorrect += 1;
    } else {
      rec.lastWrong = true;
      rec.box = partialHard ? Math.min(1, rec.box) : 0;
      rec.dueAt = store.turn + 2;
      if (!partialHard) store.streak = 0;
      sessionWrong += 1;
      scheduleRequeue(id, partialHard ? 5 : 3);
    }

    saveStore();
  }

  function showSummary(emptyWeak) {
    el.questionCard.classList.add("hidden");
    el.bottomBar.classList.add("hidden");
    el.summaryCard.classList.remove("hidden");
    el.progressFill.style.width = "100%";

    if (emptyWeak) {
      el.summaryTitle.textContent = "Sin errores pendientes";
      el.summarySub.textContent = "No tienes preguntas falladas ni marcadas como difíciles.";
      el.sumCorrect.textContent = "0";
      el.sumWrong.textContent = "0";
      el.sumRate.textContent = "100%";
      el.btnReviewMistakes.classList.add("hidden");
      return;
    }

    const rate = sessionAnswered > 0 ? Math.round((sessionCorrect / sessionAnswered) * 100) : 0;
    el.summaryTitle.textContent = "Ronda completada";
    el.summarySub.textContent =
      sessionWrong > 0
        ? "Las preguntas falladas se priorizarán en tu siguiente ronda."
        : "Buen ritmo de retención en esta ronda.";
    el.sumCorrect.textContent = String(sessionCorrect);
    el.sumWrong.textContent = String(sessionWrong);
    el.sumRate.textContent = `${rate}%`;

    const hasWeak = getWeakIds().length > 0;
    el.btnReviewMistakes.classList.toggle("hidden", !hasWeak);
  }

  function goNext() {
    if (!currentResolved) return;
    queueIndex += 1;
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function skipCurrent() {
    if (currentResolved || queueIndex >= queue.length) return;
    const skipped = queue.splice(queueIndex, 1)[0];
    const insertAt = Math.min(queue.length, queueIndex + 6);
    queue.splice(insertAt, 0, skipped);
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== TARJETAS RÁPIDAS (FLASHCARDS) ====================
  function renderCurrentFlashcard() {
    if (queueIndex >= queue.length) {
      hasActiveSession = false;
      showView("study", "Tarjetas rápidas");
      showSummary(false);
      return;
    }

    const qId = queue[queueIndex];
    currentItem = QUESTIONS.find((q) => q.id === qId);
    fcRevealed = false;

    const rec = getRecord(currentItem.id);
    el.fcCounter.textContent = `${queueIndex + 1} / ${queue.length}`;
    el.fcMemoryState.textContent = rec.attempts === 0 ? "Nueva" : BOX_LABELS[rec.box];
    el.fcMemoryState.className = `memory-dot level-${rec.box}`;

    el.fcBtnFlag.setAttribute("aria-pressed", rec.flagged ? "true" : "false");
    el.fcBtnFlag.textContent = rec.flagged ? "Difícil ✓" : "Difícil";

    el.flashcardBtn.setAttribute("aria-expanded", "false");
    el.fcSideLabel.textContent = "Pregunta · Toca para revelar";
    el.fcQuestion.textContent = currentItem.q;
    el.fcAnswerWrap.classList.add("hidden");
    el.fcAnswer.textContent =
      currentItem.type === "recall"
        ? currentItem.answer
        : currentItem.options[currentItem.correct];
    el.fcCue.textContent = currentItem.cue;

    el.fcRevealBtn.classList.remove("hidden");
    el.fcGradeRow.classList.add("hidden");
    updateStatsUI();
  }

  function revealFlashcard() {
    if (fcRevealed) return;
    fcRevealed = true;
    el.flashcardBtn.setAttribute("aria-expanded", "true");
    el.fcSideLabel.textContent = "Respuesta · Evalúa qué tanto la sabías";
    el.fcAnswerWrap.classList.remove("hidden");
    el.fcRevealBtn.classList.add("hidden");
    el.fcGradeRow.classList.remove("hidden");
  }

  function gradeFlashcard(grade) {
    if (!fcRevealed || !currentItem) return;
    const isCorrect = grade === "good";
    recordOutcome(currentItem.id, isCorrect, grade === "hard");
    queueIndex += 1;
    renderCurrentFlashcard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== RESÚMENES INTERACTIVOS POR TEMA ====================
  function renderMenuTopics() {
    el.menuTopicList.innerHTML = "";
    TOPIC_SUMMARIES.forEach((topic) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "topic-item-btn";

      const textWrap = document.createElement("div");
      textWrap.className = "topic-item-text";

      const title = document.createElement("span");
      title.className = "topic-item-title";
      title.textContent = topic.title;

      const sub = document.createElement("span");
      sub.className = "topic-item-sub";
      sub.textContent = topic.subtitle;

      const arrow = document.createElement("span");
      arrow.className = "topic-arrow";
      arrow.textContent = "→";

      textWrap.appendChild(title);
      textWrap.appendChild(sub);
      btn.appendChild(textWrap);
      btn.appendChild(arrow);

      btn.addEventListener("click", () => openTopicSummary(topic.id));
      el.menuTopicList.appendChild(btn);
    });
  }

  function formatClozeHtml(rawHtml) {
    // Escapa solo si no viene HTML intencional simple (<strong>), reemplazando {{clave}}
    return rawHtml.replace(/\{\{(.+?)\}\}/g, (_, keyText) => {
      const cls = clozeActive ? "cloze masked" : "cloze";
      return `<span class="${cls}" tabindex="${clozeActive ? "0" : "-1"}">${escapeHtml(keyText)}</span>`;
    });
  }

  function renderTopicTabs() {
    el.topicTabs.innerHTML = "";
    TOPIC_SUMMARIES.forEach((topic) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = `topic-tab ${topic.id === currentTopicId ? "active" : ""}`;
      tab.textContent = topic.shortTitle;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(topic.id === currentTopicId));
      tab.addEventListener("click", () => {
        currentTopicId = topic.id;
        renderTopicTabs();
        renderActiveTopic();
      });
      el.topicTabs.appendChild(tab);
    });
  }

  function renderActiveTopic() {
    const topic = TOPIC_SUMMARIES.find((t) => t.id === currentTopicId) || TOPIC_SUMMARIES[0];
    let html = `<h2>${escapeHtml(topic.title)}</h2><p class="topic-lead">${escapeHtml(topic.subtitle)}</p>`;

    topic.blocks.forEach((block) => {
      html += `<section class="sum-block"><h3>${escapeHtml(block.heading)}</h3><ul class="sum-list">`;
      block.items.forEach((item) => {
        html += `<li>${formatClozeHtml(item)}</li>`;
      });
      html += `</ul>`;
      if (block.tip) {
        html += `<div class="sum-tip">${escapeHtml(block.tip)}</div>`;
      }
      html += `</section>`;
    });

    el.topicContent.innerHTML = html;

    el.topicContent.querySelectorAll(".cloze.masked").forEach((span) => {
      const reveal = () => {
        if (!span.classList.contains("masked")) return;
        span.classList.remove("masked");
        span.classList.add("revealed");
      };
      span.addEventListener("click", reveal);
      span.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          reveal();
        }
      });
    });
  }

  function openTopicSummary(topicId) {
    currentTopicId = topicId || TOPIC_SUMMARIES[0].id;
    renderTopicTabs();
    renderActiveTopic();
    showView("topics", "Resumen por tema");
  }

  // ==================== EVENTOS GLOBALES ====================
  el.btnBackMenu.addEventListener("click", () => {
    showView("menu");
  });

  el.btnStats.addEventListener("click", () => {
    const isHidden = el.drawer.classList.toggle("hidden");
    el.btnStats.setAttribute("aria-expanded", String(!isHidden));
    el.resetConfirm.classList.add("hidden");
    el.btnResetAsk.classList.remove("hidden");
  });

  el.btnResetAsk.addEventListener("click", () => {
    el.btnResetAsk.classList.add("hidden");
    el.resetConfirm.classList.remove("hidden");
  });

  el.btnResetNo.addEventListener("click", () => {
    el.resetConfirm.classList.add("hidden");
    el.btnResetAsk.classList.remove("hidden");
  });

  el.btnResetYes.addEventListener("click", () => {
    store = defaultStore();
    saveStore();
    hasActiveSession = false;
    queue = [];
    queueIndex = 0;
    el.resetConfirm.classList.add("hidden");
    el.btnResetAsk.classList.remove("hidden");
    el.drawer.classList.add("hidden");
    el.btnStats.setAttribute("aria-expanded", "false");
    showView("menu");
  });

  // Botones del menú de estudio
  document.querySelectorAll(".menu-card[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      if (action === "study") {
        startStudySession(btn.dataset.mode || "smart");
      } else if (action === "flashcards") {
        startFlashcardSession();
      } else if (action === "concept") {
        startStudySession("concept");
      }
    });
  });

  el.btnResume.addEventListener("click", () => {
    if (!hasActiveSession || queueIndex >= queue.length) return;
    if (activeSessionKind === "flashcards") {
      showView("flashcards", "Tarjetas rápidas");
      renderCurrentFlashcard();
    } else {
      if (currentResolved) {
        queueIndex += 1;
      }
      el.summaryCard.classList.add("hidden");
      el.questionCard.classList.remove("hidden");
      showView("study", "Continuando sesión");
      renderCurrentQuestion();
    }
  });

  function toggleCurrentFlag(buttonEl) {
    if (!currentItem) return;
    const rec = getRecord(currentItem.id);
    rec.flagged = !rec.flagged;
    if (rec.flagged) {
      rec.box = Math.min(rec.box, 1);
      scheduleRequeue(currentItem.id, 4);
    }
    saveStore();
    buttonEl.setAttribute("aria-pressed", rec.flagged ? "true" : "false");
    buttonEl.textContent = rec.flagged ? "Difícil ✓" : "Difícil";
    updateStatsUI();
  }

  el.btnFlag.addEventListener("click", () => toggleCurrentFlag(el.btnFlag));
  el.fcBtnFlag.addEventListener("click", () => toggleCurrentFlag(el.fcBtnFlag));

  el.btnMarkDoubt.addEventListener("click", () => {
    if (!currentItem || !currentResolved) return;
    const rec = getRecord(currentItem.id);
    rec.box = 1;
    rec.dueAt = store.turn + 3;
    saveStore();
    scheduleRequeue(currentItem.id, 4);
    el.btnMarkDoubt.classList.add("active");
    el.btnMarkDoubt.textContent = "Reprogramada ✓";
    updateStatsUI();
  });

  el.btnRecallHint.addEventListener("click", () => {
    const hidden = el.recallHint.classList.toggle("hidden");
    el.btnRecallHint.textContent = hidden ? "Ver estructura (7 partes)" : "Ocultar estructura";
  });

  el.recallInput.addEventListener("focus", () => {
    document.body.classList.add("typing-recall");
  });

  el.recallInput.addEventListener("blur", () => {
    document.body.classList.remove("typing-recall");
  });

  el.btnRecallCheck.addEventListener("click", checkRecallAnswer);

  document.querySelectorAll(".grade-btn[data-grade]").forEach((btn) => {
    btn.addEventListener("click", () => handleRecallGrade(btn.dataset.grade));
  });

  el.btnNext.addEventListener("click", goNext);
  el.btnSkip.addEventListener("click", skipCurrent);

  el.btnContinueSmart.addEventListener("click", () => {
    if (activeSessionKind === "flashcards") startFlashcardSession();
    else startStudySession("smart");
  });
  el.btnReviewMistakes.addEventListener("click", () => startStudySession("weak"));
  el.btnSummaryMenu.addEventListener("click", () => showView("menu"));

  // Flashcards eventos
  el.flashcardBtn.addEventListener("click", revealFlashcard);
  el.fcRevealBtn.addEventListener("click", revealFlashcard);
  document.querySelectorAll(".grade-btn[data-fc-grade]").forEach((btn) => {
    btn.addEventListener("click", () => gradeFlashcard(btn.dataset.fcGrade));
  });

  // Resúmenes eventos
  el.btnToggleCloze.addEventListener("click", () => {
    clozeActive = !clozeActive;
    el.btnToggleCloze.setAttribute("aria-pressed", String(clozeActive));
    el.btnToggleCloze.textContent = clozeActive ? "Mostrar claves" : "Ocultar claves";
    renderActiveTopic();
  });
  el.btnTopicStudy.addEventListener("click", () => startStudySession("smart"));

  // Atajos de teclado en escritorio
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === el.recallInput) return;

    if (activeView === "study" && el.summaryCard.classList.contains("hidden")) {
      if (!currentResolved && currentItem && currentItem.type === "mcq") {
        const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined) {
          const btn = el.optionsList.querySelector(`.option-btn[data-pos-idx="${idx}"]`);
          if (btn && !btn.disabled) btn.click();
        }
      } else if (currentResolved && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        goNext();
      }
    } else if (activeView === "flashcards") {
      if (!fcRevealed && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        revealFlashcard();
      } else if (fcRevealed) {
        if (e.key === "1") gradeFlashcard("again");
        else if (e.key === "2") gradeFlashcard("hard");
        else if (e.key === "3") gradeFlashcard("good");
      }
    }
  });

  // Inicialización
  renderMenuTopics();
  showView("menu");
})();
