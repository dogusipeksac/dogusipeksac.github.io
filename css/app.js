/* ==========================================================================
   DOGUS IPEKSAC — CSS EĞİTİCİ UYGULAMA MANTIĞI (/css/app.js)
   ========================================================================== */
(function () {
  'use strict';

  var LESSONS = window.CSS_CURRICULUM || [];
  var DONE_KEY = 'css-academy-done-v1';
  var THEME_KEY = 'css-academy-theme-v1';

  var doneSet = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]'));
  var currentId = LESSONS[0] ? LESSONS[0].id : '';

  var sidebar = document.getElementById('sidebar');
  var sidebarOverlay = document.getElementById('sidebarOverlay');
  var sidebarNav = document.getElementById('sidebarNav');
  var searchInput = document.getElementById('lessonSearch');
  var mainEl = document.getElementById('lessonMain');
  var progressFill = document.getElementById('progressFill');
  var progressText = document.getElementById('progressText');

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

  function renderSidebar(filter) {
    if (!sidebarNav) return;
    var q = (filter || '').trim().toLowerCase();
    var groups = {};
    var order = [];

    LESSONS.forEach(function (lesson, idx) {
      var hay = (lesson.title + ' ' + lesson.module + ' ' + lesson.lead).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;
      if (!groups[lesson.module]) {
        groups[lesson.module] = [];
        order.push(lesson.module);
      }
      groups[lesson.module].push({ lesson: lesson, idx: idx });
    });

    if (!order.length) {
      sidebarNav.innerHTML = '<p style="padding:1rem;color:var(--text3);font-size:0.84rem;">Aramayla eşleşen ders bulunamadı.</p>';
      return;
    }

    sidebarNav.innerHTML = order.map(function (modName) {
      var items = groups[modName].map(function (entry) {
        var l = entry.lesson;
        var num = String(entry.idx + 1).padStart(2, '0');
        var cls = 'nav-lesson' + (l.id === currentId ? ' active' : '') + (doneSet.has(l.id) ? ' done' : '');
        return '<button type="button" class="' + cls + '" data-lesson-id="' + l.id + '">' +
          '<span class="nav-lesson-left"><span class="nav-lesson-num">' + num + '</span>' +
          '<span class="nav-lesson-label">' + l.title + '</span></span>' +
          '<span class="nav-check">✓</span></button>';
      }).join('');
      return '<div class="nav-module"><div class="nav-module-title">' + modName + '</div>' + items + '</div>';
    }).join('');
  }

  /* ===== INTERACTIVE LABS ===== */
  function buildLabHtml(type) {
    if (type === 'specificity') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı Specificity (Özgünlük) Hesaplayıcı</h2></div>' +
          '<div class="lab-controls">' +
            '<div class="lab-group"><label>CSS Seçici Yaz</label><input type="text" id="specInput" value="#header .nav > a:hover" /></div>' +
          '</div>' +
          '<div class="lab-stage" style="min-height:110px;display:flex;align-items:center;justify-content:center;gap:1rem;flex-wrap:wrap;" id="specOutput"></div>' +
        '</section>';
    }
    if (type === 'box-model') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı Box Model Laboratuvarı</h2></div>' +
          '<div class="lab-controls">' +
            '<div class="lab-group"><label><span>padding</span><span id="bmPadVal">20px</span></label><input type="range" id="bmPad" min="0" max="44" value="20" /></div>' +
            '<div class="lab-group"><label><span>border</span><span id="bmBorVal">6px</span></label><input type="range" id="bmBor" min="0" max="18" value="6" /></div>' +
            '<div class="lab-group"><label><span>margin</span><span id="bmMarVal">18px</span></label><input type="range" id="bmMar" min="0" max="40" value="18" /></div>' +
            '<div class="lab-group"><label><span>box-sizing</span></label><select id="bmSizing"><option value="border-box">border-box</option><option value="content-box">content-box</option></select></div>' +
          '</div>' +
          '<div class="lab-stage" style="display:flex;align-items:center;justify-content:center;flex-direction:column;gap:0.75rem;">' +
            '<div class="bm-margin" id="bmMarginBox"><div class="bm-border" id="bmBorderBox"><div class="bm-padding" id="bmPaddingBox"><div class="bm-content" id="bmContentBox">200×80</div></div></div></div>' +
            '<div id="bmSummary" style="font-family:var(--mono);font-size:0.78rem;color:var(--text2);"></div>' +
          '</div>' +
        '</section>';
    }
    if (type === 'flexbox') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı Flexbox Laboratuvarı</h2></div>' +
          '<div class="lab-controls">' +
            '<div class="lab-group"><label>flex-direction</label><select id="fxDir"><option value="row">row</option><option value="row-reverse">row-reverse</option><option value="column">column</option><option value="column-reverse">column-reverse</option></select></div>' +
            '<div class="lab-group"><label>justify-content</label><select id="fxJust"><option value="flex-start">flex-start</option><option value="center">center</option><option value="flex-end">flex-end</option><option value="space-between" selected>space-between</option><option value="space-around">space-around</option><option value="space-evenly">space-evenly</option></select></div>' +
            '<div class="lab-group"><label>align-items</label><select id="fxAlign"><option value="stretch">stretch</option><option value="flex-start">flex-start</option><option value="center" selected>center</option><option value="flex-end">flex-end</option></select></div>' +
            '<div class="lab-group"><label><span>gap</span><span id="fxGapVal">12px</span></label><input type="range" id="fxGap" min="0" max="36" value="12" /></div>' +
          '</div>' +
          '<div class="lab-stage" id="fxStage" style="display:flex;min-height:220px;">' +
            '<div class="demo-box">01</div><div class="demo-box alt2">02</div><div class="demo-box alt3">03</div><div class="demo-box alt4">04</div>' +
          '</div>' +
          '<pre class="lab-css-readout" id="fxReadout"></pre>' +
        '</section>';
    }
    if (type === 'grid') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı CSS Grid Laboratuvarı</h2></div>' +
          '<div class="lab-controls">' +
            '<div class="lab-group"><label>grid-template-columns</label><select id="grCols"><option value="repeat(3, 1fr)">repeat(3, 1fr)</option><option value="2fr 1fr 1fr">2fr 1fr 1fr</option><option value="repeat(auto-fit, minmax(120px, 1fr))">auto-fit minmax(120px, 1fr)</option><option value="repeat(2, 1fr)">repeat(2, 1fr)</option></select></div>' +
            '<div class="lab-group"><label><span>gap</span><span id="grGapVal">12px</span></label><input type="range" id="grGap" min="4" max="32" value="12" /></div>' +
            '<div class="lab-group"><label>İlk Kutu (span)</label><select id="grSpan"><option value="span 1">span 1</option><option value="span 2" selected>span 2</option><option value="1 / -1">1 / -1 (Tam Satır)</option></select></div>' +
          '</div>' +
          '<div class="lab-stage" id="grStage" style="display:grid;">' +
            '<div class="demo-box" id="grItem1">01 · Hero</div><div class="demo-box alt2">02</div><div class="demo-box alt3">03</div><div class="demo-box alt4">04</div><div class="demo-box">05</div>' +
          '</div>' +
          '<pre class="lab-css-readout" id="grReadout"></pre>' +
        '</section>';
    }
    if (type === 'transform') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı Transform &amp; 3D Laboratuvarı</h2></div>' +
          '<div class="lab-controls">' +
            '<div class="lab-group"><label><span>rotate</span><span id="trRotVal">0deg</span></label><input type="range" id="trRot" min="-45" max="45" value="0" /></div>' +
            '<div class="lab-group"><label><span>scale</span><span id="trScaVal">1.00</span></label><input type="range" id="trSca" min="60" max="140" value="100" /></div>' +
            '<div class="lab-group"><label><span>translateY</span><span id="trYVal">0px</span></label><input type="range" id="trY" min="-30" max="30" value="0" /></div>' +
            '<div class="lab-group"><label><span>skewX</span><span id="trSkVal">0deg</span></label><input type="range" id="trSk" min="-25" max="25" value="0" /></div>' +
          '</div>' +
          '<div class="lab-stage" style="display:grid;place-items:center;min-height:190px;">' +
            '<div class="demo-box" id="trBox" style="width:150px;height:86px;transition:transform 0.12s;">TRANSFORM</div>' +
          '</div>' +
          '<pre class="lab-css-readout" id="trReadout"></pre>' +
        '</section>';
    }
    return '';
  }

  function wireLab(type) {
    if (type === 'specificity') {
      var input = document.getElementById('specInput');
      var out = document.getElementById('specOutput');
      if (!input || !out) return;
      function calc() {
        var s = input.value.replace(/:where\([^)]*\)/g, '');
        var ids = (s.match(/#[a-zA-Z_-][\w-]*/g) || []).length;
        var classes = (s.match(/(\.[a-zA-Z_-][\w-]*|\[[^\]]+\]|:(?!:)[a-zA-Z-]+(\([^)]*\))?)/g) || []).length;
        var cleaned = s.replace(/#[a-zA-Z_-][\w-]*/g, '').replace(/\.[a-zA-Z_-][\w-]*/g, '').replace(/\[[^\]]+\]/g, '').replace(/:{1,2}[a-zA-Z-]+(\([^)]*\))?/g, '');
        var tags = (cleaned.match(/\b[a-zA-Z][a-zA-Z0-9-]*\b/g) || []).length + (s.match(/::[a-zA-Z-]+/g) || []).length;
        out.innerHTML =
          '<div class="demo-box" style="flex-direction:column;"><span>' + ids + '</span><small style="font-size:0.65rem;opacity:0.85">ID (A)</small></div>' +
          '<div class="demo-box alt2" style="flex-direction:column;"><span>' + classes + '</span><small style="font-size:0.65rem;opacity:0.85">Class/Attr (B)</small></div>' +
          '<div class="demo-box alt3" style="flex-direction:column;"><span>' + tags + '</span><small style="font-size:0.65rem;opacity:0.85">Element (C)</small></div>' +
          '<div style="font-family:var(--mono);font-size:0.9rem;color:var(--text);">Skor: <strong>(' + ids + ', ' + classes + ', ' + tags + ')</strong></div>';
      }
      input.addEventListener('input', calc);
      calc();
    } else if (type === 'box-model') {
      var pad = document.getElementById('bmPad');
      var bor = document.getElementById('bmBor');
      var mar = document.getElementById('bmMar');
      var siz = document.getElementById('bmSizing');
      function updateBm() {
        var p = +pad.value, b = +bor.value, m = +mar.value, s = siz.value;
        document.getElementById('bmPadVal').textContent = p + 'px';
        document.getElementById('bmBorVal').textContent = b + 'px';
        document.getElementById('bmMarVal').textContent = m + 'px';
        document.getElementById('bmMarginBox').style.padding = m + 'px';
        var borBox = document.getElementById('bmBorderBox');
        borBox.style.borderWidth = b + 'px';
        var padBox = document.getElementById('bmPaddingBox');
        padBox.style.padding = p + 'px';
        var cBox = document.getElementById('bmContentBox');
        var innerW = s === 'border-box' ? Math.max(40, 200 - 2 * p - 2 * b) : 200;
        var totalW = s === 'border-box' ? 200 : 200 + 2 * p + 2 * b;
        cBox.style.width = innerW + 'px';
        cBox.style.height = '72px';
        cBox.textContent = 'İçerik: ' + innerW + 'px';
        document.getElementById('bmSummary').textContent =
          'box-sizing: ' + s + ' · Ekrandaki Kutu Genişliği: ' + totalW + 'px (+ margin ' + (m * 2) + 'px)';
      }
      [pad, bor, mar, siz].forEach(function (el) { el.addEventListener('input', updateBm); });
      updateBm();
    } else if (type === 'flexbox') {
      var d = document.getElementById('fxDir'), j = document.getElementById('fxJust'), a = document.getElementById('fxAlign'), g = document.getElementById('fxGap');
      var st = document.getElementById('fxStage'), rd = document.getElementById('fxReadout');
      function updateFx() {
        st.style.flexDirection = d.value;
        st.style.justifyContent = j.value;
        st.style.alignItems = a.value;
        st.style.gap = g.value + 'px';
        document.getElementById('fxGapVal').textContent = g.value + 'px';
        rd.textContent = '.container {\n  display: flex;\n  flex-direction: ' + d.value + ';\n  justify-content: ' + j.value + ';\n  align-items: ' + a.value + ';\n  gap: ' + g.value + 'px;\n}';
      }
      [d, j, a, g].forEach(function (el) { el.addEventListener('input', updateFx); });
      updateFx();
    } else if (type === 'grid') {
      var cols = document.getElementById('grCols'), gap = document.getElementById('grGap'), sp = document.getElementById('grSpan');
      var gst = document.getElementById('grStage'), it1 = document.getElementById('grItem1'), grd = document.getElementById('grReadout');
      function updateGr() {
        gst.style.gridTemplateColumns = cols.value;
        gst.style.gap = gap.value + 'px';
        it1.style.gridColumn = sp.value;
        document.getElementById('grGapVal').textContent = gap.value + 'px';
        grd.textContent = '.grid {\n  display: grid;\n  grid-template-columns: ' + cols.value + ';\n  gap: ' + gap.value + 'px;\n}\n.item-1 { grid-column: ' + sp.value + '; }';
      }
      [cols, gap, sp].forEach(function (el) { el.addEventListener('input', updateGr); });
      updateGr();
    } else if (type === 'transform') {
      var r = document.getElementById('trRot'), s = document.getElementById('trSca'), y = document.getElementById('trY'), sk = document.getElementById('trSk');
      var box = document.getElementById('trBox'), trd = document.getElementById('trReadout');
      function updateTr() {
        var sc = (s.value / 100).toFixed(2);
        var val = 'translateY(' + y.value + 'px) rotate(' + r.value + 'deg) scale(' + sc + ') skewX(' + sk.value + 'deg)';
        box.style.transform = val;
        document.getElementById('trRotVal').textContent = r.value + 'deg';
        document.getElementById('trScaVal').textContent = sc;
        document.getElementById('trYVal').textContent = y.value + 'px';
        document.getElementById('trSkVal').textContent = sk.value + 'deg';
        trd.textContent = '.box {\n  transform: ' + val + ';\n}';
      }
      [r, s, y, sk].forEach(function (el) { el.addEventListener('input', updateTr); });
      updateTr();
    }
  }

  /* ===== LIVE PLAYGROUND RENDERER ===== */
  function updatePreview(iframe, html, css) {
    if (!iframe) return;
    var doc = '<!doctype html><html><head><meta charset="utf-8"><style>' +
      '*{box-sizing:border-box;margin:0;padding:0}' +
      'body{font-family:system-ui,-apple-system,sans-serif;background:#0d0d16;color:#f1f0ff;padding:20px;min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;}' +
      css +
      '</style></head><body>' + html + '</body></html>';
    iframe.srcdoc = doc;
  }

  function renderLesson(id) {
    var idx = LESSONS.findIndex(function (l) { return l.id === id; });
    if (idx === -1) idx = 0;
    var lesson = LESSONS[idx];
    currentId = lesson.id;
    history.replaceState(null, '', '#' + lesson.id);

    var sectionsHtml = (lesson.sections || []).map(function (sec) {
      var tableHtml = '';
      if (sec.table && sec.table.length) {
        var head = sec.table[0].map(function (c) { return '<th>' + c + '</th>'; }).join('');
        var rows = sec.table.slice(1).map(function (r) {
          return '<tr>' + r.map(function (c, i) { return '<td>' + (i === 0 ? '<code>' + c + '</code>' : c) + '</td>'; }).join('') + '</tr>';
        }).join('');
        tableHtml = '<div class="prop-table-wrap"><table class="prop-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
      }
      var calloutHtml = sec.callout
        ? '<div class="callout ' + (sec.callout.type || '') + '">' + sec.callout.text + '</div>'
        : '';
      return '<section class="section-card"><h2>' + sec.heading + '</h2>' + sec.body + tableHtml + calloutHtml + '</section>';
    }).join('');

    var labHtml = lesson.labType ? buildLabHtml(lesson.labType) : '';

    var pgHtml = lesson.playground
      ? '<section class="playground">' +
          '<div class="pg-bar">' +
            '<span class="pg-title">⚡ Canlı CSS Playground — Kodu Değiştir &amp; Anında Gör</span>' +
            '<div style="display:flex;gap:0.45rem;">' +
              '<button type="button" class="tb-btn" id="pgCopy">Kopyala</button>' +
              '<button type="button" class="tb-btn" id="pgReset">Sıfırla</button>' +
            '</div>' +
          '</div>' +
          '<div class="pg-grid">' +
            '<div class="pg-editor-wrap">' +
              '<div class="pg-code-label">CSS Editör (Düzenlenebilir)</div>' +
              '<textarea class="pg-textarea" id="pgCss" spellcheck="false"></textarea>' +
            '</div>' +
            '<div class="pg-preview-wrap">' +
              '<div class="pg-code-label">Canlı Önizleme</div>' +
              '<iframe class="pg-iframe" id="pgFrame" title="Canlı CSS Önizleme" sandbox="allow-same-origin"></iframe>' +
            '</div>' +
          '</div>' +
        '</section>'
      : '';

    var quizHtml = lesson.quiz
      ? '<section class="quiz-card">' +
          '<h3>🎯 Mini Bilgi Kontrolü</h3>' +
          '<p style="color:var(--text2);font-size:0.92rem;margin-bottom:0.85rem;">' + lesson.quiz.question + '</p>' +
          '<div class="quiz-options">' +
            lesson.quiz.options.map(function (opt, oi) {
              return '<button type="button" class="quiz-opt" data-qopt="' + oi + '">' + String.fromCharCode(65 + oi) + ') ' + opt + '</button>';
            }).join('') +
          '</div>' +
          '<div class="quiz-feedback" id="quizFeedback"></div>' +
        '</section>'
      : '';

    var prevLesson = idx > 0 ? LESSONS[idx - 1] : null;
    var nextLesson = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
    var isDone = doneSet.has(lesson.id);

    mainEl.innerHTML =
      '<header class="lesson-header">' +
        '<div class="lesson-meta">' +
          '<span class="meta-chip">' + lesson.module + '</span>' +
          '<span class="meta-chip ' + lesson.levelClass + '">' + lesson.level + '</span>' +
          '<span class="meta-chip">⏱ ' + lesson.duration + '</span>' +
        '</div>' +
        '<h1 class="lesson-title">' + lesson.title + '</h1>' +
        '<p class="lesson-lead">' + lesson.lead + '</p>' +
      '</header>' +
      sectionsHtml +
      labHtml +
      pgHtml +
      quizHtml +
      '<footer class="lesson-footer">' +
        '<button type="button" class="done-btn' + (isDone ? ' is-done' : '') + '" id="toggleDone">' +
          (isDone ? '✓ Ders Tamamlandı' : '○ Dersi Tamamlandı İşaretle') +
        '</button>' +
        '<div class="nav-step-group">' +
          (prevLesson ? '<button type="button" class="tb-btn" data-jump="' + prevLesson.id + '">← Önceki</button>' : '') +
          (nextLesson ? '<button type="button" class="tb-btn primary" data-jump="' + nextLesson.id + '">Sonraki Ders →</button>' : '') +
        '</div>' +
      '</footer>';

    if (lesson.labType) wireLab(lesson.labType);

    if (lesson.playground) {
      var ta = document.getElementById('pgCss');
      var frame = document.getElementById('pgFrame');
      ta.value = lesson.playground.css;
      updatePreview(frame, lesson.playground.html, ta.value);
      ta.addEventListener('input', function () {
        updatePreview(frame, lesson.playground.html, ta.value);
      });
      document.getElementById('pgReset').addEventListener('click', function () {
        ta.value = lesson.playground.css;
        updatePreview(frame, lesson.playground.html, ta.value);
      });
      document.getElementById('pgCopy').addEventListener('click', function () {
        var btn = this;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(ta.value).then(function () {
            btn.textContent = '✓ Kopyalandı';
            setTimeout(function () { btn.textContent = 'Kopyala'; }, 1400);
          });
        }
      });
    }

    if (lesson.quiz) {
      var qBtns = mainEl.querySelectorAll('[data-qopt]');
      var fb = document.getElementById('quizFeedback');
      qBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var chosen = +btn.getAttribute('data-qopt');
          qBtns.forEach(function (b) { b.classList.remove('correct', 'wrong'); });
          if (chosen === lesson.quiz.answer) {
            btn.classList.add('correct');
            fb.innerHTML = '✅ <strong>Doğru!</strong> ' + lesson.quiz.explain;
            if (!doneSet.has(lesson.id)) {
              doneSet.add(lesson.id);
              saveDone();
              renderSidebar(searchInput ? searchInput.value : '');
              var dBtn = document.getElementById('toggleDone');
              if (dBtn) { dBtn.classList.add('is-done'); dBtn.textContent = '✓ Ders Tamamlandı'; }
            }
          } else {
            btn.classList.add('wrong');
            fb.innerHTML = '❌ <strong>Tekrar dene:</strong> ' + lesson.quiz.explain;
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
        renderSidebar(searchInput ? searchInput.value : '');
      });
    }

    mainEl.querySelectorAll('[data-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderLesson(btn.getAttribute('data-jump'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    renderSidebar(searchInput ? searchInput.value : '');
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

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderSidebar(searchInput.value);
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

  /* Theme toggle */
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

  /* Cheat sheet modal */
  var cheatBtn = document.getElementById('cheatBtn');
  var cheatModal = document.getElementById('cheatModal');
  var cheatClose = document.getElementById('cheatClose');
  var cheatGrid = document.getElementById('cheatGrid');
  if (cheatGrid && window.CSS_CHEATSHEET) {
    cheatGrid.innerHTML = window.CSS_CHEATSHEET.map(function (c) {
      return '<div class="cheat-item"><h4>' + c.title + '</h4><ul>' +
        c.items.map(function (it) { return '<li>• ' + it + '</li>'; }).join('') +
        '</ul></div>';
    }).join('');
  }
  if (cheatBtn && cheatModal) {
    cheatBtn.addEventListener('click', function () { cheatModal.classList.add('open'); });
    cheatClose.addEventListener('click', function () { cheatModal.classList.remove('open'); });
    cheatModal.addEventListener('click', function (e) {
      if (e.target === cheatModal) cheatModal.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cheatModal.classList.remove('open');
    });
  }

  /* Boot from hash or first lesson */
  var initialHash = (window.location.hash || '').replace('#', '');
  updateProgress();
  renderLesson(initialHash || currentId);
})();
