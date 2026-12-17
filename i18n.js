(function () {
  var LANG_KEY = "lesto_lang";
  var THEME_KEY = "lesto_theme";
  var VALID_THEMES = ["system", "light", "dark"];

  var LOCALES = [
    { code: "en", native: "English", short: "EN", dir: "ltr" },
    { code: "zh-CN", native: "简体中文", short: "简中", dir: "ltr" },
    { code: "zh-TW", native: "繁體中文", short: "繁中", dir: "ltr" },
    { code: "ja", native: "日本語", short: "日本語", dir: "ltr" },
    { code: "ko", native: "한국어", short: "한국어", dir: "ltr" },
    { code: "fr", native: "Français", short: "FR", dir: "ltr" },
    { code: "de", native: "Deutsch", short: "DE", dir: "ltr" },
    { code: "es", native: "Español", short: "ES", dir: "ltr" },
    { code: "it", native: "Italiano", short: "IT", dir: "ltr" },
    { code: "pt-BR", native: "Português", short: "PT", dir: "ltr" },
    { code: "ru", native: "Русский", short: "RU", dir: "ltr" },
    { code: "nl", native: "Nederlands", short: "NL", dir: "ltr" },
    { code: "sv", native: "Svenska", short: "SV", dir: "ltr" },
    { code: "pl", native: "Polski", short: "PL", dir: "ltr" },
    { code: "tr", native: "Türkçe", short: "TR", dir: "ltr" },
    { code: "ar", native: "العربية", short: "AR", dir: "rtl" },
    { code: "th", native: "ไทย", short: "TH", dir: "ltr" },
    { code: "vi", native: "Tiếng Việt", short: "VI", dir: "ltr" },
    { code: "id", native: "Bahasa Indonesia", short: "ID", dir: "ltr" },
    { code: "hi", native: "हिन्दी", short: "HI", dir: "ltr" }
  ];

  var LOCALE_MAP = {};
  for (var i = 0; i < LOCALES.length; i++) {
    LOCALE_MAP[LOCALES[i].code] = LOCALES[i];
  }

  var cache = {};
  var currentLang = "en";
  var currentDict = null;
  var currentThemePref = "system";
  var mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  /* ---------- Theme Management ---------- */

  function readSavedTheme() {
    try {
      var v = localStorage.getItem(THEME_KEY);
      if (VALID_THEMES.indexOf(v) !== -1) return v;
    } catch (_) {}
    return "system";
  }

  function resolveTheme(pref) {
    if (pref === "light" || pref === "dark") return pref;
    return mediaQuery && mediaQuery.matches ? "dark" : "light";
  }

  function applyTheme(pref, persist) {
    if (VALID_THEMES.indexOf(pref) === -1) pref = "system";
    currentThemePref = pref;
    var resolved = resolveTheme(pref);
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-pref", pref);

    if (persist) {
      try {
        if (pref === "system") {
          localStorage.removeItem(THEME_KEY);
        } else {
          localStorage.setItem(THEME_KEY, pref);
        }
      } catch (_) {}
    }

    var btns = document.querySelectorAll("[data-set-theme]");
    for (var j = 0; j < btns.length; j++) {
      var isActive = btns[j].getAttribute("data-set-theme") === pref;
      btns[j].classList.toggle("active", isActive);
      btns[j].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  /* ---------- Language Detection & Loading ---------- */

  function normalizeLang(raw) {
    if (!raw) return null;
    var tag = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (!tag) return null;

    if (tag === "zh-tw" || tag === "zh-hk" || tag === "zh-mo" || tag.indexOf("zh-hant") === 0) {
      return "zh-TW";
    }
    if (tag === "zh" || tag === "zh-cn" || tag === "zh-sg" || tag.indexOf("zh-hans") === 0 || tag.indexOf("zh-") === 0) {
      return "zh-CN";
    }
    if (tag === "pt" || tag.indexOf("pt-") === 0) {
      return "pt-BR";
    }

    var primary = tag.split("-")[0];
    if (LOCALE_MAP[primary]) return primary;

    for (var k = 0; k < LOCALES.length; k++) {
      if (LOCALES[k].code.toLowerCase() === tag) return LOCALES[k].code;
    }
    return null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalizeLang(params.get("lang"));
      if (fromQuery) {
        try { localStorage.setItem(LANG_KEY, fromQuery); } catch (_) {}
        return fromQuery;
      }
    } catch (_) {}

    try {
      var saved = normalizeLang(localStorage.getItem(LANG_KEY));
      if (saved) return saved;
    } catch (_) {}

    var navLangs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];

    for (var idx = 0; idx < navLangs.length; idx++) {
      var matched = normalizeLang(navLangs[idx]);
      if (matched) return matched;
    }
    return "en";
  }

  function fetchLocale(code) {
    if (cache[code]) return Promise.resolve(cache[code]);
    return fetch("/locales/" + code + ".json?v=3", { cache: "default" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        cache[code] = data;
        return data;
      });
  }

  function t(key) {
    if (currentDict && currentDict[key] !== undefined) return currentDict[key];
    if (cache.en && cache.en[key] !== undefined) return cache.en[key];
    return null;
  }

  function updateLangControls(code) {
    var meta = LOCALE_MAP[code] || LOCALE_MAP.en;
    var labels = document.querySelectorAll("[data-lang-current]");
    for (var a = 0; a < labels.length; a++) {
      labels[a].textContent = meta.native;
    }
    var shortLabels = document.querySelectorAll("[data-lang-short]");
    for (var b = 0; b < shortLabels.length; b++) {
      shortLabels[b].textContent = meta.short;
    }
    var options = document.querySelectorAll("[data-lang-option]");
    for (var c = 0; c < options.length; c++) {
      var active = options[c].getAttribute("data-lang-option") === code;
      options[c].classList.toggle("active", active);
      options[c].setAttribute("aria-selected", active ? "true" : "false");
    }
  }

  function renderDict(code, dict) {
    var meta = LOCALE_MAP[code] || LOCALE_MAP.en;
    currentLang = code;
    currentDict = dict;
    document.documentElement.lang = code;
    document.documentElement.dir = meta.dir || "ltr";

    var pageType = document.body.getAttribute("data-page") || "home";
    var titleKey = pageType === "privacy" ? "_title_privacy" : "_title_home";
    var descKey = pageType === "privacy" ? "_desc_privacy" : "_desc_home";

    if (dict[titleKey]) document.title = dict[titleKey];
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl && dict[descKey]) descEl.setAttribute("content", dict[descKey]);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var n = 0; n < nodes.length; n++) {
      var el = nodes[n];
      var key = el.getAttribute("data-i18n");
      var val = dict[key];
      if (val !== undefined) {
        if (el.hasAttribute("data-i18n-html")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    }

    var titles = document.querySelectorAll("[data-i18n-title]");
    for (var m = 0; m < titles.length; m++) {
      var tEl = titles[m];
      var tKey = tEl.getAttribute("data-i18n-title");
      if (dict[tKey] !== undefined) {
        tEl.setAttribute("title", dict[tKey]);
        tEl.setAttribute("aria-label", dict[tKey]);
      }
    }

    updateLangControls(code);
    document.documentElement.removeAttribute("data-i18n-loading");
  }

  function applyLang(code, persist) {
    var normalized = normalizeLang(code) || "en";
    if (persist) {
      try { localStorage.setItem(LANG_KEY, normalized); } catch (_) {}
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", normalized);
        window.history.replaceState(null, "", url.toString());
      } catch (_) {}
    }

    if (normalized === "en" && !currentDict) {
      currentLang = "en";
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      updateLangControls("en");
      document.documentElement.removeAttribute("data-i18n-loading");
      return;
    }

    fetchLocale(normalized)
      .then(function (dict) {
        renderDict(normalized, dict);
      })
      .catch(function () {
        if (normalized !== "en") {
          fetchLocale("en").then(function (enDict) {
            renderDict("en", enDict);
          }).catch(function () {
            document.documentElement.removeAttribute("data-i18n-loading");
          });
        } else {
          document.documentElement.removeAttribute("data-i18n-loading");
        }
      });
  }

  /* ---------- UI Picker Construction & Events ---------- */

  function buildLanguageMenus() {
    var menus = document.querySelectorAll("[data-lang-menu]");
    for (var m = 0; m < menus.length; m++) {
      var menu = menus[m];
      menu.innerHTML = "";
      for (var idx = 0; idx < LOCALES.length; idx++) {
        var loc = LOCALES[idx];
        var item = document.createElement("button");
        item.type = "button";
        item.className = "lang-option";
        item.setAttribute("role", "option");
        item.setAttribute("data-lang-option", loc.code);
        item.setAttribute("lang", loc.code);
        item.setAttribute("dir", loc.dir);
        item.innerHTML = '<span class="lang-option-name">' + loc.native + '</span><span class="lang-option-check" aria-hidden="true">&#10003;</span>';
        menu.appendChild(item);
      }
    }
  }

  function closeAllMenus() {
    var wrappers = document.querySelectorAll(".lang-picker.open");
    for (var w = 0; w < wrappers.length; w++) {
      wrappers[w].classList.remove("open");
      var trig = wrappers[w].querySelector(".lang-trigger");
      if (trig) trig.setAttribute("aria-expanded", "false");
    }
  }

  function bindEvents() {
    var triggers = document.querySelectorAll(".lang-trigger");
    for (var tIdx = 0; tIdx < triggers.length; tIdx++) {
      triggers[tIdx].addEventListener("click", function (e) {
        e.stopPropagation();
        var picker = this.closest(".lang-picker");
        var willOpen = !picker.classList.contains("open");
        closeAllMenus();
        if (willOpen) {
          picker.classList.add("open");
          this.setAttribute("aria-expanded", "true");
        }
      });
    }

    document.addEventListener("click", function (e) {
      var opt = e.target.closest("[data-lang-option]");
      if (opt) {
        var code = opt.getAttribute("data-lang-option");
        applyLang(code, true);
        closeAllMenus();
        return;
      }
      if (!e.target.closest(".lang-picker")) {
        closeAllMenus();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllMenus();
    });

    var themeBtns = document.querySelectorAll("[data-set-theme]");
    for (var tb = 0; tb < themeBtns.length; tb++) {
      themeBtns[tb].addEventListener("click", function () {
        applyTheme(this.getAttribute("data-set-theme"), true);
      });
    }

    if (mediaQuery) {
      var onMediaChange = function () {
        if (currentThemePref === "system") {
          applyTheme("system", false);
        }
      };
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", onMediaChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(onMediaChange);
      }
    }

    var copyBtn = document.getElementById("copy-cli");
    var pre = document.getElementById("cli-snippet");
    if (copyBtn && pre) {
      copyBtn.addEventListener("click", function () {
        var text = pre.innerText;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = t("qs.copied") || "Copied";
            setTimeout(function () {
              copyBtn.textContent = t("qs.copy") || "Copy";
            }, 1800);
          });
        }
      });
    }
  }

  buildLanguageMenus();
  applyTheme(readSavedTheme(), false);
  bindEvents();
  applyLang(detectInitialLang(), false);
})();
