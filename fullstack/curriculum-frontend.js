/* ==========================================================================
   FULL-STACK AKADEMİ — BÖLÜM 2: FRONTEND, SQL/DEPLOY & CANLI PROJE (12 DERS)
   Modül 4: HTML & CSS (2) · Modül 5: TypeScript (2) · Modül 6: Angular (4)
   Modül 7: SQL, Git & Deploy (2) · Modül 8: TaskFlow Pro Capstone (2)
   ========================================================================== */

window.FS_FRONTEND_LESSONS = [
  /* ===================== MODÜL 4: BASIC WEB DESIGN (2 DERS) ===================== */
  {
    id: 'web-html-semantic',
    track: 'web',
    trackColor: '#f97316',
    module: '04 · Basic Web Design (HTML5 & CSS3)',
    title: '11. HTML5 Semantik Yapı, DOM Ağacı, Formlar & Canlı Playground',
    duration: '11 dk',
    lead: 'Tarayıcı HTML kodunu okuyup ekrana nasıl çizer? Semantik etiketler, DOM ağacı, erişilebilirlik (a11y) ve gerçek şirket formlarında doğru input/label kullanımı.',
    labType: 'html-css',
    why: [
      { k: 'HTML Ne İşe Yarar?', v: 'Web sayfasının iskeletini ve anlamını (başlık, navigasyon, makale, form, buton) tanımlar — hem ASP.NET MVC (.cshtml) hem Angular template’leri saf HTML üretir.' },
      { k: 'Semantik & SEO', v: 'Her şeyi <div> ile sarmak yerine <header>, <main>, <article>, <button> kullanmak Google sıralamasını ve ekran okuyucu erişilebilirliğini yükseltir.' },
      { k: 'DOM (Document Object Model)', v: 'Tarayıcı HTML metnini bellekte bir ağaç (node tree) yapısına çevirir; JavaScript ve Angular sayfayı bu ağaç üzerinden günceller.' }
    ],
    sections: [
      {
        heading: '1. Tarayıcı Bir Web Sayfasını Nasıl Çizer? (DOM Pipeline)',
        body: '<p>Bir URL’ye girdiğinde tarayıcı arka planda 4 temel adımda pikselleri ekrana basar:</p>',
        diagram: [
          { title: '1. HTML Parse → DOM', desc: 'Etiketler (<h1>, <form>, <button>) ağaç yapısına dönüştürülür.' },
          { title: '2. CSS Parse → CSSOM', desc: 'Renk, font ve yerleşim kuralları stil ağacında toplanır.' },
          { title: '3. Render Tree & Layout', desc: 'Hangi kutunun kaç piksel genişlikte ve nerede duracağı hesaplanır.' },
          { title: '4. Paint (Boyama)', desc: 'GPU/CPU pikselleri ekrana çizer (Angular değişiklik yapınca sadece etkilenen kısım güncellenir).' }
        ],
        table: [
          ['Etiket', 'Anlamı', 'TaskFlow Pro’daki Yeri'],
          ['<header> / <nav>', 'Üst bar ve menü linkleri', 'Uygulama logosu, kullanıcı profili, çıkış butonu'],
          ['<main>', 'Sayfanın tekil ana içeriği', 'Görev panosu (Kanban / Liste)'],
          ['<article>', 'Tek başına anlamlı içerik kartı', 'Her bir görev kartı (TaskCard)'],
          ['<form> + <label for>', 'Kullanıcı girişi ve doğrulama', 'Yeni Görev Ekle ve Login formları'],
          ['<button type="button">', 'Tıklanabilir eylem', 'Tamamla, Sil, Filtrele butonları']
        ]
      },
      {
        heading: '2. Semantik Görev Formu & Yerleşik HTML5 Doğrulaması',
        body: '<p>İyi yazılmış bir HTML5 formu, daha tek satır JavaScript yazmadan klavye (Tab/Enter), ekran okuyucu ve temel doğrulama (<code>required</code>, <code>minlength</code>, <code>type="email"</code>) desteği verir:</p>',
        code: {
          title: 'task-form.html — Semantik ve Erişilebilir Form',
          lang: 'html',
          content: `<section aria-labelledby="newTaskHeading">
  <h2 id="newTaskHeading">Yeni Görev Oluştur</h2>

  <form id="taskForm">
    <div class="field">
      <label for="taskTitle">Görev Başlığı</label>
      <input
        id="taskTitle"
        name="title"
        type="text"
        required
        minlength="3"
        maxlength="120"
        placeholder="Örn: JWT Interceptor ekle"
      />
    </div>

    <div class="field">
      <label for="taskPriority">Öncelik</label>
      <select id="taskPriority" name="priority">
        <option value="1">Düşük</option>
        <option value="2" selected>Orta</option>
        <option value="3">Acil</option>
      </select>
    </div>

    <button type="submit">Kaydet</button>
    <button type="button" class="btn-cancel">Vazgeç</button>
  </form>
</section>`
        },
        lineNotes: [
          '<strong>label for="taskTitle" ↔ id="taskTitle"</strong>: Etikete tıklanınca imleç doğrudan input’un içine odaklanır; mobil ve erişilebilirlik için şarttır.',
          '<strong>type="submit" vs type="button"</strong>: Bir <code>&lt;form&gt;</code> içindeki butonun default tipi <code>submit</code>’tir! İptal/sil butonlarına mutlaka <code>type="button"</code> yaz ki yanlışlıkla formu göndermesin.',
          '<strong>name="title"</strong>: MVC’de sunucuya giden form alan adı (C# DTO property adıyla eşleşir).'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: Tıklanabilir <div onclick>',
          badText: '<div> klavyeden Tab ile seçilemez, Enter/Space ile tetiklenmez ve ekran okuyucu bunu buton sanmaz.',
          badCode: `<div class="btn" onclick="deleteTask(3)">
  Sil
</div>`,
          goodTitle: '✅ Doğru: Gerçek <button> etiketi',
          goodText: 'Doğal klavye odağı, disabled özelliği ve erişilebilirlik bedavadan gelir.',
          goodCode: `<button type="button" class="btn" (click)="deleteTask(3)">
  Sil
</button>`
        }
      }
    ],
    quiz: {
      question: 'Bir <form> etiketinin içine koyduğun "Vazgeç" butonuna tıklanınca formun yanlışlıkla sunucuya gönderilmesini engellemek için hangi attribute eklenmelidir?',
      options: ['type="cancel"', 'type="button"', 'prevent="true"', 'action="none"'],
      answer: 1,
      explain: '<form> içindeki <button> varsayılan olarak type="submit" davranır. Formu göndermeyecek butonlara mutlaka type="button" verilmelidir.'
    }
  },

  {
    id: 'web-css-deep',
    track: 'web',
    trackColor: '#f97316',
    module: '04 · Basic Web Design (HTML5 & CSS3)',
    title: '12. CSS3 Derinlemesine: Box Model, Specificity, Flexbox, Grid & Responsive',
    duration: '12 dk',
    lead: 'Bir CSS kuralı neden bazen çalışmaz? Specificity puanlaması, box-sizing: border-box kuralı, tek boyutlu Flexbox, iki boyutlu Grid ve mobil uyumlu tasarım.',
    why: [
      { k: 'Kutu Modeli (Box Model)', v: 'Tarayıcıdaki her öğe Content + Padding + Border + Margin katmanlarından oluşan bir dikdörtgendir.' },
      { k: 'Flexbox vs Grid', v: 'Navbar, buton grubu gibi tek eksenli dizilimde Flexbox; kart listesi ve sayfa iskeletinde (2 eksen) CSS Grid kullanılır.' },
      { k: 'CSS Akademi Bağlantısı', v: 'Bu sitede ayrıca 16 derslik tamamen görsel ve canlı etkileşimli CSS Laboratuvarı (/css/) seni bekliyor!' }
    ],
    sections: [
      {
        heading: '1. Cascade & Specificity (Hangi Kural Kazanır?)',
        body: '<p>Aynı elemente birden fazla CSS kuralı yazıldığında tarayıcı en yüksek <strong>Specificity (Özgüllük)</strong> puanına sahip kuralı uygular; puanlar eşitse <strong>en altta yazılan</strong> kazanır:</p>',
        table: [
          ['Seçici Tipi', 'Örnek', 'Ağırlık (Puan)', 'Tavsiye'],
          ['Etiket (Element)', 'button, h2, p', '0-0-1', 'Genel varsayılan stiller için'],
          ['Sınıf / Pseudo-class', '.task-card, :hover', '0-1-0', 'Şirket standartı: %95 class kullan!'],
          ['ID Seçici', '#header', '1-0-0', 'Çok baskındır, CSS’te olabildiğince kaçın'],
          ['Inline style=""', 'style="color:red"', '1-0-0-0', 'Yalnız dinamik JS hesaplamaları için'],
          ['!important', 'color: red !important', 'Her şeyi ezer', 'Acil durum dışında ASLA kullanma!']
        ]
      },
      {
        heading: '2. Gerçek Proje CSS Mimarisi: Custom Properties + Grid + Flexbox',
        body: '<p>TaskFlow Pro’nun mobil-öncelikli (mobile-first) görev panosu sadece 30 satır modern CSS ile telefon, tablet ve masaüstünde kusursuz görünür:</p>',
        code: {
          title: 'task-board.css — Modern Responsive Tasarım',
          lang: 'css',
          content: `/* 1) Her projede ilk kural: padding/border genişliği taşırmasın */
*, *::before, *::after { box-sizing: border-box; }

:root {
  --primary: #7c3aed;
  --surface: #141422;
  --radius: 14px;
}

/* 2) İki boyutlu otomatik kırılan Grid (media query bile gerekmez!) */
.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

/* 3) Kart içi tek boyutlu hizalama: Flexbox */
.task-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.2rem;
  background: var(--surface);
  border-radius: var(--radius);
}

/* 4) Mobile-First: Ekran 768px üstüne çıkınca yan menüyü aç */
@media (min-width: 768px) {
  .layout { display: grid; grid-template-columns: 260px 1fr; }
}`
        },
        lineNotes: [
          '<strong>box-sizing: border-box</strong>: <code>width: 300px; padding: 20px;</code> dediğinde toplam genişliğin 340px’e taşmasını engeller, tam 300px kalır.',
          '<strong>repeat(auto-fill, minmax(280px, 1fr))</strong>: Ekrana sığdığı kadar 280px+ sütun açar; mobilde otomatik 1 sütuna iner.',
          '<strong>:root { --primary: ... }</strong>: CSS Değişkenleri ile dark/light tema geçişini tek yerden yönetirsin.'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: Sabit piksel genişlik + !important savaşı',
          badText: 'width: 1200px mobilde yatay kaydırma (overflow) çıkarır; !important bir süre sonra hiçbir stili değiştirememene yol açar.',
          badCode: `.container { width: 1200px; }
.btn { background: blue !important; }`,
          goodTitle: '✅ Doğru: max-width + width: 100% + temiz class',
          goodText: 'Küçük ekranda %100 oturur, büyük ekranda 1200px’i aşmaz.',
          goodCode: `.container { width: 100%; max-width: 1200px; margin-inline: auto; }
.btn-primary { background: var(--primary); }`
        },
        callout: {
          type: 'tip',
          text: '<strong>Derin Pratik İstersen:</strong> Flexbox, Grid, Animasyonlar, Position, Transform ve Selector’ları canlı sürgülerle tek tek oynamak için üst menüdeki <a href="/css/" style="color:var(--cyan);font-weight:700;">🎨 CSS Lab (/css/)</a> sayfasını mutlaka gez!'
        }
      }
    ],
    quiz: {
      question: 'Bir kutuya width: 300px ve padding: 24px verildiğinde, kutunun ekranda tam 300px genişliğinde kalması için hangi CSS özelliği kullanılır?',
      options: ['display: inline-box;', 'box-sizing: border-box;', 'overflow: clip;', 'flex-shrink: 0;'],
      answer: 1,
      explain: 'Varsayılan content-box modelinde padding genişliğe eklenir (300 + 48 = 348px). box-sizing: border-box ile padding ve border 300px’in içinde kalır.'
    }
  },

  /* ===================== MODÜL 5: TYPESCRIPT (2 DERS) ===================== */
  {
    id: 'ts-fundamentals',
    track: 'ts',
    trackColor: '#3b82f6',
    module: '05 · TypeScript',
    title: '13. TypeScript Temelleri, Interface vs Type & Canlı Tip Denetleyici',
    duration: '12 dk',
    lead: 'JavaScript’in çalışma anında patlayan hatalarını derleme anında yakala! C# DTO’larını TypeScript interface’lerine birebir eşlemeyi ve strict tip güvenliğini canlı test et.',
    labType: 'ts-checker',
    why: [
      { k: 'TypeScript Ne İşe Yarar?', v: 'JavaScript’in üzerine C#’taki gibi statik tip sistemi ekler. Tarayıcı TS çalıştırmaz; tsc (TypeScript Compiler) onu temiz JavaScript’e derler.' },
      { k: 'C# ↔ TS Köprüsü', v: 'C#’ta yazdığın TaskResponseDto sınıfının birebir aynısını Angular’da interface TaskItem olarak tanımlarsın — alan adı yanlış yazılırsa editör anında kırmızı çizer.' },
      { k: 'Angular’ın Ana Dili', v: 'Angular baştan sona TypeScript ve Decorator (@Component, @Injectable) üzerine kuruludur.' }
    ],
    sections: [
      {
        heading: '1. TypeScript Nasıl Çalışır? (Derleme Akışı)',
        body: '<p>TypeScript bir "runtime" dili değil, güçlü bir <strong>derleme zamanı güvenlik kalkanıdır</strong>. Tipler derleme bittikten sonra tamamen silinir ve sıfır performans maliyeti bırakır:</p>',
        diagram: [
          { title: '1. task.model.ts', desc: 'Interface, Union Type ve strict tip kontrolleriyle kodu yazarsın.' },
          { title: '2. tsc / Angular CLI', desc: 'Tip hatalarını (TS2322 vb.) uygulama çalışmadan yakalar.' },
          { title: '3. Saf JavaScript (.js)', desc: 'Tipler temizlenir, tarayıcının anlayacağı optimize JS paketlenir.' },
          { title: '4. Tarayıcı (V8)', desc: 'Sıfır ek yükle hızlıca çalışır.' }
        ]
      },
      {
        heading: '2. Interface, Type Alias, Literal Union & unknown vs any',
        body: '<p>C#’taki <code>enum</code> yerine TypeScript’te çoğu zaman daha hafif ve JSON uyumlu olan <strong>String Literal Union</strong> (<code>"Todo" | "InProgress" | "Done"</code>) kullanılır:</p>',
        code: {
          title: 'models/task.model.ts — C# DTO’nun Angular Karşılığı',
          lang: 'typescript',
          content: `// Literal Union Types (Yalnız bu değerler kabul edilir!)
export type TaskStatus = 'Todo' | 'InProgress' | 'Done';
export type TaskPriority = 1 | 2 | 3;

// API'den gelen veri sözleşmesi (C# TaskResponseDto karşılığı)
export interface TaskItem {
  readonly id: number;        // Okunabilir, değiştirilemez
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt?: string;         // '?' = Opsiyonel (undefined olabilir)
}

// Fonksiyon parametre & dönüş tipi
export function isUrgent(task: TaskItem): boolean {
  return task.priority === 3 && task.status !== 'Done';
}`
        },
        lineNotes: [
          '<strong>readonly id: number</strong>: C#’taki <code>init</code> gibi sonradan <code>task.id = 99</code> yapılmasını yasaklar.',
          '<strong>createdAt?: string</strong>: Bu alan olmayabilir (<code>string | undefined</code>).',
          '<strong>export</strong>: Başka dosyaların (<code>TaskService</code>, <code>TaskBoardComponent</code>) bu tipi <code>import</code> edebilmesini sağlar.'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: Her şeye "any" yazmak',
          badText: 'any TypeScript’in bütün tip kontrolünü kapatır; task.titl (yazım hatası) bile derlemeden geçer ve üretimde undefined patlar!',
          badCode: `function printTitle(task: any) {
  console.log(task.titl.toUpperCase()); // Runtime Crash!
}`,
          goodTitle: '✅ Doğru: Gerçek interface veya belirsizse "unknown"',
          goodText: 'unknown geldiğinde tipini kontrol etmeden (narrowing) kullanmana izin vermez.',
          goodCode: `function printUnknown(data: unknown) {
  if (typeof data === 'string') console.log(data.toUpperCase());
}`
        }
      }
    ],
    quiz: {
      question: 'TypeScript’te tipi henüz bilinmeyen bir dış veriyi alırken tip güvenliğini tamamen kapatmamak için "any" yerine hangi tip tercih edilmelidir?',
      options: ['object', 'unknown', 'never', 'void'],
      answer: 1,
      explain: 'unknown her değeri kabul eder ancak typeof / instanceof ile tipini doğrulamadan (narrowing) üzerinde metot çağırmana izin vermez — any gibi kör değildir.'
    }
  },

  {
    id: 'ts-generics-async',
    track: 'ts',
    trackColor: '#3b82f6',
    module: '05 · TypeScript',
    title: '14. Generics <T>, Utility Types, ES Modules & Async/Await',
    duration: '12 dk',
    lead: 'Tekrar kullanılabilir ApiResponse<T> zarfları, Omit/Partial/Pick ile DTO türetme, Narrowing ve Promise<T> ile asenkron veri akışını ustaca kullan.',
    why: [
      { k: 'Generics <T>', v: 'C#’taki List<T> ve PagedResult<T> ile birebir aynıdır! Aynı API zarfını hem TaskItem hem User için tekrar yazmadan kullanırsın.' },
      { k: 'Utility Types', v: 'CreateTaskDto için TaskItem’ı baştan kopyalamazsın: Pick<TaskItem, "title" | "priority"> ile otomatik türetirsin!' },
      { k: 'Promise & async/await', v: 'C#’taki Task<T>’nin TypeScript karşılığı Promise<T>’dir.' }
    ],
    sections: [
      {
        heading: '1. Generics <T> ve Utility Types ile Sıfır Kod Tekrarı',
        body: '<p>Kurumsal Angular projelerinde backend’den dönen sayfalama (pagination) yapıları ve form DTO’ları şu şekilde modellenir:</p>',
        code: {
          title: 'models/api-types.ts — Generic Zarf & Utility Types',
          lang: 'typescript',
          content: `// 1) Generic Sayfalama Zarfı (C# PagedResult<T> karşılığı)
export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
}

// 2) Utility Types: Mevcut TaskItem'dan otomatik DTO türet!
export type CreateTaskDto = Pick<TaskItem, 'title' | 'priority'>;
export type UpdateTaskDto = Partial<CreateTaskDto>; // Tüm alanlar opsiyonel!
export type TaskWithoutId = Omit<TaskItem, 'id'>;
export type PriorityLabels = Record<TaskPriority, string>;

const labels: PriorityLabels = {
  1: 'Düşük',
  2: 'Orta',
  3: 'Acil'
};

// 3) Generic & Async/Await (C# async Task<T> birebir!)
export async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return (await res.json()) as T;
}`
        },
        lineNotes: [
          '<strong>Pick&lt;TaskItem, "title" | "priority"&gt;</strong>: <code>TaskItem</code>’dan sadece seçilen alanları alır. <code>TaskItem.title</code> değişirse DTO otomatik güncellenir!',
          '<strong>Partial&lt;T&gt;</strong>: PATCH/güncelleme isteklerinde tüm alanları <code>?</code> (opsiyonel) yapar.',
          '<strong>Record&lt;TaskPriority, string&gt;</strong>: 1, 2 veya 3’ten birini unutursan derleyici anında hata verir!'
        ],
        table: [
          ['Utility Type', 'Ne Yapar?', 'Gerçek Kullanım'],
          ['Partial<T>', 'Tüm alanları opsiyonel yapar', 'PATCH güncelleme ve filtre objeleri'],
          ['Pick<T, K>', 'Sadece seçili alanları alır', 'CreateDto oluşturma'],
          ['Omit<T, K>', 'Belirtilen alanları çıkarır', 'id/createdAt hariç form modeli'],
          ['Readonly<T>', 'Tüm alanları salt okunur yapar', 'Immutable state / store'],
          ['Record<K, V>', 'Anahtar-değer sözlüğü oluşturur', 'Durum → renk / etiket haritası']
        ]
      }
    ],
    quiz: {
      question: 'Mevcut TaskItem interface’inden yalnızca "id" alanını çıkarıp geri kalan tüm alanları koruyan yeni bir tip oluşturmak için hangi TypeScript Utility Type kullanılır?',
      options: ['Exclude<TaskItem, "id">', 'Omit<TaskItem, "id">', 'Partial<TaskItem, "id">', 'Remove<TaskItem, "id">'],
      answer: 1,
      explain: 'Omit<T, Keys> bir obje/interface tipinden belirtilen alanları çıkarır. (Exclude ise sadece union tiplerde kullanılır.)'
    }
  },

  /* ===================== MODÜL 6: ANGULAR (4 DERS) ===================== */
  {
    id: 'angular-anatomy-binding',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: '15. Angular Proje Anatomisi, Standalone Component & 4 Yönlü Data Binding',
    duration: '12 dk',
    lead: 'ng new ile açılan dosyalar ne işe yarar? Standalone Component mimarisi, Lifecycle (ngOnInit/ngOnDestroy) ve şablon ile TypeScript arasındaki 4 veri bağlama kuralı.',
    why: [
      { k: 'Angular Ne İşe Yarar?', v: 'Kurumsal, büyük ölçekli Single Page Application (SPA) geliştirmek için her şeyi (Routing, HTTP, Forms, DI, Signals) hazır ve standartlı sunar.' },
      { k: 'Standalone (NgModule’süz)', v: 'Angular 17+ ile artık karmaşık AppModule dosyaları tarih oldu! Her Component kendi bağımlılıklarını doğrudan imports: [...] içine alır.' },
      { k: '4 Yönlü Binding', v: 'TypeScript sınıfındaki değişkenlerin HTML ekranıyla nasıl konuştuğunu 4 net sözdizimi belirler.' }
    ],
    sections: [
      {
        heading: '1. Bir Angular Projesinin Dosya Yapısı & Başlangıç Akışı',
        body: '<p>Yeni bir Angular projesini açtığında kaybolmaman için her çekirdek dosyanın görevi:</p>',
        diagram: [
          { title: 'index.html', desc: 'Tek HTML dosyası! İçinde sadece <app-root></app-root> vardır.' },
          { title: 'main.ts', desc: 'bootstrapApplication(AppComponent, appConfig) ile uygulamayı başlatır.' },
          { title: 'app.config.ts', desc: 'ASP.NET Program.cs karşılığı! Router, HttpClient, Interceptor buraya kaydedilir.' },
          { title: 'Component (.ts/.html/.css)', desc: 'Ekranın her parçası (TaskBoard, TaskCard, Navbar) ayrı bir bileşendir.' }
        ],
        table: [
          ['Binding Tipi', 'Sözdizimi', 'Veri Yönü', 'Örnek'],
          ['Interpolation', '{{ expr }}', 'TS → HTML', '<h3>{{ task.title }}</h3>'],
          ['Property Binding', '[prop]="expr"', 'TS → HTML', '<button [disabled]="isLoading">Kaydet</button>'],
          ['Event Binding', '(event)="fn()"', 'HTML → TS', '<button (click)="complete(task.id)">Tamamla</button>'],
          ['Two-Way Binding', '[(ngModel)]="x"', 'TS ↔ HTML', '<input [(ngModel)]="searchText" />']
        ]
      },
      {
        heading: '2. İlk Standalone Component + @Input / @Output İletişimi',
        body: '<p>Büyük ekranları küçük, tekrar kullanılabilir bileşenlere böleriz. Üst bileşen (<code>TaskBoard</code>) alt bileşene (<code>TaskCard</code>) <code>input()</code> ile veri yollar, alt bileşen <code>output()</code> ile olay bildirir:</p>',
        code: {
          title: 'components/task-card.component.ts — Modern Standalone Component',
          lang: 'typescript',
          content: `import { Component, input, output } from '@angular/core';
import { TaskItem } from '../models/task.model';

@Component({
  selector: 'app-task-card',       // HTML'de <app-task-card> olarak kullanılır
  standalone: true,                // NgModule gerektirmez!
  template: \`
    <article class="card" [class.done]="task().status === 'Done'">
      <div>
        <span class="badge">P{{ task().priority }}</span>
        <h4>{{ task().title }}</h4>
      </div>
      <button type="button" (click)="completed.emit(task().id)">
        Tamamla ✓
      </button>
    </article>
  \`
})
export class TaskCardComponent {
  // Üst bileşenden gelen zorunlu veri (Signal Input)
  task = input.required<TaskItem>();
  // Üst bileşene fırlatılan olay (Event)
  completed = output<number>();
}`
        },
        lineNotes: [
          '<strong>selector: "app-task-card"</strong>: Üst bileşende <code>&lt;app-task-card [task]="item" (completed)="onDone($event)" /&gt;</code> şeklinde kullanılır.',
          '<strong>[class.done]="..."</strong>: Koşul true olduğunda elemente otomatik <code>done</code> CSS sınıfını ekler.',
          '<strong>input.required&lt;TaskItem&gt;()</strong>: Üst bileşen <code>[task]</code> vermeyi unutursa derleme anında hata çıkar!'
        ]
      }
    ],
    quiz: {
      question: 'Angular template’inde bir butonun tıklama olayını (click) TypeScript sınıfındaki deleteTask() metoduna bağlamak için hangi sözdizimi kullanılır?',
      options: ['[click]="deleteTask()"', '{{ click: deleteTask() }}', '(click)="deleteTask()"', 'onClick="deleteTask()"'],
      answer: 2,
      explain: 'Angular’da köşeli parantez [prop] TS → HTML veri akışını, yuvarlak parantez (event) ise HTML → TS olay (Event Binding) akışını ifade eder.'
    }
  },

  {
    id: 'angular-signals-flow',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: '16. Modern Control Flow (@if/@for), Pipes & Canlı Angular Signals Laboratuvarı',
    duration: '13 dk',
    lead: 'Eski *ngIf/*ngFor yerine gelen @if/@for (track) sözdizimi, veriyi ekranda biçimlendiren Pipes ve modern Angular’ın reaktif kalbi Signals (signal, computed, effect)!',
    labType: 'angular-signals',
    why: [
      { k: 'Signals Neden Çıktı?', v: 'Bir veri değiştiğinde tüm sayfayı taramak yerine SADECE o sinyale bağlı DOM düğümünü milisaniyede günceller — müthiş performans!' },
      { k: 'computed() Gücü', v: 'Toplam tutar veya tamamlanan görev sayısı gibi türetilmiş verileri manuel güncellemezsin; bağlı signal değişince otomatik yeniden hesaplanır.' },
      { k: 'Yeni @for + track', v: 'Liste güncellendiğinde Angular’ın tüm DOM’u silip yeniden çizmesini önler; sadece değişen satıra dokunur.' }
    ],
    sections: [
      {
        heading: '1. signal(), computed() ve Yeni @if / @for / @empty Şablonu',
        body: '<p>Angular 17+ ile hem şablon yazımı hem state yönetimi inanılmaz temizleşti. Aşağıdaki kodu incele ve hemen altındaki <strong>Canlı Signals Laboratuvarı</strong>nda sürgüleri oynatarak <code>computed()</code>’un nasıl anlık tepki verdiğini gör:</p>',
        code: {
          title: 'task-board.component.ts — Signals + Control Flow + Pipes',
          lang: 'typescript',
          content: `import { Component, signal, computed } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [DatePipe, UpperCasePipe],
  template: \`
    <p>Tamamlanan: {{ doneCount() }} / {{ tasks().length }}</p>

    @if (isLoading()) {
      <p>Görevler yükleniyor...</p>
    } @else {
      @for (task of tasks(); track task.id) {
        <div class="row">
          <span>{{ task.title | uppercase }}</span>
          <small>{{ task.createdAt | date:'dd.MM.yyyy' }}</small>
        </div>
      } @empty {
        <p>Henüz hiç görev eklenmemiş!</p>
      }
    }
  \`
})
export class TaskBoardComponent {
  isLoading = signal(false);
  tasks = signal<TaskItem[]>([]);

  // tasks() her değiştiğinde otomatik ve cache'li yeniden hesaplanır!
  doneCount = computed(() =>
    this.tasks().filter(t => t.status === 'Done').length
  );

  addTask(newItem: TaskItem) {
    // Mevcut listeyi bozmadan (immutable) yeni kopyayla güncelle:
    this.tasks.update(list => [newItem, ...list]);
  }
}`
        },
        lineNotes: [
          '<strong>tasks()</strong>: Signal’in değerini okumak için fonksiyon gibi <code>()</code> ile çağrılır.',
          '<strong>tasks.set(yeni) vs tasks.update(eski => ...)</strong>: Değer tamamen değişiyorsa <code>set</code>, önceki değere bağlıysa <code>update</code> kullanılır.',
          '<strong>track task.id</strong>: Zorunludur! Hangi satırın hangi görev olduğunu Angular’a söyler.',
          '<strong>{{ task.createdAt | date:\'dd.MM.yyyy\' }}</strong>: Pipe (<code>|</code>) veriyi değiştirmeden sadece ekranda biçimlendirir.'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: Signal dizisini .push() ile yerinde değiştirmek',
          badText: 'this.tasks().push(item) dizinin referansını değiştirmediği için Signal değişiklik olduğunu fark etmeyebilir!',
          badCode: `this.tasks().push(newItem); // Referans aynı!`,
          goodTitle: '✅ Doğru: .update() ile yeni dizi referansı dönmek',
          goodText: 'Spread operatörü (...) ile yeni dizi üretmek Signals ve OnPush ile %100 uyumludur.',
          goodCode: `this.tasks.update(list => [newItem, ...list]);`
        }
      }
    ],
    quiz: {
      question: 'Bir Angular signal’i olan tasks() listesine bağlı olarak "tamamlanan görev sayısını" otomatik ve verimli şekilde hesaplamak için hangisi kullanılmalıdır?',
      options: ['watch()', 'computed()', 'subscribe()', 'ngDoCheck()'],
      answer: 1,
      explain: 'computed(() => ...) içinde okunan signal’ler değiştiğinde otomatik güncellenir ve değer değişmediği sürece sonucu bellekte önbellekler (memoization).'
    }
  },

  {
    id: 'angular-services-rxjs-http',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: '17. Services, HttpClient, RxJS Operatörleri & JWT HTTP Interceptor',
    duration: '14 dk',
    lead: 'Angular’ı ASP.NET Core Web API’ye nasıl bağlarsın? Service + DI (inject), RxJS (switchMap, debounceTime, catchError) ve her isteğe otomatik Bearer Token takan Functional Interceptor!',
    why: [
      { k: 'Service Katmanı', v: 'Component’ler asla doğrudan fetch/HTTP yazmaz; tüm API çağrıları @Injectable({ providedIn: "root" }) servislerinde toplanır.' },
      { k: 'RxJS Observable', v: 'Promise tek değer döner ve iptal edilemez; Observable ise zaman içinde akan verileri (arama kutusu, HTTP iptali, hata yakalama) yönetir.' },
      { k: 'HTTP Interceptor', v: '50 farklı API çağrısının her birine tek tek Authorization Header yazmazsın! Tek bir Interceptor hepsine JWT takar ve 401 gelince Login’e atar.' }
    ],
    sections: [
      {
        heading: '1. Angular → ASP.NET Core Web API Tam Bağlantı Hattı',
        body: '<p>Component’ten çıkan bir HTTP isteği sunucuya ulaşana kadar şu hattan geçer:</p>',
        diagram: [
          { title: '1. TaskBoardComponent', desc: 'taskService.getAll().subscribe(...) çağırır.' },
          { title: '2. TaskService', desc: 'http.get<TaskItem[]>("/api/tasks") Observable üretir.' },
          { title: '3. authInterceptor', desc: 'Header’a Authorization: Bearer <jwt> ekler; 401 gelirse yönlendirir.' },
          { title: '4. ASP.NET Core API', desc: 'CORS + JWT doğrular, SQL’den JSON döner!' }
        ],
        code: {
          title: 'services/task.service.ts & interceptors/auth.interceptor.ts',
          lang: 'typescript',
          content: `// 1) TaskService — Tüm API iletişimi tek yerde
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskItem, CreateTaskDto } from '../models/task.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' }) // Singleton DI (C# AddSingleton gibi!)
export class TaskService {
  private http = inject(HttpClient);
  private readonly apiUrl = \`\${environment.apiUrl}/tasks\`;

  getAll(): Observable<TaskItem[]> {
    return this.http.get<TaskItem[]>(this.apiUrl);
  }

  create(dto: CreateTaskDto): Observable<TaskItem> {
    return this.http.post<TaskItem>(this.apiUrl, dto);
  }

  complete(id: number): Observable<void> {
    return this.http.put<void>(\`\${this.apiUrl}/\${id}/complete\`, {});
  }
}

// 2) Functional HTTP Interceptor — Her isteğe otomatik JWT ekler!
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('taskflow_jwt');
  const router = inject(Router);

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })
    : req;

  return next(authReq).pipe(
    catchError(err => {
      if (err.status === 401) router.navigate(['/login']);
      return throwError(() => err);
    })
  );
};`
        },
        lineNotes: [
          '<strong>inject(HttpClient)</strong>: Modern Angular’da constructor yerine daha temiz Dependency Injection yöntemidir.',
          '<strong>req.clone(...)</strong>: Angular’da <code>HttpRequest</code> immutable (değiştirilemez) olduğu için kopyalanıp üzerine Header eklenir.',
          '<strong>app.config.ts kaydı</strong>: <code>provideHttpClient(withInterceptors([authInterceptor]))</code> satırını eklemeyi unutma!'
        ]
      },
      {
        heading: '2. Şirkette En Çok Kullanılan 4 RxJS Operatörü',
        body: '<p>RxJS gözünü korkutmasın — günlük işlerin %90’ında şu 4 operatörü bilmen yeterlidir:</p>',
        table: [
          ['Operatör', 'Ne İşe Yarar?', 'Örnek Senaryo'],
          ['map', 'Gelen veriyi dönüştürür', 'API zarfından sadece res.items dizisini çıkarmak'],
          ['debounceTime(300)', 'Kullanıcı yazmayı 300ms bırakınca tetikle', 'Her tuşta backend’e istek atmayı önler'],
          ['switchMap', 'Yeni istek gelince eskisini iptal et', 'Arama kutusu veya Route :id değiştiğinde eski cevabın yeni cevabı ezmesini önler'],
          ['catchError', 'HTTP hatasını yakala ve fallback/mesaj dön', '500/401 hatalarında kullanıcıya bildirim göstermek']
        ],
        mistakes: {
          badTitle: '❌ Yanlış: .subscribe() çağırmayı unutmak & iç içe subscribe',
          badText: 'Observable "tembeldir" (cold). Subscribe olmazsan HTTP isteği ASLA atılmaz! İç içe subscribe ise yarış durumuna (race condition) yol açar.',
          badCode: `this.taskService.create(dto); // ❌ Ağ sekmesinde hiçbir istek görünmez!

// ❌ İç içe subscribe (Anti-pattern):
this.route.params.subscribe(p => {
  this.taskService.getById(p['id']).subscribe(...);
});`,
          goodTitle: '✅ Doğru: subscribe() veya switchMap / async pipe',
          goodText: 'Route değişince eski isteği otomatik iptal etmek için switchMap kullan.',
          goodCode: `this.route.params.pipe(
  switchMap(p => this.taskService.getById(+p['id']))
).subscribe(task => this.selected.set(task));`
        }
      }
    ],
    quiz: {
      question: 'Angular’da http.post(...) yazdın ama Tarayıcı Network sekmesinde ASP.NET API’ye hiçbir istek gitmiyor! En olası sebep nedir?',
      options: ['CORS kapalıdır', 'Dönen Observable’a .subscribe() (veya async pipe / firstValueFrom) çağrılmamıştır', 'TypeScript derlenmemiştir', 'ASP.NET Controller async değildir'],
      answer: 1,
      explain: 'Angular HttpClient "cold Observable" döndürür. Biri abone (.subscribe / async pipe / firstValueFrom) olana kadar HTTP isteği fiilen başlatılmaz.'
    }
  },

  {
    id: 'angular-routing-forms',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: '18. Routing, Lazy Loading, Auth Guard & Reactive Forms',
    duration: '13 dk',
    lead: 'Sayfa yenilemeden ekran değiştirme, büyük modülleri ihtiyaç anında yükleme (Lazy Loading), girişsiz kullanıcıyı durduran CanActivateFn Guard ve profesyonel Reactive Forms!',
    why: [
      { k: 'Lazy Loading', v: 'Admin paneli 500 KB ise normal kullanıcı bunu boşuna indirmez; loadComponent ile sadece /admin’e girilince indirilir.' },
      { k: 'Auth Guard (CanActivateFn)', v: 'JWT token yoksa kullanıcının /tasks veya /admin sayfasına girmesini engelleyip /login’e yönlendirir.' },
      { k: 'Reactive Forms', v: 'Kurumsal uygulamalarda doğrulama (Validators), dinamik alanlar ve birim testler için standart form yaklaşımıdır.' }
    ],
    sections: [
      {
        heading: '1. Routing, Lazy Loading & Functional Auth Guard',
        body: '<p>Modern Angular’da Guard yazmak için sınıf oluşturmaya gerek yok — 6 satırlık bir fonksiyon yeterlidir:</p>',
        code: {
          title: 'app.routes.ts & guards/auth.guard.ts',
          lang: 'typescript',
          content: `// guards/auth.guard.ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const hasToken = !!localStorage.getItem('taskflow_jwt');
  return hasToken ? true : router.createUrlTree(['/login']);
};

// app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login.component').then(m => m.LoginComponent) },
  {
    path: 'tasks',
    canActivate: [authGuard], // Token yoksa /login'e yönlendirir!
    loadComponent: () => import('./pages/task-board.component').then(m => m.TaskBoardComponent)
  },
  {
    path: 'tasks/:id',        // Dinamik URL parametresi
    canActivate: [authGuard],
    loadComponent: () => import('./pages/task-detail.component').then(m => m.TaskDetailComponent)
  },
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: '**', redirectTo: 'tasks' }
];`
        },
        lineNotes: [
          '<strong>loadComponent: () => import(...)</strong>: Kodu ayrı chunk’a böler (Lazy Loading) — ilk açılış hızını ciddi biçimde artırır.',
          '<strong>canActivate: [authGuard]</strong>: Rota açılmadan önce çalışır; <code>false</code> veya <code>UrlTree</code> dönerse sayfa yüklenmez.',
          '<strong>Önemli Güvenlik Notu</strong>: Frontend Guard sadece UX içindir! Gerçek güvenlik her zaman ASP.NET Core <code>[Authorize]</code> tarafında olmak zorundadır.'
        ]
      },
      {
        heading: '2. Reactive Forms + Doğrulama Mesajları',
        body: '<p>TaskFlow Pro’da yeni görev oluşturma formunun hem güçlü doğrulama hem temiz hata mesajlarıyla yazımı:</p>',
        code: {
          title: 'task-form.component.ts — Typed Reactive Form',
          lang: 'typescript',
          content: `import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="title" placeholder="Görev başlığı..." />

      @if (form.controls.title.touched && form.controls.title.invalid) {
        <small class="err">Başlık en az 3 karakter olmalıdır.</small>
      }

      <select formControlName="priority">
        <option [value]="1">Düşük</option>
        <option [value]="2">Orta</option>
        <option [value]="3">Acil</option>
      </select>

      <button type="submit" [disabled]="form.invalid">Kaydet</button>
    </form>
  \`
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    priority: [2 as 1 | 2 | 3, [Validators.required]]
  });

  submit() {
    if (this.form.invalid) return;
    const dto = this.form.getRawValue(); // Tam tip güvenli: { title: string; priority: 1 | 2 | 3 }
    console.log('ASP.NET API’ye gönderiliyor:', dto);
  }
}`
        },
        lineNotes: [
          '<strong>fb.nonNullable.group(...)</strong>: Form alanlarının reset sonrası <code>null</code> olmasını önler, sıkı tipli (Typed Forms) çalışır.',
          '<strong>touched && invalid</strong>: Kullanıcı daha alana dokunmadan kırmızı hata göstermez; dokunup boş bırakınca uyarır.'
        ]
      }
    ],
    quiz: {
      question: 'Angular’da yalnızca frontend tarafına authGuard eklemek veritabanı ve API verisini tek başına korumak için yeterli midir?',
      options: [
        'Evet, Guard geçilmeden API çağrılamaz',
        'Hayır, kötü niyetli biri Postman/curl ile doğrudan ASP.NET API’ye istek atabilir; Backend’de [Authorize] zorunludur',
        'Yalnızca Lazy Loading kullanılıyorsa yeterlidir',
        'HTTPS varsa yeterlidir'
      ],
      answer: 1,
      explain: 'Tarayıcıdaki tüm JavaScript kodu kullanıcının bilgisayarında çalışır ve aşılabilir. Guard yalnızca kullanıcı deneyimini (yönlendirmeyi) yönetir; asıl yetkilendirme daima ASP.NET Core [Authorize] ile sunucuda yapılır.'
    }
  },

  /* ===================== MODÜL 7: SQL, GIT & DEPLOYMENT (2 DERS) ===================== */
  {
    id: 'ops-sql-fundamentals',
    track: 'ops',
    trackColor: '#f59e0b',
    module: '07 · SQL, Git & Deployment',
    title: '19. İlişkisel Veritabanı & SQL: PK/FK, JOIN, GROUP BY ve Index Mantığı',
    duration: '12 dk',
    lead: 'EF Core harika bir ORM’dir ama arka planda ürettiği SQL’i anlamayan geliştirici yavaş sorgu yazar! Primary/Foreign Key, INNER vs LEFT JOIN ve Index mantığını netleştir.',
    why: [
      { k: 'EF Core’un Perde Arkası', v: 'C#’ta yazdığın .Include(), .Where(), .GroupBy() ifadelerinin tamamı SQL Server/PostgreSQL’de SQL sorgusuna çevrilir.' },
      { k: 'İlişkisel Veri Bütünlüğü', v: 'Foreign Key (FK) sayesinde olmayan bir ProjectId’ye bağlı yetim görev (orphan record) veritabanına asla yazılamaz.' },
      { k: 'Performans = Index', v: '1 milyon satırlık tabloda Index yoksa SQL her satırı tek tek okur (Table Scan); doğru Index ile sorgu 800ms’den 2ms’ye düşer!' }
    ],
    sections: [
      {
        heading: '1. TaskFlow Pro İlişkisel Tabloları (1-to-Many) & JOIN Mantığı',
        body: '<p>Bir <code>Projects</code> kaydının birden fazla <code>Tasks</code> kaydı vardır. <code>Tasks.ProjectId</code> sütunu <code>Projects.Id</code>’yi gösteren bir <strong>Foreign Key</strong>’dir:</p>',
        code: {
          title: 'schema-and-queries.sql — Tablo, JOIN, GROUP BY ve INDEX',
          lang: 'sql',
          content: `-- 1) Tablolar ve İlişki (Primary Key & Foreign Key)
CREATE TABLE Projects (
    Id   INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL
);

CREATE TABLE Tasks (
    Id        INT IDENTITY(1,1) PRIMARY KEY,
    Title     NVARCHAR(120) NOT NULL,
    Priority  INT NOT NULL,
    Status    NVARCHAR(20) NOT NULL,
    ProjectId INT NOT NULL FOREIGN KEY REFERENCES Projects(Id)
);

-- 2) INNER JOIN: Sadece projesi olan görevleri proje adıyla birlikte getir
SELECT t.Id, t.Title, t.Status, p.Name AS ProjectName
FROM Tasks t
INNER JOIN Projects p ON t.ProjectId = p.Id
WHERE t.Status <> 'Done'
ORDER BY t.Priority DESC;

-- 3) LEFT JOIN + GROUP BY: Hiç görevi OLMAYAN projeleri bile 0 sayısıyla raporla!
SELECT p.Name, COUNT(t.Id) AS OpenTaskCount
FROM Projects p
LEFT JOIN Tasks t ON t.ProjectId = p.Id AND t.Status <> 'Done'
GROUP BY p.Name
HAVING COUNT(t.Id) >= 0;

-- 4) Index: Status ve Priority filtresini 100x hızlandırır!
CREATE INDEX IX_Tasks_Status_Priority ON Tasks (Status, Priority DESC);`
        },
        lineNotes: [
          '<strong>INNER JOIN vs LEFT JOIN</strong>: <code>INNER JOIN</code> yalnızca iki tabloda da eşleşen satırları getirir. <code>LEFT JOIN</code> sol tablodaki (<code>Projects</code>) tüm satırları korur; sağda eşleşme yoksa <code>NULL</code> gelir.',
          '<strong>WHERE vs HAVING</strong>: <code>WHERE</code> gruplamadan <em>önce</em> satırları süzer; <code>HAVING</code> ise <code>GROUP BY</code> sonrası toplulaştırılmış sonuçları (ör. <code>COUNT(*) > 5</code>) süzer.',
          '<strong>Index (IX_...)</strong>: Kitabın sonundaki dizin gibidir; okumayı çok hızlandırır ama her sütuna gereksiz index koymak <code>INSERT/UPDATE</code>’i yavaşlatır.'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: SELECT * ve Indexsiz Foreign Key araması',
          badText: 'Gereksiz tüm sütunları (dev açıklama/JSON kolonları dahil) ağdan çeker ve disk I/O’sunu şişirir.',
          badCode: `SELECT * FROM Tasks WHERE Status = 'Todo'; -- 25 kolonu birden taşır!`,
          goodTitle: '✅ Doğru: Yalnız gereken kolonlar (EF Core .Select DTO)',
          goodText: 'Hem SQL tarafında hem C# LINQ’te sadece ekranda göstereceğin sütunları seç.',
          goodCode: `SELECT Id, Title, Priority FROM Tasks WHERE Status = 'Todo';`
        }
      }
    ],
    quiz: {
      question: 'Tüm projeleri ve her projenin görev sayısını listelerken, henüz HİÇ görevi olmayan projelerin de listede "0" olarak görünmesi için hangi JOIN kullanılmalıdır?',
      options: ['INNER JOIN', 'LEFT JOIN (Projects LEFT JOIN Tasks)', 'CROSS JOIN', 'RIGHT JOIN'],
      answer: 1,
      explain: 'Projects LEFT JOIN Tasks tüm projeleri korur; eşleşen görevi olmayan projelerde t.Id NULL olur ve COUNT(t.Id) o proje için 0 döndürür.'
    }
  },

  {
    id: 'ops-git-env-deploy',
    track: 'ops',
    trackColor: '#f59e0b',
    module: '07 · SQL, Git & Deployment',
    title: '20. Kurumsal Git Akışı, Ortam Ayarları (Dev/Prod) & Canlıya Alma (Deploy)',
    duration: '11 dk',
    lead: 'Kod bilgisayarında çalıştı — peki takımla nasıl çakışmadan geliştirilir ve canlı sunucuya (Production) nasıl alınır? Git Branch/PR, appsettings, environment.ts ve Nginx/Docker mimarisi.',
    why: [
      { k: 'Takım İçi Git Akışı', v: 'Kimse doğrudan main dalına push atmaz! Her görev için feature/* branch açılır, Pull Request (PR) ile kod incelemesi (Code Review) yapılır.' },
      { k: 'Dev vs Prod Ayarları', v: 'Bilgisayarındaki localhost:5001 ve yerel SQL şifresi canlı sunucuda çalışmaz — ortam dosyaları bunu temizce ayırır.' },
      { k: 'Üretim Mimarisi', v: 'Angular statik dosyalar (HTML/JS/CSS) olarak derlenir; Nginx ön tarafta hem Angular’ı sunar hem /api/* isteklerini ASP.NET Core’a yönlendirir.' }
    ],
    sections: [
      {
        heading: '1. Production (Canlı Sunucu) Trafik Mimarisi',
        body: '<p>Canlıya aldığında kullanıcı <code>https://taskflow.sirket.com</code> adresine girdiğinde paketler şu şekilde dağılır:</p>',
        diagram: [
          { title: '1. Tarayıcı (HTTPS)', desc: 'Kullanıcı siteyi açar (Port 443 / SSL).' },
          { title: '2. Reverse Proxy (Nginx / IIS)', desc: '/ → Angular dist dosyaları; /api/* → ASP.NET Core Kestrel’e yönlendirir!' },
          { title: '3. ASP.NET Core (Docker)', desc: 'dotnet TaskFlow.Api.dll arka planda JSON API sunar.' },
          { title: '4. SQL Server / PostgreSQL', desc: 'Veriler kalıcı diskte ve yedekli olarak saklanır.' }
        ]
      },
      {
        heading: '2. Günlük Git Komutları, Environment Dosyaları & Build',
        body: '<p>Şirkette ilk gününden itibaren kullanacağın temel akış ve derleme komutları:</p>',
        code: {
          title: 'workflow.sh — Git Feature Flow, Ortam Dosyaları & Build',
          lang: 'bash',
          content: `# === 1) GÜNLÜK GIT AKIŞI ===
git checkout main && git pull origin main
git checkout -b feature/task-priority-filter
# ... kodunu yaz, test et ...
git status
git add .
git commit -m "feat(tasks): add priority filter endpoint and Angular dropdown"
git push -u origin feature/task-priority-filter
# → GitHub/Azure DevOps'ta Pull Request (PR) aç!

# === 2) BACKEND PUBLISH (.NET) ===
dotnet publish -c Release -o ./publish

# === 3) FRONTEND PRODUCTION BUILD (ANGULAR) ===
ng build --configuration production
# Çıktı: dist/taskflow-ui/browser/ (Minify + Tree-shaken statik dosyalar!)`
        },
        table: [
          ['Taraf', 'Geliştirme (Local)', 'Canlı (Production)', 'Gizli Bilgiler (Secret)'],
          ['ASP.NET Core', 'appsettings.Development.json', 'appsettings.json + Env Vars', 'ASLA Git’e koyma! Environment Variable / Key Vault kullan'],
          ['Angular', 'src/environments/environment.development.ts', 'src/environments/environment.ts', 'Angular kodu tarayıcıya gider — API secret ASLA frontend’de durmaz!']
        ],
        callout: {
          type: 'warn',
          text: '<strong>Altın Güvenlik Kuralı:</strong> Veritabanı bağlantı şifresi, JWT Secret Key veya 3. parti API anahtarlarını ASLA Git’e (commit’e) ve ASLA Angular projesine yazma! Backend’de yerel geliştirme için <code>dotnet user-secrets</code>, canlıda ise <code>Environment Variables</code> kullan.'
        }
      }
    ],
    quiz: {
      question: 'Veritabanı şifresi ve JWT gizli imzalama anahtarı (Secret Key) nerede SAKLANMAMALIDIR?',
      options: [
        'Sunucu ortam değişkenlerinde (Environment Variables)',
        'Azure Key Vault / AWS Secrets Manager içinde',
        'Git deposuna commit edilen appsettings.json veya Angular environment.ts içinde',
        'Yerel geliştirmede dotnet user-secrets içinde'
      ],
      answer: 2,
      explain: 'Git geçmişine giren sırlar kalıcı olarak açığa çıkar; Angular environment.ts ise tarayıcıya indirilen JS paketinin içinde herkesçe okunabilir!'
    }
  },

  /* ===================== MODÜL 8: GERÇEK PROJE (2 DERS) ===================== */
  {
    id: 'capstone-blueprint',
    track: 'capstone',
    trackColor: '#10b981',
    module: '08 · Uçtan Uca Gerçek Proje (TaskFlow Pro)',
    title: '21. Uçtan Uca Kurumsal Proje Planı: Sıfırdan TaskFlow Pro Kurulumu',
    duration: '14 dk',
    lead: 'Öğrendiğimiz 7 modülün tamamı tek bir klasör yapısında nasıl birleşir? Bilgisayarında 5 dakikada sıfırdan çalışan .NET Web API + EF Core + Angular projesini kurma rehberi.',
    why: [
      { k: 'Büyük Resmi Görmek', v: 'Tek tek C#, SQL, HTML, TS, Angular öğrenmek yetmez; hepsinin aynı çözümde hangi klasörde durduğunu ve sırayla nasıl ayağa kalktığını bilmek seni Full-Stack yapar.' },
      { k: 'Kopyala-Çalıştır Adımlar', v: 'Aşağıdaki komutları kendi terminalinde sırayla çalıştırarak gerçek TaskFlow Pro projesini yerelinde kurabilirsin.' },
      { k: 'Sonraki Adım: Canlı Demo', v: 'Bir sonraki derste (Ders 22) bu mimarinin tamamını tarayıcı içinde canlı olarak çalıştırıp test edeceğiz!' }
    ],
    sections: [
      {
        heading: '1. Tam Klasör Yapısı (Backend + Frontend Yan Yana)',
        body: '<p>Kurumsal şirketlerde en temiz repo düzeni <code>backend/</code> (.NET Solution) ve <code>frontend/</code> (Angular Workspace) ayrımıdır:</p>',
        code: {
          title: 'TaskFlowPro/ — Gerçek Şirket Proje İskeleti',
          lang: 'text',
          content: `TaskFlowPro/
├── backend/
│   ├── TaskFlow.Api/                # ASP.NET Core Web API (.NET 8)
│   │   ├── Controllers/             # TasksController.cs, AuthController.cs
│   │   ├── Entities/                # TaskItem.cs, Project.cs
│   │   ├── Dtos/                    # CreateTaskDto.cs, TaskResponseDto.cs
│   │   ├── Data/                    # AppDbContext.cs + Migrations/
│   │   ├── Services/                # ITaskService.cs, TaskService.cs
│   │   ├── Middleware/              # GlobalExceptionMiddleware.cs
│   │   └── Program.cs               # DI, EF Core, CORS, JWT, Swagger
│   └── TaskFlow.AdminMvc/           # (Opsiyonel) ASP.NET Core MVC Admin Paneli
│       ├── Controllers/
│       └── Views/Shared/_Layout.cshtml & Views/Tasks/Index.cshtml
│
└── frontend/
    └── taskflow-ui/                 # Angular 18+ Standalone SPA
        └── src/app/
            ├── models/              # task.model.ts
            ├── services/            # task.service.ts, auth.service.ts
            ├── interceptors/        # auth.interceptor.ts (Bearer JWT)
            ├── guards/              # auth.guard.ts (CanActivateFn)
            ├── pages/               # task-board.component.ts, login.component.ts
            └── app.config.ts        # provideRouter + provideHttpClient`
        }
      },
      {
        heading: '2. Bilgisayarında Sıfırdan Ayağa Kaldırma Komutları',
        body: '<p>.NET 8 SDK ve Node.js 20+ kuruluysa bu 6 adımla gerçek bir Full-Stack projeyi dakikalar içinde çalıştırırsın:</p>',
        code: {
          title: 'setup-taskflow.sh — Terminal Kurulum Adımları',
          lang: 'bash',
          content: `# 1) Backend Web API projesini oluştur
mkdir TaskFlowPro && cd TaskFlowPro
dotnet new webapi -n TaskFlow.Api -o backend/TaskFlow.Api --use-controllers
cd backend/TaskFlow.Api

# 2) EF Core + JWT paketlerini ekle
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer

# 3) Veritabanı tablosunu otomatik oluştur (Code-First Migration)
dotnet ef migrations add InitialCreate
dotnet ef database update

# 4) Backend API'yi çalıştır (Swagger: https://localhost:5001/swagger)
dotnet watch run

# 5) Yeni terminalde Angular 18+ Frontend projesini oluştur
cd ../../frontend
npx @angular/cli new taskflow-ui --routing --style=css
cd taskflow-ui
ng serve --open   # Tarayıcı: http://localhost:4200`
        },
        lineNotes: [
          '<strong>--use-controllers</strong>: Minimal API yerine şirketlerde yaygın olan <code>Controllers/</code> yapısıyla başlatır.',
          '<strong>dotnet watch run</strong>: C# dosyasını kaydettiğinde sunucuyu otomatik yeniden derler (Hot Reload).',
          '<strong>CORS Hatırlatması</strong>: Angular <code>http://localhost:4200</code> portundan, API ise <code>5001</code> portundan koştuğu için <code>Program.cs</code>’te CORS iznini açmayı unutma!'
        ]
      }
    ],
    quiz: {
      question: 'Yerel geliştirmede Angular (http://localhost:4200) ASP.NET Core API’ye (https://localhost:5001) istek atarken tarayıcı "Blocked by CORS policy" hatası veriyorsa çözümü nerededir?',
      options: [
        'Angular index.html içine <meta cors="allow"> eklemek',
        'ASP.NET Core Program.cs içinde AddCors() ile http://localhost:4200 kökenine izin verip app.UseCors() çağırmak',
        'TypeScript tsconfig.json dosyasını kapatmak',
        'SQL Server şifresini değiştirmek'
      ],
      answer: 1,
      explain: 'CORS bir tarayıcı güvenlik politikasıdır ve izin yalnızca sunucu (ASP.NET Core Web API) tarafından HTTP yanıt başlıklarıyla (Access-Control-Allow-Origin) verilir.'
    }
  },

  {
    id: 'capstone-live',
    track: 'capstone',
    trackColor: '#10b981',
    module: '08 · Uçtan Uca Gerçek Proje (TaskFlow Pro)',
    title: '22. Canlı Uçtan Uca Full-Stack Simülatör: TaskFlow Pro 🚀',
    duration: '15 dk',
    lead: 'Tüm eğitim burada tek ekranda canlanıyor! Sol tarafta Angular Signals + Reactive Form ile görev ekle/filtrele/tamamla/sil, JWT Token’ı aç-kapa; sağ tarafta Interceptor, ASP.NET Controller ve SQL tablosunu canlı izle!',
    labType: 'capstone-live',
    why: [
      { k: 'Tek Tıkta 5 Katman', v: 'Sol tarafta bir görev eklediğinde Angular Validator → HTTP Auth Interceptor → ASP.NET Core [Authorize] + Controller → EF Core SQL → SQL Tablosu zincirinin tamamını canlı görürsün.' },
      { k: '401 Güvenlik Testi', v: 'Üstteki "JWT Token Durumu" anahtarını kapatarak geçersiz/eksik token ile API’ye istek atınca 401 Unauthorized’ın SQL’e ulaşmadan isteği nasıl durdurduğunu gözünle gör!' },
      { k: 'Paylaşılan Canlı DB', v: 'Burada eklediğin veya sildiğin görevler Ders 03 (LINQ), Ders 05 (Web API) ve Ders 09 (MVC Razor) laboratuvarlarıyla ortak veritabanını paylaşır!' }
    ],
    sections: [
      {
        heading: '1. Tam Yığın Yaşam Döngüsü (Angular ↔ ASP.NET Core ↔ SQL)',
        body: '<p>Aşağıdaki canlı uygulamada denemen gereken 4 senaryo:</p><ol style="padding-left:1.25rem;color:var(--text2);font-size:0.9rem;line-height:1.7;"><li><strong>Validasyon Testi:</strong> Sadece 2 harf yazıp "+ Ekle"ye bas → Angular <code>Validators.minLength(3)</code> isteği sunucuya hiç göndermeden durdurur.</li><li><strong>401 Yetkisiz Testi:</strong> JWT anahtarını <code>🔒 Token Yok</code> yap ve görev ekle → ASP.NET <code>[Authorize]</code> SQL’e dokunmadan <code>401 Unauthorized</code> döner.</li><li><strong>Mutlu Yol (Happy Path):</strong> JWT’yi <code>🔓 Token Geçerli</code> yap, yeni görev ekle, filtrele ve <code>✓</code> ile tamamla → Sağdaki <code>dbo.Tasks</code> SQL tablosunun canlı güncellendiğini izle!</li><li><strong>Modüller Arası Senkronizasyon:</strong> Yeni bir görev ekledikten sonra Ders 05 (Web API) veya Ders 09 (MVC Razor) laboratuvarına dön — eklediğin görev orada da görünecektir!</li></ol>'
      }
    ],
    quiz: {
      question: 'TaskFlow Pro’da kullanıcı "+ Ekle"ye bastığında geçerli bir görev veritabanına kaydedilirken doğru katman sırası hangisidir?',
      options: [
        'SQL Server → Angular Component → EF Core → ASP.NET Controller',
        'Angular Form/Component → TaskService + JWT Interceptor → ASP.NET Middleware & Controller → EF Core DbContext → SQL Server',
        'Angular HTML → Doğrudan SQL Server → C# Class',
        'ASP.NET MVC View → TypeScript Compiler → EF Core'
      ],
      answer: 1,
      explain: 'İstek Angular UI’dan doğar, Service ve JWT Interceptor üzerinden JSON olarak ASP.NET Core Pipeline ve Controller’a ulaşır, EF Core SQL üreterek veritabanına yazar ve yanıt ters yönde Angular’a döner.'
    }
  }
];

/* ==========================================================================
   C# / .NET ↔ TYPESCRIPT / ANGULAR KARŞILAŞTIRMA SÖZLÜĞÜ
   ========================================================================== */
window.FS_COMPARE_ROWS = [
  ['Veri Modeli / DTO', 'public record TaskDto(int Id, string Title);', 'export interface TaskDto { id: number; title: string; }'],
  ['Koleksiyon / Dizi', 'List<TaskItem>', 'TaskItem[] veya Array<TaskItem>'],
  ['Filtreleme / Dönüşüm', 'tasks.Where(x => x.Priority == 3).Select(x => x.Title)', 'tasks.filter(x => x.priority === 3).map(x => x.title)'],
  ['Null Güvenliği', 'string? note = user?.Note ?? "Yok";', 'const note: string | null = user?.note ?? "Yok";'],
  ['Asenkron İşlem', 'async Task<TaskItem> GetAsync() { await ... }', 'async get(): Promise<TaskItem> { await ... }'],
  ['Reaktif Akış / HTTP', 'IAsyncEnumerable<T> / HttpClient', 'Observable<T> (RxJS) + HttpClient'],
  ['Dependency Injection', 'builder.Services.AddScoped<ITaskService, TaskService>();', '@Injectable({ providedIn: "root" }) + inject(TaskService)'],
  ['Ortak Ara Katman', 'ASP.NET Middleware (app.Use...)', 'Angular HTTP Interceptor (HttpInterceptorFn)'],
  ['Erişim / Yetki Koruması', '[Authorize(Roles = "Admin")] (Gerçek Güvenlik)', 'canActivate: [authGuard] (UX / Rota Koruması)'],
  ['Form Doğrulama', 'DataAnnotations ([Required], [MinLength(3)])', 'Reactive Forms (Validators.required, Validators.minLength(3))'],
  ['Şablon Döngü & Koşul', 'Razor: @if (...) { } / @foreach (var x in Model)', 'Angular: @if (...) { } / @for (x of list(); track x.id)'],
  ['Veritabanı Katmanı', 'EF Core DbContext + LINQ → SQL', 'Doğrudan DB’ye bağlanmaz — REST Web API (JSON) çağırır']
];
