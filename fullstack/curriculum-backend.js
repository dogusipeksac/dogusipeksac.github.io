/* ==========================================================================
   FULL-STACK AKADEMİ — BÖLÜM 1: BACKEND (10 DERİN DERS)
   Modül 1: C# (4 Ders) · Modül 2: ASP.NET Web API (4 Ders) · Modül 3: MVC (2 Ders)
   ========================================================================== */

window.FS_BACKEND_LESSONS = [
  /* ===================== MODÜL 1: C# (4 DERS) ===================== */
  {
    id: 'csharp-basics-memory',
    track: 'csharp',
    trackColor: '#9b4dca',
    module: '01 · C# Temelleri & OOP',
    title: '01. C# Temelleri: Tipler, Stack vs Heap, String & Null Güvenliği',
    duration: '12 dk',
    lead: 'Bir C# programının bellekte nasıl çalıştığını, neden doğru veri tipini seçmenin kritik olduğunu, döngü/karar yapılarını ve NullReferenceException hatalarını kökünden bitirmeyi öğren.',
    why: [
      { k: 'C# Ne İşe Yarar?', v: 'Sunucu tarafındaki tüm iş kurallarını, hesaplamaları, veri doğrulamalarını ve veritabanı işlemlerini yüksek hızda ve tip güvenli çalıştırır.' },
      { k: 'Derleme Anı Güvenliği', v: 'Sayı bekleyen yere yanlışlıkla metin verirsen uygulama daha çalışmadan (build anında) seni uyarır.' },
      { k: 'Projemizdeki Rolü', v: 'TaskFlow uygulamamızın tüm veri tipleri, tarihleri, öncelik kuralları ve güvenli string işlemleri bu temele dayanır.' }
    ],
    sections: [
      {
        heading: '1. Stack vs Heap (Değer Tipi vs Referans Tipi)',
        body: '<p>C#’ta her değişken iki bellek alanından birinde tutulur. Bunu anlamak "neden kopyaladığımda diğeri de değişti?" sorusunu sonsuza dek çözer:</p>',
        diagram: [
          { title: 'Stack (Değer Tipleri)', desc: 'int, decimal, bool, DateTime, struct — Hızlıdır, kopyalanınca bağımsız kopya oluşur.' },
          { title: 'Heap (Referans Tipleri)', desc: 'class, string, List<T>, array — Stack’te sadece bellek adresi durur; iki değişken aynı nesneyi gösterebilir.' },
          { title: 'Garbage Collector (GC)', desc: 'Artık referansı kalmayan Heap nesnelerini otomatik temizler.' }
        ],
        table: [
          ['Tip', 'Örnek', 'Ne Zaman Kullanılır?'],
          ['int / long', 'int id = 42;', 'Sayaç, kimlik (Id), adet'],
          ['decimal', 'decimal price = 199.90m;', 'Para, KDV, bakiye (ASLA float/double kullanma!)'],
          ['bool', 'bool isDone = false;', 'Evet/Hayır bayrakları'],
          ['DateTime / DateOnly', 'DateTime.UtcNow', 'Veritabanında tarihleri her zaman UTC sakla'],
          ['string?', 'string? note = null;', 'Boş (null) gelebilecek metin alanları (Nullable Reference Type)']
        ]
      },
      {
        heading: '2. Akış Kontrolü, Pattern Matching & Güvenli Null Operatörleri',
        body: '<p>Modern C# (8–12) ile uzun <code>if / else if</code> blokları yerine okunabilir <code>switch expression</code> ve null operatörleri (<code>?.</code>, <code>??</code>) kullanılır:</p>',
        code: {
          title: 'PriorityHelper.cs — Modern C# Sözdizimi',
          lang: 'csharp',
          content: `public static class PriorityHelper
{
    // 1) Switch Expression (Modern, kısa ve tüm durumları zorlar)
    public static string GetBadge(int priority) => priority switch
    {
        3 => "🔥 Acil",
        2 => "⚡ Orta",
        1 => "🟢 Düşük",
        _ => "❓ Bilinmiyor"
    };

    // 2) Null-Conditional (?.) ve Null-Coalescing (??)
    public static string SafeTrim(string? rawInput)
    {
        // rawInput null ise çökmez, "Adsız Görev" döner
        string cleaned = rawInput?.Trim() ?? string.Empty;
        return cleaned.Length > 0 ? cleaned : "Adsız Görev";
    }
}`
        },
        lineNotes: [
          '<strong>priority switch { ... }</strong>: Klasik <code>switch/case/break</code> yerine tek ifadede değer döndürür.',
          '<strong>_ => ...</strong>: "Default" (diğer tüm durumlar) demektir.',
          '<strong>rawInput?.Trim()</strong>: <code>rawInput</code> null ise <code>Trim()</code> çağırmaz, direkt <code>null</code> döner (çökme yok!).',
          '<strong>?? string.Empty</strong>: Sol taraf null ise sağdaki yedek değeri kullanır.'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: Döngüde string + birleştirme & double ile para',
          badText: 'String değişmezdir (immutable). Döngüde + yapmak her adımda yeni kopya üretir; double ise kuruş hatası yapar.',
          badCode: `double total = 0.1 + 0.2; // 0.30000000000000004!
string log = "";
for (int i = 0; i < 5000; i++) log += i; // Çok yavaş!`,
          goodTitle: '✅ Doğru: decimal & StringBuilder',
          goodText: 'Para için decimal, büyük metin birleştirmeleri için StringBuilder kullan.',
          goodCode: `decimal total = 0.1m + 0.2m; // Kesin 0.3m
var sb = new StringBuilder();
for (int i = 0; i < 5000; i++) sb.Append(i);`
        }
      }
    ],
    quiz: {
      question: 'C#’ta bir kullanıcının notu null gelebiliyorsa, uygulama çökmeden büyük harfe çevirip null ise "YOK" döndüren en temiz ifade hangisidir?',
      options: [
        'note.ToUpper() || "YOK"',
        'note?.ToUpper() ?? "YOK"',
        'note.ToUpper().Default("YOK")',
        'if (note) note.ToUpper()'
      ],
      answer: 1,
      explain: 'note?.ToUpper() null ise çökmeden null döner; ?? "YOK" operatörü ise null durumunda "YOK" değerini verir.'
    }
  },

  {
    id: 'csharp-oop-solid',
    track: 'csharp',
    trackColor: '#9b4dca',
    module: '01 · C# Temelleri & OOP',
    title: '02. OOP Derinlemesine: Class, Interface, Record & SOLID',
    duration: '12 dk',
    lead: 'Gerçek şirket kodlarında neden her şeyin bir Interface’i var? Encapsulation, Inheritance, Polymorphism, Abstract Class vs Interface ve record DTO tasarımını anla.',
    why: [
      { k: 'Neden Interface?', v: 'Bir sınıfın başka bir sınıfa sıkı sıkıya bağlanmasını (tight coupling) kırar. ASP.NET Core Dependency Injection tamamen Interface üzerine kuruludur.' },
      { k: 'Encapsulation', v: 'Verinin bozulmasını (ör. başlığı boş görev veya negatif fiyat) sınıfın kendi içinde yasaklar.' },
      { k: 'Record DTO', v: 'API’den gelen/giden veriyi taşırken veritabanı tablosunu dış dünyadan izole eder.' }
    ],
    sections: [
      {
        heading: '1. Class vs Abstract Class vs Interface vs Record',
        body: '<p>Mülakatlarda ve gerçek projede hangi yapıyı ne zaman seçeceğini netleştir:</p>',
        table: [
          ['Yapı', 'Özellik', 'Ne Zaman Seçilir?'],
          ['class', 'Durum (state) + davranış (method), tek kalıtım', 'Entity (TaskItem), Servis (TaskService), Controller'],
          ['interface', 'Sadece sözleşme (ne yapılacağını tanımlar), çoklu implementasyon', 'ITaskService, IEmailSender — Bağımlılıkları gevşetmek için!'],
          ['abstract class', 'Ortak taban kod + alt sınıfa zorunlu metot (override)', 'BaseEntity (Id, CreatedAt), ortak şablon sınıfları'],
          ['record', 'Değere göre eşitlik, kısa ve immutable (init)', 'CreateTaskDto, TaskResponseDto — API veri taşıma nesneleri']
        ]
      },
      {
        heading: '2. TaskFlow Çekirdek Modeli & Servis Sözleşmesi',
        body: '<p>Aşağıdaki kod, projemizin tüm katmanlarının kullanacağı gerçek domain modelidir:</p>',
        code: {
          title: 'Core/TaskItem.cs & Core/ITaskService.cs',
          lang: 'csharp',
          content: `namespace TaskFlow.Core;

public enum TaskStatus { Todo, InProgress, Done }

public abstract class BaseEntity
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; init; } = DateTime.UtcNow;
}

public class TaskItem : BaseEntity
{
    public string Title { get; private set; }
    public TaskStatus Status { get; private set; } = TaskStatus.Todo;
    public int Priority { get; private set; } // 1..3

    // EF Core'un nesne üretmesi için parametresiz private/protected constructor
    protected TaskItem() { Title = string.Empty; }

    public TaskItem(string title, int priority = 2)
    {
        UpdateTitle(title);
        Priority = Math.Clamp(priority, 1, 3);
    }

    public void UpdateTitle(string newTitle)
    {
        if (string.IsNullOrWhiteSpace(newTitle) || newTitle.Trim().Length < 3)
            throw new ArgumentException("Başlık en az 3 karakter olmalıdır.");
        Title = newTitle.Trim();
    }

    public void MarkAsDone() => Status = TaskStatus.Done;
}

public record CreateTaskDto(string Title, int Priority = 2);
public record TaskResponseDto(int Id, string Title, int Priority, string Status, DateTime CreatedAt);

public interface ITaskService
{
    Task<List<TaskResponseDto>> GetAllAsync(CancellationToken ct = default);
    Task<TaskResponseDto> CreateAsync(CreateTaskDto dto, CancellationToken ct = default);
    Task<bool> CompleteAsync(int id, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}`
        },
        lineNotes: [
          '<strong>public string Title { get; private set; }</strong>: Dışarıdan <code>task.Title = ""</code> yazılamaz; sadece doğrulamalı <code>UpdateTitle()</code> ile değişir (Encapsulation).',
          '<strong>BaseEntity</strong>: Tüm tablolarda ortak olan <code>Id</code> ve <code>CreatedAt</code> alanlarını tek merkezde toplar (Inheritance).',
          '<strong>CreateTaskDto / TaskResponseDto</strong>: API’ye dışarıdan <code>Id</code> veya <code>CreatedAt</code> enjekte edilmesini (Over-Posting açığını) engeller.',
          '<strong>ITaskService</strong>: Controller yalnız bu arayüzü tanır; arka planda SQL mi, InMemory mi çalıştığını bilmesine gerek yoktur (Dependency Inversion).'
        ]
      }
    ],
    quiz: {
      question: 'TaskItem sınıfında Title özelliğini { get; private set; } yapıp değişikliği yalnız UpdateTitle() metoduna bağlamanın OOP adı nedir?',
      options: ['Polymorphism', 'Encapsulation (Kapsülleme)', 'Boxing', 'Reflection'],
      answer: 1,
      explain: 'Encapsulation veriyi doğrudan dış müdahaleden koruyarak yalnızca kontrollü metotlarla geçerli durumda kalmasını sağlar.'
    }
  },

  {
    id: 'csharp-linq-collections',
    track: 'csharp',
    trackColor: '#9b4dca',
    module: '01 · C# Temelleri & OOP',
    title: '03. Koleksiyonlar, Generics, Lambda & LINQ Laboratuvarı',
    duration: '12 dk',
    lead: 'List, Dictionary, HashSet farkı nedir? Lambda (t => ...) nasıl okunur? LINQ ile verileri filtreleme, gruplama ve dönüştürmeyi aşağıdaki canlı laboratuvarda dene!',
    labType: 'linq',
    why: [
      { k: 'Doğru Koleksiyon', v: 'List sıralıdır; Dictionary anahtarla O(1) hızda bulur; HashSet tekrar eden elemanları otomatik engeller.' },
      { k: 'LINQ Gücü', v: 'Tek bir C# ifadesiyle hem bellek içi listeleri hem SQL Server tablolarını (EF Core üzerinden) sorgularsın.' },
      { k: 'Deferred Execution', v: 'LINQ sorgusu .Where() yazdığında değil, .ToList() / .FirstOrDefault() dediğinde çalışır!' }
    ],
    sections: [
      {
        heading: '1. Koleksiyon Seçim Rehberi & Lambda Okuma',
        body: '<p><code>t => t.Priority == 3</code> ifadesi "her <code>t</code> görevi için, önceliği 3 olanları seç" şeklinde okunur. Generics (<code>&lt;T&gt;</code>) aynı kodu farklı tiplerle tip güvenli tekrar kullanmanı sağlar (ör. <code>PagedResult&lt;TaskResponseDto&gt;</code>).</p>',
        table: [
          ['Koleksiyon', 'Arama Hızı', 'Ne Zaman Kullanılır?'],
          ['List<T>', 'O(n) — indeksle O(1)', 'Sıralı kayıt listeleri (en yaygın)'],
          ['Dictionary<TKey, TValue>', 'O(1) — anında', 'Id veya kod ile hızlı eşleştirme (Cache, lookup tablosu)'],
          ['HashSet<T>', 'O(1) — benzersiz', 'Tekrarsız etiketler, "bu ID daha önce işlendi mi?" kontrolü'],
          ['IReadOnlyList<T>', 'Salt okunur sözleşme', 'Metottan dönen listenin dışarıda kazara değiştirilmesini önlemek']
        ]
      },
      {
        heading: '2. Deferred Execution (Ertelenmiş Çalışma) Mantığı',
        body: '<p>EF Core + LINQ kullanırken sorguyu adım adım koşullu olarak kurabilir, en sonda tek bir SQL ile çalıştırabilirsin:</p>',
        code: {
          title: 'Dinamik LINQ Sorgu İnşası (Tek SQL!)',
          lang: 'csharp',
          content: `// 1) Henüz SQL çalışmadı — sadece sorgu ağacı (IQueryable) kuruluyor!
IQueryable<TaskItem> query = _db.Tasks.AsNoTracking();

if (!string.IsNullOrWhiteSpace(search))
    query = query.Where(t => t.Title.Contains(search));

if (minPriority.HasValue)
    query = query.Where(t => t.Priority >= minPriority.Value);

// 2) ToListAsync() çağrıldığı an tek bir optimize SQL Server sorgusu gider!
var result = await query
    .OrderByDescending(t => t.Priority)
    .Select(t => new TaskResponseDto(t.Id, t.Title, t.Priority, t.Status.ToString(), t.CreatedAt))
    .ToListAsync(ct);`
        },
        mistakes: {
          badTitle: '❌ Yanlış: Önce ToList() çekip sonra Where() yapmak',
          badText: 'Veritabanındaki 100.000 satırın tamamını RAM’e çeker, sonra C#’ta filtreler — sunucuyu öldürür!',
          badCode: `var all = await _db.Tasks.ToListAsync(); // 100.000 satır RAM'e!
var urgent = all.Where(t => t.Priority == 3).ToList();`,
          goodTitle: '✅ Doğru: Önce Where(), en son ToListAsync()',
          goodText: 'SQL’de WHERE Priority = 3 çalışır; ağdan yalnız 12 satır döner.',
          goodCode: `var urgent = await _db.Tasks
    .Where(t => t.Priority == 3)
    .ToListAsync();`
        }
      }
    ],
    quiz: {
      question: '100.000 satırlık bir SQL tablosunda yalnız Priority == 3 olan kayıtları çekerken .Where() neden .ToListAsync() öncesinde yazılmalıdır?',
      options: [
        'Sadece kod daha kısa görünsün diye',
        'Filtrelemenin RAM yerine SQL veritabanında (WHERE ile) çalışması için',
        'ToListAsync() sonrasında Where() derleme hatası verir',
        'JSON sıralaması bozulmasın diye'
      ],
      answer: 1,
      explain: 'IQueryable üzerinde .Where() çağırmak SQL’e WHERE şartı ekler; .ToListAsync() sonrasında yapılan filtreleme tüm tabloyu sunucu belleğine indirir.'
    }
  },

  {
    id: 'csharp-async-exceptions',
    track: 'csharp',
    trackColor: '#9b4dca',
    module: '01 · C# Temelleri & OOP',
    title: '04. Async / Await, CancellationToken & Hata Yönetimi',
    duration: '10 dk',
    lead: 'Web sunucusu aynı anda 5.000 isteği nasıl bloklanmadan yönetir? Task, async/await, CancellationToken ve temiz try/catch hata mimarisi.',
    why: [
      { k: 'Ölçeklenebilirlik', v: 'Veritabanı veya dış API cevabı 80ms sürerken await o thread’i başka kullanıcılara kiralar.' },
      { k: 'CancellationToken', v: 'Kullanıcı sayfayı kapatırsa yarıda kalan ağır SQL sorgusu otomatik iptal edilir.' },
      { k: 'Merkezi Hata Yakalama', v: 'Her Controller metoduna try/catch yazmak yerine özel Exception sınıfları + Global Middleware kullanılır.' }
    ],
    sections: [
      {
        heading: '1. Senkron vs Asenkron Sunucu Akışı',
        body: '<p>Bir HTTP isteğinde <code>await</code> kullanıldığında thread boşa beklemez:</p>',
        diagram: [
          { title: '1. İstek Gelir', desc: 'Thread #1 TasksController.GetAll() içine girer.' },
          { title: '2. await _db.ToListAsync()', desc: 'SQL’e sorgu yollanır; Thread #1 anında havuza dönüp başka isteklere bakar!' },
          { title: '3. SQL Cevabı Döner', desc: 'Müsait bir thread kaldığı satırdan devam eder ve JSON yanıtını döner.' }
        ],
        code: {
          title: 'Paralel İşler (Task.WhenAll) & Özel Hata Sınıfı',
          lang: 'csharp',
          content: `// İki bağımsız API/DB çağrısını sırayla beklemek yerine PARALEL çalıştır:
var tasksQuery = _taskService.GetAllAsync(ct);
var statsQuery = _statsService.GetSummaryAsync(ct);
await Task.WhenAll(tasksQuery, statsQuery); // Toplam süre: max(t1, t2)!

// Özel iş kuralı hatası (Global Exception Middleware bunu 404'e çevirir)
public class NotFoundException : Exception
{
    public NotFoundException(string entity, object key)
        : base($"{entity} (Id={key}) bulunamadı.") {}
}`
        },
        mistakes: {
          badTitle: '❌ Yanlış: async void veya .Result kullanmak',
          badText: 'async void içindeki hatalar yakalanamaz ve süreci çökertir; .Result ise thread kilitler.',
          badCode: `public async void SaveData() { ... } // TEHLİKELİ!
var list = _service.GetAllAsync().Result; // DEADLOCK RİSKİ!`,
          goodTitle: '✅ Doğru: async Task + await',
          goodText: 'Event handler dışında her zaman async Task / async Task<T> ve await kullan.',
          goodCode: `public async Task SaveDataAsync(CancellationToken ct)
{
    var list = await _service.GetAllAsync(ct);
}`
        }
      }
    ],
    quiz: {
      question: 'Birbirinden bağımsız iki asenkron servis çağrısını (ör. hava durumu ve döviz kuru) en kısa sürede birlikte beklemek için hangisi kullanılır?',
      options: ['Task.Sleep()', 'await Task.WhenAll(t1, t2)', 't1.Wait(); t2.Wait();', 'async void'],
      answer: 1,
      explain: 'Task.WhenAll iki işi eş zamanlı başlatıp ikisi de tamamlandığında tek seferde devam etmeni sağlar; toplam süre iki sürenin toplamı değil en uzun olanı kadardır.'
    }
  },

  /* ===================== MODÜL 2: ASP.NET CORE WEB API (4 DERS) ===================== */
  {
    id: 'aspnet-webapi-rest',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: '05. REST Mimarisi, Controller, Model Binding & Validation',
    duration: '14 dk',
    lead: 'HTTP protokolü, REST uç noktaları, [FromRoute]/[FromQuery]/[FromBody] farkları ve DataAnnotations doğrulamasını canlı API & Swagger laboratuvarında dene!',
    labType: 'webapi',
    why: [
      { k: 'Tek Backend, Her Platform', v: 'Web API HTML değil JSON döner; Angular, iOS, Android ve diğer servisler aynı endpoint’leri kullanır.' },
      { k: 'Model Binding', v: 'URL’den id’yi, QueryString’den sayfa numarasını, Body’den JSON’u otomatik C# nesnesine çevirir.' },
      { k: 'Swagger / OpenAPI', v: 'Controller kodundan otomatik etkileşimli API dokümantasyonu üretir; frontend ekibiyle ortak dil olur.' }
    ],
    sections: [
      {
        heading: '1. Veri API’ye 4 Farklı Yerden Gelebilir',
        body: '<p>Bir HTTP isteğinin hangi parçasını hangi ASP.NET Core niteliğiyle okursun?</p>',
        table: [
          ['Kaynak', 'Örnek İstek', 'ASP.NET Core Parametresi'],
          ['Route (URL Yolu)', 'GET /api/tasks/42', '[FromRoute] int id'],
          ['Query String', 'GET /api/tasks?priority=3&page=1', '[FromQuery] int? priority, [FromQuery] int page = 1'],
          ['Request Body (JSON)', 'POST /api/tasks { "title": "..." }', '[FromBody] CreateTaskDto dto'],
          ['HTTP Header', 'Authorization: Bearer eyJhbG...', '[FromHeader(Name = "X-Client")] string? client']
        ]
      },
      {
        heading: '2. Tam CRUD TasksController + Otomatik Validation',
        body: '<p><code>[ApiController]</code> sayesinde DTO üstündeki <code>[Required]</code> ve <code>[Range]</code> kuralları ihlal edilirse Controller gövdesine bile girmeden otomatik <code>400 Bad Request</code> döner:</p>',
        code: {
          title: 'Controllers/TasksController.cs',
          lang: 'csharp',
          content: `using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

public record CreateTaskRequest(
    [Required(ErrorMessage = "Başlık zorunludur")]
    [StringLength(120, MinimumLength = 3)]
    string Title,
    [Range(1, 3)] int Priority = 2
);

[ApiController]
[Route("api/[controller]")] // => /api/tasks
public class TasksController : ControllerBase
{
    private readonly ITaskService _service;
    public TasksController(ITaskService service) => _service = service;

    [HttpGet]
    public async Task<ActionResult<List<TaskResponseDto>>> GetAll(CancellationToken ct)
        => Ok(await _service.GetAllAsync(ct));

    [HttpPost]
    public async Task<ActionResult<TaskResponseDto>> Create(
        [FromBody] CreateTaskRequest req, CancellationToken ct)
    {
        var created = await _service.CreateAsync(new CreateTaskDto(req.Title, req.Priority), ct);
        return CreatedAtAction(nameof(GetAll), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}/complete")]
    public async Task<IActionResult> Complete(int id, CancellationToken ct)
        => await _service.CompleteAsync(id, ct) ? NoContent() : NotFound();

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
        => await _service.DeleteAsync(id, ct) ? NoContent() : NotFound();
}`
        },
        lineNotes: [
          '<strong>[Route("api/[controller]")]</strong>: Sınıf adından "Controller" ekini atar ve otomatik <code>/api/tasks</code> rotasını oluşturur.',
          '<strong>{id:int}</strong>: Route constraint — <code>/api/tasks/abc</code> gelirse metoda hiç girmeden 404 döner.',
          '<strong>CreatedAtAction(...)</strong>: HTTP <code>201 Created</code> + yeni kaynağın adresini içeren <code>Location</code> header’ı döner.',
          '<strong>NoContent() / NotFound()</strong>: Güncelleme/silme başarılıysa <code>204</code>, kayıt yoksa <code>404</code> döner.'
        ]
      }
    ],
    quiz: {
      question: 'GET /api/tasks?status=Done&page=2 isteğindeki status ve page değerleri ASP.NET Core’da hangi nitelikle okunur?',
      options: ['[FromBody]', '[FromRoute]', '[FromQuery]', '[FromForm]'],
      answer: 2,
      explain: 'URL’de soru işaretinden (?) sonraki anahtar=değer çiftleri Query String’tir ve [FromQuery] ile bağlanır.'
    }
  },

  {
    id: 'aspnet-efcore-crud',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: '06. Entity Framework Core: İlişkiler, Migration & N+1 Tuzağı',
    duration: '12 dk',
    lead: 'C# sınıflarını ilişkisel SQL tablolarına (1-N, Foreign Key) bağla, Migration al, Eager Loading (.Include) ile N+1 performans felaketinden kurtul.',
    why: [
      { k: 'ORM Nedir?', v: 'Object-Relational Mapper: C# nesneleri ile SQL satırları arasında otomatik köprü kurar.' },
      { k: 'İlişkisel Veri', v: 'Gerçek projelerde tek tablo olmaz; Project → 1-N → TaskItem ilişkileri Foreign Key ile bağlanır.' },
      { k: 'N+1 Problemi', v: 'Her proje için döngüde ayrı SQL atmak yerine .Include() veya .Select() ile tek sorguda veri çekmeyi bilmek senior farkıdır!' }
    ],
    sections: [
      {
        heading: '1. 1-N İlişki (Project ↔ TaskItem) & Fluent API',
        body: '<p>Her projenin birden fazla görevi vardır (1-N). <code>OnModelCreating</code> içinde tablo kısıtları ve indeksler net şekilde tanımlanır:</p>',
        code: {
          title: 'Data/AppDbContext.cs',
          lang: 'csharp',
          content: `public class Project : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public List<TaskItem> Tasks { get; set; } = new(); // Navigation Property (1-N)
}

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Project> Projects => Set<Project>();
    public DbSet<TaskItem> Tasks => Set<TaskItem>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<TaskItem>(e =>
        {
            e.Property(t => t.Title).IsRequired().HasMaxLength(120);
            e.HasIndex(t => t.Status); // Duruma göre filtrelemeyi hızlandırır!
        });
    }
}`
        },
        lineNotes: [
          '<strong>DbSet&lt;TaskItem&gt;</strong>: Veritabanındaki <code>dbo.Tasks</code> tablosunun C# temsilcisidir.',
          '<strong>HasMaxLength(120)</strong>: SQL’de <code>nvarchar(max)</code> yerine performanslı <code>nvarchar(120)</code> kolon açar.',
          '<strong>HasIndex(t => t.Status)</strong>: Binlerce satırda <code>WHERE Status = ...</code> sorgusunun milisaniyede dönmesini sağlar.'
        ],
        mistakes: {
          badTitle: '❌ Yanlış: Döngü içinde sorgu (N+1 Problemi!)',
          badText: '50 proje varsa 1 + 50 = 51 ayrı SQL sorgusu atar; sayfa saniyelerce donar.',
          badCode: `var projects = await _db.Projects.ToListAsync();
foreach (var p in projects) {
    var count = await _db.Tasks.CountAsync(t => t.ProjectId == p.Id); // 50 SQL!
}`,
          goodTitle: '✅ Doğru: Tek Sorguda Select Projeksiyonu veya Include',
          goodText: 'Tüm proje + görev sayıları tek bir SQL JOIN/COUNT sorgusuyla gelir.',
          goodCode: `var summary = await _db.Projects
    .AsNoTracking()
    .Select(p => new { p.Id, p.Name, TaskCount = p.Tasks.Count })
    .ToListAsync(); // Yalnızca 1 SQL!`
        }
      },
      {
        heading: '2. Migration Yaşam Döngüsü',
        body: '<p>Modelde yeni kolon eklediğinde veritabanını elle değiştirmek yerine şu 2 komutu kullanırsın:</p>',
        code: {
          title: 'Terminal — Code-First Migration',
          lang: 'bash',
          content: `dotnet ef migrations add AddProjectRelation   # C# şema farkını üretir
dotnet ef database update                      # SQL Server'a uygular`
        }
      }
    ],
    quiz: {
      question: '50 proje çektikten sonra foreach döngüsü içinde her proje için ayrı bir SQL sorgusu çalıştırmaya ne ad verilir?',
      options: ['CORS Hatası', 'N+1 Sorgu Problemi', 'Stack Overflow', 'Memory Leak'],
      answer: 1,
      explain: '1 ana liste sorgusu + her satır için N adet ek sorgu = N+1 problemi. .Include() veya .Select() projeksiyonuyla tek SQL’e indirilmelidir.'
    }
  },

  {
    id: 'aspnet-middleware-di',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: '07. Program.cs, Dependency Injection, Middleware & CORS',
    duration: '12 dk',
    lead: 'Bir HTTP isteği ASP.NET Core’a girdiğinde sırayla hangi Middleware katmanlarından geçer? DI yaşam ömürleri, Global Hata Yakalama ve Angular CORS ayarı.',
    why: [
      { k: 'Middleware Boru Hattı', v: 'Loglama, hata yakalama, CORS, kimlik doğrulama gibi tüm ortak işler Controller’a gelmeden tek merkezde çalışır.' },
      { k: 'DI Yaşam Süreleri', v: 'Singleton içine Scoped servis (DbContext) enjekte etmek (Captive Dependency) uygulamayı patlatır — doğru ömrü bilmek şarttır.' },
      { k: 'Angular Bağlantısı', v: 'Program.cs’te CORS açmadan localhost:4200’deki Angular uygulaman API’nden tek bir veri okuyamaz.' }
    ],
    sections: [
      {
        heading: '1. Middleware Boru Hattı (Sıralama Hayati Öneme Sahiptir!)',
        body: '<p>İstek soldan sağa girer, yanıt sağdan sola aynı boru hattından geri çıkar:</p>',
        diagram: [
          { title: '1. ExceptionHandler', desc: 'Tüm alt katmanlardaki hataları yakalayıp temiz JSON ProblemDetails döner.' },
          { title: '2. UseCors()', desc: 'Angular origin’ine (localhost:4200) izin başlıklarını ekler.' },
          { title: '3. UseAuthentication()', desc: 'JWT Token’ı okur ve HttpContext.User kimliğini doldurur.' },
          { title: '4. UseAuthorization()', desc: '[Authorize] ve rol yetkisini kontrol eder.' },
          { title: '5. MapControllers()', desc: 'İsteği ilgili Controller metoduna teslim eder.' }
        ]
      },
      {
        heading: '2. DI Ömürleri & Global Exception Middleware',
        body: '<p>Her Controller’a <code>try/catch</code> yazmak yerine tek bir <code>IExceptionHandler</code> (.NET 8) ile tüm hataları standart <code>ProblemDetails</code> formatına çevirirsin:</p>',
        code: {
          title: 'Program.cs — Temiz Üretim Yapılandırması',
          lang: 'csharp',
          content: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddProblemDetails(); // RFC 7807 standart hata JSON'u
builder.Services.AddDbContext<AppDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

// Lifetime Kuralları:
// AddTransient -> her enjeksiyonda yeni | AddScoped -> HTTP isteği başına 1 | AddSingleton -> uygulama boyunca 1
builder.Services.AddScoped<ITaskService, TaskService>();

builder.Services.AddCors(opt => opt.AddPolicy("AngularApp", p =>
    p.WithOrigins("http://localhost:4200", "https://app.sirket.com")
     .AllowAnyHeader()
     .AllowAnyMethod()));

var app = builder.Build();
app.UseExceptionHandler();
app.UseHttpsRedirection();
app.UseCors("AngularApp");   // Authentication ve MapControllers'tan ÖNCE!
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();`
        }
      }
    ],
    quiz: {
      question: 'ASP.NET Core Program.cs dosyasında app.UseCors(...) hangi satırdan ÖNCE çağrılmalıdır?',
      options: ['app.Run() sonrasında', 'app.MapControllers() ve app.UseAuthorization() öncesinde', 'builder.Build() öncesinde', 'Sırası fark etmez'],
      answer: 1,
      explain: 'Tarayıcının gönderdiği CORS preflight (OPTIONS) isteklerinin yetkilendirme veya controller’a takılmadan onaylanması için UseCors mutlaka UseAuthorization ve MapControllers öncesinde olmalıdır.'
    }
  },

  {
    id: 'aspnet-jwt-auth',
    track: 'webapi',
    trackColor: '#38bdf8',
    module: '02 · ASP.NET Core Web API',
    title: '08. Güvenlik, Şifre Hashleme & JWT Authentication Laboratuvarı',
    duration: '12 dk',
    lead: 'Kullanıcı giriş yapınca backend nasıl token üretir? JWT’nin 3 parçası (Header.Payload.Signature), 401 vs 403 farkı ve Rol bazlı [Authorize] kontrolünü canlı dene!',
    labType: 'jwt-auth',
    why: [
      { k: 'Stateless Kimlik', v: 'REST API’de sunucu oturum (session) tutmaz; her istek kendi imzalı JWT kimliğini Header’da taşır.' },
      { k: '401 vs 403 Farkı', v: '401 Unauthorized = "Kim olduğunu bilmiyorum (giriş yap)". 403 Forbidden = "Seni tanıyorum ama bu işleme yetkin yok (Admin değilsin)".' },
      { k: 'Şifre Güvenliği', v: 'Şifreler ASLA düz metin saklanmaz; BCrypt veya ASP.NET PasswordHasher ile tuzlanmış (salted) hash saklanır.' }
    ],
    sections: [
      {
        heading: '1. Login → JWT → Protected Endpoint Akışı',
        body: '<p>Angular ve ASP.NET Core arasında kimlik doğrulama 4 adımda çalışır:</p>',
        diagram: [
          { title: '1. POST /api/auth/login', desc: 'Angular email + şifre gönderir.' },
          { title: '2. Hash Doğrula & İmzala', desc: 'ASP.NET BCrypt ile şifreyi doğrular, gizli anahtarla JWT üretir.' },
          { title: '3. Bearer Header', desc: 'Angular Interceptor her isteğe Authorization: Bearer <token> ekler.' },
          { title: '4. [Authorize] Kontrolü', desc: 'ASP.NET imzayı doğrular, süresi geçmediyse ve rol uyuyorsa Controller’a izin verir.' }
        ],
        code: {
          title: 'Controllers/AdminTasksController.cs',
          lang: 'csharp',
          content: `[ApiController]
[Route("api/admin/tasks")]
[Authorize] // Token yoksa otomatik 401 Unauthorized!
public class AdminTasksController : ControllerBase
{
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")] // Giriş yapmış ama Admin değilse 403 Forbidden!
    public async Task<IActionResult> ForceDelete(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        // Logla ve sil...
        return NoContent();
    }
}`
        },
        callout: {
          type: 'warn',
          text: '<strong>Önemli Güvenlik Notu:</strong> JWT’nin <code>Payload</code> kısmı şifreli değildir, yalnızca <strong>Base64Url kodludur</strong>! Herkes decode edip okuyabilir — bu yüzden JWT içine ASLA şifre veya kredi kartı numarası koyma; güvenliği sağlayan şey sunucudaki gizli anahtarla oluşturulan <strong>Signature (İmza)</strong> kısmıdır.'
        }
      }
    ],
    quiz: {
      question: 'Sisteme geçerli bir JWT token ile giriş yapmış normal bir "User" kullanıcısı [Authorize(Roles = "Admin")] endpoint’ine istek atarsa hangi HTTP durum kodunu alır?',
      options: ['200 OK', '401 Unauthorized', '403 Forbidden', '500 Internal Server Error'],
      answer: 2,
      explain: 'Kullanıcı kimliğini doğruladığı (Authentication başarılı) ancak gerekli "Admin" rolüne sahip olmadığı (Authorization başarısız) için 403 Forbidden döner.'
    }
  },

  /* ===================== MODÜL 3: ASP.NET CORE MVC (2 DERS) ===================== */
  {
    id: 'aspnet-mvc-razor',
    track: 'mvc',
    trackColor: '#818cf8',
    module: '03 · ASP.NET Core MVC',
    title: '09. MVC Mimarisi, Layout, ViewModel & Canlı Razor Laboratuvarı',
    duration: '12 dk',
    lead: 'Sunucu tarafında (SSR) HTML üreten ASP.NET Core MVC nasıl çalışır? Controller → ViewModel → _Layout.cshtml + Razor View akışını canlı simülatörde gör!',
    labType: 'mvc-razor',
    why: [
      { k: 'Sorumluluk Ayrımı', v: 'Model veriyi, View görünümü (.cshtml), Controller kullanıcı isteğini ve yönlendirmeyi yönetir.' },
      { k: '_Layout.cshtml', v: 'Navbar ve Footer’ı her sayfada kopyalamazsın; ortak şablon içinde @RenderBody() ile her sayfa yerleşir.' },
      { k: 'ViewModel Kullanımı', v: 'Bir sayfada hem görev listesi hem istatistik özetini göstermek için özel bir ViewModel sınıfı hazırlanır.' }
    ],
    sections: [
      {
        heading: '1. MVC İstek Akışı & Razor Sözdizimi',
        body: '<p>Razor (<code>.cshtml</code>) dosyalarında <code>@</code> işaretiyle C# kodunu HTML’in içine gömersin ve Razor otomatik olarak XSS saldırılarına karşı HTML encoding uygular:</p>',
        diagram: [
          { title: '1. GET /Tasks', desc: 'Kullanıcı tarayıcıdan URL’ye girer.' },
          { title: '2. TasksController', desc: 'Servis/DB’den veriyi çekip TaskBoardViewModel oluşturur.' },
          { title: '3. Razor Engine', desc: '_Layout.cshtml + Index.cshtml birleşip saf HTML’e derlenir.' },
          { title: '4. Tarayıcıya HTML', desc: 'Hazır HTML tarayıcıya gelir; JS beklemeden anında görünür!' }
        ],
        code: {
          title: 'Views/Shared/_Layout.cshtml & Views/Tasks/Index.cshtml',
          lang: 'html',
          content: `<!-- _Layout.cshtml (Ortak Ana Şablon) -->
<body>
  <nav>TaskFlow Admin MVC</nav>
  <main>@RenderBody()</main>
  <footer>© 2026 TaskFlow</footer>
</body>

<!-- Views/Tasks/Index.cshtml -->
@model TaskBoardViewModel
@{ ViewData["Title"] = "Görev Yönetimi"; }

<h1>@ViewData["Title"] (@Model.Tasks.Count)</h1>
@if (!Model.Tasks.Any())
{
    <p>Henüz görev yok.</p>
}
else
{
    @foreach (var item in Model.Tasks)
    {
        <div class="row">@item.Title — <b>@item.Status</b></div>
    }
}`
        }
      }
    ],
    quiz: {
      question: 'ASP.NET Core MVC’de ortak ana şablon (_Layout.cshtml) içinde alt sayfaların içeriğinin yerleşeceği yeri hangi Razor çağrısı belirler?',
      options: ['@RenderSection()', '@RenderBody()', '@Html.Include()', '@ViewStart()'],
      answer: 1,
      explain: '@RenderBody() ana şablon içinde her alt View’ın (Index.cshtml, Create.cshtml vb.) ana HTML içeriğinin yerleştirileceği noktayı belirtir.'
    }
  },

  {
    id: 'aspnet-mvc-forms-vs-api',
    track: 'mvc',
    trackColor: '#818cf8',
    module: '03 · ASP.NET Core MVC',
    title: '10. MVC Formlar, Tag Helpers, CSRF & MVC vs Web API Kararı',
    duration: '10 dk',
    lead: 'asp-for / asp-action Tag Helper’ları, ModelState doğrulaması, Anti-Forgery Token güvenliği ve şirkette MVC ile Web API + Angular arasında doğru mimari seçimi.',
    why: [
      { k: 'Tag Helpers', v: 'HTML’e benzeyen asp-for="Title" gibi niteliklerle C# modeline tip güvenli form alanları ve doğrulama mesajları bağlar.' },
      { k: 'PRG Kalıbı', v: 'POST sonrası RedirectToAction ile F5 yenilemede mükerrer kayıt oluşmasını önler.' },
      { k: 'Ne Zaman Hangisi?', v: 'İç admin/SEO sitesi → MVC çok hızlıdır; mobil uygulama + zengin etkileşimli web → Web API + Angular standarttır.' }
    ],
    sections: [
      {
        heading: '1. MVC Güvenli Form & Tag Helpers',
        body: '<p><code>&lt;form asp-action="Create"&gt;</code> yazdığında ASP.NET Core formun içine otomatik olarak gizli <code>__RequestVerificationToken</code> alanı ekler:</p>',
        code: {
          title: 'Views/Tasks/Create.cshtml & TasksController.cs',
          lang: 'html',
          content: `<form asp-controller="Tasks" asp-action="Create" method="post">
  <label asp-for="Title"></label>
  <input asp-for="Title" class="form-control" />
  <span asp-validation-for="Title" class="text-danger"></span>

  <button type="submit">Kaydet</button>
</form>

<!-- Controller tarafında: -->
// [HttpPost]
// [ValidateAntiForgeryToken]
// public async Task<IActionResult> Create(CreateTaskDto dto) {
//     if (!ModelState.IsValid) return View(dto);
//     await _service.CreateAsync(dto);
//     TempData["Success"] = "Görev eklendi!";
//     return RedirectToAction(nameof(Index));
// }`
        },
        table: [
          ['Kriter', 'ASP.NET Core MVC', 'ASP.NET Core Web API + Angular'],
          ['Render Yeri', 'Sunucu (SSR HTML)', 'Tarayıcı (SPA JSON + DOM)'],
          ['Mobil App Paylaşımı', 'Ek API yazmak gerekir', 'Tek Web API’ye Angular + iOS + Android bağlanır'],
          ['Kullanıcı Deneyimi', 'Form gönderince sayfa yenilenir', 'Anlık geçişler, sıfır sayfa yenileme'],
          ['Takım Yapısı', 'Tek full-stack ekip hızlı çıkarır', 'Backend (.NET) ve Frontend (Angular) paralel çalışır']
        ]
      }
    ],
    quiz: {
      question: 'ASP.NET MVC’de RedirectToAction() yapıldıktan sonra bir sonraki istekte tek seferlik "Başarıyla kaydedildi!" mesajı taşımak için hangisi kullanılır?',
      options: ['ViewBag', 'TempData', 'Static değişken', 'RouteData'],
      answer: 1,
      explain: 'ViewBag/ViewData yalnız mevcut istekte yaşar ve Redirect sonrası sıfırlanır; TempData ise bir sonraki isteğe (Redirect sonrası) kadar veriyi güvenle taşır.'
    }
  }
];
