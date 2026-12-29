/* Projeler burada. Yeni proje eklemek için bir bloğu kopyalayıp bilgileri değiştir.
   id     : scenes.js içindeki çizimin adı
   size   : "wide" (tam satır), "half" (yarım), "small" (küçük kutu)
   cat    : web | data | mobile | desktop (filtre düğmeleri)
   private: true ise kod bağlantısı yerine "Kod şu an gizli" yazar
   bg, fg : kutunun zemin ve yazı rengi */
window.PROJECTS = [
  {
    id: "textile", size: "wide", cat: ["web", "data"], year: 2026, bg: "#142746", fg: "#ffffff",
    url: "https://github.com/busratekdemir/kalite-demo",
    private: true, // depo herkese açılınca bu satırı sil, "Kodu incele" bağlantısı görünür
    name: { tr: "Tekstil Kalite Kontrol", en: "Garment Quality Control" },
    text: {
      tr: "Personel kumaşın fotoğrafını yükler, model şüpheli bölgeleri işaretler, son kararı üretim yöneticisi verir. İş emirleri, vardiya planı ve raporlar aynı panelde. Kurgusal üretim verileriyle çalışan bağımsız bir öğrenci projesi.",
      en: "An operator uploads a fabric photo, a model marks suspicious areas and the production manager makes the final call. Work orders, shift plans and reports share the same panel. An independent student project that runs on fictional production data.",
    },
    tech: ["ASP.NET Core MVC", "EF Core", "PostgreSQL", "FastAPI", "PyTorch", "OpenCV"],
  },
  {
    id: "curve", size: "wide", cat: ["data"], year: 2026, bg: "#2b2e37", fg: "#ffffff",
    url: "https://github.com/busratekdemir/viraj-haritasi",
    name: { tr: "Viraj Haritası", en: "Curve Map" },
    text: {
      tr: "Bitirme tezim. Motosiklet videosunda sürücünün şeridinin sol ve sağ sınırını otomatik bulmaya çalışıyor. Sonraki hedef virajın hattı ve apeksi. Çalışma sürüyor.",
      en: "My graduation thesis. It aims to find the left and right edges of the rider's lane in motorcycle footage. The racing line and apex come next. Work in progress.",
    },
    tech: ["Python", "PyTorch", "OpenCV", "SegFormer", "YOLOP"],
  },
  {
    id: "ecovoice", size: "wide", cat: ["web"], year: 2026, bg: "#17492b", fg: "#ffffff",
    url: "https://github.com/busratekdemir/ecovoice-web",
    name: { tr: "EcoVoice", en: "EcoVoice" },
    text: {
      tr: "Vatandaşın telefondan gönderdiği çevre bildirimi, belediyenin ekranında canlı haritaya düşer. Yönetici onaylar, ilçe belediyesi müdahale eder ve çözüm fotoğrafıyla kapatır.",
      en: "An environmental report sent from a citizen's phone lands on a live map in the municipality's dashboard. An admin approves it, the district team responds and closes it with a photo of the fix.",
    },
    mine: {
      tr: "Rol bazlı giriş, canlı Firestore paneli, İzmir–Manisa haritası ve fotoğraf akışı.",
      en: "Role-based sign-in, the live Firestore dashboard, the İzmir–Manisa map and the photo flow.",
    },
    tech: ["React", "TypeScript", "Firebase", "Leaflet", "Vite"],
  },
  {
    id: "ludex", size: "wide", cat: ["web", "data"], year: 2026, bg: "#1b1040", fg: "#ffffff",
    url: "https://github.com/busratekdemir/ludex",
    name: { tr: "Ludex", en: "Ludex" },
    text: {
      tr: "TEKNOFEST raporlarını değerlendiren hakemlere yardımcı olur. Yapay zekâ şablonu, kategoriyi ve benzerliği önceden inceler, bulduğu her alıntıyı raporun metninde doğrular. Son kararı her zaman hakem verir.",
      en: "Helps judges who review TEKNOFEST reports. AI pre-checks the template, category and similarity, and verifies every quote against the report itself. The judge always makes the final call.",
    },
    mine: {
      tr: "4 kişilik ekipte yapay zekâ değerlendirme akışı, PDF metin çıkarma, Prisma veri katmanı ve arayüz–sunucu entegrasyonu.",
      en: "In a team of 4: the AI evaluation flow, PDF text extraction, the Prisma data layer and front-to-back integration.",
    },
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Cloudflare Workers AI"],
  },
  {
    id: "news", size: "half", cat: ["web"], year: 2026, bg: "#f7f5f0", fg: "#1a1a1a",
    url: "https://github.com/busratekdemir/news-feed",
    name: { tr: "Kişisel Haber Akışı", en: "Personalized News Feed" },
    text: {
      tr: "Okudukça sana göre değişen haber akışı. Öneri motoru tıklama, okuma ve kaydetme davranışından öğrenir, eski ilgi alanlarının ağırlığını zamanla azaltır.",
      en: "A news feed that changes as you read. The recommendation engine learns from clicks, reading and bookmarks, and lets old interests fade over time.",
    },
    tech: ["React", "Node.js", "Express", "Prisma", "SQLite", "JWT"],
  },
  {
    id: "notes", size: "half", cat: ["web"], year: 2026, bg: "#3d2a66", fg: "#ffffff",
    url: "https://github.com/busratekdemir/notes-app",
    name: { tr: "Not Uygulaması", en: "Notes App" },
    text: {
      tr: "Herkesin yalnızca kendi notlarını gördüğü, üyelikli not uygulaması. Notlar eklenir, düzenlenir ve silinir; tüm istekler JWT ile korunur.",
      en: "A notes app with accounts, where everyone sees only their own notes. Create, edit and delete, with every request protected by JWT.",
    },
    tech: ["React", "Redux Toolkit", "TypeScript", "Express", "PostgreSQL", "Prisma"],
  },
  {
    id: "water", size: "half", cat: ["web", "data"], year: 2026, bg: "#073a68", fg: "#ffffff",
    url: "https://github.com/busratekdemir/AkilliSuTuketimi",
    name: { tr: "Akıllı Su Tüketimi", en: "Smart Water Consumption" },
    text: {
      tr: "İZSU'nun 2020–2024 açık verisiyle ilçe ilçe su tüketimini tahmin eder, olası kaçakları işaretler ve yöneticiye panelde gösterir.",
      en: "Forecasts water use by district from İZSU's 2020–2024 open data, flags possible leaks and shows them to managers on a dashboard.",
    },
    mine: {
      tr: "3 kişilik ekipte veritabanı mimarisi, ETL ve OLAP, makine öğrenmesi.",
      en: "In a team of 3: database architecture, ETL and OLAP, machine learning.",
    },
    tech: ["ASP.NET Core", "Node.js", "Flask", "SQL Server", "SSIS", "SSAS"],
  },
  {
    id: "paper", size: "half", cat: ["web", "data"], year: 2026, bg: "#1c2150", fg: "#ffffff",
    url: "https://github.com/busratekdemir/PaperProof",
    name: { tr: "PaperProof", en: "PaperProof" },
    text: {
      tr: "Bir belgenin gerçekten aynı kâğıt olup olmadığını, kâğıdın lif dokusundan anlamaya çalışan araştırma projesi. Kayıt geçmişini yerel bir blokzincir korur. Şimdilik sentetik verilerle çalışıyor.",
      en: "A research project that checks whether a document is the same physical sheet by reading its paper fibres. A local blockchain protects the record history. It currently runs on synthetic data.",
    },
    tech: ["FastAPI", "OpenCV", "React", "PostgreSQL", "Solidity", "Docker"],
  },
  {
    id: "lesson", size: "half", cat: ["mobile"], year: 2026, bg: "#dfe9ff", fg: "#172033",
    url: "https://github.com/busratekdemir/dersini_bil",
    name: { tr: "Dersini Bil", en: "Dersini Bil (Know Your Lesson)" },
    text: {
      tr: "Öğrenci konularını, ödevlerini ve netlerini takip eder; öğretmen ders programını kurar ve ödev verir. İkisi bir kodla eşleşir, hatırlatmalar bildirimle gelir.",
      en: "Students track topics, homework and test scores; teachers plan lessons and assign work. They pair up with a code, and reminders arrive as notifications.",
    },
    tech: ["Flutter", "Dart", "Firebase Auth", "Firestore", "Provider"],
  },
  {
    id: "human", size: "half", cat: ["data"], year: 2026, bg: "#0d2b26", fg: "#ffffff",
    url: "https://github.com/busratekdemir/human-ai-code-detector",
    name: { tr: "İnsan mı, Yapay Zekâ mı?", en: "Human or AI Code?" },
    text: {
      tr: "Bir kodu insanın mı yapay zekânın mı yazdığını tahmin eder. Üç sınıflandırma modeli karşılaştırıldı, sonuçlar web arayüzünden denenebiliyor.",
      en: "Predicts whether a piece of code was written by a person or an AI. Three classifiers were compared, and you can try them from a web interface.",
    },
    mine: { tr: "4 kişilik ekip projesi.", en: "Built in a team of 4." },
    tech: ["Python", "scikit-learn", "pandas", "Flask"],
  },
  {
    id: "house", size: "half", cat: ["desktop"], year: 2025, bg: "#ffe2c2", fg: "#2b1d2f",
    url: "https://github.com/busratekdemir/Tiny-House-Management",
    name: { tr: "Tiny House", en: "Tiny House" },
    text: {
      tr: "Küçük evler için ilan ve rezervasyon sistemi. Kiracı, ev sahibi ve yönetici ayrı paneller kullanır; çakışan tarihlere rezervasyon yapılamaz.",
      en: "Listings and bookings for tiny houses. Tenants, hosts and admins each get their own panel, and overlapping dates can't be booked.",
    },
    mine: { tr: "3 kişilik ekip projesi.", en: "Built in a team of 3." },
    tech: ["C#", ".NET", "Windows Forms", "SQL Server", "ADO.NET"],
  },

  {
    id: "words", size: "small", cat: ["desktop"], year: 2025, bg: "#fff4cc", fg: "#2b2440",
    url: "https://github.com/byigitakbulut/kelimeEzberleme",
    name: { tr: "Kelime Ezberleme", en: "Vocabulary Trainer" },
    text: { tr: "Altı aralıklı tekrarla İngilizce kelime öğretir. 3 kişilik ekip projesi.", en: "Teaches English words with six spaced repetitions. Built in a team of 3." },
    tech: ["Python", "PyQt5", "SQLite"],
  },
  {
    id: "motor", size: "small", cat: ["data", "desktop"], year: 2025, bg: "#2c2c33", fg: "#ffffff",
    url: "https://github.com/busratekdemir/MotorMood",
    name: { tr: "MotorMood", en: "MotorMood" },
    text: { tr: "Motosiklet sesinden sürüşün sakin mi agresif mi olduğunu tahmin eder.", en: "Tells calm riding from aggressive riding by the sound of the motorcycle." },
    tech: ["Python", "librosa", "scikit-learn"],
  },
  {
    id: "listing", size: "small", cat: ["web"], year: 2026, bg: "#ffe0d3", fg: "#2d3047",
    url: "https://github.com/busratekdemir/ebay-api-listing-automation",
    name: { tr: "eBay İlan Otomasyonu", en: "eBay Listing Automation" },
    text: { tr: "Ürünleri REST API ile ilana dönüştürür. eBay tarafı taklit servisle çalışır.", en: "Turns products into listings through a REST API. The eBay side is a mock service." },
    tech: ["Node.js", "Express", "JavaScript"],
  },
  {
    id: "planner", size: "small", cat: ["mobile"], year: 2026, bg: "#e3e8ff", fg: "#26306b",
    url: "https://github.com/busratekdemir/ders_ajandam",
    name: { tr: "Ders Ajandam", en: "My Lesson Planner" },
    text: { tr: "Öğrenci, ödev, deneme sonucu ve LGS konu takibi.", en: "Tracks students, homework, test results and exam topics." },
    tech: ["Flutter", "Dart", "REST"],
  },
  {
    id: "knapsack", size: "small", cat: ["data"], year: 2026, bg: "#e2f2d6", fg: "#26401a",
    url: "https://github.com/busratekdemir/knapsack-algorithm-analysis",
    name: { tr: "Sırt Çantası Problemi", en: "Knapsack Analysis" },
    text: { tr: "Dinamik programlama, açgözlü ve genetik algoritmayı 10.000 öğeye kadar karşılaştırır.", en: "Compares dynamic programming, greedy and genetic algorithms on up to 10,000 items." },
    tech: ["Python"],
  },
  {
    id: "secret", size: "small", cat: ["desktop"], year: 2025, bg: "#272b40", fg: "#ffffff",
    url: "https://github.com/busratekdemir/YourSecretNotes",
    name: { tr: "Gizli Notlarım", en: "Your Secret Notes" },
    text: { tr: "Notları parolayla şifreler, yalnızca aynı parolayla açar.", en: "Encrypts notes with a password and opens them only with the same one." },
    tech: ["Python", "Tkinter", "Fernet"],
  },
  {
    id: "turtle", size: "small", cat: ["desktop"], year: 2025, bg: "#d5f4f2", fg: "#0c3f4c",
    url: "https://github.com/busratekdemir/Turtle-Game",
    name: { tr: "Kaplumbağayı Yakala", en: "Catch the Turtle" },
    text: { tr: "Süre bitmeden zıplayan kaplumbağaya tıkla, puan topla.", en: "Click the hopping turtle before time runs out and collect points." },
    tech: ["Python", "Turtle"],
  },
  {
    id: "pomodoro", size: "small", cat: ["desktop"], year: 2025, bg: "#ffd0c5", fg: "#5a1014",
    url: "https://github.com/busratekdemir/PomodoroTimer",
    name: { tr: "Pomodoro", en: "Pomodoro Timer" },
    text: { tr: "25 dakika çalışma, 5 dakika mola. Tamamlanan turları sayar.", en: "25 minutes of work, 5 minutes of rest. Counts the rounds you finish." },
    tech: ["Python", "Tkinter"],
  },
  {
    id: "costume", size: "small", cat: ["desktop"], year: 2025, bg: "#ffd9e8", fg: "#4a0f2b",
    url: "https://github.com/busratekdemir/kostum-kiralama",
    name: { tr: "Kostüm Kiralama", en: "Costume Rental" },
    text: { tr: "Kiralama ve iade işlemleri için nesne yönelimli konsol uygulaması.", en: "An object-oriented console app for renting and returning costumes." },
    tech: ["Java"],
  },
  {
    id: "bmi", size: "small", cat: ["desktop"], year: 2025, bg: "#d9f2f6", fg: "#123f49",
    url: "https://github.com/busratekdemir/BMIcalculator",
    name: { tr: "VKİ Hesaplayıcı", en: "BMI Calculator" },
    text: { tr: "Boy ve kilodan vücut kitle indeksini hesaplar.", en: "Calculates body mass index from height and weight." },
    tech: ["Python", "Tkinter"],
  },
];
