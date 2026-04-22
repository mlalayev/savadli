const toastEl = document.getElementById("toast");
const langSelect = document.getElementById("langSelect");

const I18N = {
  en: {
    "header.profile": "Profile",
    "lang.label": "Language",
    "hero.pill": "One umbrella. One profile. All progress.",
    "hero.title": "Savadli — one account for every platform.",
    "hero.lead":
      "Create one account and use it across Programming, English (IELTS/SAT), and Abituriyent. Badges, coins, and diplomas stay in one profile.",
    "hero.ctaPrimary": "Explore platforms",
    "hero.ctaAccount": "Create account / Login",
    "hero.ctaSecondary": "Copy share link",
    "metrics.account": "Account",
    "metrics.platforms": "Platforms",
    "metrics.progress": "Progress",
    "panel.title": "Platforms",
    "panel.subtitle": "Pick a branch to open",
    "panel.status": "Live",
    "cards.code.title": "Programming",
    "cards.code.desc": "Learn to code, solve tasks, build projects, and track your progress.",
    "cards.code.cta": "Open",
    "cards.eng.title": "English",
    "cards.eng.desc": "IELTS + SAT prep, vocabulary, speaking practice, and study streaks.",
    "cards.eng.cta": "Open",
    "cards.abi.title": "Abituriyent",
    "cards.abi.desc": "For abituriyents: subjects, tests, progress tracking, and roadmap.",
    "cards.abi.cta": "Open",
    "notes.oneAccountTitle": "One account across all branches",
    "notes.oneAccountText": "Shared profile and sign-in for all Savadli subdomains.",
    "notes.rewardsTitle": "Badges, coins, diplomas",
    "notes.rewardsText": "Achievements in one place, progress per platform.",
    "footer.platforms": "Platforms",
    "footer.account": "One account",
    toastCopied: "Link copied.",
  },
  ru: {
    "header.profile": "Профиль",
    "lang.label": "Язык",
    "hero.pill": "Один зонтик. Один профиль. Весь прогресс.",
    "hero.title": "Savadli — один аккаунт для всех платформ.",
    "hero.lead":
      "Создайте один аккаунт и используйте его для Программирования, Английского (IELTS/SAT) и Abituriyent. Значки, монеты и дипломы — в одном профиле.",
    "hero.ctaPrimary": "Открыть платформы",
    "hero.ctaAccount": "Регистрация / Вход",
    "hero.ctaSecondary": "Скопировать ссылку",
    "metrics.account": "Аккаунт",
    "metrics.platforms": "Платформы",
    "metrics.progress": "Прогресс",
    "panel.title": "Платформы",
    "panel.subtitle": "Выберите раздел",
    "panel.status": "Онлайн",
    "cards.code.title": "Программирование",
    "cards.code.desc": "Учитесь кодить, решайте задачи, делайте проекты и следите за прогрессом.",
    "cards.code.cta": "Открыть",
    "cards.eng.title": "Английский",
    "cards.eng.desc": "Подготовка к IELTS и SAT, словарь, speaking и учебные серии.",
    "cards.eng.cta": "Открыть",
    "cards.abi.title": "Abituriyent",
    "cards.abi.desc": "Для абитуриентов: предметы, тесты, прогресс и дорожная карта.",
    "cards.abi.cta": "Открыть",
    "notes.oneAccountTitle": "Один аккаунт для всех веток",
    "notes.oneAccountText": "Единый профиль и вход для всех поддоменов Savadli.",
    "notes.rewardsTitle": "Значки, монеты, дипломы",
    "notes.rewardsText": "Достижения в одном месте, прогресс — по платформам.",
    "footer.platforms": "Платформы",
    "footer.account": "Один аккаунт",
    toastCopied: "Ссылка скопирована.",
  },
  az: {
    "header.profile": "Profil",
    "lang.label": "Dil",
    "hero.pill": "Bir çətir. Bir profil. Bütün irəliləyiş.",
    "hero.title": "Savadli — bütün platformalar üçün bir hesab.",
    "hero.lead":
      "Bir hesab yaradın və onu Proqramlaşdırma, İngilis dili (IELTS/SAT) və Abituriyent üçün istifadə edin. Nişanlar, coin-lər və diplomlar bir profildə qalır.",
    "hero.ctaPrimary": "Platformalara bax",
    "hero.ctaAccount": "Hesab yarat / Giriş",
    "hero.ctaSecondary": "Linki kopyala",
    "metrics.account": "Hesab",
    "metrics.platforms": "Platforma",
    "metrics.progress": "İrəliləyiş",
    "panel.title": "Platformalar",
    "panel.subtitle": "Bir bölmə seçin",
    "panel.status": "Aktiv",
    "cards.code.title": "Proqramlaşdırma",
    "cards.code.desc": "Kod öyrən, tapşırıqları həll et, layihələr qur və irəliləyişini izlə.",
    "cards.code.cta": "Aç",
    "cards.eng.title": "İngilis dili",
    "cards.eng.desc": "IELTS + SAT hazırlığı, söz ehtiyatı, speaking və streak-lər.",
    "cards.eng.cta": "Aç",
    "cards.abi.title": "Abituriyent",
    "cards.abi.desc": "Abituriyentlər üçün: fənlər, testlər, irəliləyiş və roadmap.",
    "cards.abi.cta": "Aç",
    "notes.oneAccountTitle": "Bütün bölmələr üçün bir hesab",
    "notes.oneAccountText": "Savadli subdomenləri üçün vahid profil və giriş.",
    "notes.rewardsTitle": "Nişanlar, coin-lər, diplomlar",
    "notes.rewardsText": "Nailiyyətlər bir yerdə, progress isə platformalara görə.",
    "footer.platforms": "Platformalar",
    "footer.account": "Bir hesab",
    toastCopied: "Link kopyalandı.",
  },
};

function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("is-on");
  window.clearTimeout(toastEl.__t);
  toastEl.__t = window.setTimeout(() => toastEl.classList.remove("is-on"), 1800);
}

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

async function copyShareLink() {
  const url = new URL(window.location.href);
  url.hash = "platforms";
  const text = url.toString();

  try {
    await navigator.clipboard.writeText(text);
    toast(getT("toastCopied"));
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast(getT("toastCopied"));
  }
}

function getSavedLang() {
  const saved = window.localStorage.getItem("savadli_lang");
  if (saved === "en" || saved === "ru" || saved === "az") return saved;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("az")) return "az";
  return "en";
}

function getT(key) {
  const lang = document.documentElement.dataset.lang || "en";
  return I18N[lang]?.[key] ?? I18N.en[key] ?? key;
}

function applyI18n(lang) {
  const safe = lang in I18N ? lang : "en";
  document.documentElement.dataset.lang = safe;
  document.documentElement.lang = safe;
  window.localStorage.setItem("savadli_lang", safe);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    const value = I18N[safe]?.[key] ?? I18N.en[key];
    if (typeof value === "string") el.textContent = value;
  });

  if (langSelect) langSelect.value = safe;
}

function wireUp() {
  setYear();

  const btn = document.getElementById("copyShareLink");
  if (btn) btn.addEventListener("click", copyShareLink);

  applyI18n(getSavedLang());
  if (langSelect) {
    langSelect.addEventListener("change", (e) => applyI18n(e.target.value));
  }

  // Nicer in-page navigation for the umbrella page.
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  });
}

wireUp();
