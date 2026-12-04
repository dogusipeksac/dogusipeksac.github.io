/* ==========================================================================
   FULL-STACK AKADEMİ — BÖLÜM 2: FRONTEND & CAPSTONE PROJE
   HTML5 & CSS3 · TypeScript · Angular · Uçtan Uca TaskFlow Pro
   ========================================================================== */

window.FS_FRONTEND_LESSONS = [
  /* ===================== FAZ 4: BASIC WEB DESIGN (HTML & CSS) ===================== */
  {
    id: 'web-html-semantic',
    track: 'web',
    trackColor: '#f97316',
    module: '04 · Basic Web Design (HTML & CSS)',
    title: 'HTML5 Semantik Yapı, Formlar & DOM Ağacı',
    duration: '8 dk',
    lead: 'Her şey HTML ile başlar — ister MVC Razor View yaz ister Angular Component Template! Semantik etiketler, formlar ve tarayıcının DOM’u nasıl oluşturduğunu öğren.',
    labType: 'html-css',
    why: [
      { k: 'HTML Ne İşe Yarar?', v: 'Sayfanın iskeletini ve anlamını (başlık, navigasyon, form, buton, tablo) tanımlar.' },
      { k: 'Semantik Neden Önemli?', v: 'Her şeyi <div> yapmak yerine <header>, <main>, <nav>, <form>, <button> kullanmak erişilebilirliği, SEO’yu ve okunabilirliği artırır.' },
      { k: 'Angular & MVC Köprüsü', v: 'Angular’ın .component.html dosyası ve MVC’nin .cshtml dosyası özünde HTML5’tir.' }
    ],
    sections: [
      {
        heading: '1. Temel Semantik Etiketler & Form Kuralları',
        body: '<ul><li><strong>Yapısal Etiketler:</strong> <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code></li><li><strong>Etkileşim:</strong> Tıklanabilir işlem için <code>&lt;button type="button"&gt;</code>, başka sayfaya gitmek için <code>&lt;a href="..."&gt;</code> kullan.</li><li><strong>Formlar:</strong> Her <code>&lt;input&gt;</code> için mutlaka bağlı bir <code>&lt;label for="..."&gt;</code> ve doğru <code>type</code> (<code>email, number, password, date</code>) tanımla.</li></ul>',
        code: {
          title: 'Semantik Görev Ekleme Formu (HTML5)',
          lang: 'html',
          content: `<main class="task-page">
  <header>
    <h1>TaskFlow · Görevlerim</h1>
  </header>

  <form class="task-form">
    <label for="taskTitle">Görev Başlığı</label>
    <input id="taskTitle" name="title" type="text" required minlength="3" placeholder="Örn: API CORS ayarı..." />

    <label for="priority">Öncelik</label>
    <select id="priority" name="priority">
      <option value="1">Düşük</option>
      <option value="2" selected>Orta</option>
      <option value="3">Acil</option>
    </select>

    <button type="submit">Görev Ekle</button>
  </form>
</main>`
        }
      }
    ],
    quiz: {
      question: 'Bir sayfa içi aksiyonu (ör. modal açma veya API’ye veri gönderme) tetiklemek için semantik olarak en doğru HTML etiketi hangisidir?',
      options: ['<div onclick="...">', '<span class="btn">', '<button type="button">', '<p>'],
      answer: 2,
      explain: '<button> etiketi klavye (Tab, Enter, Space) ve ekran okuyucu desteğini doğal olarak sunar; <div>/<span> bunları vermez.'
    }
  },

  {
    id: 'web-css-essentials',
    track: 'web',
    trackColor: '#f97316',
    module: '04 · Basic Web Design (HTML & CSS)',
    title: 'CSS3 Temelleri: Box Model, Flexbox, Grid & Responsive',
    duration: '8 dk',
    lead: 'Bir Full-Stack geliştiricinin günlük hayatta en çok kullandığı 4 CSS sütunu: border-box, Flexbox hizalama, Grid sayfa yerleşimi ve CSS değişkenleri.',
    why: [
      { k: 'CSS Ne İşe Yarar?', v: 'HTML iskeletine renk, tipografi, yerleşim (layout), mobil uyum ve etkileşimli geçişler kazandırır.' },
      { k: 'Günlük %80 Kuralı', v: 'Box Model + Flexbox + CSS Grid + Media Queries bilmek kurumsal arayüzlerin %80’ini rahatlıkla kurmanı sağlar.' },
      { k: 'Derinlemesine CSS Lab', v: 'CSS’in 16 derslik tüm detayları ve görsel laboratuvarları için bu sitedeki /css/ akademisini istediğin an açabilirsin!' }
    ],
    sections: [
      {
        heading: '1. Full-Stack Geliştiricinin CSS Hızlı Başlangıç Şablonu',
        body: '<p>Angular bileşenlerinde veya MVC sayfalarında temiz, taşmayan bir kart/liste düzeni için temel CSS kalıbı:</p>',
        code: {
          title: 'taskflow.css — Modern Responsive Kart & Grid',
          lang: 'css',
          content: `:root {
  --surface: #1b1b2b;
  --accent: #7c3aed;
  --border: #2c2c44;
}

*, *::before, *::after { box-sizing: border-box; }

.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}

.task-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
}`
        },
        callout: {
          type: 'tip',
          text: '<strong>Derin CSS Pratiği:</strong> Box Model, Flexbox, Grid, Transform ve Modern CSS’i görsel slider’larla tek tek çalışmak için <a href="/css/" style="color:var(--cyan);font-weight:700;text-decoration:underline;">CSS Eğitici &amp; Canlı Laboratuvar (/css/) →</a> sayfasını da kullanabilirsin.'
        }
      }
    ],
    quiz: {
      question: 'Yatay bir menü çubuğunda (navbar) logoyu sola, giriş butonunu en sağa yaslamak için Flexbox container’ında hangi özellik kullanılır?',
      options: ['justify-content: space-between', 'text-align: justify', 'float: both', 'position: static'],
      answer: 0,
      explain: 'display: flex ile birlikte justify-content: space-between ilk öğeyi başa, son öğeyi sona yaslar ve aradaki boşluğu otomatik dağıtır.'
    }
  },

  /* ===================== FAZ 5: TYPESCRIPT ===================== */
  {
    id: 'ts-fundamentals',
    track: 'ts',
    trackColor: '#3b82f6',
    module: '05 · TypeScript',
    title: 'TypeScript Temelleri: Tipler, Interface, Union & C# Benzerlikleri',
    duration: '10 dk',
    lead: 'C# biliyorsan TypeScript’in yarısını zaten biliyorsun! JavaScript’e derleme-zamanı tip güvenliği kazandıran TypeScript’i canlı tip kontrol laboratuvarında dene.',
    labType: 'ts-checker',
    why: [
      { k: 'Neden JavaScript Değil TS?', v: 'JS’te yazım hatası (user.nmae) ancak kullanıcı o ekrana tıklayınca patlar; TypeScript hatayı daha kodu yazarken IDE’de kırmızı çizer!' },
      { k: 'Angular’ın Dili', v: 'Angular tamamen TypeScript ile yazılır. Backend C# DTO’ların frontend’de TypeScript interface’lerine birebir karşılık gelir.' },
      { k: 'C#’tan Geçiş Kolaylığı', v: 'Class, interface, generic (<T>), access modifiers (private/readonly) ve async/await neredeyse aynıdır.' }
    ],
    sections: [
      {
        heading: '1. C# DTO → TypeScript Interface Birebir Çevirisi',
        body: '<p>ASP.NET Core Web API’den dönen JSON verisini Angular’da tip güvenli karşılamak için birebir eşleşen <code>interface</code> yazarız:</p>',
        code: {
          title: 'models/task.model.ts',
          lang: 'typescript',
          content: `// Literal Union Tipi (C# enum'a modern alternatif!)
export type TaskStatus = 'Todo' | 'InProgress' | 'Done';

// Backend'deki TaskItem JSON'unun TypeScript karşılığı
export interface TaskItem {
  id: number;
  title: string;
  status: TaskStatus;
  priority: 1 | 2 | 3;
  createdAt: string; // JSON'da ISO tarih string gelir
}

// POST isteği için DTO (Partial, Pick, Omit gibi Utility tipler!)
export type CreateTaskDto = Pick<TaskItem, 'title' | 'priority'>;

// Generic API Cevap Sarmalayıcısı (C# ApiResponse<T> ile aynı!)
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string; // ? => opsiyonel alan
}`
        }
      },
      {
        heading: '2. Modern JS/TS Diziler & Async (C# LINQ Karşılıkları)',
        body: '<p>TypeScript’te koleksiyon işlerken C# LINQ alışkanlığını doğrudan taşıyabilirsin:</p>',
        table: [
          ['C# LINQ', 'TypeScript / JS', 'İşlev'],
          ['tasks.Where(t => t.Priority == 3)', 'tasks.filter(t => t.priority === 3)', 'Filtreleme'],
          ['tasks.Select(t => t.Title)', 'tasks.map(t => t.title)', 'Dönüştürme'],
          ['tasks.FirstOrDefault(t => t.Id == 1)', 'tasks.find(t => t.id === 1)', 'İlk eşleşeni bul'],
          ['tasks.Any(t => t.Status == Done)', 'tasks.some(t => t.status === "Done")', 'En az bir tane var mı?'],
          ['Task<List<TaskItem>>', 'Promise<TaskItem[]>', 'Asenkron işlem sonucu']
        ]
      }
    ],
    quiz: {
      question: 'TypeScript’te var olan bir TaskItem interface’inden yalnızca title ve priority alanlarını seçerek yeni bir DTO tipi türetmek için hangi Utility Type kullanılır?',
      options: ['Select<TaskItem, ...>', 'Pick<TaskItem, "title" | "priority">', 'Filter<TaskItem>', 'Cast<TaskItem>'],
      answer: 1,
      explain: 'Pick<T, Keys> yerleşik TypeScript yardımcı tipidir ve bir arayüzden yalnızca seçilen alanları alarak yeni bir tip üretir.'
    }
  },

  {
    id: 'ts-generics-async',
    track: 'ts',
    trackColor: '#3b82f6',
    module: '05 · TypeScript',
    title: 'TypeScript Generics, Narrowing, Classes & Decorators',
    duration: '8 dk',
    lead: 'Angular’ın @Component ve @Injectable dekoratörlerinin arkasındaki TypeScript mekanizması, Generic fonksiyonlar ve null/undefined güvenli daraltma (narrowing).',
    sections: [
      {
        heading: '1. Generics & Null Güvenliği (?. ve ??)',
        body: '<ul><li><strong>Optional Chaining (<code>?.</code>):</strong> <code>task?.assignee?.name</code> — ara değer null/undefined ise çökmeden <code>undefined</code> döner (C# ile birebir aynı!).</li><li><strong>Nullish Coalescing (<code>??</code>):</strong> <code>task.assignee ?? "Atanmadı"</code> — yalnız <code>null</code> veya <code>undefined</code> ise yedek değeri alır.</li><li><strong>Decorators (<code>@Component</code>, <code>@Injectable</code>):</strong> C#’taki Attribute (<code>[ApiController]</code>, <code>[HttpGet]</code>) yapısının TypeScript/Angular karşılığıdır!</li></ul>',
        code: {
          title: 'TypeScript Generic API Helper',
          lang: 'typescript',
          content: `async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json() as Promise<T>;
}

// Kullanım: TypeScript tasks değişkeninin TaskItem[] olduğunu otomatik bilir!
const tasks = await fetchJson<TaskItem[]>('/api/tasks');
const firstTitle = tasks[0]?.title ?? 'Henüz görev yok';`
        }
      }
    ],
    quiz: {
      question: 'C#’taki [ApiController] veya [HttpGet] Attribute yapısının Angular & TypeScript tarafındaki kavramsal karşılığı nedir?',
      options: ['Interface', 'Decorator (@Component, @Injectable)', 'Namespace', 'Tuple'],
      answer: 1,
      explain: 'TypeScript Decorator’ları (@Component, @Injectable vb.) sınıflara veya alanlara metadata ekler; tıpkı C# Attribute’ları gibi.'
    }
  },

  /* ===================== FAZ 6: ANGULAR ===================== */
  {
    id: 'angular-components-binding',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: 'Angular Mimarisi: Components, Data Binding, Signals & @for/@if',
    duration: '12 dk',
    lead: 'Kurumsal frontend’in güçlü çerçevesi Angular! Standalone Component yapısı, 4 Data Binding yönü, modern Control Flow (@if / @for) ve Signals reaktivitesi.',
    why: [
      { k: 'Angular Ne İşe Yarar?', v: 'Büyük ölçekli tek sayfa web uygulamalarını (SPA) modüler bileşenler, hazır Router, Formlar ve HttpClient ile kurumsal standartta inşa eder.' },
      { k: '.NET ile Neden Mükemmel Uyumlu?', v: 'DI (Dependency Injection), TypeScript tipleri, Servisler ve Decorator mimarisi ASP.NET Core geliştiricisine kendini evinde hissettirir!' },
      { k: '4 Data Binding Yönü', v: '{{ veri }} (Interpolation), [prop] (Property), (event) (Event), [(ngModel)] (Çift Yönlü).' }
    ],
    sections: [
      {
        heading: '1. Data Binding & Modern Control Flow',
        body: '<p>Angular’da TypeScript sınıfındaki veri ile HTML şablonu arasındaki 4 iletişim yolu:</p>',
        table: [
          ['Sözdizimi', 'Yön', 'Örnek'],
          ['{{ title }}', 'TS → HTML (Metin)', '<h3>{{ task.title }}</h3>'],
          ['[disabled]="isLoading"', 'TS → HTML (Özellik)', '<button [disabled]="saving()">Kaydet</button>'],
          ['(click)="onSave()"', 'HTML → TS (Olay)', '<button (click)="complete(task.id)">Tamamla</button>'],
          ['[(ngModel)]="newTitle"', 'TS ↔ HTML (İki Yönlü)', '<input [(ngModel)]="newTitle" />']
        ]
      },
      {
        heading: '2. Modern Standalone Angular Component + Signals',
        body: '<p>Angular 17/18+ ile <code>NgModule</code> karmaşası bitti; her bileşen kendi bağımsız (standalone) sınıfıdır ve <code>signal()</code> ile veriler anında güncellenir:</p>',
        code: {
          title: 'task-card.component.ts (Modern Angular)',
          lang: 'typescript',
          content: `import { Component, input, output } from '@angular/core';
import { TaskItem } from './task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  template: \`
    <article class="card" [class.done]="task().status === 'Done'">
      <h4>{{ task().title }}</h4>
      @if (task().priority === 3) {
        <span class="urgent">🔥 ACİL</span>
      }
      <button (click)="completed.emit(task().id)">✓ Tamamla</button>
    </article>
  \`
})
export class TaskCardComponent {
  task = input.required<TaskItem>();   // Üst bileşenden veri al
  completed = output<number>();        // Üst bileşene olay fırlat
}`
        }
      }
    ],
    quiz: {
      question: 'Angular template’inde bir butona tıklandığında TypeScript sınıfındaki deleteTask(id) metodunu çağırmak için hangi bağlama (binding) yazılır?',
      options: ['[click]="deleteTask(id)"', '{{ click: deleteTask(id) }}', '(click)="deleteTask(id)"', '#click="deleteTask(id)"'],
      answer: 2,
      explain: 'Olay bağlama (Event Binding) parantez ile yazılır: (click)="metot()". Köşeli parantez [] ise Property Binding içindir.'
    }
  },

  {
    id: 'angular-services-http',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: 'Angular Services, DI, HttpClient & ASP.NET Web API Bağlantısı',
    duration: '12 dk',
    lead: 'Backend ile Frontend’in buluştuğu an! Angular Service (providedIn: root) içinde HttpClient ile ASP.NET Core Web API’ye GET/POST/PUT/DELETE istekleri atmak.',
    why: [
      { k: 'Service Neden Ayrı?', v: 'Component sadece ekranı gösterir; HTTP çağrıları ve iş mantığı Service içinde yaşar (tıpkı ASP.NET Controller → Service ayrımı gibi!).' },
      { k: 'RxJS Observable Nedir?', v: 'Angular HttpClient istekleri Observable<T> döner; .subscribe() veya async pipe ile yanıt geldiğinde arayüz otomatik güncellenir.' },
      { k: 'Interceptor Gücü', v: 'Tüm API isteklerine otomatik Authorization: Bearer <jwt> başlığı eklemek ve 401 hatalarını tek yerden yakalamak için kullanılır.' }
    ],
    sections: [
      {
        heading: '1. TaskService → ASP.NET Core /api/tasks Bağlantısı',
        body: '<p><code>inject(HttpClient)</code> ile ASP.NET Core backend’imize doğrudan tip güvenli konuşan servis:</p>',
        code: {
          title: 'services/task.service.ts',
          lang: 'typescript',
          content: `import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskItem, CreateTaskDto } from '../models/task.model';

@Injectable({ providedIn: 'root' }) // C#'taki AddSingleton gibi tüm app'te tek!
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:5001/api/tasks';

  getAll(): Observable<TaskItem[]> {
    return this.http.get<TaskItem[]>(this.apiUrl);
  }

  create(dto: CreateTaskDto): Observable<TaskItem> {
    return this.http.post<TaskItem>(this.apiUrl, dto);
  }

  complete(id: number): Observable<void> {
    return this.http.put<void>(\`\${this.apiUrl}/\${id}/complete\`, {});
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(\`\${this.apiUrl}/\${id}\`);
  }
}`
        }
      }
    ],
    quiz: {
      question: 'Angular’da HttpClient.get<TaskItem[]>(url) çağrısı yapıldığında HTTP isteğinin ağa gerçekten çıkması için ne gerekir?',
      options: [
        'Sadece metodu çağırmak yeterlidir',
        'Dönen Observable’a .subscribe() olunmalı veya template’te async pipe ile bağlanmalıdır',
        'Sayfayı yenilemek gerekir',
        'new XMLHttpRequest() eklenmelidir'
      ],
      answer: 1,
      explain: 'RxJS Observable’ları tembeldir (cold/lazy); bir dinleyici (.subscribe() veya | async / toSignal) bağlanmadan HTTP isteği tetiklenmez.'
    }
  },

  {
    id: 'angular-routing-forms',
    track: 'angular',
    trackColor: '#ef4444',
    module: '06 · Angular (Modern Standalone)',
    title: 'Angular Routing, Auth Guards & Reactive Forms',
    duration: '10 dk',
    lead: 'Çok sayfalı SPA deneyimi (Router, Route parametreleri, Auth Guard) ve kurumsal projelerde kullanılan Reactive Forms + Validators doğrulaması.',
    sections: [
      {
        heading: '1. Routing & Functional Auth Guard',
        body: '<p>Giriş yapmamış kullanıcının <code>/dashboard</code> veya <code>/tasks</code> sayfasına girmesini engelleyen 5 satırlık modern Guard:</p>',
        code: {
          title: 'app.routes.ts & guards/auth.guard.ts',
          lang: 'typescript',
          content: `import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const hasToken = !!localStorage.getItem('jwt_token');
  return hasToken ? true : router.createUrlTree(['/login']);
};

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./login.component').then(m => m.LoginComponent) },
  {
    path: 'tasks',
    canActivate: [authGuard],
    loadComponent: () => import('./tasks.component').then(m => m.TasksComponent)
  },
  { path: '', redirectTo: 'tasks', pathMatch: 'full' }
];`
        }
      },
      {
        heading: '2. Reactive Forms & Anlık Doğrulama',
        body: '<p>Kurumsal formlarda <code>FormBuilder</code> + <code>Validators</code> ile hem tip güvenli hem test edilebilir doğrulama yapılır:</p>',
        code: {
          title: 'Reactive Form Örneği (Angular)',
          lang: 'typescript',
          content: `form = this.fb.nonNullable.group({
  title: ['', [Validators.required, Validators.minLength(3)]],
  priority: [2, [Validators.min(1), Validators.max(3)]]
});

onSubmit() {
  if (this.form.invalid) return;
  this.taskService.create(this.form.getRawValue()).subscribe(...);
}`
        }
      }
    ],
    quiz: {
      question: 'Angular’da büyük bir sayfa bileşenini uygulama ilk açıldığında değil, yalnız kullanıcı o URL’ye gittiğinde indirmek (Lazy Loading) için hangi rota özelliği kullanılır?',
      options: ['component', 'loadComponent', 'redirectTo', 'pathMatch'],
      answer: 1,
      explain: 'loadComponent: () => import(...) dinamik import ile bileşeni ayrı bir JS parçasına (chunk) böler ve yalnız o rotaya girildiğinde yükler.'
    }
  },

  /* ===================== FAZ 7: UÇTAN UCA GERÇEK PROJE ===================== */
  {
    id: 'capstone-architecture',
    track: 'capstone',
    trackColor: '#10b981',
    module: '07 · Uçtan Uca Gerçek Proje (TaskFlow Pro)',
    title: 'Büyük Resim: C# + .NET API + MVC + HTML/CSS + TS + Angular Nasıl Birleşir?',
    duration: '10 dk',
    lead: 'Şimdiye kadar öğrendiğin tüm parçaların gerçek bir şirket projesinde nasıl tek bir sistem olarak çalıştığını klasör yapısından veri akışına kadar gör.',
    why: [
      { k: 'Katmanlı Mimari', v: 'SQL Veritabanı ↔ EF Core ↔ ASP.NET Web API (C#) ↔ HTTP/JSON ↔ Angular Service (TS) ↔ HTML/CSS Ekranı.' },
      { k: 'Neden 2 Repo / 2 Klasör?', v: 'Backend (TaskFlow.Api) sunucuda .NET olarak çalışır; Frontend (taskflow-web) Angular build alıp CDN/Nginx’ten sunulur.' },
      { k: 'Sıfırdan Kurulum', v: 'Aşağıdaki 4 komutla kendi bilgisayarında bu mimariyi 2 dakikada sıfırdan ayağa kaldırabilirsin.' }
    ],
    sections: [
      {
        heading: '1. Gerçek Şirket Proje Klasör Yapısı',
        body: '<p>Bir .NET + Angular full-stack çözümünün standart klasör anatomisi:</p>',
        code: {
          title: 'TaskFlowSolution/ — Uçtan Uca Mimari',
          lang: 'text',
          content: `TaskFlowSolution/
├── backend/
│   ├── TaskFlow.Api/               # ASP.NET Core Web API (JSON)
│   │   ├── Controllers/TasksController.cs
│   │   ├── Services/TaskService.cs
│   │   ├── Data/AppDbContext.cs    # EF Core + Migrations
│   │   ├── Models/TaskItem.cs      # C# Entity & DTO
│   │   └── Program.cs              # DI + CORS + Swagger + JWT
│   └── TaskFlow.AdminMvc/          # ASP.NET Core MVC (Razor Admin)
│       ├── Controllers/DashboardController.cs
│       └── Views/Dashboard/Index.cshtml
└── frontend/
    └── taskflow-angular/           # Angular 18+ Standalone SPA
        └── src/app/
            ├── models/task.model.ts
            ├── services/task.service.ts    # HttpClient -> /api/tasks
            ├── guards/auth.guard.ts
            └── features/tasks/
                ├── task-board.component.ts
                ├── task-board.component.html
                └── task-board.component.css`
        }
      },
      {
        heading: '2. Kendi Bilgisayarında Sıfırdan Başlatma Komutları',
        body: '<p>Terminalde sırayla bu komutları çalıştırarak kendi gerçek Full-Stack projeni açabilirsin:</p>',
        code: {
          title: 'Terminal — Backend + Frontend Kurulumu',
          lang: 'bash',
          content: `# 1) ASP.NET Core Web API oluştur & çalıştır (https://localhost:5001/swagger)
dotnet new webapi -n TaskFlow.Api --use-controllers
cd TaskFlow.Api && dotnet run

# 2) Yeni terminalde Angular projesini oluştur & çalıştır (http://localhost:4200)
npx -p @angular/cli ng new taskflow-angular --routing --style=css
cd taskflow-angular && ng serve`
        }
      }
    ],
    quiz: {
      question: 'Angular (http://localhost:4200) uygulamasından ASP.NET Core Web API (https://localhost:5001) adresine istek atarken tarayıcı güvenlik hatası veriyorsa ilk olarak nereye bakmalısın?',
      options: [
        'HTML <title> etiketine',
        'ASP.NET Core Program.cs içindeki CORS politikasına (UseCors)',
        'CSS box-sizing kuralına',
        'C# decimal tipine'
      ],
      answer: 1,
      explain: 'Farklı port veya domain’ler arası tarayıcı istekleri (4200 → 5001) Same-Origin politikasına takılır; backend’de AddCors + UseCors ile izin verilmelidir.'
    }
  },

  {
    id: 'capstone-live',
    track: 'capstone',
    trackColor: '#10b981',
    module: '07 · Uçtan Uca Gerçek Proje (TaskFlow Pro)',
    title: '🚀 Canlı Full-Stack Simülatör: Angular ↔ ASP.NET Web API ↔ EF Core',
    duration: '15 dk',
    lead: 'Teoriyi pratiğe dök! Aşağıdaki gerçek zamanlı Full-Stack simülatörde solda Angular arayüzünü kullan, sağda hangi TypeScript servisinin hangi ASP.NET Core Controller metodunu tetiklediğini ve SQL/EF Core tablosunun nasıl değiştiğini anlık izle!',
    labType: 'capstone-live',
    why: [
      { k: 'Uçtan Uca Canlı Akış', v: 'Butona bastığın an: Angular Component → TaskService (HttpClient) → HTTP JSON → ASP.NET Controller → EF Core DbContext → UI güncellemesi.' },
      { k: 'Gerçek Validasyon', v: '3 karakterden kısa başlık dene: Angular Reactive Form + ASP.NET 400 Bad Request doğrulamasını canlı gör.' },
      { k: 'Tam Hakimiyet', v: 'Bu akışı zihninde oturttuğunda şirketteki herhangi bir Full-Stack görevini (yeni ekran + API + DB) tek başına uçtan uca çıkarabilirsin!' }
    ],
    sections: [
      {
        heading: '1. Ne Yapmalısın?',
        body: '<ol><li>Aşağıdaki <strong>Angular UI (TaskBoardComponent)</strong> panelinden yeni bir görev ekle, öncelik seç ve <em>Görev Ekle</em>’ye bas.</li><li>Sağdaki <strong>Canlı Ağ &amp; Backend İzleyici</strong> panelinde üretilen <code>POST /api/tasks</code> isteğini, ASP.NET <code>201 Created</code> yanıtını ve SQL/EF Core tablo satırını incele.</li><li>Bir görevi <strong>✓ Tamamla</strong> veya <strong>Sil</strong> butonlarıyla değiştir; <code>PUT</code> ve <code>DELETE</code> akışını izle!</li></ol>'
      }
    ],
    quiz: {
      question: 'Kullanıcı Angular’da "Görev Ekle" butonuna bastığında gerçek bir Full-Stack uygulamada doğru çalışma sırası hangisidir?',
      options: [
        'SQL Tablosu → HTML → Angular → ASP.NET Controller',
        'Angular Component → Angular Service (HttpClient) → ASP.NET Controller → EF Core → SQL → JSON Cevap → UI Güncelleme',
        'CSS → Razor View → TypeScript → SQL',
        'Tarayıcı doğrudan SQL Server’a bağlanır'
      ],
      answer: 1,
      explain: 'Tarayıcı asla doğrudan veritabanına bağlanmaz; Angular Service HTTP/JSON ile ASP.NET Core Web API’ye konuşur, API EF Core üzerinden veritabanını güncelleyip sonucu JSON olarak geri döner.'
    }
  }
];

window.FS_COMPARE_ROWS = [
  ['Değişken / Sabit', 'int count = 5; const string Url = "...";', 'let count: number = 5; const url = "...";'],
  ['Model / Kontrat', 'public record TaskDto(int Id, string Title);', 'export interface TaskDto { id: number; title: string; }'],
  ['Opsiyonel / Null', 'string? note = null;', 'note?: string | null;'],
  ['Filtreleme', 'list.Where(x => x.Active).ToList()', 'list.filter(x => x.active)'],
  ['Dönüştürme', 'list.Select(x => x.Title).ToList()', 'list.map(x => x.title)'],
  ['Asenkron İşlem', 'async Task<User> GetAsync()', 'async get(): Promise<User> (veya Observable<User>)'],
  ['Metadata / Nitelik', '[ApiController] / [HttpGet("{id}")]', '@Component({...}) / @Injectable({ providedIn: "root" })'],
  ['Dependency Injection', 'builder.Services.AddScoped<ITaskService, TaskService>();', '@Injectable({ providedIn: "root" }) + inject(TaskService)'],
  ['Null Kontrolü', 'user?.Name ?? "Misafir"', 'user?.name ?? "Misafir"']
];
