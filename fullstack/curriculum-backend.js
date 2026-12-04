/* ==========================================================================
   FULL-STACK AKADEMİ — BÖLÜM 1: BACKEND (C#, ASP.NET WEB API, ASP.NET MVC)
   Tek Gerçek Proje Omurgası: TaskFlow (Görev & Müşteri Takip Sistemi)
   ========================================================================== */

window.FS_BACKEND_LESSONS = [
  /* ===================== FAZ 1: C# ===================== */
  {
    id: 'csharp-basics-oop',
    track: 'csharp',
    trackColor: '#9b4dca',
    module: '01 · C# Temelleri & OOP',
    title: 'C# Dil Temelleri, Tipler, OOP & Modern Record Yapısı',
    duration: '10 dk',
    lead: 'Backend’in omurgası olan C#’ta tip güvenliği, Class / Interface / Dependency Inversion mantığı ve gerçek bir projenin domain modelini (TaskItem) nasıl tasarladığımızı öğren.',
    why: [
      { k: 'Ne İşe Yarar?', v: 'Sunucu tarafındaki iş kurallarını, veri modellerini ve servis mantığını yüksek performanslı ve derleme anında tip güvenli şekilde yazar.' },
      { k: 'Şirkette Nerede?', v: 'Entity sınıfları, DTO’lar, Business Service katmanları, kurumsal API’ler ve arka plan işleri tamamen C# ile yazılır.' },
      { k: 'Projemizdeki Rolü', v: 'TaskFlow uygulamamızın çekirdek veri modeli (TaskItem) ve servis sözleşmesi (ITaskService) burada doğar.' }
    ],
    sections: [
      {
        heading: '1. C# Değer Tipleri, Referans Tipleri & Null Güvenliği',
        body: '<p>C# güçlü tipli (strongly-typed) bir dildir. Değişkenin türü derleme aşamasında kontrol edilir; böylece hatalar canlıya çıkmadan yakalanır.</p>',
        table: [
          ['Kavram', 'C# Örneği', 'Ne İşe Yarar?'],
          ['Value Type (Stack)', 'int, decimal, bool, DateTime, enum', 'Küçük, kopyalanarak taşınan değerler (para için her zaman decimal kullan!)'],
          ['Reference Type (Heap)', 'class, string, List<T>, record', 'Bellek adresiyle taşınan nesneler ve koleksiyonlar'],
          ['Nullable (?)', 'string? description = null;', 'Değerin boş olabileceğini açıkça bildirir; NullReferenceException’ı önler'],
          ['record (Modern C#)', 'public record CreateTaskDto(string Title, int Priority);', 'Değişmez (immutable) DTO ve API cevap modelleri için tek satır çözüm']
        ]
      },
      {
        heading: '2. OOP’nin 4 Temeli + Interface Neden Bu Kadar Önemli?',
        body: '<ul><li><strong>Encapsulation (Kapsülleme):</strong> Alanları <code>private</code> tutup kontrollü <code>get; private set;</code> property veya metotlarla değiştirerek bozuk veri oluşmasını engellersin.</li><li><strong>Inheritance (Kalıtım):</strong> Ortak özellikleri (ör. <code>BaseEntity</code> → <code>Id, CreatedAt</code>) alt sınıflara aktarırsın.</li><li><strong>Interface (Sözleşme):</strong> "Nasıl yapıldığını değil, <em>ne yapılacağını</em>" tanımlar. Yarın SQL Server yerine PostgreSQL’e veya test için Sahte (Mock) servise geçmek istediğinde yalnız tek satır değiştirirsin!</li></ul>',
        code: {
          title: 'Models/TaskItem.cs & Services/ITaskService.cs',
          lang: 'csharp',
          content: `namespace TaskFlow.Core;

public enum TaskStatus { Todo, InProgress, Done }

// 1) Domain Entity (Kapsüllenmiş iş kurallarıyla)
public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; private set; }
    public TaskStatus Status { get; private set; } = TaskStatus.Todo;
    public int Priority { get; private set; } // 1 (Düşük) - 3 (Acil)
    public DateTime CreatedAt { get; init; } = DateTime.UtcNow;

    public TaskItem(string title, int priority = 2)
    {
        if (string.IsNullOrWhiteSpace(title))
            throw new ArgumentException("Görev başlığı boş olamaz.");
        Title = title.Trim();
        Priority = Math.Clamp(priority, 1, 3);
    }

    public void MarkAsDone() => Status = TaskStatus.Done;
}

// 2) DTO (API'den dışarı açılacak güvenli veri kontratı)
public record CreateTaskDto(string Title, int Priority = 2);

// 3) Servis Sözleşmesi (Dependency Injection için temel!)
public interface ITaskService
{
    Task<List<TaskItem>> GetAllAsync();
    Task<TaskItem> CreateAsync(CreateTaskDto dto);
    Task<bool> CompleteAsync(int id);
}`
        },
        callout: {
          type: 'tip',
          text: '<strong>Kurumsal Kural:</strong> Veritabanı Entity’sini doğrudan API’den döndürmek yerine <code>record</code> tabanlı <strong>DTO</strong> kullanmak hem güvenliği (gizli alan sızmasını) hem sürüm yönetimini korur.'
        }
      }
    ],
    quiz: {
      question: 'C#’ta finansal tutarlar (fiyat, bakiye, KDV) saklanırken yuvarlama hatası yaşamamak için hangi tip kullanılmalıdır?',
      options: ['float', 'double', 'decimal', 'int'],
      answer: 2,
      explain: 'float ve double ikilik (binary) kayan nokta olduğu için 0.1 + 0.2 = 0.30000000000000004 hatası üretir; decimal onluk tabanda kesin hassasiyet sağlar.'
    }
  },

  {
    id: 'csharp-linq-async',
    track: 'csharp',
    trackColor: '#9b4dca',
    module: '01 · C# Temelleri & OOP',
    title: 'Koleksiyonlar, LINQ & Async / Await',
    duration: '10 dk',
    lead: 'Gerçek C# kodunun %70’i veriyi LINQ ile sorgulamak ve veritabanı/HTTP çağrılarını async/await ile bloklamadan yönetmektir. Aşağıdaki canlı laboratuvarda LINQ zincirini anında dene!',
    labType: 'linq',
    why: [
      { k: 'LINQ Ne İşe Yarar?', v: 'Döngü (for/foreach) yazmadan listeleri veya SQL tablolarını okunabilir tek bir zincirle filtreler, sıralar ve dönüştürür.' },
      { k: 'Async/Await Neden Şart?', v: 'Web sunucusunda veritabanı cevabı beklenirken iş parçacığını (thread) serbest bırakır; sunucu aynı anda binlerce isteği karşılar.' },
      { k: 'TypeScript Benzeri', v: 'C#’taki .Where() → TS’de .filter(), .Select() → .map(), Task<T> → Promise<T> karşılığıdır!' }
    ],
    sections: [
      {
        heading: '1. En Çok Kullanılan LINQ Metotları',
        body: '<p>LINQ hem bellek içi <code>List&lt;T&gt;</code> koleksiyonlarında hem de Entity Framework Core üzerinden doğrudan <strong>SQL sorgusuna çevrilerek</strong> çalışır:</p>',
        table: [
          ['LINQ Metodu', 'Açıklama', 'Örnek'],
          ['.Where(...)', 'Koşula uyanları filtreler', 'tasks.Where(t => t.Priority == 3)'],
          ['.Select(...)', 'Veriyi başka tipe / DTO’ya dönüştürür', 'tasks.Select(t => new { t.Id, t.Title })'],
          ['.OrderByDescending(...)', 'Büyükten küçüğe sıralar', 'tasks.OrderByDescending(t => t.CreatedAt)'],
          ['.FirstOrDefault(...)', 'İlk eşleşeni döner, yoksa null', 'tasks.FirstOrDefault(t => t.Id == 5)'],
          ['.Any(...) / .Count(...)', 'Varlık kontrolü veya sayı', 'tasks.Any(t => t.Status == TaskStatus.Done)']
        ]
      },
      {
        heading: '2. Async / Await Altın Kuralları',
        body: '<ul><li>G/Ç (veritabanı, dosya, dış API) yapan her metot <code>async Task&lt;T&gt;</code> dönmeli ve <code>await</code> ile beklenmelidir.</li><li><strong>Asla <code>.Result</code> veya <code>.Wait()</code> kullanma!</strong> Thread havuzunu kilitleyerek (deadlock) sunucuyu çökertir.</li><li>İstek iptal edildiğinde boşuna SQL çalıştırmamak için metotlara <code>CancellationToken ct</code> parametresi geçir.</li></ul>',
        code: {
          title: 'Async LINQ & EF Core Kullanımı',
          lang: 'csharp',
          content: `public async Task<List<TaskSummaryDto>> GetUrgentTasksAsync(CancellationToken ct)
{
    return await _db.Tasks
        .AsNoTracking()                          // Sadece okuma: daha hızlı!
        .Where(t => t.Status != TaskStatus.Done && t.Priority >= 2)
        .OrderByDescending(t => t.Priority)
        .Select(t => new TaskSummaryDto(t.Id, t.Title, t.Status.ToString()))
        .ToListAsync(ct);                        // SQL burada gerçekten çalışır!
}`
        }
      }
    ],
    quiz: {
      question: 'ASP.NET Core içinde bir async metodu .Result veya .Wait() ile senkron beklemek neden tehlikelidir?',
      options: [
        'Sadece kodu uzatır, başka zararı yoktur',
        'Thread havuzunu bloklar (thread starvation) ve deadlock riski oluşturur',
        'JSON formatını bozar',
        'LINQ sorgularını devre dışı bırakır'
      ],
      answer: 1,
      explain: 'Senkron bekleme (.Result/.Wait) çalışan thread’i boşa kilitler; yoğun trafikte sunucunun yeni isteklere yanıt verememesine (thread pool starvation) yol açar.'
    }
  },

  /* ===================== FAZ 2: ASP.NET CORE WEB API ===================== */
  {
    id: 'aspnet-webapi-rest',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: 'REST Mimarisi, Controller, Routing & HTTP Durum Kodları',
    duration: '12 dk',
    lead: 'Angular, mobil uygulama (iOS/Android) veya başka sistemlerin konuşacağı JSON servislerini ASP.NET Core Web API ile nasıl yazarız? Aşağıdaki canlı API & Swagger laboratuvarında gerçek CRUD istekleri at!',
    labType: 'webapi',
    why: [
      { k: 'Web API Ne İşe Yarar?', v: 'HTML sayfası değil, ham JSON verisi üretir. Aynı API’ye hem Angular web siten hem Android/iOS uygulaman bağlanabilir.' },
      { k: 'REST Mantığı', v: 'URL kaynağı temsil eder (/api/tasks), HTTP metodu (GET/POST/PUT/DELETE) yapılacak işlemi söyler.' },
      { k: 'Projemizdeki Rolü', v: 'TaskFlow’un tüm görev ekleme, listeleme, güncelleme ve silme uç noktalarını (endpoints) sunar.' }
    ],
    sections: [
      {
        heading: '1. HTTP Metotları & Doğru Status Kodları',
        body: '<p>İyi bir backend geliştirici her zaman doğru HTTP durum kodunu döndürür:</p>',
        table: [
          ['Metot', 'URL Örneği', 'Amaç', 'Başarılı Status Code'],
          ['GET', 'GET /api/tasks', 'Tüm görevleri listele', '200 OK'],
          ['GET', 'GET /api/tasks/5', 'Tek görev getir', '200 OK (yoksa 404 Not Found)'],
          ['POST', 'POST /api/tasks', 'Yeni görev oluştur', '201 Created (+ Location header)'],
          ['PUT / PATCH', 'PUT /api/tasks/5', 'Görevi güncelle / tamamla', '200 OK veya 204 No Content'],
          ['DELETE', 'DELETE /api/tasks/5', 'Görevi sil', '204 No Content (yoksa 404)']
        ]
      },
      {
        heading: '2. Gerçek ASP.NET Core Controller Kodu',
        body: '<p><code>[ApiController]</code> niteliği otomatik model doğrulaması (Validation hatasında otomatik <code>400 Bad Request</code>) ve JSON binding sağlar:</p>',
        code: {
          title: 'Controllers/TasksController.cs',
          lang: 'csharp',
          content: `using Microsoft.AspNetCore.Mvc;
using TaskFlow.Core;

[ApiController]
[Route("api/[controller]")] // => /api/tasks
public class TasksController : ControllerBase
{
    private readonly ITaskService _service;

    // Dependency Injection: ASP.NET servisi otomatik enjekte eder
    public TasksController(ITaskService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<List<TaskItem>>> GetAll()
        => Ok(await _service.GetAllAsync());

    [HttpPost]
    public async Task<ActionResult<TaskItem>> Create([FromBody] CreateTaskDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
            return BadRequest(new { error = "Başlık zorunludur." });

        var created = await _service.CreateAsync(dto);
        return CreatedAtAction(nameof(GetAll), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}/complete")]
    public async Task<IActionResult> Complete(int id)
    {
        var updated = await _service.CompleteAsync(id);
        return updated ? NoContent() : NotFound();
    }
}`
        }
      }
    ],
    quiz: {
      question: 'Yeni bir kayıt POST /api/tasks ile başarıyla oluşturulduğunda REST standartlarına göre en doğru HTTP durum kodu hangisidir?',
      options: ['200 OK', '201 Created', '301 Moved Permanently', '400 Bad Request'],
      answer: 1,
      explain: 'POST ile yeni bir kaynak oluşturulduğunda 201 Created (ASP.NET’te CreatedAtAction) dönmek REST en iyi pratiğidir.'
    }
  },

  {
    id: 'aspnet-efcore-crud',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: 'Entity Framework Core: DbContext, Migration & Veritabanı',
    duration: '10 dk',
    lead: 'C# sınıflarını SQL tablolarına bağlayan ORM katmanı: AppDbContext, Code-First Migration komutları ve temiz Repository/Service katmanı.',
    why: [
      { k: 'EF Core Ne İşe Yarar?', v: 'Ham SQL string’leri yazmadan C# nesneleriyle SQL Server / PostgreSQL üzerinde güvenli, parametreli sorgular çalıştırır.' },
      { k: 'Migration Nedir?', v: 'C# modellerindeki değişiklikleri versiyonlu SQL şema güncellemelerine (git geçmişi gibi) dönüştürür.' },
      { k: 'SQL Injection Koruması', v: 'EF Core LINQ sorgularını otomatik parametreli SQL’e çevirdiği için SQL Injection saldırılarına karşı doğal koruma sunar.' }
    ],
    sections: [
      {
        heading: '1. AppDbContext & Servis Implementasyonu',
        body: '<p><code>DbContext</code>, uygulaman ile veritabanı arasındaki oturum köprüsüdür. Değişiklikleri bellekte izler ve <code>SaveChangesAsync()</code> çağırdığında tek bir transaction ile SQL’e yazar:</p>',
        code: {
          title: 'Data/AppDbContext.cs & Services/TaskService.cs',
          lang: 'csharp',
          content: `using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<TaskItem> Tasks => Set<TaskItem>();
}

public class TaskService : ITaskService
{
    private readonly AppDbContext _db;
    public TaskService(AppDbContext db) => _db = db;

    public Task<List<TaskItem>> GetAllAsync()
        => _db.Tasks.AsNoTracking().OrderByDescending(t => t.Id).ToListAsync();

    public async Task<TaskItem> CreateAsync(CreateTaskDto dto)
    {
        var entity = new TaskItem(dto.Title, dto.Priority);
        _db.Tasks.Add(entity);
        await _db.SaveChangesAsync(); // INSERT INTO Tasks ...
        return entity;
    }

    public async Task<bool> CompleteAsync(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null) return false;
        task.MarkAsDone();
        await _db.SaveChangesAsync(); // UPDATE Tasks SET Status = 2 ...
        return true;
    }
}`
        }
      },
      {
        heading: '2. Code-First Migration Terminal Komutları',
        body: '<p>Projeyi gerçek SQL veritabanına bağlamak için kullanılan 2 temel CLI komutu:</p>',
        code: {
          title: 'Terminal — .NET EF CLI',
          lang: 'bash',
          content: `# 1) Yeni bir tablo/kolon değişikliğini migration dosyasına dönüştür
dotnet ef migrations add InitialTaskFlow

# 2) Bekleyen tüm migration'ları veritabanına uygula
dotnet ef database update`
        }
      }
    ],
    quiz: {
      question: 'EF Core’da sadece okuma (listeleme) yaparken gereksiz değişiklik izleme maliyetini kaldırıp sorguyu hızlandıran metot hangisidir?',
      options: ['.SaveChangesAsync()', '.AsNoTracking()', '.IncludeAll()', '.TrackOnly()'],
      answer: 1,
      explain: 'AsNoTracking() EF Core Change Tracker’ı devre dışı bırakır; salt-okunur GET endpoint’lerinde bellek ve CPU tasarrufu sağlar.'
    }
  },

  {
    id: 'aspnet-middleware-di-jwt',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: 'Program.cs, Dependency Injection, Middleware, CORS & JWT',
    duration: '10 dk',
    lead: 'ASP.NET Core’un kalbi Program.cs: İsteğin hangi boru hattından (Middleware) geçtiği, Angular’ın API’ye bağlanması için CORS ayarı ve JWT kimlik doğrulama.',
    why: [
      { k: 'Dependency Injection (DI)', v: 'Sınıfların birbirini new() ile üretmesini engeller; yaşam döngüsünü (Scoped/Singleton/Transient) framework yönetir.' },
      { k: 'CORS Neden Kritik?', v: 'Angular localhost:4200’den ASP.NET localhost:5000’e istek atarken tarayıcı CORS izni ister; bunu Program.cs’te açmazsan istek engellenir!' },
      { k: 'JWT Auth', v: 'Kullanıcı giriş yapınca sunucu imzalı bir token verir; Angular sonraki her istekte Authorization: Bearer <token> gönderir.' }
    ],
    sections: [
      {
        heading: '1. DI Yaşam Döngüleri (Mülakatların Vazgeçilmez Sorusu!)',
        body: '<p><code>builder.Services</code> içine bir servis kaydederken seçtiğin 3 yaşam süresi:</p>',
        table: [
          ['Ömür (Lifetime)', 'Ne Zaman Yeni Nesne Üretilir?', 'Örnek Kullanım'],
          ['AddTransient', 'Her enjekte edildiğinde yepyeni bir nesne', 'Hafif, durumsuz (stateless) yardımcı sınıflar'],
          ['AddScoped', 'Her HTTP isteği başına 1 nesne (istek bitince dispose edilir)', 'DbContext, TaskService, Repository (En yaygın!)'],
          ['AddSingleton', 'Uygulama boyunca tek 1 nesne', 'MemoryCache, Configuration, Logger']
        ]
      },
      {
        heading: '2. Tam Çalışan Program.cs (Swagger + EF Core + CORS + DI)',
        body: '<p>Middleware sırası önemlidir: önce ExceptionHandler → HTTPS → <strong>CORS</strong> → Authentication → Authorization → MapControllers:</p>',
        code: {
          title: 'Program.cs (.NET 8)',
          lang: 'csharp',
          content: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Veritabanı + Scoped Servis Kaydı
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
builder.Services.AddScoped<ITaskService, TaskService>();

// Angular (localhost:4200) için CORS izni!
builder.Services.AddCors(opt => opt.AddPolicy("AngularDev", p =>
    p.WithOrigins("http://localhost:4200")
     .AllowAnyHeader()
     .AllowAnyMethod()));

var app = builder.Build();

if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }
app.UseHttpsRedirection();
app.UseCors("AngularDev");   // <-- MapControllers'tan ÖNCE olmalı!
app.UseAuthentication();     // Kimlik doğrula (JWT)
app.UseAuthorization();      // Yetki kontrol et ([Authorize])
app.MapControllers();
app.Run();`
        }
      }
    ],
    quiz: {
      question: 'Entity Framework Core DbContext nesnesi ASP.NET Core DI konteynerine hangi yaşam döngüsüyle kaydedilmelidir?',
      options: ['AddSingleton', 'AddScoped', 'static class', 'Her metotta manual new()'],
      answer: 1,
      explain: 'DbContext thread-safe değildir ve bir HTTP isteği boyunca tek birim iş (Unit of Work) yönetir; bu nedenle mutlaka Scoped ömürle kaydedilir.'
    }
  },

  /* ===================== FAZ 3: ASP.NET CORE MVC ===================== */
  {
    id: 'aspnet-mvc-razor',
    track: 'mvc',
    trackColor: '#818cf8',
    module: '03 · ASP.NET Core MVC',
    title: 'MVC Mimarisi, Razor Views & Tag Helpers',
    duration: '10 dk',
    lead: 'Model – View – Controller üçgeni nasıl çalışır? Sunucu tarafında (SSR) HTML üreten Razor (.cshtml) sayfalarını ve form güvenliğini canlı Razor simülatöründe gör!',
    labType: 'mvc-razor',
    why: [
      { k: 'MVC Ne İşe Yarar?', v: 'Veri (Model), iş akışı (Controller) ve arayüzü (View) birbirinden ayırarak sunucuda hazır HTML sayfaları üretir.' },
      { k: 'Web API’den Farkı', v: 'Web API JSON döner (Angular çizer); MVC ise Razor motoruyla sunucuda doğrudan HTML üretip tarayıcıya yollar.' },
      { k: 'Nerede Kullanılır?', v: 'SEO kritik kurumsal web siteleri, iç yönetim panelleri (Admin Panel), raporlama ve hızlı form ekranları.' }
    ],
    sections: [
      {
        heading: '1. MVC İstek Yaşam Döngüsü (Request → HTML)',
        body: '<ol><li>Tarayıcı <code>GET /Tasks/Index</code> isteğini yollar.</li><li><strong>Controller</strong> (<code>TasksController</code>) servisi çağırır, veriyi (<strong>Model</strong>) alır.</li><li>Controller <code>return View(tasks);</code> der.</li><li><strong>Razor View</strong> (<code>Views/Tasks/Index.cshtml</code>) C# <code>@foreach</code> ile HTML üretir ve tarayıcıya döner.</li></ol>',
        code: {
          title: 'Controllers/TasksMvcController.cs & Views/Tasks/Index.cshtml',
          lang: 'csharp',
          content: `// --- Controller ---
public class TasksController : Controller
{
    private readonly ITaskService _service;
    public TasksController(ITaskService service) => _service = service;

    public async Task<IActionResult> Index()
    {
        var list = await _service.GetAllAsync();
        return View(list); // Views/Tasks/Index.cshtml'e Model gönderir
    }

    [HttpPost]
    [ValidateAntiForgeryToken] // CSRF saldırılarına karşı zorunlu koruma!
    public async Task<IActionResult> Create(CreateTaskDto dto)
    {
        if (!ModelState.IsValid) return View(dto);
        await _service.CreateAsync(dto);
        return RedirectToAction(nameof(Index)); // PRG Pattern!
    }
}

// --- Razor View (Views/Tasks/Index.cshtml) ---
@model List<TaskItem>
<h1>Görev Listesi (@Model.Count)</h1>
@foreach (var item in Model)
{
    <div class="task-row">
        <strong>@item.Title</strong>
        <span>@item.Status</span>
    </div>
}`
        },
        callout: {
          type: 'tip',
          text: '<strong>PRG Pattern (Post-Redirect-Get):</strong> MVC’de <code>[HttpPost]</code> sonrası doğrudan <code>View()</code> dönmek yerine <code>RedirectToAction()</code> dönülür; böylece kullanıcı F5’e basınca aynı form ikinci kez kaydedilmez.'
        }
      }
    ],
    quiz: {
      question: 'ASP.NET Core MVC’de bir HTML formundan gelen POST isteğini CSRF (Siteler Arası İstek Sahteciliği) saldırısına karşı hangi nitelik korur?',
      options: ['[AllowAnonymous]', '[ValidateAntiForgeryToken]', '[HttpGet]', '[FromQuery]'],
      answer: 1,
      explain: '[ValidateAntiForgeryToken] form içine yerleştirilen gizli doğrulama token’ını sunucuda kontrol ederek başka sitelerden yapılan sahte form gönderimlerini engeller.'
    }
  },

  {
    id: 'aspnet-mvc-vs-api',
    track: 'mvc',
    trackColor: '#818cf8',
    module: '03 · ASP.NET Core MVC',
    title: 'ASP.NET MVC vs Web API + Angular: Ne Zaman Hangisi?',
    duration: '6 dk',
    lead: 'Şirkette yeni bir proje başlarken "MVC mi açalım yoksa Web API + Angular SPA mı?" sorusuna mühendislik açısından net yanıt.',
    why: [
      { k: 'Mimari Karar', v: 'İki teknoloji birbirinin düşmanı değil; proje ihtiyacına göre seçilen farklı mimari yaklaşımlardır.' },
      { k: 'Aynı .NET Çekirdeği', v: 'Her ikisi de aynı ASP.NET Core, DI, EF Core ve C# katmanını paylaşır — hatta aynı projede birlikte çalışabilir!' },
      { k: 'Full-Stack Perspektif', v: 'İkisini de bildiğinde şirkette hem legacy/kurumsal MVC projelerini hem modern Angular + Web API projelerini yönetebilirsin.' }
    ],
    sections: [
      {
        heading: '1. Karşılaştırma Tablosu',
        body: '<p>Gerçek projelerde karar verirken bakılan 5 temel kriter:</p>',
        table: [
          ['Özellik', 'ASP.NET Core MVC (Razor)', 'ASP.NET Web API + Angular (SPA)'],
          ['Çıktı Formatı', 'Sunucuda üretilmiş HTML (SSR)', 'JSON veri + Tarayıcıda çizilen UI'],
          ['Sayfa Geçişi', 'Her tıklamada sunucudan yeni sayfa', 'Anlık, sayfa yenilenmeden (Client Routing)'],
          ['Mobil Uygulama Desteği', 'Yok (ayrı API gerekir)', 'Aynı Web API’ye Android / iOS doğrudan bağlanır'],
          ['SEO & İlk Açılış', 'Doğal olarak mükemmel', 'Angular SSR ile güçlü'],
          ['İdeal Kullanım', 'Hızlı kurumsal paneller, içerik siteleri', 'Zengin etkileşimli web uygulamaları, çoklu platformlar']
        ]
      }
    ],
    quiz: {
      question: 'Hem web arayüzü hem de ileride iOS/Android mobil uygulaması geliştirmeyi planladığın bir kurumsal ürün için hangi backend yaklaşımı daha uygundur?',
      options: [
        'Sadece Razor MVC View’ları döndürmek',
        'JSON dönen ASP.NET Core Web API (+ frontend için Angular)',
        'Sadece statik HTML dosyaları',
        'Veritabanını doğrudan mobil uygulamaya açmak'
      ],
      answer: 1,
      explain: 'ASP.NET Core Web API platformdan bağımsız JSON döndüğü için Angular, Android (Kotlin) ve iOS (Swift) istemcilerinin tamamı aynı backend’i kullanabilir.'
    }
  }
];
