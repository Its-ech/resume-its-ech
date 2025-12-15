const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

$("#year").textContent = String(new Date().getFullYear());

const skills = {
  fa: [
    "Python",
    "Django (Junior)",
    "Node.js (Junior)",
    "JavaScript",
    "HTML",
    "CSS",
    "OWASP Top 10 (Basics)",
    "Git/GitHub",
    "AI tools"
  ],
  en: [
    "Python",
    "Django (Junior)",
    "Node.js (Junior)",
    "JavaScript",
    "HTML",
    "CSS",
    "OWASP Top 10 (Basics)",
    "Git/GitHub",
    "AI tools"
  ]
};

const projects = [
  {
    fa: {
      title: "Full JS Wallet Shop",
      desc: "فروشگاه چند صفحه‌ای با داشبورد، کیف پول، حساب کاربری، سبد خرید و چند تم.",
      tags: ["Vanilla JS", "Multi‑page", "UI/Flow"]
    },
    en: {
      title: "Full JS Wallet Shop",
      desc: "Multi‑page shop UI with dashboard, wallet, account, cart and multiple themes.",
      tags: ["Vanilla JS", "Multi‑page", "UI/Flow"]
    },
    github: "https://github.com/Its-ech/full-js-wallet-shop"
  },
  {
    fa: {
      title: "Alpha‑Code",
      desc: "پروژه مشارکتی/تیمی (Collaboration) برای تمرین ساخت و مدیریت کد در یک ریپو مشترک.",
      tags: ["Collaboration", "Teamwork", "GitHub"]
    },
    en: {
      title: "Alpha‑Code",
      desc: "A collaborative project to practice building and managing code in a shared repository.",
      tags: ["Collaboration", "Teamwork", "GitHub"]
    },
    github: "https://github.com/Its-ech/Alpha-Code"
  },
  {
    fa: {
      title: "Django Shop Practice",
      desc: "تمرین بک‌اند با Django برای یادگیری مسیر ساخت فروشگاه.",
      tags: ["Django", "Backend", "Learning"]
    },
    en: {
      title: "Django Shop Practice",
      desc: "Django backend practice project for learning a shop workflow.",
      tags: ["Django", "Backend", "Learning"]
    },
    github: "https://github.com/Its-ech/Django-Shop-Learning-Practice"
  }
];

const i18n = {
  fa: {
    name: "حمید",
    handle: "@Its-ech",
    title: "Junior Backend Developer (Security‑focused)",

    nav_resume: "رزومه",
    nav_story: "داستان من",
    nav_goals: "هدف‌ها",
    nav_skills: "مهارت‌ها",
    nav_projects: "پروژه‌ها",
    nav_contact: "ارتباط",

    download_cv: "دانلود رزومه PDF",

    github: "GitHub",
    email: "Email",
    telegram: "Telegram",

    hero_head: "مسیر بک‌اند و امنیت",
    hero_lead: "توسعه‌دهنده جونیورِ خودآموز با نگاه امنیتی. یادگیری با کمک هوش مصنوعی.",
    cta_projects: "مشاهده پروژه‌ها",
    cta_contact: "تماس",

    resume_h: "رزومه",
    resume_p:
      "من حمید هستم، ۲۴ ساله. توسعه‌دهنده جونیورِ خودآموز با تمرکز روی بک‌اند و امنیت وب. در مسیر یادگیری با JavaScript، Node.js و Django کار کرده‌ام و مفاهیم پایه OWASP Top 10 و آسیب‌پذیری‌های رایج وب را در حد درک و تمرین پروژه‌ای می‌شناسم. برای سرعت‌دادن به یادگیری و مدیریت پروژه‌ها از ابزارهای هوش مصنوعی به‌عنوان دستیار استفاده می‌کنم و هدفم ساخت سرویس‌های بک‌اند قابل اتکا با نگاه امنیتی است.",

    story_h: "داستان من",
    story_p:
      "مسیرم را با پروژه‌های کوچک شروع کردم و کم‌کم سراغ پروژه‌های کامل‌تر رفتم تا معماری، احراز هویت، داشبوردها و جریان‌های واقعی کاربر را تجربه کنم. الان تمرکزم روی تقویت بک‌اند، امنیت اپلیکیشن و نوشتن کد تمیز و قابل نگهداری است.",

    goals_h: "هدف‌ها",
    goals_short_h: "کوتاه‌مدت",
    goals_short_p: "شروع کار در یک تیم به‌عنوان جونیور بک‌اند با نگاه امنیتی و رشد در پروژه‌های واقعی.",
    goals_long_h: "بلندمدت",
    goals_long_p: "عمیق‌تر شدن در امنیت وب و سپس حرکت به سمت بک‌اند/امنیت در بلاک‌چین.",

    skills_h: "مهارت‌ها",
    skills_note: "Node.js و Django در حد Junior / Beginner.",

    projects_h: "پروژه‌ها",
    projects_sub: "پروژه‌های منتخب + لینک GitHub",
    view_github: "مشاهده در GitHub",

    contact_h: "ارتباط با من",
    contact_email_label: "ایمیل",
    contact_github_label: "گیت‌هاب",
    contact_telegram_label: "تلگرام",
    contact_email: "Email",
    contact_github: "GitHub",
    contact_telegram: "Telegram"
  },

  en: {
    name: "Hamid",
    handle: "@Its-ech",
    title: "Junior Backend Developer (Security‑focused)",

    nav_resume: "Resume",
    nav_story: "Story",
    nav_goals: "Goals",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",

    download_cv: "Download CV (PDF)",

    github: "GitHub",
    email: "Email",
    telegram: "Telegram",

    hero_head: "Backend & Security Journey",
    hero_lead: "Self‑taught junior backend developer with a security‑first mindset. AI‑assisted learning.",
    cta_projects: "View Projects",
    cta_contact: "Contact",

    resume_h: "Resume",
    resume_p:
      "I’m Hamid, 24. Self‑taught junior backend developer with a security‑focused mindset. I’ve worked with JavaScript, Node.js, and Django, and I’m familiar with OWASP Top 10 basics through hands‑on practice and projects. I use AI tools as a learning and productivity partner to manage tasks and improve faster, and my goal is to build reliable backend services with security in mind.",

    story_h: "My Story",
    story_p:
      "I started with small practice projects and gradually built more complete apps to understand real user flows, authentication, dashboards, and maintainable structure. Right now I’m focused on strengthening backend fundamentals and application security.",

    goals_h: "Goals",
    goals_short_h: "Short term",
    goals_short_p: "Join a team as a junior backend developer with a security‑first mindset and grow by shipping real features.",
    goals_long_h: "Long term",
    goals_long_p: "Deepen web security skills and later move toward blockchain backend/security.",

    skills_h: "Skills",
    skills_note: "Node.js and Django are at a junior/beginner level.",

    projects_h: "Projects",
    projects_sub: "Featured projects + GitHub links",
    view_github: "View on GitHub",

    contact_h: "Contact",
    contact_email_label: "Email",
    contact_github_label: "GitHub",
    contact_telegram_label: "Telegram",
    contact_email: "Email",
    contact_github: "GitHub",
    contact_telegram: "Telegram"
  }
};

// --- Smooth language switch helper
function switchWithFade(applyFn) {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.querySelector(".layout");
  if (!root || reduce) return applyFn();

  root.classList.add("is-switching");
  window.setTimeout(() => {
    applyFn();
    window.requestAnimationFrame(() => {
      root.classList.remove("is-switching");
    });
  }, 170);
}

function applyLang(lang) {
  const dict = i18n[lang] || i18n.fa;

  document.documentElement.lang = lang === "fa" ? "fa" : "en";
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  // Toggle indicator
  const indicator = $(".pill-indicator");
  indicator.style.left = (lang === "fa") ? "8px" : "calc(50% + 2px)";

  // Toggle button styles
  $("#btn-fa").style.color = lang === "fa" ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.65)";
  $("#btn-en").style.color = lang === "en" ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.65)";

  // i18n text
  $$("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  // skills
  const skillsWrap = $("#skillsChips");
  skillsWrap.innerHTML = "";
  (skills[lang] || skills.fa).forEach(s => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = s;
    skillsWrap.appendChild(chip);
  });

  // projects
  const grid = $("#projectsGrid");
  grid.innerHTML = "";
  projects.forEach(p => {
    const data = p[lang] || p.fa;

    const card = document.createElement("div");
    card.className = "card project-card";

    const h = document.createElement("h3");
    h.textContent = data.title;

    const d = document.createElement("p");
    d.textContent = data.desc;

    const meta = document.createElement("div");
    meta.className = "meta";
    data.tags.forEach(t => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      meta.appendChild(tag);
    });

    const actions = document.createElement("div");
    actions.className = "contact-actions";
    actions.style.marginTop = "12px";

    const gh = document.createElement("a");
    gh.className = "btn outline";
    gh.href = p.github;
    gh.target = "_blank";
    gh.rel = "noreferrer";
    gh.textContent = dict.view_github;

    actions.appendChild(gh);

    card.appendChild(h);
    card.appendChild(d);
    card.appendChild(meta);
    card.appendChild(actions);

    grid.appendChild(card);
  });

  localStorage.setItem("lang", lang);
}

function setLang(lang) {
  switchWithFade(() => applyLang(lang));
}

// Active section indicator
const navItems = $$(".nav-item");
const sections = navItems
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const obs = new IntersectionObserver((entries) => {
  const visible = entries
    .filter(e => e.isIntersecting)
    .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (!visible) return;

  const id = visible.target.id;
  navItems.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + id);
  });
}, { root: null, threshold: [0.2, 0.35, 0.55] });

sections.forEach(s => obs.observe(s));

// Buttons
$("#btn-fa").addEventListener("click", () => setLang("fa"));
$("#btn-en").addEventListener("click", () => setLang("en"));

// Default lang
const saved = localStorage.getItem("lang");
applyLang(saved === "en" ? "en" : "fa");

// CV button: فعلاً خالی (بعداً لینک PDF رو بذار)
$("#downloadCvBtn").addEventListener("click", (e) => {
  // اگر لینک واقعی گذاشتی، این دو خط رو پاک کن
  e.preventDefault();
});
