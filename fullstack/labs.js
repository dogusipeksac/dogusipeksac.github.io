/* ==========================================================================
   FULL-STACK AKADEMİ — CANLI ETKİLEŞİMLİ LABORATUVAR MOTORU (/fullstack/labs.js)
   1) C# LINQ Lab         2) ASP.NET Web API & Swagger Lab   3) JWT Auth & RBAC Lab
   4) MVC Razor SSR Lab   5) HTML5 & CSS3 Live Playground    6) TypeScript Checker
   7) Angular Signals Lab 8) Capstone Live Full-Stack Simulator
   ========================================================================== */
(function () {
  'use strict';

  /* Ortak Mock EF Core Veritabanı (LINQ + Web API + MVC Razor + Capstone senkron!) */
  var DB = {
    nextId: 4,
    tasks: [
      { id: 1, title: 'ASP.NET Core CORS politikasını aç', priority: 3, status: 'Done', createdAt: '2026-12-01' },
      { id: 2, title: 'EF Core AppDbContext Migration al', priority: 3, status: 'InProgress', createdAt: '2026-12-02' },
      { id: 3, title: 'Angular TaskService ile /api/tasks bağla', priority: 2, status: 'Todo', createdAt: '2026-12-04' }
    ]
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toBase64Url(obj) {
    var json = JSON.stringify(obj);
    var b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function buildLabHtml(type) {
    if (type === 'linq') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı C# LINQ Sorgu Laboratuvarı</h2><span class="lab-badge">C# · LINQ</span></div>' +
          '<div class="lab-row">' +
            '<div class="lab-field"><label>Durum (.Where Status)</label><select id="linqStatus"><option value="all">Hepsi</option><option value="open" selected>Tamamlanmamış (!= Done)</option><option value="Done">Yalnız Done</option></select></div>' +
            '<div class="lab-field"><label>Min Öncelik (.Where Priority)</label><select id="linqPrio"><option value="1">1+ (Hepsi)</option><option value="2" selected>2+ (Orta &amp; Acil)</option><option value="3">3 (Yalnız Acil)</option></select></div>' +
            '<div class="lab-field"><label>Sıralama (.OrderBy)</label><select id="linqSort"><option value="prioDesc">Priority (Azalan)</option><option value="idAsc">Id (Artan)</option><option value="titleAsc">Title (A→Z)</option></select></div>' +
          '</div>' +
          '<div class="lab-grid-2">' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">ÜRETİLEN C# LINQ KODU</div><div class="lab-box" id="linqCode"></div></div>' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">SONUÇ (JSON / List&lt;TaskItem&gt;)</div><div class="lab-box" id="linqOut"></div></div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'webapi') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı ASP.NET Core Web API &amp; Swagger Simülatörü</h2><span class="lab-badge">REST · JSON</span></div>' +
          '<div class="pipeline-strip" id="apiPipeline">' +
            '<span class="pipe-node" data-step="0">1. HTTP Request</span><span>→</span>' +
            '<span class="pipe-node" data-step="1">2. CORS Middleware</span><span>→</span>' +
            '<span class="pipe-node" data-step="2">3. Routing</span><span>→</span>' +
            '<span class="pipe-node" data-step="3">4. TasksController</span><span>→</span>' +
            '<span class="pipe-node" data-step="4">5. EF Core DbContext</span><span>→</span>' +
            '<span class="pipe-node" data-step="5">6. JSON Response</span>' +
          '</div>' +
          '<div class="lab-row">' +
            '<button type="button" class="lab-btn get" data-api-op="get">GET /api/tasks</button>' +
            '<button type="button" class="lab-btn post" data-api-op="post">POST /api/tasks</button>' +
            '<button type="button" class="lab-btn put" data-api-op="put">PUT /api/tasks/{id}/complete</button>' +
            '<button type="button" class="lab-btn del" data-api-op="delete">DELETE /api/tasks/{id}</button>' +
          '</div>' +
          '<div class="lab-row">' +
            '<div class="lab-field"><label>POST Body: title</label><input id="apiTitle" type="text" value="JWT Auth Middleware ekle" placeholder="Görev başlığı..." /></div>' +
            '<div class="lab-field" style="max-width:130px;"><label>priority</label><select id="apiPrio"><option value="1">1 (Düşük)</option><option value="2">2 (Orta)</option><option value="3" selected>3 (Acil)</option></select></div>' +
            '<div class="lab-field" style="max-width:110px;"><label>PUT/DEL id</label><input id="apiId" type="number" value="3" min="1" /></div>' +
          '</div>' +
          '<div id="apiStatusHost"></div>' +
          '<div class="lab-grid-2">' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">GÖNDERİLEN HTTP İSTEĞİ</div><div class="lab-box" id="apiReqBox"></div></div>' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">ASP.NET CORE YANITI (JSON)</div><div class="lab-box" id="apiResBox"></div></div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'jwt-auth') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🔐 Canlı JWT Token &amp; [Authorize] Rol Simülatörü</h2><span class="lab-badge">401 vs 403 · JWT</span></div>' +
          '<p style="color:var(--text2);font-size:0.86rem;margin-bottom:0.85rem;">Önce bir kimlik/rol seç, üretilen 3 parçalı JWT’yi (<span class="jwt-h">Header</span>.<span class="jwt-p">Payload</span>.<span class="jwt-s">Signature</span>) incele, sonra korunan endpoint’lere istek atarak <strong>200</strong>, <strong>401</strong> ve <strong>403</strong> farkını canlı gör:</p>' +
          '<div class="lab-row">' +
            '<div class="lab-field"><label>1. Aktif Oturum / Rol Seç</label>' +
              '<select id="jwtRole">' +
                '<option value="none">🔒 Giriş Yapılmadı (Token Yok)</option>' +
                '<option value="User" selected>👤 Normal Kullanıcı (Role: User)</option>' +
                '<option value="Admin">👑 Yönetici (Role: Admin)</option>' +
              '</select>' +
            '</div>' +
            '<button type="button" class="lab-btn get" data-jwt-ep="tasks">GET /api/tasks [Authorize]</button>' +
            '<button type="button" class="lab-btn del" data-jwt-ep="admin-del">DELETE /api/admin/tasks/1 [Roles="Admin"]</button>' +
          '</div>' +
          '<div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">ÜRETİLEN JWT (AUTHORIZATION: BEARER ...)</div>' +
          '<div class="jwt-token-box" id="jwtTokenView"></div>' +
          '<div id="jwtStatusHost"></div>' +
          '<div class="lab-grid-2">' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">DECODE EDİLMİŞ HEADER &amp; PAYLOAD (BASE64URL)</div><div class="lab-box" id="jwtDecoded"></div></div>' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">ASP.NET CORE AUTH PIPELINE YANITI</div><div class="lab-box" id="jwtResp"></div></div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'mvc-razor') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı ASP.NET Core MVC · Razor View Render Simülatörü</h2><span class="lab-badge">SSR · .cshtml</span></div>' +
          '<div class="lab-row">' +
            '<div class="lab-field"><label>Controller’dan View’a Gönderilen Başlık (@ViewData["Title"])</label><input id="mvcTitle" type="text" value="TaskFlow Yönetim Paneli" /></div>' +
            '<div class="lab-field" style="max-width:220px;"><label>Razor Filtresi</label><select id="mvcFilter"><option value="all">Tüm Görevler</option><option value="urgent">Sadece Acil (Priority == 3)</option></select></div>' +
          '</div>' +
          '<div class="lab-grid-2">' +
            '<div class="lab-panel-light"><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.55rem;">TARAYICIDA GÖRÜNEN HTML (SSR)</div><div id="mvcRendered"></div></div>' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">SUNUCUNUN ÜRETTİĞİ HAM HTML KAYNAĞI</div><div class="lab-box" id="mvcRawHtml"></div></div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'html-css') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı HTML5 + CSS3 Playground</h2><span class="lab-badge">DÜZENLENEBİLİR</span></div>' +
          '<div class="lab-grid-2">' +
            '<div style="display:grid;gap:0.65rem;">' +
              '<div class="lab-field"><label>HTML5 Kodu</label><textarea id="hcHtml" rows="5"></textarea></div>' +
              '<div class="lab-field"><label>CSS3 Kodu</label><textarea id="hcCss" rows="6"></textarea></div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;">' +
              '<div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">CANLI TARAYICI ÖNİZLEMESİ</div>' +
              '<iframe id="hcFrame" class="pg-iframe" title="HTML CSS Önizleme" sandbox="allow-same-origin" style="flex:1;min-height:260px;"></iframe>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'ts-checker') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🧪 Canlı TypeScript Tip Denetleyici (TaskItem Interface)</h2><span class="lab-badge">STRICT MODE</span></div>' +
          '<p style="color:var(--text2);font-size:0.86rem;margin-bottom:0.85rem;">Değerleri değiştirerek TypeScript’in <code>TaskItem</code> sözleşmesini nasıl derleme anında doğruladığını test et (ör. <code>priority</code> için <code>5</code> veya <code>status</code> için <code>"Pending"</code> yaz!):</p>' +
          '<div class="lab-row">' +
            '<div class="lab-field"><label>id (number)</label><input id="tsId" type="text" value="10" /></div>' +
            '<div class="lab-field"><label>title (string)</label><input id="tsTitle" type="text" value="Angular kurulumu" /></div>' +
            '<div class="lab-field"><label>priority (1 | 2 | 3)</label><input id="tsPrio" type="text" value="3" /></div>' +
            '<div class="lab-field"><label>status ("Todo" | "InProgress" | "Done")</label><input id="tsStatus" type="text" value="InProgress" /></div>' +
          '</div>' +
          '<div class="lab-grid-2">' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">TYPESCRIPT KODU</div><div class="lab-box" id="tsCodeOut"></div></div>' +
            '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">DERLEYİCİ ÇIKTISI (tsc --strict)</div><div class="lab-box" id="tsDiagOut"></div></div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'angular-signals') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>⚡ Canlı Angular Signals &amp; computed() Laboratuvarı</h2><span class="lab-badge">ANGULAR 18+ SIGNALS</span></div>' +
          '<p style="color:var(--text2);font-size:0.86rem;margin-bottom:0.85rem;">Girdi sinyallerini (<code>signal</code>) değiştirdiğinde, <code>computed()</code> türetilmiş değerlerinin ve <code>@if</code> şablonunun anında nasıl tepki verdiğini izle:</p>' +
          '<div class="lab-row">' +
            '<div class="lab-field"><label>price = signal(<strong id="sigPriceVal">450</strong> ₺)</label><input id="sigPrice" type="range" min="100" max="1500" step="50" value="450" /></div>' +
            '<div class="lab-field"><label>qty = signal(<strong id="sigQtyVal">2</strong> adet)</label><input id="sigQty" type="range" min="1" max="10" step="1" value="2" /></div>' +
            '<div class="lab-field"><label>discount = signal(%<strong id="sigDiscVal">10</strong>)</label><input id="sigDisc" type="range" min="0" max="50" step="5" value="10" /></div>' +
          '</div>' +
          '<div class="lab-grid-2">' +
            '<div class="lab-panel-light">' +
              '<div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.55rem;">ANGULAR TEMPLATE ÇIKTISI (CANLI DOM)</div>' +
              '<div id="sigTemplateOut"></div>' +
            '</div>' +
            '<div>' +
              '<div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.35rem;">REAKTİF SIGNAL GRAFİĞİ (TYPESCRIPT)</div>' +
              '<div class="lab-box" id="sigCodeOut"></div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    if (type === 'capstone-live') {
      return '' +
        '<section class="lab-card">' +
          '<div class="lab-head"><h2>🚀 Canlı Full-Stack Uygulama: TaskFlow Pro</h2><span class="lab-badge">ANGULAR ↔ JWT ↔ ASP.NET API ↔ SQL</span></div>' +
          '<div class="lab-row" style="align-items:center;justify-content:space-between;background:var(--bg2);padding:0.6rem 0.85rem;border-radius:10px;border:1px solid var(--border);">' +
            '<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
              '<span style="font-family:var(--mono);font-size:0.74rem;color:var(--text2);">JWT Auth Interceptor:</span>' +
              '<button type="button" class="lab-btn post active" id="capAuthValid">🔓 Token Geçerli (Admin)</button>' +
              '<button type="button" class="lab-btn del" id="capAuthNone">🔒 Token Yok (401 Test)</button>' +
            '</div>' +
            '<div style="display:flex;gap:0.35rem;flex-wrap:wrap;" id="capFilterGroup">' +
              '<button type="button" class="lab-btn active" style="padding:0.3rem 0.65rem;font-size:0.72rem;" data-cap-filter="all">Tümü</button>' +
              '<button type="button" class="lab-btn" style="padding:0.3rem 0.65rem;font-size:0.72rem;" data-cap-filter="open">Açık</button>' +
              '<button type="button" class="lab-btn" style="padding:0.3rem 0.65rem;font-size:0.72rem;" data-cap-filter="done">Tamamlandı</button>' +
            '</div>' +
          '</div>' +
          '<div class="lab-grid-2">' +
            '<div class="lab-panel-light">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">' +
                '<strong style="font-family:var(--display);font-size:1rem;">🅰️ Angular UI (TaskBoardComponent)</strong>' +
                '<span id="capCountBadge" style="font-family:var(--mono);font-size:0.72rem;color:var(--cyan);"></span>' +
              '</div>' +
              '<div class="lab-row" style="margin-bottom:0.65rem;">' +
                '<div class="lab-field"><label>Yeni Görev (Reactive Form · min 3 harf)</label><input id="capInput" type="text" placeholder="Örn: Swagger dokümanı hazırla" /></div>' +
                '<div class="lab-field" style="max-width:115px;"><label>Öncelik</label><select id="capPrio"><option value="1">1 · Düşük</option><option value="2" selected>2 · Orta</option><option value="3">3 · Acil</option></select></div>' +
                '<button type="button" class="lab-btn primary" id="capAddBtn">+ Ekle</button>' +
              '</div>' +
              '<div id="capFormErr" style="color:var(--red);font-family:var(--mono);font-size:0.75rem;margin-bottom:0.55rem;min-height:1.1em;"></div>' +
              '<div id="capTaskList"></div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:0.75rem;">' +
              '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.3rem;">CANLI FULL-STACK İZLEYİCİ (ANGULAR → INTERCEPTOR → API → EF CORE SQL)</div><div class="lab-box" id="capTraceLog" style="min-height:170px;"></div></div>' +
              '<div><div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);margin-bottom:0.3rem;">VERİTABANI TABLOSU (SQL · dbo.Tasks)</div><div class="lab-box" id="capSqlTable" style="min-height:115px;"></div></div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }
    return '';
  }

  function wireLab(type) {
    if (type === 'linq') {
      var st = document.getElementById('linqStatus');
      var pr = document.getElementById('linqPrio');
      var so = document.getElementById('linqSort');
      var codeEl = document.getElementById('linqCode');
      var outEl = document.getElementById('linqOut');
      function runLinq() {
        var list = DB.tasks.slice();
        var lines = ['var result = db.Tasks'];
        if (st.value === 'open') {
          list = list.filter(function (t) { return t.status !== 'Done'; });
          lines.push('    .Where(t => t.Status != TaskStatus.Done)');
        } else if (st.value === 'Done') {
          list = list.filter(function (t) { return t.status === 'Done'; });
          lines.push('    .Where(t => t.Status == TaskStatus.Done)');
        }
        var minP = +pr.value;
        if (minP > 1) {
          list = list.filter(function (t) { return t.priority >= minP; });
          lines.push('    .Where(t => t.Priority >= ' + minP + ')');
        }
        if (so.value === 'prioDesc') {
          list.sort(function (a, b) { return b.priority - a.priority; });
          lines.push('    .OrderByDescending(t => t.Priority)');
        } else if (so.value === 'idAsc') {
          list.sort(function (a, b) { return a.id - b.id; });
          lines.push('    .OrderBy(t => t.Id)');
        } else {
          list.sort(function (a, b) { return a.title.localeCompare(b.title); });
          lines.push('    .OrderBy(t => t.Title)');
        }
        lines.push('    .ToList(); // Toplam: ' + list.length + ' kayıt');
        codeEl.textContent = lines.join('\n');
        outEl.textContent = JSON.stringify(list, null, 2);
      }
      [st, pr, so].forEach(function (el) { el.addEventListener('change', runLinq); });
      runLinq();
      return;
    }

    if (type === 'webapi') {
      var reqBox = document.getElementById('apiReqBox');
      var resBox = document.getElementById('apiResBox');
      var statusHost = document.getElementById('apiStatusHost');
      var pipeNodes = document.querySelectorAll('#apiPipeline .pipe-node');

      function animatePipe() {
        pipeNodes.forEach(function (n) { n.classList.remove('lit'); });
        pipeNodes.forEach(function (n, idx) {
          setTimeout(function () { n.classList.add('lit'); }, idx * 70);
        });
      }

      function execApi(op) {
        animatePipe();
        var title = (document.getElementById('apiTitle').value || '').trim();
        var prio = +document.getElementById('apiPrio').value;
        var id = +document.getElementById('apiId').value;

        if (op === 'get') {
          reqBox.textContent = 'GET /api/tasks HTTP/1.1\nHost: localhost:5001\nAccept: application/json';
          statusHost.innerHTML = '<span class="status-pill ok">HTTP 200 OK · ' + DB.tasks.length + ' kayıt döndü</span>';
          resBox.textContent = JSON.stringify(DB.tasks, null, 2);
        } else if (op === 'post') {
          var payload = { title: title, priority: prio };
          reqBox.textContent = 'POST /api/tasks HTTP/1.1\nContent-Type: application/json\n\n' + JSON.stringify(payload, null, 2);
          if (title.length < 3) {
            statusHost.innerHTML = '<span class="status-pill err">HTTP 400 Bad Request · ModelState Validation Hatası</span>';
            resBox.textContent = JSON.stringify({ error: 'Title en az 3 karakter olmalıdır.' }, null, 2);
            return;
          }
          var created = { id: DB.nextId++, title: title, priority: prio, status: 'Todo', createdAt: '2026-12-04' };
          DB.tasks.unshift(created);
          statusHost.innerHTML = '<span class="status-pill ok">HTTP 201 Created · Location: /api/tasks/' + created.id + '</span>';
          resBox.textContent = JSON.stringify(created, null, 2);
        } else if (op === 'put') {
          reqBox.textContent = 'PUT /api/tasks/' + id + '/complete HTTP/1.1\nHost: localhost:5001';
          var found = DB.tasks.find(function (t) { return t.id === id; });
          if (!found) {
            statusHost.innerHTML = '<span class="status-pill err">HTTP 404 Not Found · Id=' + id + ' bulunamadı</span>';
            resBox.textContent = JSON.stringify({ error: 'Görev bulunamadı', id: id }, null, 2);
            return;
          }
          found.status = 'Done';
          statusHost.innerHTML = '<span class="status-pill ok">HTTP 200 OK · Görev tamamlandı (Status = Done)</span>';
          resBox.textContent = JSON.stringify(found, null, 2);
        } else if (op === 'delete') {
          reqBox.textContent = 'DELETE /api/tasks/' + id + ' HTTP/1.1\nHost: localhost:5001';
          var idx = DB.tasks.findIndex(function (t) { return t.id === id; });
          if (idx === -1) {
            statusHost.innerHTML = '<span class="status-pill err">HTTP 404 Not Found · Silinecek kayıt yok</span>';
            resBox.textContent = JSON.stringify({ error: 'Görev bulunamadı', id: id }, null, 2);
            return;
          }
          DB.tasks.splice(idx, 1);
          statusHost.innerHTML = '<span class="status-pill ok">HTTP 204 No Content · Kayıt SQL’den silindi</span>';
          resBox.textContent = '// 204 No Content (boş gövde) — Kalan kayıt: ' + DB.tasks.length;
        }
      }

      document.querySelectorAll('[data-api-op]').forEach(function (btn) {
        btn.addEventListener('click', function () { execApi(btn.getAttribute('data-api-op')); });
      });
      execApi('get');
      return;
    }

    if (type === 'jwt-auth') {
      var roleSel = document.getElementById('jwtRole');
      var tokView = document.getElementById('jwtTokenView');
      var decEl = document.getElementById('jwtDecoded');
      var respEl = document.getElementById('jwtResp');
      var statHost = document.getElementById('jwtStatusHost');
      var lastEp = 'tasks';

      function updateJwt(ep) {
        if (ep) lastEp = ep;
        var role = roleSel.value;

        if (role === 'none') {
          tokView.innerHTML = '<span style="color:#f87171;">(Authorization Header YOK — Anonim İstek)</span>';
          decEl.textContent = '// Token gönderilmediği için sunucu ClaimsPrincipal oluşturamaz.\nUser.Identity.IsAuthenticated == false';
        } else {
          var header = { alg: 'HS256', typ: 'JWT' };
          var payload = {
            sub: role === 'Admin' ? 'usr_01' : 'usr_42',
            email: role === 'Admin' ? 'admin@taskflow.io' : 'dev@taskflow.io',
            role: role,
            iss: 'TaskFlow.Api',
            exp: 1796472000
          };
          var hPart = toBase64Url(header);
          var pPart = toBase64Url(payload);
          var sPart = role === 'Admin' ? '9Xk3_HMACSHA256_ADM_SIG_7fQ' : '4Vm8_HMACSHA256_USR_SIG_2bK';
          tokView.innerHTML = '<span class="jwt-h">' + hPart + '</span>.<span class="jwt-p">' + pPart + '</span>.<span class="jwt-s">' + sPart + '</span>';
          decEl.textContent = 'HEADER:\n' + JSON.stringify(header, null, 2) + '\n\nPAYLOAD (Claims):\n' + JSON.stringify(payload, null, 2);
        }

        if (lastEp === 'tasks') {
          if (role === 'none') {
            statHost.innerHTML = '<span class="status-pill err">HTTP 401 Unauthorized · Kimlik Doğrulanamadı</span>';
            respEl.textContent = 'GET /api/tasks\nAuthorization: (YOK)\n\n← 401 Unauthorized\nWWW-Authenticate: Bearer\n{\n  "title": "Unauthorized",\n  "detail": "[Authorize] token gerektirir. Lütfen /login üzerinden giriş yapın."\n}';
          } else {
            statHost.innerHTML = '<span class="status-pill ok">HTTP 200 OK · Token Geçerli (' + role + ')</span>';
            respEl.textContent = 'GET /api/tasks\nAuthorization: Bearer <geçerli-jwt>\n\n← 200 OK\n// UseAuthentication() imzayı doğruladı → User.Role = "' + role + '"\n// TasksController.GetAll() çalıştı (' + DB.tasks.length + ' görev döndü).';
          }
        } else if (lastEp === 'admin-del') {
          if (role === 'none') {
            statHost.innerHTML = '<span class="status-pill err">HTTP 401 Unauthorized · Önce Giriş Yapmalısın!</span>';
            respEl.textContent = 'DELETE /api/admin/tasks/1\nAuthorization: (YOK)\n\n← 401 Unauthorized\n{\n  "detail": "Kimlik doğrulama başarısız: Geçerli Bearer token bulunamadı."\n}';
          } else if (role === 'User') {
            statHost.innerHTML = '<span class="status-pill err">HTTP 403 Forbidden · Yetkin Yetersiz (User ≠ Admin)</span>';
            respEl.textContent = 'DELETE /api/admin/tasks/1\nAuthorization: Bearer <Role: User>\n\n← 403 Forbidden\n{\n  "title": "Forbidden",\n  "detail": "Kimliğin doğrulandı (dev@taskflow.io), ancak [Authorize(Roles = \\"Admin\\")] için yetkin yok!"\n}';
          } else {
            statHost.innerHTML = '<span class="status-pill ok">HTTP 204 No Content · Admin Yetkisi Onaylandı!</span>';
            respEl.textContent = 'DELETE /api/admin/tasks/1\nAuthorization: Bearer <Role: Admin>\n\n← 204 No Content\n// 1) İmza doğrulandı (Authentication ✓)\n// 2) Role == "Admin" eşleşti (Authorization ✓)\n// 3) AdminTasksController.ForceDelete(1) çalıştı!';
          }
        }
      }

      roleSel.addEventListener('change', function () { updateJwt(lastEp); });
      document.querySelectorAll('[data-jwt-ep]').forEach(function (btn) {
        btn.addEventListener('click', function () { updateJwt(btn.getAttribute('data-jwt-ep')); });
      });
      updateJwt('admin-del');
      return;
    }

    if (type === 'mvc-razor') {
      var titleIn = document.getElementById('mvcTitle');
      var filterIn = document.getElementById('mvcFilter');
      var rendered = document.getElementById('mvcRendered');
      var raw = document.getElementById('mvcRawHtml');
      function renderMvc() {
        var list = filterIn.value === 'urgent' ? DB.tasks.filter(function (t) { return t.priority === 3; }) : DB.tasks;
        var html = '<h3 style="margin-bottom:0.65rem;font-family:var(--display);">' + esc(titleIn.value) + ' (' + list.length + ')</h3>\n<ul style="list-style:none;display:grid;gap:0.45rem;">\n' +
          list.map(function (t) {
            return '  <li style="padding:0.55rem 0.75rem;border-radius:8px;background:var(--surface);border:1px solid var(--border);display:flex;justify-content:space-between;font-size:0.84rem;">' +
              '<strong>#' + t.id + ' ' + esc(t.title) + '</strong>' +
              '<span style="color:var(--cyan);font-family:var(--mono);">' + t.status + '</span></li>';
          }).join('\n') + '\n</ul>';
        rendered.innerHTML = html;
        raw.textContent = '<!-- Razor (@foreach) tarafından sunucuda üretilen HTML -->\n' +
          '<h1>' + titleIn.value + ' (' + list.length + ')</h1>\n<ul>\n' +
          list.map(function (t) { return '  <li><strong>#' + t.id + ' ' + t.title + '</strong> <span>' + t.status + '</span></li>'; }).join('\n') +
          '\n</ul>';
      }
      titleIn.addEventListener('input', renderMvc);
      filterIn.addEventListener('change', renderMvc);
      renderMvc();
      return;
    }

    if (type === 'html-css') {
      var hEl = document.getElementById('hcHtml');
      var cEl = document.getElementById('hcCss');
      var fEl = document.getElementById('hcFrame');
      hEl.value = '<article class="task-card">\n  <div>\n    <span class="pill">ACİL</span>\n    <h3>ASP.NET API + Angular Bağlantısı</h3>\n  </div>\n  <button type="button" class="btn">Tamamla ✓</button>\n</article>';
      cEl.value = '.task-card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 18px;\n  border-radius: 14px;\n  background: #1b1b2b;\n  border: 1px solid #38bdf8;\n}\n.pill { font-size: 11px; padding: 3px 8px; border-radius: 99px; background: #ec4899; font-weight: 800; }\nh3 { margin-top: 6px; font-size: 15px; }\n.btn { border: none; padding: 8px 14px; border-radius: 9px; background: #10b981; color: #fff; font-weight: 700; cursor: pointer; }';
      function syncHc() {
        fEl.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:system-ui,sans-serif;background:#0d0d16;color:#f1f0ff;padding:20px;display:flex;align-items:center;min-height:100vh}' +
          cEl.value + '</style></head><body>' + hEl.value + '</body></html>';
      }
      hEl.addEventListener('input', syncHc);
      cEl.addEventListener('input', syncHc);
      syncHc();
      return;
    }

    if (type === 'ts-checker') {
      var idIn = document.getElementById('tsId');
      var tiIn = document.getElementById('tsTitle');
      var prIn = document.getElementById('tsPrio');
      var stIn = document.getElementById('tsStatus');
      var codeOut = document.getElementById('tsCodeOut');
      var diagOut = document.getElementById('tsDiagOut');
      function checkTs() {
        var idVal = idIn.value.trim();
        var tiVal = tiIn.value;
        var prVal = prIn.value.trim();
        var stVal = stIn.value.trim();
        codeOut.textContent =
          'const task: TaskItem = {\n' +
          '  id: ' + (idVal || 'undefined') + ',\n' +
          '  title: "' + tiVal + '",\n' +
          '  priority: ' + (prVal || 'undefined') + ',\n' +
          '  status: "' + stVal + '"\n' +
          '};';
        var errors = [];
        if (idVal === '' || isNaN(Number(idVal))) {
          errors.push("error TS2322: Type '" + idVal + "' is not assignable to type 'number' (id).");
        }
        if (tiVal.trim().length === 0) {
          errors.push("warning: 'title' boş string — runtime validasyonda 400 dönecektir.");
        }
        if (['1', '2', '3'].indexOf(prVal) === -1) {
          errors.push("error TS2322: Type '" + prVal + "' is not assignable to type '1 | 2 | 3' (priority).");
        }
        if (['Todo', 'InProgress', 'Done'].indexOf(stVal) === -1) {
          errors.push("error TS2322: Type '\"" + stVal + "\"' is not assignable to type '\"Todo\" | \"InProgress\" | \"Done\"'.");
        }
        if (!errors.length) {
          diagOut.style.color = '#34d399';
          diagOut.textContent = '✓ 0 Errors — TypeScript (strict) derlemesi başarılı!\n\nBu obje ASP.NET Core Web API’ye güvenle gönderilebilir.';
        } else {
          diagOut.style.color = '#f87171';
          diagOut.textContent = errors.join('\n\n');
        }
      }
      [idIn, tiIn, prIn, stIn].forEach(function (el) { el.addEventListener('input', checkTs); });
      checkTs();
      return;
    }

    if (type === 'angular-signals') {
      var pRange = document.getElementById('sigPrice');
      var qRange = document.getElementById('sigQty');
      var dRange = document.getElementById('sigDisc');
      var pLbl = document.getElementById('sigPriceVal');
      var qLbl = document.getElementById('sigQtyVal');
      var dLbl = document.getElementById('sigDiscVal');
      var tplOut = document.getElementById('sigTemplateOut');
      var codeOut = document.getElementById('sigCodeOut');
      var recomputeCount = 0;

      function syncSignals() {
        recomputeCount++;
        var price = +pRange.value;
        var qty = +qRange.value;
        var disc = +dRange.value;
        var subtotal = price * qty;
        var discountAmt = Math.round(subtotal * (disc / 100));
        var finalTotal = subtotal - discountAmt;
        var freeShip = finalTotal >= 1000;

        pLbl.textContent = price;
        qLbl.textContent = qty;
        dLbl.textContent = disc;

        tplOut.innerHTML =
          '<div style="display:grid;gap:0.55rem;">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.88rem;color:var(--text2);"><span>Ara Toplam (<code>subtotal()</code>):</span><strong>' + subtotal.toLocaleString('tr-TR') + ' ₺</strong></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.88rem;color:var(--text2);"><span>İndirim (%' + disc + '):</span><strong style="color:#f87171;">-' + discountAmt.toLocaleString('tr-TR') + ' ₺</strong></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:1.1rem;padding-top:0.5rem;border-top:1px solid var(--border);"><span>Net Toplam (<code>finalTotal()</code>):</span><strong style="color:var(--cyan);">' + finalTotal.toLocaleString('tr-TR') + ' ₺</strong></div>' +
            '<div style="margin-top:0.25rem;">' +
              (freeShip
                ? '<span class="status-pill ok" style="margin:0;">@if (freeShipping()) → 🚚 Ücretsiz Kargo Kazandın! (≥ 1.000 ₺)</span>'
                : '<span class="status-pill err" style="margin:0;">@else → Ücretsiz kargo için ' + (1000 - finalTotal).toLocaleString('tr-TR') + ' ₺ daha ekle</span>') +
            '</div>' +
            '<div style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);">Signal Recompute Sayacı: #' + recomputeCount + ' (Yalnız değişen DOM düğümü güncellendi)</div>' +
          '</div>';

        codeOut.textContent =
          '// Writable Signals (Durum)\n' +
          'price    = signal(' + price + ');\n' +
          'qty      = signal(' + qty + ');\n' +
          'discount = signal(' + disc + ');\n\n' +
          '// Computed Signals (Otomatik Türetilir)\n' +
          'subtotal     = computed(() => price() * qty());       // ' + subtotal + '\n' +
          'finalTotal   = computed(() => subtotal() * ' + ((100 - disc) / 100).toFixed(2) + '); // ' + finalTotal + '\n' +
          'freeShipping = computed(() => finalTotal() >= 1000);  // ' + freeShip;
      }

      [pRange, qRange, dRange].forEach(function (el) { el.addEventListener('input', syncSignals); });
      syncSignals();
      return;
    }

    if (type === 'capstone-live') {
      var listEl = document.getElementById('capTaskList');
      var traceEl = document.getElementById('capTraceLog');
      var sqlEl = document.getElementById('capSqlTable');
      var badgeEl = document.getElementById('capCountBadge');
      var inputEl = document.getElementById('capInput');
      var prioEl = document.getElementById('capPrio');
      var errEl = document.getElementById('capFormErr');
      var addBtn = document.getElementById('capAddBtn');
      var authValidBtn = document.getElementById('capAuthValid');
      var authNoneBtn = document.getElementById('capAuthNone');
      var hasValidJwt = true;
      var currentFilter = 'all';

      function renderSql() {
        var rows = DB.tasks.map(function (t) {
          return '| ' + String(t.id).padEnd(2) + ' | ' + t.title.slice(0, 28).padEnd(28) + ' | P' + t.priority + ' | ' + t.status.padEnd(10) + ' |';
        });
        sqlEl.textContent = 'dbo.Tasks (' + DB.tasks.length + ' satır)\n' +
          '------------------------------------------------------\n' +
          (rows.length ? rows.join('\n') : '(Tablo boş)');
      }

      function renderTasks() {
        var doneCount = DB.tasks.filter(function (t) { return t.status === 'Done'; }).length;
        badgeEl.textContent = doneCount + ' / ' + DB.tasks.length + ' Tamamlandı';
        var visible = DB.tasks.filter(function (t) {
          if (currentFilter === 'open') return t.status !== 'Done';
          if (currentFilter === 'done') return t.status === 'Done';
          return true;
        });
        listEl.innerHTML = visible.map(function (t) {
          var isDone = t.status === 'Done';
          return '<div class="task-item-row' + (isDone ? ' done-task' : '') + '">' +
            '<div><span style="font-family:var(--mono);font-size:0.7rem;color:var(--cyan);margin-right:0.4rem;">[P' + t.priority + ']</span>' +
            '<span class="t-title" style="font-size:0.86rem;font-weight:600;">' + esc(t.title) + '</span></div>' +
            '<div style="display:flex;gap:0.35rem;flex-shrink:0;">' +
              (!isDone ? '<button type="button" class="lab-btn post" style="padding:0.28rem 0.55rem;font-size:0.7rem;" data-cap-done="' + t.id + '">✓</button>' : '') +
              '<button type="button" class="lab-btn del" style="padding:0.28rem 0.55rem;font-size:0.7rem;" data-cap-del="' + t.id + '">Sil</button>' +
            '</div>' +
          '</div>';
        }).join('') || '<p style="color:var(--text3);font-size:0.84rem;">Bu filtrede gösterilecek görev yok.</p>';
        renderSql();
      }

      function logTrace(angularCall, httpLine, controllerLine, sqlLine) {
        traceEl.textContent =
          '1) ANGULAR SERVICE & AUTH INTERCEPTOR\n   ' + angularCall + '\n\n' +
          '2) HTTP / JSON AĞ İSTEĞİ\n   ' + httpLine + '\n\n' +
          '3) ASP.NET CORE PIPELINE & CONTROLLER\n   ' + controllerLine + '\n\n' +
          '4) EF CORE → SQL SERVER\n   ' + sqlLine;
      }

      function checkJwtOrFail(methodUrl) {
        if (hasValidJwt) return true;
        errEl.textContent = 'HTTP 401 Unauthorized: authInterceptor JWT bulamadı! Üstten "Token Geçerli" seç.';
        logTrace(
          'authInterceptor: localStorage.getItem("taskflow_jwt") == null (Header eklenemedi)',
          methodUrl + '  →  ❌ 401 Unauthorized',
          '[Authorize] Middleware isteği Controller’a girmeden reddetti!',
          '-- SQL ÇALIŞMADI (Veritabanı korundu!)'
        );
        return false;
      }

      authValidBtn.addEventListener('click', function () {
        hasValidJwt = true;
        authValidBtn.classList.add('active');
        authNoneBtn.classList.remove('active');
        errEl.textContent = '';
        logTrace(
          'authInterceptor: Authorization: Bearer eyJhbGci... (Role: Admin) eklendi',
          'Oturum aktif — API istekleri yetkilendirildi',
          'ASP.NET Core JwtBearerHandler hazır',
          '-- Değişiklik bekleniyor'
        );
      });

      authNoneBtn.addEventListener('click', function () {
        hasValidJwt = false;
        authNoneBtn.classList.add('active');
        authValidBtn.classList.remove('active');
        logTrace(
          'localStorage.removeItem("taskflow_jwt") — Token temizlendi!',
          'Sonraki API isteği Bearer Header olmadan gidecek (401 test et!)',
          '[Authorize] koruma devrede',
          '-- Değişiklik bekleniyor'
        );
      });

      document.querySelectorAll('[data-cap-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentFilter = btn.getAttribute('data-cap-filter');
          document.querySelectorAll('[data-cap-filter]').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderTasks();
          logTrace(
            'filterSignal.set("' + currentFilter + '") → visibleTasks = computed(...) güncellendi',
            '(Ağ isteği yapılmadı — istemci tarafı Signal filtreleme)',
            'TasksController çağrılmadı',
            '-- SQL çalışmadı (0ms anlık UI güncellemesi!)'
          );
        });
      });

      addBtn.addEventListener('click', function () {
        var val = (inputEl.value || '').trim();
        var pr = +prioEl.value;
        if (val.length < 3) {
          errEl.textContent = 'Angular Validators.minLength(3): Başlık en az 3 karakter olmalıdır!';
          logTrace(
            'if (this.form.invalid) return; // İstek sunucuya gitmeden durduruldu!',
            '(Ağ isteği yapılmadı — client-side doğrulama)',
            'TasksController.Create -> çağrılmadı (400 önlendi)',
            '-- SQL çalışmadı'
          );
          return;
        }
        if (!checkJwtOrFail('POST /api/tasks')) return;
        errEl.textContent = '';
        var item = { id: DB.nextId++, title: val, priority: pr, status: 'Todo', createdAt: '2026-12-04' };
        DB.tasks.unshift(item);
        inputEl.value = '';
        renderTasks();
        logTrace(
          'taskService.create({ title: "' + val + '", priority: ' + pr + ' }) + Bearer JWT',
          'POST /api/tasks  →  201 Created',
          '[Authorize] ✓ → TasksController.Create(CreateTaskDto dto) => CreatedAtAction(...)',
          'INSERT INTO [Tasks] ([Title], [Priority], [Status]) VALUES (\'' + val + '\', ' + pr + ', \'Todo\');'
        );
      });

      listEl.addEventListener('click', function (e) {
        var doneBtn = e.target.closest('[data-cap-done]');
        if (doneBtn) {
          var id = +doneBtn.getAttribute('data-cap-done');
          if (!checkJwtOrFail('PUT /api/tasks/' + id + '/complete')) return;
          errEl.textContent = '';
          var t = DB.tasks.find(function (x) { return x.id === id; });
          if (t) {
            t.status = 'Done';
            renderTasks();
            logTrace(
              'taskService.complete(' + id + ') + Bearer JWT',
              'PUT /api/tasks/' + id + '/complete  →  204 No Content',
              '[Authorize] ✓ → TasksController.Complete(' + id + ') => task.MarkAsDone();',
              'UPDATE [Tasks] SET [Status] = \'Done\' WHERE [Id] = ' + id + ';'
            );
          }
          return;
        }
        var delBtn = e.target.closest('[data-cap-del]');
        if (delBtn) {
          var delId = +delBtn.getAttribute('data-cap-del');
          if (!checkJwtOrFail('DELETE /api/tasks/' + delId)) return;
          errEl.textContent = '';
          DB.tasks = DB.tasks.filter(function (x) { return x.id !== delId; });
          renderTasks();
          logTrace(
            'taskService.remove(' + delId + ') + Bearer JWT',
            'DELETE /api/tasks/' + delId + '  →  204 No Content',
            '[Authorize(Roles="Admin")] ✓ → TasksController.Delete(' + delId + ')',
            'DELETE FROM [Tasks] WHERE [Id] = ' + delId + ';'
          );
        }
      });

      renderTasks();
      logTrace(
        'ngOnInit() => taskService.getAll() + authInterceptor (Bearer JWT)',
        'GET /api/tasks  →  200 OK (' + DB.tasks.length + ' kayıt)',
        '[Authorize] ✓ → TasksController.GetAll() => Ok(await _service.GetAllAsync())',
        'SELECT [Id], [Title], [Priority], [Status] FROM [Tasks] ORDER BY [Id] DESC;'
      );
    }
  }

  window.FS_LABS = { build: buildLabHtml, wire: wireLab };
})();
