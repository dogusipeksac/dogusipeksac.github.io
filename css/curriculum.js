/* ==========================================================================
   DOGUS IPEKSAC — CSS EĞİTİCİ MÜFREDAT & CANLI PLAYGROUND VERİSİ
   8 Modül · 16 Kapsamlı Ders · İnteraktif Laboratuvarlar · Mini Quizler
   ========================================================================== */

window.CSS_CURRICULUM = [
  /* ===================== MODÜL 1: TEMELLER & SEÇİCİLER ===================== */
  {
    id: 'cascade-specificity',
    module: '01 · Temeller & Seçiciler',
    title: 'CSS Sözdizimi, Cascade & Specificity',
    level: 'Başlangıç',
    levelClass: 'level-beginner',
    duration: '6 dk',
    lead: 'Tarayıcı aynı elemente birden fazla kural geldiğinde hangisini seçer? Cascade (basamaklama), kalıtım ve Specificity (özgünlük) matematiğini temelden kavra.',
    labType: 'specificity',
    sections: [
      {
        heading: '1. CSS Kural Yapısı',
        body: '<p>Bir CSS kuralı <strong>Seçici (Selector)</strong> ve süslü parantezler içindeki <strong>bildirimlerden (property: value)</strong> oluşur. Tarayıcı sayfayı çizerken tüm stilleri yukarıdan aşağıya okur ve çakışan kuralları <em>Cascade</em> algoritmasıyla çözer.</p>',
        table: [
          ['Seçici Tipi', 'Örnek', 'Specificity Skoru (A, B, C)'],
          ['Inline stil', 'style="color: red"', '(1, 0, 0, 0) — En yüksek'],
          ['ID seçici', '#hero-title', '(0, 1, 0, 0) — 100 puan'],
          ['Class / Nitelik / Pseudo-class', '.btn:hover, [disabled]', '(0, 0, 1, 0) — 10 puan'],
          ['Element / Pseudo-element', 'h1, p::before', '(0, 0, 0, 1) — 1 puan'],
          ['Evrensel / :where()', '*, :where(.card)', '(0, 0, 0, 0) — 0 puan']
        ],
        callout: {
          type: 'warn',
          text: '<strong>!important tuzağı:</strong> <code>!important</code> normal specificity sırasını kırar ve bakımı zorlaştırır. Yalnızca üçüncü parti stilleri geçersiz kılman gerektiğinde son çare olarak kullan.'
        }
      },
      {
        heading: '2. Kalıtım (Inheritance)',
        body: '<p><code>color</code>, <code>font-family</code>, <code>font-size</code>, <code>line-height</code> gibi metin özellikleri üst elementten alt elementlere otomatik aktarılır. Buna karşın <code>margin</code>, <code>padding</code>, <code>border</code> ve <code>background</code> kalıtılmaz.</p><ul><li><strong>inherit:</strong> Üst elementin değerini zorla devralır.</li><li><strong>initial:</strong> Özelliği CSS spesifikasyonundaki ilk değerine döndürür.</li><li><strong>unset / revert:</strong> Kalıtılanı devralır, kalıtılmayanı sıfırlar.</li></ul>'
      }
    ],
    playground: {
      html: '<div class="card" id="promo">\n  <p class="text">Hangi renk kazanacak?</p>\n</div>',
      css: '/* 1) Element: (0,0,1) */\np { color: #94a3b8; font-size: 18px; }\n\n/* 2) Class: (0,1,0) */\n.text { color: #38bdf8; font-weight: 700; }\n\n/* 3) ID + Class: (1,1,0) — KAZANAN */\n#promo .text {\n  color: #a855f7;\n  padding: 16px;\n  border: 1px solid #a855f7;\n  border-radius: 12px;\n  background: rgba(168, 85, 247, 0.12);\n}'
    },
    quiz: {
      question: 'Aşağıdaki seçicilerden hangisi en yüksek Specificity (özgünlük) değerine sahiptir?',
      options: [
        'ul li a.nav-link',
        '#header .nav a',
        '.menu .item .link:hover',
        'body div section p'
      ],
      answer: 1,
      explain: '#header .nav a bir ID içerdiği için (1, 1, 1) skoruna sahiptir; diğerleri kaç class veya tag içerirse içersin tek bir ID seçiciyi geçemez.'
    }
  },

  {
    id: 'selectors',
    module: '01 · Temeller & Seçiciler',
    title: 'Seçiciler, Kombinatörler & Pseudo-Classes',
    level: 'Başlangıç',
    levelClass: 'level-beginner',
    duration: '8 dk',
    lead: 'HTML’e gereksiz class eklemeden doğru elementi nokta atışı yakala: kombinatörler, nitelik seçicileri, :nth-child(), :is(), :where() ve ::before/::after.',
    sections: [
      {
        heading: '1. Kombinatörler (İlişkisel Seçiciler)',
        body: '<p>Elementler arasındaki ebeveyn-çocuk ve kardeş ilişkilerini seçmek için dört temel kombinatör vardır:</p>',
        table: [
          ['Kombinatör', 'Örnek', 'Anlamı'],
          ['Boşluk (Descendant)', '.card p', '.card içindeki tüm p elementleri (derinlik fark etmez)'],
          ['> (Direct Child)', '.card > p', 'Yalnızca .card’ın doğrudan çocuğu olan p’ler'],
          ['+ (Adjacent Sibling)', 'h2 + p', 'h2’nin hemen ardından gelen ilk p'],
          ['~ (General Sibling)', 'h2 ~ p', 'h2’den sonra aynı ebeveynde gelen tüm p’ler']
        ]
      },
      {
        heading: '2. Pseudo-Class (:) vs Pseudo-Element (::)',
        body: '<ul><li><strong>Durumlar:</strong> <code>:hover</code>, <code>:active</code>, <code>:focus-visible</code>, <code>:disabled</code>, <code>:checked</code></li><li><strong>Yapısal:</strong> <code>:first-child</code>, <code>:last-child</code>, <code>:nth-child(2n+1)</code>, <code>:not(.disabled)</code></li><li><strong>Modern Gruplama:</strong> <code>:is(h1, h2, h3)</code> ve sıfır specificity’li <code>:where(...)</code></li><li><strong>Sanal Elementler:</strong> <code>::before</code>, <code>::after</code> (mutlaka <code>content: ""</code> ister), <code>::placeholder</code>, <code>::selection</code></li></ul>',
        callout: {
          type: 'tip',
          text: '<strong>İpucu:</strong> Klavye erişilebilirliği için <code>:focus</code> yerine <code>:focus-visible</code> kullan; fareyle tıklayınca gereksiz çerçeve çıkmaz ama Tab ile gezen kullanıcı odak halkasını net görür.'
        }
      }
    ],
    playground: {
      html: '<ul class="list">\n  <li>HTML Semantik</li>\n  <li>CSS Seçiciler</li>\n  <li>Flexbox & Grid</li>\n  <li>Animasyonlar</li>\n</ul>',
      css: '.list {\n  list-style: none;\n  display: grid;\n  gap: 8px;\n}\n.list li {\n  padding: 10px 14px;\n  border-radius: 10px;\n  background: #1b1b29;\n  border: 1px solid #2a2a40;\n  transition: 0.2s;\n}\n.list li:nth-child(odd) {\n  border-left: 3px solid #38bdf8;\n}\n.list li:hover {\n  background: #25253a;\n  transform: translateX(6px);\n}\n.list li::before {\n  content: "✦ ";\n  color: #a855f7;\n}'
    },
    quiz: {
      question: '::before veya ::after pseudo-elementinin ekranda görünmesi için hangi özellik zorunludur?',
      options: ['display: block', 'position: absolute', 'content', 'z-index'],
      answer: 2,
      explain: 'content özelliği (ör. content: "") tanımlanmadığı sürece ::before ve ::after tarayıcı tarafından hiç oluşturulmaz.'
    }
  },

  {
    id: 'units-colors',
    module: '01 · Temeller & Seçiciler',
    title: 'Birimler (px, rem, dvh, clamp) & Modern Renkler',
    level: 'Başlangıç',
    levelClass: 'level-beginner',
    duration: '7 dk',
    lead: 'Sabit px değerleri yerine erişilebilir rem/em, mobil güvenli dvh, matematiksel clamp()/calc() ve modern HSL/OKLCH renk uzaylarını öğren.',
    sections: [
      {
        heading: '1. CSS Ölçü Birimleri',
        body: '<p>Doğru birim seçimi responsive tasarımın yarısıdır:</p>',
        table: [
          ['Birim', 'Referansı', 'Nerede Kullanılır?'],
          ['px', 'Sabit ekran pikseli', '1px kenarlıklar, küçük gölgeler'],
          ['rem', 'Kök (html) font boyutu (varsayılan 16px)', 'Font boyutları, boşluklar, erişilebilir ölçekleme'],
          ['em', 'Mevcut/ebeveyn font boyutu', 'Buton içi padding (font büyüdükçe orantılı büyür)'],
          ['vw / vh / dvh', 'Viewport genişlik / dinamik yükseklik', 'Tam ekran hero alanları (mobilde 100dvh tercih et)'],
          ['ch', '"0" karakterinin genişliği', 'Okunabilir paragraf genişliği: max-width: 65ch'],
          ['clamp(min, ideal, max)', 'Sınırlı akışkan değer', 'Media query yazmadan responsive başlıklar']
        ]
      },
      {
        heading: '2. Renk Formatları (HEX, RGB, HSL, OKLCH)',
        body: '<ul><li><strong>HEX:</strong> <code>#7c3aed</code> veya alfa ile <code>#7c3aed80</code></li><li><strong>RGB / RGBA:</strong> Modern sözdizimi: <code>rgb(124 58 237 / 0.25)</code></li><li><strong>HSL:</strong> Ton (0–360), Doygunluk (%), Açıklık (%) — tema tonları üretmek için idealdir.</li><li><strong>OKLCH:</strong> İnsan gözünün algıladığı parlaklığa göre dengeli modern renk uzayı: <code>oklch(62% 0.22 290)</code>.</li><li><strong>color-mix():</strong> İki rengi CSS içinde doğrudan karıştırır: <code>color-mix(in srgb, #7c3aed 20%, transparent)</code>.</li></ul>'
      }
    ],
    playground: {
      html: '<div class="fluid-card">\n  <h2>Akışkan Başlık</h2>\n  <p>Bu kutunun genişliği <code>min(100%, 42ch)</code> ve başlığı <code>clamp()</code> ile otomatik ölçeklenir.</p>\n</div>',
      css: '.fluid-card {\n  width: min(100%, 42ch);\n  padding: 1.25rem;\n  border-radius: 14px;\n  background: color-mix(in srgb, #7c3aed 18%, #161622);\n  border: 1px solid hsl(262 83% 68% / 0.45);\n}\n.fluid-card h2 {\n  font-size: clamp(1.25rem, 3vw, 2rem);\n  color: #f1f0ff;\n  margin-bottom: 0.5rem;\n}\n.fluid-card p {\n  font-size: 0.92rem;\n  color: #b4b2d0;\n}'
    },
    quiz: {
      question: 'Mobil tarayıcılarda adres çubuğu açılıp kapandığında taşma yapmayan tam ekran yüksekliği için hangisi en iyisidir?',
      options: ['height: 100%', 'min-height: 100vh', 'min-height: 100dvh', 'height: 1000px'],
      answer: 2,
      explain: '100dvh (dynamic viewport height), mobil tarayıcıların adres çubuğu görünürken ve gizlenirken oluşan gerçek yüksekliğe anında uyum sağlar.'
    }
  },

  /* ===================== MODÜL 2: KUTU MODELİ & TİPOGRAFİ ===================== */
  {
    id: 'box-model',
    module: '02 · Kutu Modeli & Tipografi',
    title: 'Box Model & box-sizing: border-box',
    level: 'Başlangıç',
    levelClass: 'level-beginner',
    duration: '6 dk',
    lead: 'Web’deki her element bir dikdörtgen kutudur: Content, Padding, Border ve Margin. Aşağıdaki canlı laboratuvarda her katmanı kaydırarak gerçek etkisini gör.',
    labType: 'box-model',
    sections: [
      {
        heading: '1. Kutu Modelinin 4 Katmanı',
        body: '<ul><li><strong>Content:</strong> Metnin veya görselin bulunduğu iç alan (<code>width</code> / <code>height</code>).</li><li><strong>Padding:</strong> İçerik ile kenarlık arasındaki iç boşluk; arka plan rengi padding’i kapsar.</li><li><strong>Border:</strong> Kutunun kenarlığı.</li><li><strong>Margin:</strong> Kutuyu dışındaki komşulardan ayıran şeffaf dış boşluk. Dikeyde ardışık blokların margin’leri <em>Margin Collapse</em> ile birleşebilir.</li></ul>',
        callout: {
          type: 'tip',
          text: '<strong>Altın Reset Kuralı:</strong> Her projenin en başına <code>*, *::before, *::after { box-sizing: border-box; }</code> ekle. Böylece <code>width: 300px</code> dediğinde padding ve border genişliği şişirip tasarımı bozmaz.'
        }
      }
    ],
    playground: {
      html: '<div class="box content-b">content-box (genişlik + padding)</div>\n<div class="box border-b">border-box (tam 240px!)</div>',
      css: '.box {\n  width: 240px;\n  padding: 18px;\n  border: 4px solid #38bdf8;\n  margin-bottom: 12px;\n  border-radius: 10px;\n  font-size: 13px;\n  font-weight: 700;\n  background: rgba(56, 189, 248, 0.12);\n}\n.content-b { box-sizing: content-box; border-color: #f59e0b; }\n.border-b  { box-sizing: border-box;  border-color: #10b981; }'
    },
    quiz: {
      question: 'box-sizing: border-box ayarlı bir kutuda width: 200px, padding: 20px ve border: 5px verilirse kutunun ekrandaki toplam genişliği kaç px olur?',
      options: ['250px', '240px', '200px', '225px'],
      answer: 2,
      explain: 'border-box modelinde padding ve border verilen 200px genişliğin içine dahil edilir; toplam genişlik tam 200px kalır.'
    }
  },

  {
    id: 'typography',
    module: '02 · Kutu Modeli & Tipografi',
    title: 'Tipografi, Satır Yüksekliği & Metin Kontrolü',
    level: 'Başlangıç',
    levelClass: 'level-beginner',
    duration: '6 dk',
    lead: 'Web tasarımının %80’i tipografidir. Okunabilir satır yüksekliği, harf aralığı, başlık dengeleme (text-wrap: balance) ve çok satırlı kırpma (line-clamp).',
    sections: [
      {
        heading: '1. Temel Tipografi Kuralları',
        body: '<ul><li><strong>line-height:</strong> Paragraflarda birimsiz <code>1.5</code> – <code>1.7</code>, büyük başlıklarda <code>1.1</code> – <code>1.2</code> kullan.</li><li><strong>letter-spacing:</strong> Büyük başlıklarda hafif negatif (<code>-0.03em</code>), küçük büyük-harf etiketlerde pozitif (<code>0.08em</code>) ver.</li><li><strong>text-wrap: balance:</strong> İki satırlı başlıkların son satırında tek kelimenin yalnız kalmasını engeller.</li><li><strong>line-clamp:</strong> Kart açıklamalarını tam 2 veya 3 satırda <code>...</code> ile keser.</li></ul>'
      }
    ],
    playground: {
      html: '<article class="typo-box">\n  <span class="kicker">MODERN TİPOGRAFİ</span>\n  <h1>Dengeli Başlık ve Akıcı Okuma Deneyimi</h1>\n  <p class="clamped">CSS tipografi özellikleri sayesinde hem başlıklarınız dengeli kırılır hem uzun kart açıklamaları taşmadan tam iki satırda zarifçe üç nokta ile sonlanır.</p>\n</article>',
      css: '.typo-box { max-width: 46ch; }\n.kicker {\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  color: #38bdf8;\n}\n.typo-box h1 {\n  font-size: 1.65rem;\n  line-height: 1.15;\n  letter-spacing: -0.025em;\n  text-wrap: balance;\n  margin: 0.4rem 0 0.6rem;\n}\n.clamped {\n  color: #b4b2d0;\n  line-height: 1.6;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}'
    },
    quiz: {
      question: 'Büyük bir başlığın satır uzunluklarını görsel olarak dengelemek için hangi modern CSS özelliği kullanılır?',
      options: ['word-break: break-all', 'text-wrap: balance', 'white-space: nowrap', 'text-align: justify'],
      answer: 1,
      explain: 'text-wrap: balance tarayıcıya başlık satırlarını mümkün olduğunca eşit uzunlukta bölmesini söyler.'
    }
  },

  {
    id: 'backgrounds-glass',
    module: '02 · Kutu Modeli & Tipografi',
    title: 'Gradyanlar, Gölgeler & Glassmorphism',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '7 dk',
    lead: 'Tek satır CSS ile derinlik üret: linear/radial/conic gradyanlar, çok katmanlı box-shadow, drop-shadow ve buzlu cam (backdrop-filter) efekti.',
    sections: [
      {
        heading: '1. Gradyan Türleri & Gölgeler',
        body: '<ul><li><strong>linear-gradient(135deg, #7c3aed, #ec4899):</strong> Doğrusal geçişler ve gradyan metinler (<code>background-clip: text</code>).</li><li><strong>radial-gradient():</strong> Arka plan parlama küreleri (orb) ve spot ışıkları.</li><li><strong>conic-gradient():</strong> Pasta grafikleri ve dönen neon çerçeveler.</li><li><strong>box-shadow vs filter: drop-shadow():</strong> <code>box-shadow</code> kutunun dikdörtgenine gölge atar; <code>drop-shadow()</code> ise şeffaf PNG/SVG şeklinin tam sınırına gölge verir.</li><li><strong>backdrop-filter: blur(14px):</strong> Yarı şeffaf arka planın arkasını bulanıklaştırarak Glassmorphism oluşturur.</li></ul>'
      }
    ],
    playground: {
      html: '<div class="glass-scene">\n  <div class="orb"></div>\n  <div class="glass-card">\n    <h3>Glassmorphism</h3>\n    <p>backdrop-filter + yarı şeffaf kenarlık.</p>\n  </div>\n</div>',
      css: '.glass-scene {\n  position: relative;\n  padding: 28px;\n  border-radius: 14px;\n  overflow: hidden;\n  background: #0d0d18;\n}\n.orb {\n  position: absolute;\n  width: 140px; height: 140px;\n  border-radius: 50%;\n  background: radial-gradient(circle, #ec4899, #7c3aed);\n  top: -20px; left: 30px;\n  filter: blur(18px);\n}\n.glass-card {\n  position: relative;\n  padding: 18px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(14px);\n}'
    },
    quiz: {
      question: 'Şeffaf arka planlı bir SVG ikonun tam şekline göre gölge vermek için hangisi kullanılmalıdır?',
      options: ['box-shadow', 'text-shadow', 'filter: drop-shadow(...)', 'outline'],
      answer: 2,
      explain: 'filter: drop-shadow() piksel şeffaflığını (alpha kanalını) takip ederken box-shadow yalnızca dikdörtgen kutuya gölge uygular.'
    }
  },

  /* ===================== MODÜL 3: AKIŞ & KONUMLANDIRMA ===================== */
  {
    id: 'display-overflow',
    module: '03 · Akış & Konumlandırma',
    title: 'Display, Overflow, aspect-ratio & object-fit',
    level: 'Başlangıç',
    levelClass: 'level-beginner',
    duration: '6 dk',
    lead: 'Elementlerin belge akışında nasıl yer kapladığını, taşan içeriklerin nasıl kontrol edildiğini ve görsellerin bozulmadan nasıl kırpıldığını öğren.',
    sections: [
      {
        heading: '1. Display Değerleri',
        body: '<ul><li><strong>block:</strong> Tüm satırı kaplar, alt satıra iner, <code>width/height</code> alır (<code>div, p, h1</code>).</li><li><strong>inline:</strong> İçeriği kadar yer kaplar, yan yana akar, dikey <code>margin</code> ve <code>width/height</code> almaz (<code>span, a</code>).</li><li><strong>inline-block:</strong> Yan yana durur ama <code>width/height/padding</code> alır.</li><li><strong>none vs visibility: hidden:</strong> <code>display: none</code> elementi akıştan tamamen çıkarır; <code>visibility: hidden</code> görünmez yapar ama yerini korur.</li></ul>'
      },
      {
        heading: '2. Modern Medya Kontrolü',
        body: '<ul><li><strong>aspect-ratio: 16 / 9:</strong> Görsel veya video kartlarına yüklenmeden önce sabit en-boy oranı verir (CLS kaymasını önler).</li><li><strong>object-fit: cover:</strong> Fotoğrafı sündürmeden kutuyu dolduracak şekilde kırpar.</li><li><strong>overflow: clip:</strong> <code>hidden</code> gibi taşmayı keser ama <code>position: sticky</code>’yi bozmaz!</li></ul>'
      }
    ],
    playground: {
      html: '<div class="ratio-card">\n  <span class="tag">16 / 9 · aspect-ratio</span>\n</div>',
      css: '.ratio-card {\n  width: 260px;\n  aspect-ratio: 16 / 9;\n  border-radius: 14px;\n  background: linear-gradient(135deg, #1d4ed8, #7c3aed);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid rgba(255,255,255,0.2);\n}\n.tag {\n  font-family: monospace;\n  font-size: 13px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  background: rgba(0,0,0,0.45);\n}'
    },
    quiz: {
      question: 'İçindeki bir elementte position: sticky kullanırken yatay taşmayı kesmek istiyorsan overflow için hangisi en güvenlidir?',
      options: ['overflow-x: hidden', 'overflow-x: clip', 'overflow: scroll', 'display: inline'],
      answer: 1,
      explain: 'overflow: hidden yeni bir scroll container oluşturduğu için sticky’yi bozar; overflow-x: clip ise scroll container oluşturmadan taşmayı keser.'
    }
  },

  {
    id: 'position-zindex',
    module: '03 · Akış & Konumlandırma',
    title: 'Position (relative, absolute, fixed, sticky) & Z-Index',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '8 dk',
    lead: 'Rozetleri köşeye sabitle, üst menüyü yapıştır, modalları katmanlandır. Position türlerini ve Stacking Context kuralını netleştir.',
    sections: [
      {
        heading: '1. Beş Position Modu',
        body: '<p>Konumlandırma için <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code> veya kısayol <code>inset</code> kullanılır:</p>',
        table: [
          ['Değer', 'Neye Göre Konumlanır?', 'Kullanım Örneği'],
          ['static', 'Normal akış (varsayılan)', 'Standart blok/satır elementleri'],
          ['relative', 'Kendi orijinal konumuna göre', 'İçindeki absolute çocuklara referans (çapa) olmak'],
          ['absolute', 'En yakın positioned (static olmayan) atasına göre', 'Kart köşesindeki rozetler, ikonlar, açılır menüler'],
          ['fixed', 'Tarayıcı ekranına (viewport) göre', 'Sabit navbar, sohbet balonu, modal backdrop'],
          ['sticky', 'Kaydırırken belirtilen eşikte (ör. top: 0) yapışır', 'Tablo başlıkları, bölüm başlıkları']
        ],
        callout: {
          type: 'warn',
          text: '<strong>Z-Index neden bazen çalışmaz?</strong> <code>z-index</code> yalnızca <code>position: static</code> olmayan (veya flex/grid çocuğu olan) elementlerde çalışır ve <code>opacity &lt; 1</code>, <code>transform</code> veya <code>filter</code> yeni bir <em>Stacking Context</em> başlatır.'
        }
      }
    ],
    playground: {
      html: '<div class="product-card">\n  <span class="badge">YENİ</span>\n  <h3>Pro Kulaklık</h3>\n  <p>Rozet, relative ebeveyne göre absolute konumlandı.</p>\n</div>',
      css: '.product-card {\n  position: relative;\n  width: 260px;\n  padding: 20px;\n  border-radius: 14px;\n  background: #1b1b29;\n  border: 1px solid #2a2a40;\n}\n.badge {\n  position: absolute;\n  top: -10px;\n  right: 14px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 800;\n  background: linear-gradient(135deg, #ec4899, #7c3aed);\n}'
    },
    quiz: {
      question: 'position: absolute verilen bir element, üst elementlerin hiçbirinde position tanımlı değilse neye göre konumlanır?',
      options: ['Bir üst div’e göre', 'Kendi konumuna göre', 'İlk kapsayıcıya (viewport / html) göre', 'Ekranda görünmez'],
      answer: 2,
      explain: 'Üst atalardan hiçbiri positioned (relative/absolute/fixed/sticky) değilse, absolute element kök kapsayıcıya (viewport) göre konumlanır.'
    }
  },

  /* ===================== MODÜL 4: MODERN YERLEŞİM ===================== */
  {
    id: 'flexbox',
    module: '04 · Modern Yerleşim (Layout)',
    title: 'Flexbox — Tek Boyutlu Hizalama Ustası',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '10 dk',
    lead: 'Navbar’lar, buton grupları, kart satırları ve dikey ortalama… Flexbox’ın Ana Eksen (Main Axis) ve Çapraz Eksen (Cross Axis) mantığını canlı laboratuvarda dene.',
    labType: 'flexbox',
    sections: [
      {
        heading: '1. Ebeveyn (Container) Özellikleri',
        body: '<ul><li><strong>display: flex:</strong> Çocukları esnek eksene dizer.</li><li><strong>flex-direction:</strong> Ana ekseni belirler (<code>row</code> yatay, <code>column</code> dikey).</li><li><strong>justify-content:</strong> <em>Ana eksende</em> hizalar (<code>flex-start</code>, <code>center</code>, <code>space-between</code>, <code>space-evenly</code>).</li><li><strong>align-items:</strong> <em>Çapraz eksende</em> hizalar (<code>stretch</code>, <code>center</code>, <code>flex-end</code>).</li><li><strong>flex-wrap &amp; gap:</strong> Sığmayanları alt satıra alır ve çocuklar arasına temiz boşluk koyar.</li></ul>'
      },
      {
        heading: '2. Çocuk (Item) Özellikleri',
        body: '<ul><li><strong>flex: 1</strong> (kısayol: <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code>): Boş alanı eşit paylaşır.</li><li><strong>margin-left: auto:</strong> Bir öğeyi (ör. navbar CTA butonunu) karşı uca iter.</li><li><strong>align-self:</strong> Tek bir çocuğun çapraz hizasını özelleştirir.</li></ul>'
      }
    ],
    playground: {
      html: '<nav class="mini-nav">\n  <b>Logo</b>\n  <a href="#">Dersler</a>\n  <a href="#">Lab</a>\n  <button class="cta">Başla</button>\n</nav>',
      css: '.mini-nav {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background: #1b1b29;\n  border: 1px solid #2a2a40;\n}\n.mini-nav a { color: #b4b2d0; text-decoration: none; font-size: 13px; }\n.cta {\n  margin-left: auto;\n  padding: 6px 14px;\n  border: none;\n  border-radius: 8px;\n  background: #7c3aed;\n  color: #fff;\n  font-weight: 700;\n}'
    },
    quiz: {
      question: 'flex-direction: column ayarlandığında elemanları YATAYDA ortalamak için hangi özellik kullanılır?',
      options: ['justify-content: center', 'align-items: center', 'flex-wrap: wrap', 'margin: 0'],
      answer: 1,
      explain: 'flex-direction: column olduğunda ana eksen dikey, çapraz eksen yatay olur; dolayısıyla yatay hizalama align-items ile yapılır.'
    }
  },

  {
    id: 'css-grid',
    module: '04 · Modern Yerleşim (Layout)',
    title: 'CSS Grid — İki Boyutlu Sayfa Mimarisi',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '10 dk',
    lead: 'Satırları ve sütunları aynı anda yönet! fr birimi, repeat(auto-fit, minmax()), grid-column: span ve tek satırda tam ortalama (place-items: center).',
    labType: 'grid',
    sections: [
      {
        heading: '1. Grid’in Süper Güçleri',
        body: '<ul><li><strong>fr (Fraction):</strong> Kalan boşluğun kesrini paylaştırır (ör. <code>2fr 1fr</code>).</li><li><strong>Responsive Sihirli Satır:</strong> <code>grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));</code> — tek bir media query bile yazmadan ekran küçüldükçe sütun sayısını otomatik düşürür!</li><li><strong>Hücre Birleştirme:</strong> <code>grid-column: span 2;</code> veya <code>grid-row: 1 / 3;</code>.</li><li><strong>place-items: center:</strong> Hem dikey hem yatay mükemmel ortalama (2 satır yerine 1 satır).</li></ul>'
      }
    ],
    playground: {
      html: '<div class="bento">\n  <div class="b hero">Bento Hero (span 2)</div>\n  <div class="b">Kart 2</div>\n  <div class="b">Kart 3</div>\n  <div class="b">Kart 4</div>\n</div>',
      css: '.bento {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n.b {\n  padding: 18px;\n  border-radius: 12px;\n  background: #1b1b29;\n  border: 1px solid #2a2a40;\n  font-size: 13px;\n  font-weight: 700;\n}\n.b.hero {\n  grid-column: span 2;\n  background: linear-gradient(135deg, rgba(124,58,237,0.35), rgba(56,189,248,0.22));\n  border-color: #7c3aed;\n}'
    },
    quiz: {
      question: 'Media query yazmadan her kart en az 240px olacak şekilde sütunları ekrana otomatik sığdıran Grid kuralı hangisidir?',
      options: [
        'grid-template-columns: 240px 240px 240px',
        'grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))',
        'grid-auto-flow: column',
        'display: inline-grid'
      ],
      answer: 1,
      explain: 'repeat(auto-fit, minmax(240px, 1fr)) mevcut genişliğe sığabildiği kadar 240px+ sütun oluşturur ve kalan boşluğu 1fr ile eşit dağıtır.'
    }
  },

  /* ===================== MODÜL 5: RESPONSIVE & MODERN CSS ===================== */
  {
    id: 'responsive-queries',
    module: '05 · Responsive & Tema',
    title: 'Responsive Tasarım, Media & Container Queries',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '8 dk',
    lead: 'Telefon, tablet ve geniş monitörlerde kusursuz çalışan Mobile-First yaklaşımı, @media sorguları ve bileşen odaklı @container sorguları.',
    sections: [
      {
        heading: '1. Mobile-First @media Stratejisi',
        body: '<p>Önce mobil tasarımı (tek sütun) yaz, ekran büyüdükçe <code>min-width</code> kırılım noktalarıyla (640px, 768px, 1024px, 1280px) sütun ve boşlukları genişlet. Kullanıcı tercihlerine saygı için:</p><ul><li><code>@media (prefers-color-scheme: dark)</code> — Sistem koyu/açık tema algılama</li><li><code>@media (prefers-reduced-motion: reduce)</code> — Hareket hassasiyeti olanlar için animasyonları kapatma</li><li><code>@media (hover: hover)</code> — Hover efektlerini yalnız fare destekli cihazlara uygulama</li></ul>'
      },
      {
        heading: '2. @container Queries (Yeni Nesil Responsive)',
        body: '<p>Eskiden bir kart sadece <em>tüm ekran</em> genişliğine göre değişebiliyordu. <code>container-type: inline-size;</code> ile bir bileşen artık <strong>içinde bulunduğu kutunun genişliğine</strong> göre (ör. yan menüdeyken dikey, ana alandayken yatay) şekil değiştirebilir!</p>'
      }
    ],
    playground: {
      html: '<div class="card-host">\n  <div class="smart-card">\n    <div class="thumb">CSS</div>\n    <div><h4>Container Query</h4><p>Kapsayıcı genişledikçe yatay düzene geçer.</p></div>\n  </div>\n</div>',
      css: '.card-host { container-type: inline-size; }\n.smart-card {\n  display: grid;\n  gap: 12px;\n  padding: 14px;\n  border-radius: 12px;\n  background: #1b1b29;\n  border: 1px solid #2a2a40;\n}\n.thumb {\n  height: 60px; border-radius: 10px;\n  background: linear-gradient(135deg, #7c3aed, #38bdf8);\n  display: grid; place-items: center; font-weight: 800;\n}\n@container (min-width: 280px) {\n  .smart-card { grid-template-columns: 90px 1fr; align-items: center; }\n}'
    },
    quiz: {
      question: 'Bir bileşenin tüm ekran yerine kendi ebeveyn kutusunun genişliğine göre stil değiştirmesi için ebeveyne ne verilir?',
      options: ['position: relative', 'container-type: inline-size', 'display: contents', 'resize: both'],
      answer: 1,
      explain: 'container-type: inline-size ebeveyni bir sorgu kapsayıcısı (query container) yapar ve alt öğelerde @container kurallarını etkinleştirir.'
    }
  },

  {
    id: 'css-variables',
    module: '05 · Responsive & Tema',
    title: 'CSS Değişkenleri (Custom Properties) & Tema Sistemi',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '6 dk',
    lead: 'Renkleri, boşlukları ve temaları tek merkezden yönet. :root değişkenleri, fallback değerleri ve tek sınıf değişimiyle Dark/Light tema mimarisi.',
    sections: [
      {
        heading: '1. Değişken Tanımlama & Kapsam (Scope)',
        body: '<ul><li>Global değişkenler <code>:root</code> içinde <code>--accent: #7c3aed;</code> şeklinde tanımlanır.</li><li>Kullanırken <code>color: var(--accent, #38bdf8);</code> (ikinci değer yedek/fallback değeridir).</li><li>CSS değişkenleri çalışma zamanında (runtime) aktiftir; bir tema sınıfıyla (<code>body.light</code>) veya JS ile (<code>el.style.setProperty("--accent", "#10b981")</code>) anında güncellenir!</li></ul>'
      }
    ],
    playground: {
      html: '<div class="theme-demo">\n  <button class="t-btn">Varsayılan Tema</button>\n  <button class="t-btn emerald">Zümrüt Tema</button>\n</div>',
      css: '.theme-demo { --btn-bg: #7c3aed; display: flex; gap: 10px; }\n.t-btn {\n  padding: 10px 16px;\n  border: none;\n  border-radius: 10px;\n  background: var(--btn-bg);\n  color: #fff;\n  font-weight: 700;\n  cursor: pointer;\n}\n.t-btn.emerald { --btn-bg: #10b981; }'
    },
    quiz: {
      question: 'CSS değişkeni bulunamadığında kullanılacak yedek (fallback) değer nasıl yazılır?',
      options: ['var(--color || red)', 'var(--color, red)', 'var(--color ? red)', 'default(--color, red)'],
      answer: 1,
      explain: 'var(--degisken, yedekDeger) sözdizimi, değişken tanımlı değilse ikinci parametreyi uygular.'
    }
  },

  /* ===================== MODÜL 6: HAREKET, EFEKT & 3D ===================== */
  {
    id: 'transforms-transitions',
    module: '06 · Hareket, Efekt & 3D',
    title: 'Transform, Transition & Filter',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '8 dk',
    lead: 'GPU hızlandırmalı akıcı mikro etkileşimler: translate, rotate, scale, 3B perspective ve easing eğrilerini aşağıdaki laboratuvarda canlı ayarla.',
    labType: 'transform',
    sections: [
      {
        heading: '1. 2D / 3D Transform & Transition',
        body: '<ul><li><strong>transform:</strong> Elemanı belge akışını bozmadan taşır (<code>translate</code>), döndürür (<code>rotate</code>), ölçekler (<code>scale</code>) veya eğer (<code>skew</code>).</li><li><strong>transition:</strong> Durum değişimlerini (ör. <code>:hover</code>) yumuşatır: <code>transition: transform 0.25s cubic-bezier(.22,.61,.36,1);</code>.</li><li><strong>Performans Kuralı:</strong> <code>transition: all</code> yerine yalnızca değişen <code>transform</code> ve <code>opacity</code> özelliklerini belirt; tarayıcı bunları GPU kompozitöründe 60 FPS işler.</li></ul>'
      }
    ],
    playground: {
      html: '<button class="lift-btn">Üzerime Gel ✨</button>',
      css: '.lift-btn {\n  padding: 12px 24px;\n  border: none;\n  border-radius: 12px;\n  background: linear-gradient(135deg, #7c3aed, #ec4899);\n  color: #fff;\n  font-weight: 700;\n  cursor: pointer;\n  transition: transform 0.25s cubic-bezier(.22,.61,.36,1), box-shadow 0.25s;\n}\n.lift-btn:hover {\n  transform: translateY(-4px) scale(1.03);\n  box-shadow: 0 14px 30px rgba(124, 58, 237, 0.45);\n}'
    },
    quiz: {
      question: '60 FPS akıcı animasyon performansı için tarayıcının Layout (reflow) tetiklemeden GPU’da işlediği iki özellik hangisidir?',
      options: ['width ve height', 'top ve left', 'transform ve opacity', 'margin ve padding'],
      answer: 2,
      explain: 'transform ve opacity yalnızca Composite aşamasını tetikler; width/top/margin gibi özellikler sayfa düzenini (Layout) yeniden hesaplatır.'
    }
  },

  {
    id: 'keyframes',
    module: '06 · Hareket, Efekt & 3D',
    title: '@keyframes Animasyonları',
    level: 'Orta',
    levelClass: 'level-mid',
    duration: '7 dk',
    lead: 'Hover beklemeden kendi kendine çalışan çok adımlı animasyonlar: @keyframes, sonsuz döngüler, gecikmeler ve animation-fill-mode.',
    sections: [
      {
        heading: '1. @keyframes Anatomisi',
        body: '<ul><li><code>@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }</code></li><li><strong>animation kısayolu:</strong> <code>name duration timing-function delay iteration-count direction fill-mode</code>.</li><li><strong>animation-fill-mode: forwards:</strong> Animasyon bittiğinde elementin son karedeki (<code>100%</code>) halinde kalmasını sağlar.</li><li><strong>animation-play-state: paused:</strong> Hover’da bir döngüyü duraklatmak için birebirdir.</li></ul>'
      }
    ],
    playground: {
      html: '<div class="pulse-wrap">\n  <span class="pulse-dot"></span>\n  <span>Canlı Yayın Aktif</span>\n</div>',
      css: '.pulse-wrap {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  border-radius: 999px;\n  background: #1b1b29;\n  border: 1px solid #2a2a40;\n  font-weight: 600;\n}\n.pulse-dot {\n  width: 10px; height: 10px;\n  border-radius: 50%;\n  background: #10b981;\n  animation: glow 1.6s ease-in-out infinite;\n}\n@keyframes glow {\n  0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.7); }\n  70%      { box-shadow: 0 0 0 12px rgba(16,185,129,0); }\n}'
    },
    quiz: {
      question: 'Tek seferlik bir giriş animasyonu bittiğinde elementin başlangıç durumuna geri dönmemesi için hangi ayar kullanılır?',
      options: ['animation-iteration-count: infinite', 'animation-fill-mode: forwards', 'animation-direction: reverse', 'animation-delay: 1s'],
      answer: 1,
      explain: 'animation-fill-mode: forwards animasyon tamamlandıktan sonra 100% (to) karesindeki stilleri korur.'
    }
  },

  /* ===================== MODÜL 7: MODERN & MİMARİ ===================== */
  {
    id: 'modern-css',
    module: '07 · Modern CSS & Mimari',
    title: 'Modern CSS: :has(), Nesting, @layer & Scroll Snap',
    level: 'İleri',
    levelClass: 'level-adv',
    duration: '8 dk',
    lead: 'Artık Sass veya JS olmadan saf CSS ile yapılabilen süper güçler: ebeveyn seçicisi :has(), doğal iç içe yazım (Nesting), Cascade Katmanları (@layer) ve scroll-snap.',
    sections: [
      {
        heading: '1. Günümüzün En Güçlü 4 Modern Özelliği',
        body: '<ul><li><strong>:has() (Ebeveyn Seçici):</strong> <code>.card:has(input:checked)</code> — içinde işaretli checkbox bulunan kartın kendisini doğrudan stillendirir!</li><li><strong>Native CSS Nesting:</strong> <code>.card { &amp;:hover { ... } &amp; h3 { ... } }</code> — derleyici olmadan temiz iç içe yazım.</li><li><strong>@layer (Cascade Katmanları):</strong> <code>@layer reset, base, components, utilities;</code> ile specificity savaşlarını kökten bitirir.</li><li><strong>scroll-snap-type:</strong> Karusel ve yatay kaydırmalarda kartları pürüzsüzce mıknatıslar.</li></ul>'
      }
    ],
    playground: {
      html: '<label class="check-card">\n  <input type="checkbox" />\n  <span>Bana tıkla — :has() ile tüm kart renk değiştirir!</span>\n</label>',
      css: '.check-card {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: #1b1b29;\n  border: 1.5px solid #2a2a40;\n  cursor: pointer;\n  transition: 0.2s;\n}\n.check-card input { accent-color: #10b981; width: 18px; height: 18px; }\n.check-card:has(input:checked) {\n  border-color: #10b981;\n  background: rgba(16, 185, 129, 0.14);\n}'
    },
    quiz: {
      question: 'İçinde <img> barındıran .card elementlerini seçmek için hangi modern CSS sözde sınıfı kullanılır?',
      options: ['.card:contains(img)', '.card:has(img)', '.card:parent(img)', '.card:with(img)'],
      answer: 1,
      explain: ':has() ilişkisel sözde sınıfı, belirtilen alt veya kardeş seçiciye sahip olan ebeveyn elementi seçmemizi sağlar.'
    }
  },

  {
    id: 'a11y-perf',
    module: '07 · Modern CSS & Mimari',
    title: 'Erişilebilirlik (A11y), Performans & Best Practices',
    level: 'İleri',
    levelClass: 'level-adv',
    duration: '7 dk',
    lead: 'Sadece güzel değil; hızlı, erişilebilir ve sürdürülebilir CSS yazmanın profesyonel kontrol listesi.',
    sections: [
      {
        heading: '1. Üretim Seviyesi CSS Kontrol Listesi',
        body: '<ul><li><strong>Kontrast (WCAG AA):</strong> Normal metinlerde en az <code>4.5:1</code>, büyük başlıklarda <code>3:1</code> renk kontrastı sağla.</li><li><strong>Odak Halkasını Silme:</strong> <code>outline: none</code> yazıyorsan mutlaka <code>:focus-visible</code> ile görünür bir odak stili ekle.</li><li><strong>Hareket Hassasiyeti:</strong> <code>@media (prefers-reduced-motion: reduce)</code> içinde ağır animasyonları kapat.</li><li><strong>Render Performansı:</strong> Uzun sayfalarda görünmeyen bölümler için <code>content-visibility: auto;</code> tarayıcının ilk açılış hızını ciddi biçimde artırır.</li><li><strong>Temiz İsimlendirme:</strong> Derin seçici zincirleri (<code>div > ul > li > a span</code>) yerine kısa, anlamlı bileşen sınıfları kullan (BEM veya utility yaklaşımı).</li></ul>',
        callout: {
          type: 'tip',
          text: '<strong>Tebrikler!</strong> Bu 16 dersi tamamladığında modern CSS’in temelinden en yeni özelliklerine kadar tüm üretim araçlarına hakim olursun. Sağ üstteki <em>Hızlı Özet (Cheat Sheet)</em> ile istediğin zaman tüm özellikleri tek ekranda gözden geçirebilirsin.'
        }
      }
    ],
    playground: {
      html: '<button class="a11y-btn">Tab Tuşuyla Odaklan</button>',
      css: '.a11y-btn {\n  padding: 12px 20px;\n  border-radius: 10px;\n  border: 1px solid #38bdf8;\n  background: #161622;\n  color: #f1f0ff;\n  font-weight: 700;\n  cursor: pointer;\n}\n.a11y-btn:focus-visible {\n  outline: 3px solid #38bdf8;\n  outline-offset: 3px;\n}'
    },
    quiz: {
      question: 'Uzun sayfalarda ekran dışındaki bölümlerin çizimini geciktirerek açılış performansını artıran CSS özelliği hangisidir?',
      options: ['will-change: all', 'content-visibility: auto', 'display: table', 'pointer-events: none'],
      answer: 1,
      explain: 'content-visibility: auto, tarayıcıya ekran dışındaki içeriklerin layout ve paint işlemlerini kullanıcı oraya yaklaşana kadar ertelemesini söyler.'
    }
  }
];

window.CSS_CHEATSHEET = [
  { title: 'Kutu & Boyut', items: ['box-sizing: border-box', 'padding / margin / border', 'width: min(100%, 70ch)', 'aspect-ratio: 16 / 9', 'overflow: clip'] },
  { title: 'Flexbox', items: ['display: flex', 'flex-direction: row | column', 'justify-content (ana eksen)', 'align-items (çapraz eksen)', 'gap: 1rem · flex: 1'] },
  { title: 'CSS Grid', items: ['display: grid', 'repeat(auto-fit, minmax(220px, 1fr))', 'grid-column: span 2', 'place-items: center', 'gap: 1.25rem'] },
  { title: 'Position', items: ['relative (referans çapa)', 'absolute (en yakın positioned)', 'fixed (ekrana sabit)', 'sticky + top: 0', 'inset: 0 · z-index'] },
  { title: 'Tipografi & Renk', items: ['clamp(1.2rem, 3vw, 2.4rem)', 'text-wrap: balance', 'line-height: 1.6', 'oklch() / hsl() / color-mix()', 'backdrop-filter: blur(12px)'] },
  { title: 'Modern & Hareket', items: [':has() · :is() · :where()', '@container (min-width: ...)', '@layer base, components', 'transform + opacity (60 FPS)', 'prefers-reduced-motion'] }
];
