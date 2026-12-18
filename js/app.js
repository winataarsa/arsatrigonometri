/* ==========================================================================
   TrigoBank 300 — Main Interactive Application
   ========================================================================== */
(function () {
  'use strict';

  const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E'];

  const state = {
    allQuestions: [],
    activeView: 'bank',
    // Bank filters
    search: '',
    topicId: 'all',
    level: 'all',
    diagram: 'all',
    perPage: 15,
    page: 1,
    showAllSolutions: false,
    expandedSolutions: new Set(),
    selectedIds: new Set(),
    // Quiz state
    quiz: null,
    // Print studio
    printSeed: 1,
    cachedPrintList: []
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function $(id) {
    return document.getElementById(id);
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMath(text) {
    return window.TrigMath ? window.TrigMath.render(text) : escHtml(text);
  }

  function renderDiagram(spec) {
    return window.TrigDiagrams && spec ? window.TrigDiagrams.render(spec) : '';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  function shuffleArray(arr, seedOffset) {
    const copy = arr.slice();
    let s = (Date.now() + (seedOffset || 1) * 9973) % 2147483647;
    function rnd() {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    }
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Picks N questions respecting 20% L1, 50% L2, 30% L3 and ~25% illustrated!
   */
  function pickProportionalSet(totalCount, seedOffset) {
    const wantL1 = Math.round(totalCount * 0.2);
    const wantL2 = Math.round(totalCount * 0.5);
    const wantL3 = totalCount - wantL1 - wantL2;

    function pickForLevel(level, count) {
      const wantDiag = Math.round(count * 0.25);
      const wantNoDiag = count - wantDiag;
      const poolDiag = shuffleArray(
        state.allQuestions.filter(function (q) {
          return q.level === level && q.hasDiagram;
        }),
        seedOffset + 11
      );
      const poolNoDiag = shuffleArray(
        state.allQuestions.filter(function (q) {
          return q.level === level && !q.hasDiagram;
        }),
        seedOffset + 23
      );
      const picked = poolDiag.slice(0, wantDiag).concat(poolNoDiag.slice(0, wantNoDiag));
      return picked;
    }

    const result = pickForLevel('L1', wantL1)
      .concat(pickForLevel('L2', wantL2))
      .concat(pickForLevel('L3', wantL3));
    return result.sort(function (a, b) {
      const order = { L1: 1, L2: 2, L3: 3 };
      return order[a.level] - order[b.level] || a.id - b.id;
    });
  }

  /* ------------------------------------------------------------------------
     Data Loading & Initialization
     ------------------------------------------------------------------------ */
  function loadQuestions() {
    const batches = window.TRIG_BANK_BATCHES || {};
    const combined = [];
    ['batch1', 'batch2', 'batch3', 'batch4', 'batch5'].forEach(function (k) {
      if (Array.isArray(batches[k])) {
        batches[k].forEach(function (q) {
          combined.push(q);
        });
      }
    });
    combined.sort(function (a, b) {
      return a.id - b.id;
    });
    state.allQuestions = combined;
  }

  function populateTopicDropdowns() {
    const topics = window.TRIG_TOPICS || [];
    const bankSel = $('filter-topic');
    const quizSel = $('quiz-topic');
    topics.forEach(function (t) {
      const opt1 = document.createElement('option');
      opt1.value = String(t.id);
      opt1.textContent = t.id + '. ' + t.name;
      bankSel.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = String(t.id);
      opt2.textContent = t.id + '. ' + t.shortName + ' (' + t.grade + ')';
      quizSel.appendChild(opt2);
    });
  }

  function updateKPIs() {
    const all = state.allQuestions;
    const total = all.length;
    const l1 = all.filter(function (q) { return q.level === 'L1'; }).length;
    const l2 = all.filter(function (q) { return q.level === 'L2'; }).length;
    const l3 = all.filter(function (q) { return q.level === 'L3'; }).length;
    const diag = all.filter(function (q) { return q.hasDiagram; }).length;
    const pct = function (n) { return total ? Math.round((n * 1000) / total) / 10 + '%' : '0%'; };

    $('stat-total').textContent = total;
    $('nav-count-all').textContent = total;
    $('stat-l1').textContent = l1;
    $('stat-l1-pct').textContent = pct(l1);
    $('stat-l2').textContent = l2;
    $('stat-l2-pct').textContent = pct(l2);
    $('stat-l3').textContent = l3;
    $('stat-l3-pct').textContent = pct(l3);
    $('stat-diag').textContent = diag;
    $('stat-diag-pct').textContent = pct(diag);
  }

  function updateSelectedCounters() {
    const cnt = state.selectedIds.size;
    $('nav-count-selected').textContent = cnt;
    $('selected-inline-count').textContent = cnt;
    const printSrc = $('print-source');
    if (printSrc) {
      const selOpt = printSrc.querySelector('option[value="selected"]');
      if (selOpt) {
        selOpt.textContent = 'Soal Terpilih di Keranjang (' + cnt + ' soal)';
      }
    }
  }

  /* ------------------------------------------------------------------------
     Filtering & Bank Soal Rendering
     ------------------------------------------------------------------------ */
  function getFilteredQuestions() {
    const qLower = state.search.trim().toLowerCase();
    return state.allQuestions.filter(function (q) {
      if (state.topicId !== 'all' && String(q.topicId) !== state.topicId) return false;
      if (state.level !== 'all' && q.level !== state.level) return false;
      if (state.diagram === 'with' && !q.hasDiagram) return false;
      if (state.diagram === 'without' && q.hasDiagram) return false;
      if (qLower) {
        const hay = [
          q.code,
          q.topic,
          q.subtopic,
          q.indicator,
          q.question,
          q.explanation,
          q.cognitiveTag
        ]
          .join(' ')
          .toLowerCase();
        if (hay.indexOf(qLower) === -1) return false;
      }
      return true;
    });
  }

  function renderQuestionCard(q, idxNum) {
    const isExpanded = state.showAllSolutions || state.expandedSolutions.has(q.id);
    const isSelected = state.selectedIds.has(q.id);
    const levelLabel =
      q.level === 'L1'
        ? 'L1 · Pemahaman'
        : q.level === 'L2'
        ? 'L2 · Aplikasi'
        : 'L3 · Penalaran HOTS';

    let optsHtml = '';
    OPTION_KEYS.forEach(function (k) {
      const isCorrect = isExpanded && q.answer === k;
      optsHtml +=
        '<div class="q-option' +
        (isCorrect ? ' is-correct' : '') +
        '">' +
        '<span class="q-option-letter">' +
        k +
        '</span>' +
        '<div class="q-option-text">' +
        renderMath(q.options[k]) +
        '</div>' +
        '</div>';
    });

    const diagramHtml = q.hasDiagram && q.diagram ? renderDiagram(q.diagram) : '';

    const solutionHtml = isExpanded
      ? '<div class="q-solution">' +
        '<div class="q-solution-header">Kunci Jawaban: ' +
        q.answer +
        '</div>' +
        '<div>' +
        renderMath(q.explanation) +
        '</div>' +
        '</div>'
      : '';

    return (
      '<article class="q-card' +
      (isSelected ? ' selected-for-exam' : '') +
      '" data-qid="' +
      q.id +
      '">' +
      '<div class="q-header">' +
      '<div class="q-meta">' +
      '<span class="q-num">' +
      idxNum +
      '</span>' +
      '<span class="badge badge-code">' +
      escHtml(q.code) +
      '</span>' +
      '<span class="badge badge-' +
      q.level +
      '">' +
      levelLabel +
      '</span>' +
      '<span class="badge badge-topic">T' +
      q.topicId +
      ': ' +
      escHtml(q.subtopic) +
      '</span>' +
      '<span class="badge badge-grade">' +
      escHtml(q.grade) +
      '</span>' +
      (q.hasDiagram ? '<span class="badge badge-diag">Bergambar SVG</span>' : '') +
      '</div>' +
      '<div class="q-actions">' +
      '<button type="button" class="btn btn-sm ' +
      (isSelected ? 'btn-primary' : '') +
      '" data-action="toggle-select" data-qid="' +
      q.id +
      '">' +
      (isSelected ? '✓ Di Paket Cetak' : '+ Paket Cetak') +
      '</button>' +
      '</div>' +
      '</div>' +
      '<p class="q-indicator"><strong>Indikator (' +
      escHtml(q.cognitiveTag) +
      '):</strong> ' +
      escHtml(q.indicator) +
      '</p>' +
      '<div class="q-stem">' +
      renderMath(q.question) +
      '</div>' +
      diagramHtml +
      '<div class="q-options">' +
      optsHtml +
      '</div>' +
      '<div class="q-footer">' +
      '<span style="font-size:0.8rem; color:var(--text-muted);">' +
      escHtml(q.topic) +
      '</span>' +
      '<button type="button" class="btn btn-sm btn-soft" data-action="toggle-solution" data-qid="' +
      q.id +
      '">' +
      (isExpanded ? 'Sembunyikan Pembahasan' : 'Lihat Kunci & Pembahasan') +
      '</button>' +
      '</div>' +
      solutionHtml +
      '</article>'
    );
  }

  function renderBankView() {
    const filtered = getFilteredQuestions();
    const total = filtered.length;
    const perPage = Number(state.perPage) || 15;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * perPage;
    const slice = filtered.slice(start, start + perPage);

    const fL1 = filtered.filter(function (q) { return q.level === 'L1'; }).length;
    const fL2 = filtered.filter(function (q) { return q.level === 'L2'; }).length;
    const fL3 = filtered.filter(function (q) { return q.level === 'L3'; }).length;
    const fDiag = filtered.filter(function (q) { return q.hasDiagram; }).length;

    $('bank-result-count').innerHTML =
      'Menampilkan <strong>' +
      (total ? start + 1 + '–' + Math.min(total, start + perPage) : 0) +
      '</strong> dari <strong>' +
      total +
      '</strong> soal cocok ' +
      '<span style="color:var(--text-muted); font-size:0.82rem;">(L1: ' +
      fL1 +
      ' · L2: ' +
      fL2 +
      ' · L3: ' +
      fL3 +
      ' · Bergambar: ' +
      fDiag +
      ')</span>';

    const listEl = $('question-list');
    if (!slice.length) {
      listEl.innerHTML =
        '<div class="empty-state"><p style="font-weight:700; margin:0 0 0.35rem;">Tidak ada soal yang cocok dengan filter.</p><p style="margin:0;">Coba ubah kata kunci atau klik Reset Filter.</p></div>';
    } else {
      listEl.innerHTML = slice
        .map(function (q, i) {
          return renderQuestionCard(q, start + i + 1);
        })
        .join('');
    }

    // Pagination controls
    const pagEl = $('bank-pagination');
    if (totalPages <= 1) {
      pagEl.classList.add('hidden');
    } else {
      pagEl.classList.remove('hidden');
      let btns = '';
      btns +=
        '<button type="button" class="page-btn" data-page="' +
        (state.page - 1) +
        '"' +
        (state.page <= 1 ? ' disabled' : '') +
        '>‹</button>';

      const windowSize = 5;
      let pStart = Math.max(1, state.page - 2);
      let pEnd = Math.min(totalPages, pStart + windowSize - 1);
      if (pEnd - pStart < windowSize - 1) pStart = Math.max(1, pEnd - windowSize + 1);

      if (pStart > 1) {
        btns += '<button type="button" class="page-btn" data-page="1">1</button>';
        if (pStart > 2) btns += '<span style="padding:0 0.25rem; color:var(--text-muted);">…</span>';
      }
      for (let p = pStart; p <= pEnd; p++) {
        btns +=
          '<button type="button" class="page-btn' +
          (p === state.page ? ' active' : '') +
          '" data-page="' +
          p +
          '">' +
          p +
          '</button>';
      }
      if (pEnd < totalPages) {
        if (pEnd < totalPages - 1) btns += '<span style="padding:0 0.25rem; color:var(--text-muted);">…</span>';
        btns += '<button type="button" class="page-btn" data-page="' + totalPages + '">' + totalPages + '</button>';
      }

      btns +=
        '<button type="button" class="page-btn" data-page="' +
        (state.page + 1) +
        '"' +
        (state.page >= totalPages ? ' disabled' : '') +
        '>›</button>';

      pagEl.innerHTML =
        '<div style="font-size:0.84rem; color:var(--text-muted);">Halaman <strong>' +
        state.page +
        '</strong> dari <strong>' +
        totalPages +
        '</strong></div><div class="page-buttons">' +
        btns +
        '</div>';
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 2: INTERACTIVE QUIZ / LATIHAN MODE
     ------------------------------------------------------------------------ */
  function startQuiz(questions, title) {
    if (!questions.length) {
      showToast('Tidak ada soal yang memenuhi kriteria latihan.');
      return;
    }
    state.quiz = {
      title: title,
      questions: questions,
      answers: {},
      currentIdx: 0,
      submitted: false,
      startedAt: Date.now()
    };
    $('quiz-setup').classList.add('hidden');
    $('quiz-result').classList.add('hidden');
    $('quiz-active').classList.remove('hidden');
    renderQuizActive();
  }

  function renderQuizActive() {
    const qz = state.quiz;
    if (!qz) return;
    const q = qz.questions[qz.currentIdx];
    const total = qz.questions.length;
    const answeredCount = Object.keys(qz.answers).length;
    const userChoice = qz.answers[q.id];

    let optsHtml = '';
    OPTION_KEYS.forEach(function (k) {
      const selected = userChoice === k;
      optsHtml +=
        '<div class="q-option interactive' +
        (selected ? ' is-selected' : '') +
        '" data-quiz-opt="' +
        k +
        '">' +
        '<span class="q-option-letter">' +
        k +
        '</span>' +
        '<div>' +
        renderMath(q.options[k]) +
        '</div>' +
        '</div>';
    });

    let navDots = '';
    qz.questions.forEach(function (item, idx) {
      const isCur = idx === qz.currentIdx;
      const isAns = !!qz.answers[item.id];
      navDots +=
        '<button type="button" class="quiz-nav-dot' +
        (isCur ? ' current' : '') +
        (isAns ? ' answered' : '') +
        '" data-quiz-jump="' +
        idx +
        '">' +
        (idx + 1) +
        '</button>';
    });

    $('quiz-active').innerHTML =
      '<div class="quiz-layout">' +
      '<div class="q-card">' +
      '<div class="q-header">' +
      '<div class="q-meta">' +
      '<span class="q-num">Soal ' +
      (qz.currentIdx + 1) +
      ' / ' +
      total +
      '</span>' +
      '<span class="badge badge-code">' +
      escHtml(q.code) +
      '</span>' +
      '<span class="badge badge-' +
      q.level +
      '">' +
      q.level +
      '</span>' +
      '<span class="badge badge-topic">' +
      escHtml(q.subtopic) +
      '</span>' +
      (q.hasDiagram ? '<span class="badge badge-diag">Bergambar SVG</span>' : '') +
      '</div>' +
      '<button type="button" class="btn btn-sm" id="btn-quit-quiz">Keluar</button>' +
      '</div>' +
      '<div class="q-stem">' +
      renderMath(q.question) +
      '</div>' +
      (q.hasDiagram && q.diagram ? renderDiagram(q.diagram) : '') +
      '<div class="q-options">' +
      optsHtml +
      '</div>' +
      '<div class="q-footer">' +
      '<button type="button" class="btn" id="btn-quiz-prev"' +
      (qz.currentIdx === 0 ? ' disabled' : '') +
      '>← Sebelumnya</button>' +
      '<div style="display:flex; gap:0.5rem;">' +
      (qz.currentIdx < total - 1
        ? '<button type="button" class="btn btn-primary" id="btn-quiz-next">Berikutnya →</button>'
        : '<button type="button" class="btn btn-success" id="btn-quiz-finish">Selesai &amp; Nilai</button>') +
      '</div>' +
      '</div>' +
      '</div>' +
      '<aside class="panel" style="margin-bottom:0;">' +
      '<div style="font-weight:800; font-size:0.95rem;">' +
      escHtml(qz.title) +
      '</div>' +
      '<div style="font-size:0.82rem; color:var(--text-muted); margin-top:0.2rem;">Terjawab: <strong>' +
      answeredCount +
      ' / ' +
      total +
      '</strong></div>' +
      '<div class="quiz-nav-grid">' +
      navDots +
      '</div>' +
      '<button type="button" class="btn btn-success" style="width:100%;" id="btn-quiz-submit-side">Kumpulkan Jawaban</button>' +
      '</aside>' +
      '</div>';
  }

  function finishQuiz() {
    const qz = state.quiz;
    if (!qz) return;
    qz.submitted = true;
    const total = qz.questions.length;
    let correct = 0;
    const byLevel = {
      L1: { total: 0, ok: 0 },
      L2: { total: 0, ok: 0 },
      L3: { total: 0, ok: 0 }
    };

    qz.questions.forEach(function (q) {
      byLevel[q.level].total++;
      if (qz.answers[q.id] === q.answer) {
        correct++;
        byLevel[q.level].ok++;
      }
    });

    const score = Math.round((correct * 100) / total);
    const elapsedSec = Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000));
    const mins = Math.floor(elapsedSec / 60);
    const secs = elapsedSec % 60;

    let reviewHtml = '';
    qz.questions.forEach(function (q, idx) {
      const userAns = qz.answers[q.id] || null;
      const isOk = userAns === q.answer;
      let optsHtml = '';
      OPTION_KEYS.forEach(function (k) {
        let cls = 'q-option';
        if (k === q.answer) cls += ' is-correct';
        else if (userAns === k && !isOk) cls += ' is-wrong';
        optsHtml +=
          '<div class="' +
          cls +
          '"><span class="q-option-letter">' +
          k +
          '</span><div>' +
          renderMath(q.options[k]) +
          '</div></div>';
      });
      reviewHtml +=
        '<article class="q-card">' +
        '<div class="q-header"><div class="q-meta">' +
        '<span class="q-num">' +
        (idx + 1) +
        '</span>' +
        '<span class="badge badge-code">' +
        escHtml(q.code) +
        '</span>' +
        '<span class="badge badge-' +
        q.level +
        '">' +
        q.level +
        '</span>' +
        '<span class="badge" style="background:' +
        (isOk ? 'var(--success-bg); color:var(--success); border-color:var(--success-border);' : 'var(--danger-bg); color:var(--danger); border-color:var(--danger-border);') +
        '">' +
        (isOk ? 'Benar' : userAns ? 'Salah (Jawaban Anda: ' + userAns + ')' : 'Tidak Dijawab') +
        '</span>' +
        '</div></div>' +
        '<div class="q-stem">' +
        renderMath(q.question) +
        '</div>' +
        (q.hasDiagram && q.diagram ? renderDiagram(q.diagram) : '') +
        '<div class="q-options">' +
        optsHtml +
        '</div>' +
        '<div class="q-solution"><div class="q-solution-header">Kunci Jawaban: ' +
        q.answer +
        '</div><div>' +
        renderMath(q.explanation) +
        '</div></div>' +
        '</article>';
    });

    $('quiz-active').classList.add('hidden');
    $('quiz-result').classList.remove('hidden');
    $('quiz-result').innerHTML =
      '<div class="score-banner">' +
      '<div>' +
      '<div style="font-size:0.84rem; opacity:0.85; font-weight:600;">HASIL SIMULASI · ' +
      escHtml(qz.title) +
      '</div>' +
      '<div class="score-big">' +
      score +
      ' <span style="font-size:1.1rem; font-weight:600; opacity:0.85;">/ 100</span></div>' +
      '<div style="font-size:0.88rem; margin-top:0.3rem;">Benar <strong>' +
      correct +
      '</strong> dari <strong>' +
      total +
      '</strong> soal · Waktu: ' +
      mins +
      'm ' +
      secs +
      'd</div>' +
      '</div>' +
      '<div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">' +
      '<div style="background:rgba(255,255,255,0.14); padding:0.55rem 0.85rem; border-radius:8px; font-size:0.82rem;">' +
      '<div>L1: <strong>' + byLevel.L1.ok + '/' + byLevel.L1.total + '</strong></div>' +
      '<div>L2: <strong>' + byLevel.L2.ok + '/' + byLevel.L2.total + '</strong></div>' +
      '<div>L3: <strong>' + byLevel.L3.ok + '/' + byLevel.L3.total + '</strong></div>' +
      '</div>' +
      '<button type="button" class="btn" id="btn-back-quiz-setup">Latihan Baru</button>' +
      '</div>' +
      '</div>' +
      '<div class="question-list">' +
      reviewHtml +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     VIEW 3: KISI-KISI & BLUEPRINT ANALYTICS
     ------------------------------------------------------------------------ */
  function renderBlueprintView() {
    const all = state.allQuestions;
    const topics = window.TRIG_TOPICS || [];
    const total = all.length || 1;
    const gL1 = all.filter(function (q) { return q.level === 'L1'; }).length;
    const gL2 = all.filter(function (q) { return q.level === 'L2'; }).length;
    const gL3 = all.filter(function (q) { return q.level === 'L3'; }).length;
    const gDiag = all.filter(function (q) { return q.hasDiagram; }).length;

    const p1 = Math.round((gL1 * 1000) / total) / 10;
    const p2 = Math.round((gL2 * 1000) / total) / 10;
    const p3 = Math.round((gL3 * 1000) / total) / 10;
    $('bar-lbl-l1').textContent = 'L1 (Pemahaman): ' + gL1 + ' soal (' + p1 + '%)';
    $('bar-lbl-l2').textContent = 'L2 (Aplikasi): ' + gL2 + ' soal (' + p2 + '%)';
    $('bar-lbl-l3').textContent = 'L3 (Penalaran HOTS): ' + gL3 + ' soal (' + p3 + '%)';
    $('level-bar-track').innerHTML =
      '<div class="bar-seg-l1" style="width:' + p1 + '%"></div>' +
      '<div class="bar-seg-l2" style="width:' + p2 + '%"></div>' +
      '<div class="bar-seg-l3" style="width:' + p3 + '%"></div>';

    let rows = '';
    topics.forEach(function (t) {
      const tqs = all.filter(function (q) { return q.topicId === t.id; });
      const l1 = tqs.filter(function (q) { return q.level === 'L1'; }).length;
      const l2 = tqs.filter(function (q) { return q.level === 'L2'; }).length;
      const l3 = tqs.filter(function (q) { return q.level === 'L3'; }).length;
      const dg = tqs.filter(function (q) { return q.hasDiagram; }).length;
      rows +=
        '<tr>' +
        '<td><strong>' + t.id + '</strong></td>' +
        '<td><strong>' + escHtml(t.name) + '</strong><div style="font-size:0.78rem; color:var(--text-muted);">' + escHtml(t.description) + '</div></td>' +
        '<td class="num"><span class="badge badge-grade">' + escHtml(t.grade) + '</span></td>' +
        '<td class="num"><span class="badge badge-L1">' + l1 + '</span></td>' +
        '<td class="num"><span class="badge badge-L2">' + l2 + '</span></td>' +
        '<td class="num"><span class="badge badge-L3">' + l3 + '</span></td>' +
        '<td class="num"><strong>' + tqs.length + '</strong></td>' +
        '<td class="num"><span class="badge badge-diag">' + dg + '</span></td>' +
        '<td class="num"><button type="button" class="btn btn-sm btn-soft" data-jump-topic="' + t.id + '">Buka</button></td>' +
        '</tr>';
    });
    $('blueprint-tbody').innerHTML = rows;
    $('blueprint-tfoot').innerHTML =
      '<tr>' +
      '<td colspan="3">TOTAL KESELURUHAN BANK SOAL</td>' +
      '<td class="num">' + gL1 + ' (' + p1 + '%)</td>' +
      '<td class="num">' + gL2 + ' (' + p2 + '%)</td>' +
      '<td class="num">' + gL3 + ' (' + p3 + '%)</td>' +
      '<td class="num">' + all.length + '</td>' +
      '<td class="num">' + gDiag + ' (' + (Math.round((gDiag * 1000) / total) / 10) + '%)</td>' +
      '<td></td>' +
      '</tr>';

    // Answer key distribution & diagram type breakdown
    const ansCounts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    const diagTypes = {};
    all.forEach(function (q) {
      if (ansCounts[q.answer] !== undefined) ansCounts[q.answer]++;
      if (q.hasDiagram && q.diagram && q.diagram.type) {
        diagTypes[q.diagram.type] = (diagTypes[q.diagram.type] || 0) + 1;
      }
    });

    const diagNames = {
      'right-triangle': 'Segitiga Siku-Siku',
      'general-triangle': 'Segitiga Sembarang (Sin/Kos)',
      'unit-circle': 'Lingkaran Satuan & Kuadran',
      'trig-graph': 'Grafik Fungsi Trigonometri',
      'elevation': 'Elevasi & Depresi Kontekstual',
      'bearing': 'Navigasi / Jurusan Tiga Angka',
      'geometry': 'Geometri Bidang, Ruang & Sektor'
    };

    let ansTable = '<table class="data-table"><thead><tr><th>Opsi Kunci</th><th class="num">Jumlah Soal</th><th class="num">Proporsi</th></tr></thead><tbody>';
    OPTION_KEYS.forEach(function (k) {
      ansTable += '<tr><td><strong>Opsi ' + k + '</strong></td><td class="num">' + ansCounts[k] + '</td><td class="num">' + (Math.round((ansCounts[k] * 1000) / total) / 10) + '%</td></tr>';
    });
    ansTable += '</tbody></table>';

    let diagTable = '<table class="data-table"><thead><tr><th>Jenis Diagram SVG</th><th class="num">Jumlah</th></tr></thead><tbody>';
    Object.keys(diagTypes)
      .sort(function (a, b) { return diagTypes[b] - diagTypes[a]; })
      .forEach(function (k) {
        diagTable += '<tr><td>' + escHtml(diagNames[k] || k) + '</td><td class="num"><strong>' + diagTypes[k] + '</strong></td></tr>';
      });
    diagTable += '</tbody><tfoot><tr><td>Total Soal Bergambar SVG</td><td class="num">' + gDiag + '</td></tr></tfoot></table>';

    $('blueprint-extra').innerHTML = '<div>' + ansTable + '</div><div>' + diagTable + '</div>';
  }

  /* ------------------------------------------------------------------------
     VIEW 4: PRINT STUDIO & WORD EXPORT
     ------------------------------------------------------------------------ */
  function getPrintQuestionList() {
    const src = $('print-source').value;
    if (src === 'prop-40') return pickProportionalSet(40, state.printSeed);
    if (src === 'prop-30') return pickProportionalSet(30, state.printSeed);
    if (src === 'prop-20') return pickProportionalSet(20, state.printSeed);
    if (src === 'selected') {
      return state.allQuestions.filter(function (q) {
        return state.selectedIds.has(q.id);
      });
    }
    if (src === 'filtered') return getFilteredQuestions();
    return state.allQuestions.slice();
  }

  function buildPrintHtml(list) {
    const school = $('print-school').value.trim();
    const title = $('print-title').value.trim();
    const cls = $('print-class').value.trim();
    const duration = $('print-duration').value.trim();
    const cols = $('print-cols').value;
    const showBadges = $('print-show-badges').checked;
    const includeKey = $('print-include-key').checked;
    const includeSol = $('print-include-solutions').checked;

    if (!list.length) {
      return '<div class="empty-state"><p style="font-weight:700; margin:0 0 0.35rem;">Belum ada soal dipilih untuk dicetak.</p><p style="margin:0;">Pilih sumber soal proporsional atau klik "+ Paket Cetak" pada tab Bank Soal.</p></div>';
    }

    const l1 = list.filter(function (q) { return q.level === 'L1'; }).length;
    const l2 = list.filter(function (q) { return q.level === 'L2'; }).length;
    const l3 = list.filter(function (q) { return q.level === 'L3'; }).length;
    const dg = list.filter(function (q) { return q.hasDiagram; }).length;

    let html =
      '<div class="exam-kop">' +
      '<h2>' + escHtml(school) + '</h2>' +
      '<h3>' + escHtml(title) + '</h3>' +
      '<div class="exam-meta-grid">' +
      '<div><strong>Mata Pelajaran:</strong> Matematika (Trigonometri)</div>' +
      '<div><strong>Kelas / Kurikulum:</strong> ' + escHtml(cls) + '</div>' +
      '<div><strong>Alokasi Waktu:</strong> ' + escHtml(duration) + '</div>' +
      '<div><strong>Jumlah Soal:</strong> ' + list.length + ' Pilihan Ganda (L1: ' + l1 + ', L2: ' + l2 + ', L3: ' + l3 + ', Bergambar: ' + dg + ')</div>' +
      '</div>' +
      '</div>';

    html += '<div class="exam-questions' + (cols === '2' ? ' cols-2' : '') + '">';
    list.forEach(function (q, idx) {
      const badgeStrip = showBadges
        ? ' <span class="badge badge-code" style="font-size:0.7rem;">' +
          escHtml(q.code) +
          '</span> <span class="badge badge-' +
          q.level +
          '" style="font-size:0.7rem;">' +
          q.level +
          '</span>'
        : '';

      let opts = '';
      OPTION_KEYS.forEach(function (k) {
        opts += '<div><strong>' + k + '.</strong> ' + renderMath(q.options[k]) + '</div>';
      });

      html +=
        '<div class="exam-q-item">' +
        '<div class="exam-q-stem">' +
        '<div class="exam-q-no">' + (idx + 1) + '.</div>' +
        '<div>' + renderMath(q.question) + badgeStrip + '</div>' +
        '</div>' +
        (q.hasDiagram && q.diagram ? renderDiagram(q.diagram) : '') +
        '<div class="exam-q-opts' + (cols === '1' ? ' compact-opts' : '') + '">' +
        opts +
        '</div>' +
        '</div>';
    });
    html += '</div>';

    if (includeKey) {
      html += '<div class="section-break">';
      html += '<h3 style="margin:0 0 0.35rem; text-transform:uppercase;">Kunci Jawaban (' + list.length + ' Soal)</h3>';
      html += '<div class="exam-key-grid">';
      list.forEach(function (q, idx) {
        html += '<div class="exam-key-cell"><strong>' + (idx + 1) + '.</strong> ' + q.answer + '</div>';
      });
      html += '</div></div>';
    }

    if (includeSol) {
      html += '<div class="section-break">';
      html += '<h3 style="margin:0 0 0.75rem; text-transform:uppercase;">Pembahasan Lengkap</h3>';
      list.forEach(function (q, idx) {
        html +=
          '<div class="exam-q-item" style="border-bottom:1px solid #e2e8f0; padding-bottom:0.65rem;">' +
          '<div style="font-weight:800; margin-bottom:0.2rem;">' +
          (idx + 1) + '. [' + escHtml(q.code) + ' · ' + q.level + '] Kunci: ' + q.answer +
          '</div>' +
          '<div>' + renderMath(q.explanation) + '</div>' +
          '</div>';
      });
      html += '</div>';
    }

    return html;
  }

  function renderPrintView() {
    state.cachedPrintList = getPrintQuestionList();
    $('print-preview-sheet').innerHTML = buildPrintHtml(state.cachedPrintList);
  }

  function exportWordDoc() {
    const list = state.cachedPrintList.length ? state.cachedPrintList : getPrintQuestionList();
    if (!list.length) {
      showToast('Tidak ada soal untuk diekspor.');
      return;
    }
    const content = buildPrintHtml(list);
    const docHtml =
      '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Bank Soal Trigonometri</title>' +
      '<style>' +
      'body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#0f172a;line-height:1.5;}' +
      '.exam-kop{text-align:center;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:14px;}' +
      '.exam-kop h2,.exam-kop h3{margin:2px 0;}' +
      '.exam-q-item{margin-bottom:12px;page-break-inside:avoid;}' +
      '.exam-q-stem{display:flex;gap:6px;margin-bottom:4px;}' +
      '.exam-q-no{font-weight:bold;}' +
      '.exam-q-opts{margin-left:22px;}' +
      '.trig-figure{text-align:center;margin:8px 0;}' +
      '.trig-figcaption{font-size:9pt;font-style:italic;color:#475569;}' +
      '.exam-key-grid{display:flex;flex-wrap:wrap;gap:6px;}' +
      '.exam-key-cell{border:1px solid #94a3b8;padding:3px 7px;min-width:52px;text-align:center;}' +
      '.section-break{page-break-before:always;margin-top:20px;}' +
      '.m-frac{display:inline-table;vertical-align:middle;text-align:center;font-size:0.9em;}' +
      '.m-frac .m-num{display:table-row;border-bottom:1px solid #000;}' +
      '.m-frac .m-den{display:table-row;}' +
      '</style></head><body>' +
      content +
      '</body></html>';

    const blob = new Blob(['\ufeff' + docHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Bank-Soal-Trigonometri-' + list.length + '-Soal.doc';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('File Word (.doc) berhasil diunduh!');
  }

  function exportJsonFile() {
    const json = JSON.stringify(state.allQuestions, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bank-soal-trigonometri-300.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('File JSON (300 soal) berhasil diunduh!');
  }

  /* ------------------------------------------------------------------------
     View Switching & Event Binding
     ------------------------------------------------------------------------ */
  function switchView(viewName) {
    state.activeView = viewName;
    ['bank', 'quiz', 'blueprint', 'print'].forEach(function (v) {
      $('view-' + v).classList.toggle('hidden', v !== viewName);
    });
    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
    });
    if (viewName === 'bank') renderBankView();
    else if (viewName === 'blueprint') renderBlueprintView();
    else if (viewName === 'print') renderPrintView();
  }

  function bindEvents() {
    // Nav tabs
    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.getAttribute('data-view'));
      });
    });

    // KPI quick filter clicks
    $('kpi-total').addEventListener('click', function () {
      state.level = 'all'; state.diagram = 'all'; state.page = 1;
      $('filter-level').value = 'all'; $('filter-diagram').value = 'all';
      switchView('bank');
    });
    $('kpi-l1').addEventListener('click', function () {
      state.level = 'L1'; state.page = 1; $('filter-level').value = 'L1';
      switchView('bank');
    });
    $('kpi-l2').addEventListener('click', function () {
      state.level = 'L2'; state.page = 1; $('filter-level').value = 'L2';
      switchView('bank');
    });
    $('kpi-l3').addEventListener('click', function () {
      state.level = 'L3'; state.page = 1; $('filter-level').value = 'L3';
      switchView('bank');
    });
    $('kpi-diag').addEventListener('click', function () {
      state.diagram = 'with'; state.page = 1; $('filter-diagram').value = 'with';
      switchView('bank');
    });

    // Bank filters
    let searchDebounce = null;
    $('filter-search').addEventListener('input', function (e) {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(function () {
        state.search = e.target.value;
        state.page = 1;
        renderBankView();
      }, 150);
    });
    $('filter-topic').addEventListener('change', function (e) {
      state.topicId = e.target.value; state.page = 1; renderBankView();
    });
    $('filter-level').addEventListener('change', function (e) {
      state.level = e.target.value; state.page = 1; renderBankView();
    });
    $('filter-diagram').addEventListener('change', function (e) {
      state.diagram = e.target.value; state.page = 1; renderBankView();
    });
    $('filter-per-page').addEventListener('change', function (e) {
      state.perPage = Number(e.target.value); state.page = 1; renderBankView();
    });

    $('btn-toggle-all-solutions').addEventListener('click', function () {
      state.showAllSolutions = !state.showAllSolutions;
      $('btn-toggle-all-solutions').textContent = state.showAllSolutions
        ? 'Sembunyikan Semua Pembahasan'
        : 'Tampilkan Semua Pembahasan';
      renderBankView();
    });

    $('btn-select-filtered').addEventListener('click', function () {
      const filtered = getFilteredQuestions();
      filtered.forEach(function (q) { state.selectedIds.add(q.id); });
      updateSelectedCounters();
      renderBankView();
      showToast(filtered.length + ' soal ditambahkan ke Paket Cetak.');
    });

    $('btn-clear-selected').addEventListener('click', function () {
      state.selectedIds.clear();
      updateSelectedCounters();
      renderBankView();
      showToast('Keranjang Paket Cetak dikosongkan.');
    });

    $('btn-reset-filters').addEventListener('click', function () {
      state.search = ''; state.topicId = 'all'; state.level = 'all'; state.diagram = 'all'; state.page = 1;
      $('filter-search').value = '';
      $('filter-topic').value = 'all';
      $('filter-level').value = 'all';
      $('filter-diagram').value = 'all';
      renderBankView();
    });

    // Delegated clicks inside question list
    $('question-list').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const qid = Number(btn.getAttribute('data-qid'));
      if (action === 'toggle-solution') {
        if (state.expandedSolutions.has(qid)) state.expandedSolutions.delete(qid);
        else state.expandedSolutions.add(qid);
        renderBankView();
      } else if (action === 'toggle-select') {
        if (state.selectedIds.has(qid)) state.selectedIds.delete(qid);
        else state.selectedIds.add(qid);
        updateSelectedCounters();
        renderBankView();
      }
    });

    // Pagination click
    $('bank-pagination').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-page]');
      if (!btn || btn.disabled) return;
      state.page = Number(btn.getAttribute('data-page'));
      renderBankView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Quiz presets
    document.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const preset = btn.getAttribute('data-preset');
        if (preset === 'proportional-20') {
          startQuiz(pickProportionalSet(20, Date.now() % 1000), 'Simulasi Proporsional (20 Soal)');
        } else if (preset === 'diagrams-15') {
          const pool = shuffleArray(state.allQuestions.filter(function (q) { return q.hasDiagram; }), 7);
          startQuiz(pool.slice(0, 15), 'Latihan Khusus Soal Bergambar SVG (15 Soal)');
        } else if (preset === 'hots-15') {
          const pool = shuffleArray(state.allQuestions.filter(function (q) { return q.level === 'L3'; }), 13);
          startQuiz(pool.slice(0, 15), 'Tantangan Penalaran HOTS L3 (15 Soal)');
        } else if (preset === 'foundation-15') {
          const pool = shuffleArray(state.allQuestions.filter(function (q) { return q.level === 'L1' || q.level === 'L2'; }), 19);
          startQuiz(pool.slice(0, 15), 'Pemantapan Konsep L1–L2 (15 Soal)');
        }
      });
    });

    $('btn-start-custom-quiz').addEventListener('click', function () {
      const tVal = $('quiz-topic').value;
      const lVal = $('quiz-level').value;
      const dVal = $('quiz-diagram').value;
      const cnt = Number($('quiz-count').value) || 20;

      if (tVal === 'all' && lVal === 'all' && dVal === 'all') {
        startQuiz(pickProportionalSet(cnt, Date.now() % 1000), 'Latihan Proporsional (' + cnt + ' Soal)');
        return;
      }

      const pool = state.allQuestions.filter(function (q) {
        if (tVal !== 'all' && String(q.topicId) !== tVal) return false;
        if (lVal !== 'all' && q.level !== lVal) return false;
        if (dVal === 'with' && !q.hasDiagram) return false;
        if (dVal === 'without' && q.hasDiagram) return false;
        return true;
      });
      const picked = shuffleArray(pool, Date.now() % 500).slice(0, cnt);
      startQuiz(picked, 'Latihan Kustom (' + picked.length + ' Soal)');
    });

    // Delegated clicks inside active quiz
    $('quiz-active').addEventListener('click', function (e) {
      const optEl = e.target.closest('[data-quiz-opt]');
      if (optEl && state.quiz) {
        const k = optEl.getAttribute('data-quiz-opt');
        const q = state.quiz.questions[state.quiz.currentIdx];
        state.quiz.answers[q.id] = k;
        renderQuizActive();
        return;
      }
      const jumpBtn = e.target.closest('[data-quiz-jump]');
      if (jumpBtn && state.quiz) {
        state.quiz.currentIdx = Number(jumpBtn.getAttribute('data-quiz-jump'));
        renderQuizActive();
        return;
      }
      if (e.target.id === 'btn-quiz-prev' && state.quiz && state.quiz.currentIdx > 0) {
        state.quiz.currentIdx--;
        renderQuizActive();
      } else if (e.target.id === 'btn-quiz-next' && state.quiz && state.quiz.currentIdx < state.quiz.questions.length - 1) {
        state.quiz.currentIdx++;
        renderQuizActive();
      } else if (e.target.id === 'btn-quiz-finish' || e.target.id === 'btn-quiz-submit-side') {
        finishQuiz();
      } else if (e.target.id === 'btn-quit-quiz') {
        state.quiz = null;
        $('quiz-active').classList.add('hidden');
        $('quiz-setup').classList.remove('hidden');
      }
    });

    $('quiz-result').addEventListener('click', function (e) {
      if (e.target.id === 'btn-back-quiz-setup') {
        state.quiz = null;
        $('quiz-result').classList.add('hidden');
        $('quiz-setup').classList.remove('hidden');
      }
    });

    // Blueprint jump to topic & export JSON
    $('blueprint-tbody').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-jump-topic]');
      if (!btn) return;
      state.topicId = btn.getAttribute('data-jump-topic');
      state.level = 'all';
      state.diagram = 'all';
      state.page = 1;
      $('filter-topic').value = state.topicId;
      $('filter-level').value = 'all';
      $('filter-diagram').value = 'all';
      switchView('bank');
    });
    $('btn-export-json').addEventListener('click', exportJsonFile);

    // Print studio controls
    ['print-source', 'print-school', 'print-title', 'print-class', 'print-duration', 'print-cols', 'print-show-badges', 'print-include-key', 'print-include-solutions'].forEach(function (id) {
      $(id).addEventListener('change', renderPrintView);
      if ($(id).tagName === 'INPUT' && $(id).type === 'text') {
        $(id).addEventListener('input', renderPrintView);
      }
    });
    $('btn-reshuffle-print').addEventListener('click', function () {
      state.printSeed++;
      renderPrintView();
      showToast('Paket proporsional diacak ulang.');
    });
    $('btn-do-print').addEventListener('click', function () {
      window.print();
    });
    $('btn-export-word').addEventListener('click', exportWordDoc);
  }

  function init() {
    loadQuestions();
    populateTopicDropdowns();
    updateKPIs();
    updateSelectedCounters();
    bindEvents();
    renderBankView();

    // If KaTeX loads async after DOMContentLoaded, re-render active view cleanly
    window.addEventListener('load', function () {
      if (window.TrigMath && window.TrigMath.isKatexReady()) {
        if (state.activeView === 'bank') renderBankView();
        else if (state.activeView === 'print') renderPrintView();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
