/* ==========================================================================
   FULL-STACK AKADEMİ — UYGULAMA MOTORU (/fullstack/app.js)
   22 Ders · 8 Modül · 8 Canlı Laboratuvar · Tüm Müfredat Görünümü
   ========================================================================== */
(function () {
  'use strict';

  var LESSONS = (window.FS_BACKEND_LESSONS || []).concat(window.FS_FRONTEND_LESSONS || []);
  var DONE_KEY = 'fs-academy-done-v1';
  var THEME_KEY = 'fs-academy-theme-v1';

  var doneSet = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]'));
  var currentId = LESSONS[0] ? LESSONS[0].id : '';
  var activeTrack = 'all';

  var sidebar = document.getElementById('sidebar');
  var sidebarOverlay = document.getElementById('sidebarOverlay');
  var sidebarNav = document.getElementById('sidebarNav');
  var searchInput = document.getElementById('lessonSearch');
  var mainEl = document.getElementById('lessonMain');
  var progressFill = document.getElementById('progressFill');
  var progressText = document.getElementById('progressText');

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function saveDone() {
    localStorage.setItem(DONE_KEY, JSON.stringify(Array.from(doneSet)));
    updateProgress();
  }

  function updateProgress() {
    var total = LESSONS.length;
    var count = LESSONS.filter(function (l) { return doneSet.has(l.id); }).length;
    var pct = total ? Math.round((count / total) * 100) : 0;
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.textContent = count + ' / ' + total + ' (%' + pct + ')';
  }

  function closeDrawer() {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('open');
  }

  function getSearchHaystack(lesson) {
    var parts = [lesson.title, lesson.module, lesson.lead];
    if (lesson.why) {
      lesson.why.forEach(function (w) { parts.push(w.k, w.v); });
    }
    if (lesson.sections) {
      lesson.sections.forEach(function (s) {
        parts.push(s.heading || '');
        if (s.code && s.code.title) parts.push(s.code.title);
      });
    }
    return parts.join(' ').toLowerCase();
  }

  function renderSidebar() {
    if (!sidebarNav) return;
    var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var groups = {};
    var order = [];

    LESSONS.forEach(function (lesson, idx) {
      if (activeTrack !== 'all' && lesson.track !== activeTrack) return;
      if (q && getSearchHaystack(lesson).indexOf(q) === -1) return;
      if (!groups[lesson.module]) {
        groups[lesson.module] = { color: lesson.trackColor, items: [] };
        order.push(lesson.module);
      }
      groups[lesson.module].items.push({ lesson: lesson, idx: idx });
    });

    if (!order.length) {
      sidebarNav.innerHTML = '<p style="padding:1rem;color:var(--text3);font-size:0.84rem;">Eşleşen ders bulunamadı.</p>';
      return;
    }

    sidebarNav.innerHTML = order.map(function (modName) {
      var grp = groups[modName];
      var items = grp.items.map(function (entry) {
        var l = entry.lesson;
        var num = String(entry.idx + 1).padStart(2, '0');
        var cls = 'nav-lesson' + (l.id === currentId ? ' active' : '') + (doneSet.has(l.id) ? ' done' : '');
        var labTag = l.labType ? ' <span title="Canlı Laboratuvar" style="opacity:0.85;">🧪</span>' : '';
        return '<button type="button" class="' + cls + '" data-lesson-id="' + l.id + '">' +
          '<span class="nav-lesson-left"><span class="nav-lesson-num">' + num + '</span>' +
          '<span class="nav-lesson-label">' + esc(l.title.replace(/^\d+\.\s*/, '')) + labTag + '</span></span>' +
          '<span class="nav-check">✓</span></button>';
      }).join('');
      return '<div class="nav-module"><div class="nav-module-title"><span class="mod-dot" style="background:' + grp.color + '"></span>' + esc(modName) + '</div>' + items + '</div>';
    }).join('');
  }

  function buildRoadmapBanner() {
    return '' +
      '<section class="roadmap-banner">' +
        '<span class="meta-chip" style="color:var(--green);border-color:color-mix(in srgb,var(--green) 40%,var(--border));">KURUMSAL FULL-STACK YOL HARİTASI · 8 MODÜL · 22 DERS · 8 CANLI LAB</span>' +
        '<h1>C#’tan Angular’a: Uçtan Uca Full-Stack Geliştirici Akademisi</h1>' +
        '<p>Şirket eğitim sıranla birebir uyumlu: Tek bir gerçek proje (<strong>TaskFlow Pro</strong>) üzerinden her teknolojinin ne işe yaradığını, kodun satır satır nasıl çalıştığını, sık yapılan hataları ve katmanların birbirine nasıl bağlandığını canlı laboratuvarlarla öğren.</p>' +
        '<div class="flow-strip">' +
          '<button type="button" class="flow-step" data-jump="csharp-basics-memory"><span class="mod-dot" style="background:var(--t-cs)"></span>1. C#</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="aspnet-webapi-rest"><span class="mod-dot" style="background:var(--t-api)"></span>2. ASP.NET Web API</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="aspnet-mvc-razor"><span class="mod-dot" style="background:var(--t-mvc)"></span>3. ASP.NET MVC</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="web-html-semantic"><span class="mod-dot" style="background:var(--t-web)"></span>4. HTML &amp; CSS</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="ts-fundamentals"><span class="mod-dot" style="background:var(--t-ts)"></span>5. TypeScript</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="angular-anatomy-binding"><span class="mod-dot" style="background:var(--t-ng)"></span>6. Angular</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="ops-sql-fundamentals"><span class="mod-dot" style="background:var(--t-ops)"></span>7. SQL &amp; Deploy</button><span class="flow-arrow">→</span>' +
          '<button type="button" class="flow-step" data-jump="capstone-live"><span class="mod-dot" style="background:var(--t-cap)"></span>8. Canlı Proje 🚀</button>' +
        '</div>' +
      '</section>';
  }

  function renderOverview() {
    currentId = '__overview__';
    history.replaceState(null, '', '#overview');

    var groups = {};
    var order = [];
    LESSONS.forEach(function (l, idx) {
      if (!groups[l.module]) {
        groups[l.module] = { color: l.trackColor, items: [] };
        order.push(l.module);
      }
      groups[l.module].items.push({ lesson: l, idx: idx });
    });

    var blocksHtml = order.map(function (modName) {
      var grp = groups[modName];
      var cards = grp.items.map(function (entry) {
        var l = entry.lesson;
        var num = String(entry.idx + 1).padStart(2, '0');
        var isDone = doneSet.has(l.id);
        return '<button type="button" class="ov-card" data-jump="' + l.id + '">' +
          '<div class="ov-card-top">' +
            '<span style="color:' + grp.color + ';font-weight:700;">DERS ' + num + ' · ⏱ ' + esc(l.duration) + '</span>' +
            '<span>' +
              (l.labType ? '<span style="color:var(--cyan);margin-right:0.35rem;">🧪 Lab</span>' : '') +
              (isDone ? '<span style="color:var(--green);font-weight:700;">✓ Bitti</span>' : '<span>Başla →</span>') +
            '</span>' +
          '</div>' +
          '<h4>' + esc(l.title.replace(/^\d+\.\s*/, '')) + '</h4>' +
          '<p>' + esc(l.lead) + '</p>' +
        '</button>';
      }).join('');

      return '<section class="section-card">' +
        '<h2 style="display:flex;align-items:center;gap:0.5rem;">' +
          '<span class="mod-dot" style="width:10px;height:10px;background:' + grp.color + '"></span>' +
          esc(modName) +
          '<span style="font-family:var(--mono);font-size:0.75rem;color:var(--text3);margin-left:auto;">' + grp.items.length + ' Ders</span>' +
        '</h2>' +
        '<div class="overview-grid">' + cards + '</div>' +
      '</section>';
    }).join('');

    mainEl.innerHTML = buildRoadmapBanner() + blocksHtml;

    mainEl.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderLesson(btn.getAttribute('data-jump'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    renderSidebar();
    closeDrawer();
  }

  function renderLesson(id) {
    if (id === 'overview') {
      renderOverview();
      return;
    }
    var idx = LESSONS.findIndex(function (l) { return l.id === id; });
    if (idx === -1) idx = 0;
    var lesson = LESSONS[idx];
    currentId = lesson.id;
    history.replaceState(null, '', '#' + lesson.id);

    var whyHtml = (lesson.why && lesson.why.length)
      ? '<div class="why-box">' + lesson.why.map(function (w) {
          return '<div class="why-card"><h4>' + esc(w.k) + '</h4><p>' + esc(w.v) + '</p></div>';
        }).join('') + '</div>'
      : '';

    var sectionsHtml = (lesson.sections || []).map(function (sec) {
      var diagramHtml = '';
      if (sec.diagram && sec.diagram.length) {
        diagramHtml = '<div class="diagram-box">' + sec.diagram.map(function (st, si) {
          var arrow = si < sec.diagram.length - 1 ? '<span class="diag-arrow">→</span>' : '';
          return '<div class="diag-step"><strong>' + esc(st.title) + '</strong><span>' + esc(st.desc) + '</span></div>' + arrow;
        }).join('') + '</div>';
      }

      var tableHtml = '';
      if (sec.table && sec.table.length) {
        var head = sec.table[0].map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('');
        var rows = sec.table.slice(1).map(function (r) {
          return '<tr>' + r.map(function (c, i) { return '<td>' + (i === 0 ? '<code>' + esc(c) + '</code>' : esc(c)) + '</td>'; }).join('') + '</tr>';
        }).join('');
        tableHtml = '<div class="prop-table-wrap"><table class="prop-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
      }

      var codeHtml = sec.code
        ? '<div class="code-block"><div class="code-head"><span>' + esc(sec.code.title) + '</span><button type="button" class="code-copy">Kopyala</button></div><pre>' + esc(sec.code.content) + '</pre></div>'
        : '';

      var lineNotesHtml = '';
      if (sec.lineNotes && sec.lineNotes.length) {
        lineNotesHtml = '<div class="line-notes">' +
          '<div class="line-notes-title">🔍 Kodda Her Satır Ne Yapar?</div>' +
          '<ul>' + sec.lineNotes.map(function (note) { return '<li>' + note + '</li>'; }).join('') + '</ul>' +
        '</div>';
      }

      var mistakesHtml = '';
      if (sec.mistakes) {
        var m = sec.mistakes;
        mistakesHtml = '<div class="mistake-grid">' +
          '<div class="mistake-card bad">' +
            '<h4>' + esc(m.badTitle) + '</h4>' +
            '<p>' + esc(m.badText) + '</p>' +
            (m.badCode ? '<pre>' + esc(m.badCode) + '</pre>' : '') +
          '</div>' +
          '<div class="mistake-card good">' +
            '<h4>' + esc(m.goodTitle) + '</h4>' +
            '<p>' + esc(m.goodText) + '</p>' +
            (m.goodCode ? '<pre>' + esc(m.goodCode) + '</pre>' : '') +
          '</div>' +
        '</div>';
      }

      var calloutHtml = sec.callout
        ? '<div class="callout ' + (sec.callout.type || '') + '">' + sec.callout.text + '</div>'
        : '';

      return '<section class="section-card"><h2>' + esc(sec.heading) + '</h2>' + (sec.body || '') + diagramHtml + tableHtml + codeHtml + lineNotesHtml + mistakesHtml + calloutHtml + '</section>';
    }).join('');

    var labHtml = (lesson.labType && window.FS_LABS) ? window.FS_LABS.build(lesson.labType) : '';

    var quizHtml = lesson.quiz
      ? '<section class="quiz-card">' +
          '<h3>🎯 Ders Sonu Bilgi Kontrolü</h3>' +
          '<p style="color:var(--text2);font-size:0.91rem;margin-bottom:0.8rem;">' + esc(lesson.quiz.question) + '</p>' +
          '<div class="quiz-options">' +
            lesson.quiz.options.map(function (opt, oi) {
              return '<button type="button" class="quiz-opt" data-qopt="' + oi + '">' + String.fromCharCode(65 + oi) + ') ' + esc(opt) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="quiz-feedback" id="quizFeedback"></div>' +
        '</section>'
      : '';

    var prev = idx > 0 ? LESSONS[idx - 1] : null;
    var next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
    var isDone = doneSet.has(lesson.id);

    mainEl.innerHTML =
      (idx === 0 ? buildRoadmapBanner() : '') +
      '<header class="lesson-header">' +
        '<div class="lesson-meta">' +
          '<span class="meta-chip" style="border-color:' + lesson.trackColor + ';color:' + lesson.trackColor + ';">' + esc(lesson.module) + '</span>' +
          '<span class="meta-chip">Ders ' + (idx + 1) + ' / ' + LESSONS.length + '</span>' +
          '<span class="meta-chip">⏱ ' + esc(lesson.duration) + '</span>' +
          (lesson.labType ? '<span class="meta-chip" style="color:var(--green);border-color:color-mix(in srgb,var(--green) 45%,var(--border));">🧪 Canlı Laboratuvarlı Ders</span>' : '') +
        '</div>' +
        '<h1 class="lesson-title">' + esc(lesson.title) + '</h1>' +
        '<p class="lesson-lead">' + esc(lesson.lead) + '</p>' +
      '</header>' +
      whyHtml +
      sectionsHtml +
      labHtml +
      quizHtml +
      '<footer class="lesson-footer">' +
        '<button type="button" class="done-btn' + (isDone ? ' is-done' : '') + '" id="toggleDone">' +
          (isDone ? '✓ Ders Tamamlandı' : '○ Dersi Tamamlandı İşaretle') +
        '</button>' +
        '<div class="nav-step-group">' +
          (prev ? '<button type="button" class="tb-btn" data-jump="' + prev.id + '">← Önceki</button>' : '') +
          (next ? '<button type="button" class="tb-btn primary" data-jump="' + next.id + '">Sonraki Ders →</button>' : '') +
        '</div>' +
      '</footer>';

    if (lesson.labType && window.FS_LABS) window.FS_LABS.wire(lesson.labType);

    /* Copy buttons */
    mainEl.querySelectorAll('.code-copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pre = btn.closest('.code-block').querySelector('pre');
        if (pre && navigator.clipboard) {
          navigator.clipboard.writeText(pre.textContent).then(function () {
            btn.textContent = '✓ Kopyalandı';
            setTimeout(function () { btn.textContent = 'Kopyala'; }, 1400);
          });
        }
      });
    });

    /* Quiz */
    if (lesson.quiz) {
      var qBtns = mainEl.querySelectorAll('[data-qopt]');
      var fb = document.getElementById('quizFeedback');
      qBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var chosen = +btn.getAttribute('data-qopt');
          qBtns.forEach(function (b) { b.classList.remove('correct', 'wrong'); });
          if (chosen === lesson.quiz.answer) {
            btn.classList.add('correct');
            fb.innerHTML = '✅ <strong>Doğru!</strong> ' + esc(lesson.quiz.explain);
            if (!doneSet.has(lesson.id)) {
              doneSet.add(lesson.id);
              saveDone();
              renderSidebar();
              var dBtn = document.getElementById('toggleDone');
              if (dBtn) { dBtn.classList.add('is-done'); dBtn.textContent = '✓ Ders Tamamlandı'; }
            }
          } else {
            btn.classList.add('wrong');
            fb.innerHTML = '❌ <strong>Tekrar dene:</strong> ' + esc(lesson.quiz.explain);
          }
          fb.classList.add('show');
        });
      });
    }

    var doneBtn = document.getElementById('toggleDone');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        if (doneSet.has(lesson.id)) doneSet.delete(lesson.id);
        else doneSet.add(lesson.id);
        saveDone();
        var nowDone = doneSet.has(lesson.id);
        doneBtn.classList.toggle('is-done', nowDone);
        doneBtn.textContent = nowDone ? '✓ Ders Tamamlandı' : '○ Dersi Tamamlandı İşaretle';
        renderSidebar();
      });
    }

    mainEl.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderLesson(btn.getAttribute('data-jump'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    renderSidebar();
    closeDrawer();
  }

  /* ===== GLOBAL EVENTS ===== */
  if (sidebarNav) {
    sidebarNav.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-lesson-id]');
      if (!btn) return;
      renderLesson(btn.getAttribute('data-lesson-id'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (searchInput) searchInput.addEventListener('input', renderSidebar);

  document.querySelectorAll('#trackPills .track-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeTrack = pill.getAttribute('data-track') || 'all';
      document.querySelectorAll('#trackPills .track-pill').forEach(function (p) {
        p.classList.toggle('active', p === pill);
      });
      renderSidebar();
    });
  });

  var roadmapBtn = document.getElementById('roadmapBtn');
  if (roadmapBtn) {
    roadmapBtn.addEventListener('click', function () {
      renderOverview();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('open');
    });
  }
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeDrawer);

  /* Theme */
  var themeBtn = document.getElementById('themeBtn');
  if (localStorage.getItem(THEME_KEY) === 'light') {
    document.body.classList.add('light');
    if (themeBtn) themeBtn.textContent = '🌙';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var isLight = document.body.classList.toggle('light');
      localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
      themeBtn.textContent = isLight ? '🌙' : '☀️';
    });
  }

  /* C# <-> TS Comparison Modal */
  var compareBtn = document.getElementById('compareBtn');
  var compareModal = document.getElementById('compareModal');
  var compareClose = document.getElementById('compareClose');
  var compareHost = document.getElementById('compareTableHost');
  if (compareHost && window.FS_COMPARE_ROWS) {
    compareHost.innerHTML =
      '<div class="prop-table-wrap"><table class="prop-table"><thead><tr><th>Kavram</th><th>C# / .NET</th><th>TypeScript / Angular</th></tr></thead><tbody>' +
      window.FS_COMPARE_ROWS.map(function (r) {
        return '<tr><td><strong>' + esc(r[0]) + '</strong></td><td><code>' + esc(r[1]) + '</code></td><td><code>' + esc(r[2]) + '</code></td></tr>';
      }).join('') +
      '</tbody></table></div>';
  }
  if (compareBtn && compareModal) {
    compareBtn.addEventListener('click', function () { compareModal.classList.add('open'); });
    compareClose.addEventListener('click', function () { compareModal.classList.remove('open'); });
    compareModal.addEventListener('click', function (e) {
      if (e.target === compareModal) compareModal.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') compareModal.classList.remove('open');
    });
  }

  var initialHash = (window.location.hash || '').replace('#', '');
  updateProgress();
  renderLesson(initialHash || currentId);
})();
