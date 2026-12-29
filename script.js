{
  const $ = (id) => document.getElementById(id);

  // İngilizce metinler. Türkçeleri index.html içinde durur.
  const EN = {
    skip: "Skip to projects", menu: "Menu", filterLabel: "Filter projects",
    navProjects: "Projects", navSkills: "Skills", navAbout: "About", navContact: "Contact",
    heroTitle: "Hi, I'm Büşra. I build web applications, from the interface to the database.",
    heroText: "I'm a fourth-year software engineering student looking for work as a full-stack developer. I like bringing data and AI into the things I build.",
    heroProjects: "See projects", heroCv: "Download CV (PDF)",
    projectsTitle: "Projects", smallTitle: "Smaller builds",
    skillsTitle: "Skills, from interface to data",
    aboutTitle: "About me",
    about1: "I study software engineering at Manisa Celal Bayar University. What I enjoy most is building the whole path of an idea, from the database table to the button on the screen.",
    about2: "Data plays a part in most of my projects: a model that forecasts water use, a news feed that learns as you read, an AI that assists judges. For my graduation thesis I'm working on finding lane boundaries in motorcycle footage.",
    factSchool: "School", factSchoolV: "Manisa Celal Bayar University, Software Engineering",
    factYear: "Year", factYearV: "4th year (since 2023)",
    factGpa: "GPA", factGpaV: "3.06 / 4.00", factLang: "English",
    factCert: "Courses and events", factCertV: "Parallel Programming in Python (Udemy), AI Summit 2024 (BTK and Google)",
    contactTitle: "Let's work together", contactText: "For an internship, a job or a project idea, send me an email.",
    copy: "Copy email address",
  };

  // Türkçe metinleri sayfadan bir kez oku
  const TR = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => (TR[el.dataset.i18n] = el.textContent));
  document.querySelectorAll("[data-i18n-label]").forEach((el) => (TR[el.dataset.i18nLabel] = el.getAttribute("aria-label")));

  const UI = {
    tr: { code: "Kodu incele", locked: "Kod şu an gizli", mine: "Katkım: ", used: "Kullandığım projeler: ", copied: "Kopyalandı", copyFail: "Adresi seçip kopyala", shown: (n) => `${n} proje gösteriliyor`,
      title: "Büşra Tekdemir | Full-stack geliştirici", all: "Hepsi", web: "Web", data: "Veri ve yapay zekâ", mobile: "Mobil", desktop: "Masaüstü" },
    en: { code: "View code", locked: "Code is currently private", mine: "My part: ", used: "Used in: ", copied: "Copied", copyFail: "Select the address to copy", shown: (n) => `Showing ${n} projects`,
      title: "Büşra Tekdemir | Full-stack developer", all: "All", web: "Web", data: "Data and AI", mobile: "Mobile", desktop: "Desktop" },
  };

  const LAYERS = [
    { tr: "Arayüz", en: "Interface", tech: "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Redux Toolkit", used: ["ludex", "ecovoice", "news", "notes"] },
    { tr: "Sunucu", en: "Server", tech: "Node.js, Express, FastAPI, Flask, ASP.NET Core, REST, JWT", used: ["textile", "news", "notes", "paper", "water"] },
    { tr: "Veri", en: "Data", tech: "PostgreSQL, SQL Server, SQLite, Prisma, Firebase, SSIS, SSAS", used: ["textile", "ludex", "water", "ecovoice"] },
    { tr: "Yapay zekâ", en: "AI", tech: "Python, scikit-learn, pandas, OpenCV, PyTorch", used: ["textile", "curve", "human", "water", "motor"] },
    { tr: "Mobil", en: "Mobile", tech: "Flutter, Dart", used: ["lesson", "planner"] },
    { tr: "Araçlar", en: "Tools", tech: "Git, GitHub, Docker, Postman, Jupyter", used: [] },
  ];

  const CATS = ["all", "web", "data", "mobile", "desktop"];
  const HERO = ["textile", "curve", "ecovoice", "ludex", "water", "news"];
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  let lang = "tr";
  let filter = "all";

  // Kaydırdıkça beliren parçalar. JavaScript kapalıysa her şey baştan görünür kalır.
  const REVEAL = ".hero-text > *, .mosaic a, .section-head, .sub, .card, .skills h2, .layer, .about h2, .about-grid p, .facts div, .contact .wrap > :not(.small)";
  const watcher = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    // Aynı anda ekrana giren parçalar sırayla belirir
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty("--d", `${Math.min(i, 6) * 90}ms`);
      e.target.classList.add("in");
      watcher.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  // keep: dil değişince ekranda zaten görünenler animasyonu tekrarlamaz
  function reveal(keep) {
    if (!watcher) return;
    document.querySelectorAll(REVEAL).forEach((el) => {
      if (el.classList.contains("reveal")) return;
      const seen = keep && el.getBoundingClientRect().top < innerHeight;
      el.classList.add("reveal");
      if (seen) el.classList.add("in");
      else watcher.observe(el);
    });
  }

  function card(p, wide) {
    const u = UI[lang];
    return `<article class="card ${wide ? "wide" : p.size}" id="p-${p.id}" style="background:${p.bg};color:${p.fg}">
      <div class="scene">${SCENES[p.id]}</div>
      <div class="body">
        <div class="title"><h3>${p.name[lang]}</h3><span class="year">${p.year}</span></div>
        <p>${p.text[lang]}</p>
        ${p.mine ? `<p class="mine">${/ekip projesi|^Built in/.test(p.mine[lang]) ? "" : u.mine}${p.mine[lang]}</p>` : ""}
        <ul class="tech">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
        ${p.private ? `<span class="locked">${u.locked}</span>` : `<a class="code" href="${p.url}" target="_blank" rel="noopener" aria-label="${u.code}: ${p.name[lang]}">${u.code}</a>`}
      </div></article>`;
  }

  function renderProjects() {
    const list = PROJECTS.filter((p) => filter === "all" || p.cat.includes(filter));
    const main = list.filter((p) => p.size !== "small");
    const small = list.filter((p) => p.size === "small");
    // Yarım kutular tek sayıdaysa sonuncusu tam satır olur, boşluk kalmaz
    const halves = main.filter((p) => p.size === "half");
    const last = halves.length % 2 ? halves[halves.length - 1] : null;
    $("featured").innerHTML = main.map((p) => card(p, p.size === "wide" || p === last)).join("");
    $("small").innerHTML = small.map((p) => card(p)).join("");
    $("smallTitle").hidden = !small.length;
    $("filters").innerHTML = CATS.map((c) => `<button type="button" data-cat="${c}" aria-pressed="${c === filter}">${UI[lang][c]}</button>`).join("");
    return list.length;
  }

  function render(keep) {
    const u = UI[lang];
    const dict = lang === "tr" ? TR : EN;
    document.documentElement.lang = lang;
    document.title = u.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = dict[el.dataset.i18n]));
    document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", dict[el.dataset.i18nLabel]));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("cv").href = `assets/Busra_Tekdemir_CV_${lang.toUpperCase()}.pdf`;
    $("mosaic").innerHTML = HERO.map((id) => `<a href="#p-${id}">${id === "curve" ? SCENES[id].replace("0 0 640 360", "200 0 330 360") : SCENES[id]}<span>${byId[id].name[lang]}</span></a>`).join("");
    $("layers").innerHTML = LAYERS.map((l) => `<div class="layer"><h3>${l[lang]}</h3><p>${l.tech}</p>${l.used.length
      ? `<p class="used">${u.used}${l.used.map((id) => `<a href="#p-${id}">${byId[id].name[lang]}</a>`).join(", ")}</p>` : ""}</div>`).join("");
    renderProjects();
    reveal(keep);
  }

  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    filter = b.dataset.cat;
    const n = renderProjects();
    reveal();
    $("count").textContent = UI[lang].shown(n);
    $("filters").querySelector(`[data-cat="${filter}"]`).focus({ preventScroll: true });
  });

  // Süzülmüş durumda gizli bir projeye bağlantı verilirse önce hepsini göster
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#p-"]');
    if (a && !document.querySelector(a.getAttribute("href"))) {
      filter = "all";
      renderProjects();
      reveal();
    }
  });

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("lang", lang); } catch {}
    render(true);
  }));

  $("copy").addEventListener("click", async () => {
    const u = UI[lang];
    try { await navigator.clipboard.writeText("busratekdemirr@gmail.com"); $("copy").textContent = u.copied; }
    catch { $("copy").textContent = u.copyFail; }
    setTimeout(() => ($("copy").textContent = (lang === "tr" ? TR : EN).copy), 2000);
  });

  // Dil: önce daha önceki seçim, yoksa tarayıcının dili
  try { lang = localStorage.getItem("lang") || ""; } catch { lang = ""; }
  if (lang !== "tr" && lang !== "en") lang = (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en";
  render();
  if (location.hash.startsWith("#p-")) document.querySelector(location.hash)?.scrollIntoView();
}
