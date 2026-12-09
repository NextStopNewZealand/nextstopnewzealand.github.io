/**
 * NEXT STOP: NEW ZEALAND — Interactive Controls
 * Handles: Language switching (zh-TW / en), Media hydration, Mobile Menu, FAQ Accordion
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  if (!window.TRANSLATIONS || !window.TRANSLATIONS[currentLang]) currentLang = "zh";

  function getValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  function hydrateMedia() {
    document.querySelectorAll("[data-media]").forEach((el) => {
      const key = el.getAttribute("data-media");
      if (window.MEDIA_ASSETS && window.MEDIA_ASSETS[key]) {
        el.setAttribute("src", window.MEDIA_ASSETS[key]);
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";

    const dict = window.TRANSLATIONS[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getValue(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isTarget = btn.getAttribute("data-lang-btn") === lang;
      btn.setAttribute("aria-pressed", String(isTarget));
      if (isTarget) {
        btn.classList.add("text-[#0D9488]", "font-semibold");
        btn.classList.remove("text-slate-400");
      } else {
        btn.classList.remove("text-[#0D9488]", "font-semibold");
        btn.classList.add("text-slate-400");
      }
    });

    if (activeArticleIndex !== null) {
      renderArticleModal(activeArticleIndex);
    }
  }

  function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.getAttribute("data-open") === "true";
        items.forEach((other) => {
          other.setAttribute("data-open", "false");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        item.setAttribute("data-open", String(!isOpen));
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener("click", () => {
      const isHidden = mobileNav.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!isHidden));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initLangSwitcher() {
    document.addEventListener("nsnz:langchange", (e) => {
      const targetLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      if (targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  }

  let activeArticleIndex = null;

  function renderArticleModal(index) {
    const modal = document.getElementById("journal-modal");
    if (!modal || index === null) return;
    const dict = window.TRANSLATIONS[currentLang];
    const item = dict && dict.journal && dict.journal.items ? dict.journal.items[index] : null;
    if (!item) return;

    const imgEl = document.getElementById("journal-modal-img");
    const tagEl = document.getElementById("journal-modal-tag");
    const metaEl = document.getElementById("journal-modal-meta");
    const titleEl = document.getElementById("journal-modal-title");
    const bodyEl = document.getElementById("journal-modal-body");

    if (imgEl && item.media && window.MEDIA_ASSETS[item.media]) {
      imgEl.src = window.MEDIA_ASSETS[item.media];
      imgEl.alt = item.title;
    }
    if (tagEl) tagEl.textContent = item.tag;
    if (metaEl) metaEl.textContent = item.meta;
    if (titleEl) titleEl.textContent = item.title;
    if (bodyEl && Array.isArray(item.sections)) {
      bodyEl.innerHTML = item.sections
        .map(
          (sec) => `
          <div class="space-y-2">
            <h4 class="text-base sm:text-lg font-bold text-slate-900">${sec.heading}</h4>
            <p class="text-sm sm:text-[15px] text-slate-600 leading-relaxed">${sec.body}</p>
          </div>`
        )
        .join("");
    }
  }

  function initJournalReader() {
    const modal = document.getElementById("journal-modal");
    if (!modal) return;

    const closeBtn = document.getElementById("journal-modal-close");
    const backdrop = document.getElementById("journal-modal-backdrop");

    function closeModal() {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
      activeArticleIndex = null;
    }

    const HOME_JOURNAL_SLUGS = [
      "new-zealand-supermarket-20-essentials",
      "aurora-australis-new-zealand-viewing-notes",
      "green-warrant-campervan-2026"
    ];
    document.querySelectorAll("[data-journal-open]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const idx = Number(trigger.getAttribute("data-journal-open"));
        const slug = HOME_JOURNAL_SLUGS[idx];
        if (slug) {
          window.location.href = `./article.html?slug=${encodeURIComponent(slug)}`;
          return;
        }
        activeArticleIndex = idx;
        renderArticleModal(idx);
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateMedia();
    initLangSwitcher();
    initFaqAccordion();
    initMobileMenu();
    initJournalReader();
    applyLanguage(currentLang);
  });
})();
