(function () {
  "use strict";

  const doc = document;
  const html = doc.documentElement;
  const cfg = window.SITE_CONFIG || {};
  const dict = window.I18N || {};

  html.classList.add("js-enabled");

  // SVG icons for store buttons
  const PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.43V3.244c0-.55.226-1.064.609-1.43zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>';
  const APPLE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.62.71-1.16 1.87-1.01 2.97 1.07.08 2.16-.54 2.83-1.34z"/></svg>';

  let activeCategory = "all";
  let currentLang = detectLanguage();

  function detectLanguage() {
    if (html.dataset.fixedLang) {
      return html.dataset.fixedLang;
    }
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "es" || paramLang === "en") return paramLang;
    try {
      const saved = localStorage.getItem("littleroom_lang");
      if (saved === "es" || saved === "en") return saved;
    } catch (_) {}
    return cfg.defaultLang || "es";
  }

  function t(key) {
    const langDict = dict[currentLang] || dict.es || {};
    return langDict[key] || (dict.es && dict.es[key]) || key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const toast = doc.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function hydrateConfigBindings() {
    const email = cfg.supportEmail || "giovanni.fabian@outlook.com";
    doc.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = email;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + email);
      }
    });
    doc.querySelectorAll("[data-config-email-href]").forEach((el) => {
      el.setAttribute("href", "mailto:" + email);
    });
    doc.querySelectorAll("[data-config-studio]").forEach((el) => {
      el.textContent = cfg.studioName || "LittleRoom";
    });
    doc.querySelectorAll("[data-config-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
    doc.querySelectorAll("[data-config-github]").forEach((el) => {
      if (cfg.githubRepo) el.setAttribute("href", cfg.githubRepo);
    });
  }

  function renderHeroStoreButtons() {
    const holder = doc.getElementById("hero-store-buttons");
    if (!holder || !cfg.featuredGame) return;
    const fg = cfg.featuredGame;

    const playHtml = fg.playStoreUrl
      ? `<a class="store-badge" href="${escapeHtml(fg.playStoreUrl)}" target="_blank" rel="noopener noreferrer">${PLAY_SVG}<span class="store-meta"><span class="store-label">${escapeHtml(t("hero.storeLiveLabel"))}</span><span class="store-name">Google Play</span></span></a>`
      : `<span class="store-badge is-soon" aria-disabled="true">${PLAY_SVG}<span class="store-meta"><span class="store-label">${escapeHtml(t("hero.storeSoonLabel"))}</span><span class="store-name">Google Play</span></span></span>`;

    const appleHtml = fg.appStoreUrl
      ? `<a class="store-badge" href="${escapeHtml(fg.appStoreUrl)}" target="_blank" rel="noopener noreferrer">${APPLE_SVG}<span class="store-meta"><span class="store-label">${escapeHtml(t("hero.storeLiveLabel"))}</span><span class="store-name">App Store</span></span></a>`
      : `<span class="store-badge is-soon" aria-disabled="true">${APPLE_SVG}<span class="store-meta"><span class="store-label">${escapeHtml(t("hero.storeSoonLabel"))}</span><span class="store-name">App Store</span></span></span>`;

    holder.innerHTML = playHtml + appleHtml;
  }

  function renderGamesCatalog() {
    const grid = doc.getElementById("games-grid");
    if (!grid || !Array.isArray(cfg.games)) return;

    const filtered = cfg.games.filter((g) => activeCategory === "all" || g.category === activeCategory);

    const cardsHtml = filtered.map((game) => {
      const badge = (game.badge && (game.badge[currentLang] || game.badge.es)) || "";
      const summary = (game.summary && (game.summary[currentLang] || game.summary.es)) || "";
      const tags = (game.tags && (game.tags[currentLang] || game.tags.es)) || [];
      const isLive = game.status === "live";
      const statusText = isLive ? t("status.live") : t("status.soon");

      const playBtn = game.playStoreUrl
        ? `<a class="store-badge store-badge-compact" href="${escapeHtml(game.playStoreUrl)}" target="_blank" rel="noopener noreferrer">${PLAY_SVG}<span>${escapeHtml(t("card.playStore"))}</span></a>`
        : `<span class="store-badge store-badge-compact is-soon">${PLAY_SVG}<span>${escapeHtml(t("card.playStore"))} · ${escapeHtml(t("card.comingSoon"))}</span></span>`;

      const appleBtn = game.appStoreUrl
        ? `<a class="store-badge store-badge-compact" href="${escapeHtml(game.appStoreUrl)}" target="_blank" rel="noopener noreferrer">${APPLE_SVG}<span>${escapeHtml(t("card.appStore"))}</span></a>`
        : `<span class="store-badge store-badge-compact is-soon">${APPLE_SVG}<span>${escapeHtml(t("card.appStoreSoon"))}</span></span>`;

      const miniIcon = game.icon
        ? `<img class="game-mini-icon" src="${escapeHtml(game.icon)}" alt="" width="38" height="38" loading="lazy">`
        : "";

      return `
        <article class="game-card" data-accent="${escapeHtml(game.accent || "cyan")}" data-category="${escapeHtml(game.category)}">
          <div class="game-media">
            <img src="${escapeHtml(game.image)}" alt="${escapeHtml(game.title)}" loading="lazy" width="640" height="360">
            <div class="game-media-overlay"></div>
            <span class="game-badge">${escapeHtml(badge)}</span>
            <span class="game-status ${isLive ? "live" : "soon"}">${escapeHtml(statusText)}</span>
          </div>
          <div class="game-body">
            <div class="game-title-row">
              ${miniIcon}
              <h3>${escapeHtml(game.title)}</h3>
            </div>
            <p class="game-desc">${escapeHtml(summary)}</p>
            <div class="game-tags">
              ${tags.map((tag) => `<span class="game-tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="game-card-foot">
              ${playBtn}
              ${appleBtn}
            </div>
          </div>
        </article>`;
    }).join("");

    const upcomingSlot = `
      <div class="upcoming-slot">
        <div>
          <h3>${escapeHtml(t("upcoming.title"))}</h3>
          <p>${escapeHtml(t("upcoming.desc"))}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="support">${escapeHtml(t("upcoming.cta"))}</a>
      </div>`;

    grid.innerHTML = cardsHtml + upcomingSlot;
  }

  function applyLanguage(lang) {
    if (html.dataset.fixedLang) return;
    currentLang = lang === "en" ? "en" : "es";
    html.lang = currentLang;
    try {
      localStorage.setItem("littleroom_lang", currentLang);
    } catch (_) {}

    doc.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[currentLang] && dict[currentLang][key] !== undefined) {
        el.textContent = dict[currentLang][key];
      }
    });

    doc.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[currentLang] && dict[currentLang][key] !== undefined) {
        el.setAttribute("placeholder", dict[currentLang][key]);
      }
    });

    // Support page bilingual blocks (show matching language blocks cleanly)
    doc.querySelectorAll("[data-lang-block]").forEach((el) => {
      el.hidden = el.getAttribute("data-lang-block") !== currentLang;
    });

    // Update toggle buttons
    doc.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-set-lang") === currentLang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    renderHeroStoreButtons();
    renderGamesCatalog();
  }

  function bindLanguageSwitchers() {
    doc.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-set-lang"));
      });
    });
  }

  function bindFilters() {
    doc.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter") || "all";
        doc.querySelectorAll("[data-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderGamesCatalog();
      });
    });
  }

  function bindMobileMenu() {
    const toggle = doc.getElementById("menu-toggle");
    const drawer = doc.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function bindCopyEmail() {
    doc.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = cfg.supportEmail || "giovanni.fabian@outlook.com";
        try {
          await navigator.clipboard.writeText(email);
          showToast(t("support.toastCopied") || "Copied: " + email);
        } catch (_) {
          window.prompt("Copy email:", email);
        }
      });
    });
  }

  function bindSupportForm() {
    const form = doc.getElementById("support-form");
    const status = doc.getElementById("form-status");
    if (!form || !status) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const email = cfg.supportEmail || "giovanni.fabian@outlook.com";

      const isLocal = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
      if (!isLocal) {
        try {
          const body = new URLSearchParams(formData).toString();
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body
          });
          if (res.ok) {
            status.textContent = t("support.sentMsg");
            status.classList.add("show");
            form.reset();
            return;
          }
        } catch (_) {
          // Fall through cleanly to mailto
        }
      }

      const subject = `[${formData.get("game") || "LittleRoom"}] ${formData.get("topic") || "Support"} — ${formData.get("name") || ""}`;
      const bodyText = `Name: ${formData.get("name") || ""}\nEmail: ${formData.get("email") || ""}\nGame: ${formData.get("game") || ""}\nTopic: ${formData.get("topic") || ""}\n\n${formData.get("message") || ""}`;
      const mailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      status.textContent = t("support.mailtoFallback");
      status.classList.add("show");
      window.location.href = mailto;
    });
  }

  function initReveal() {
    const nodes = doc.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    nodes.forEach((n) => observer.observe(n));
  }

  // Boot
  hydrateConfigBindings();
  bindLanguageSwitchers();
  bindFilters();
  bindMobileMenu();
  bindCopyEmail();
  bindSupportForm();
  if (!html.dataset.fixedLang) {
    applyLanguage(currentLang);
  }
  initReveal();
})();
