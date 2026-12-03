/**
 * NEXT STOP: NEW ZEALAND — Legal, Privacy & Copyright Page Controller
 * 渲染無邊框雜誌條文排版（Borderless Editorial Legal Layout），支援繁中 | EN 雙語即時切換。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";

  function renderLegal() {
    const isZh = currentLang === "zh";
    const cfg = window.LEGAL_CONFIG || {};
    const articles = window.LEGAL_ARTICLES || [];

    const updatedEl = document.getElementById("legal-updated");
    const introEl = document.getElementById("legal-intro");
    const container = document.getElementById("legal-articles-container");
    const contactEl = document.getElementById("legal-contact-box");

    if (updatedEl) updatedEl.textContent = isZh ? cfg.LAST_UPDATED_ZH : cfg.LAST_UPDATED_EN;
    if (introEl) introEl.textContent = isZh ? cfg.INTRO_ZH : cfg.INTRO_EN;

    if (container) {
      container.innerHTML = articles
        .map((art) => {
          const paragraphs = (isZh ? art.bodyZh : art.bodyEn)
            .map((p) => `<p class="text-sm sm:text-[15px] text-[#141514]/85 leading-[1.9]">${p}</p>`)
            .join("");

          return `
            <article id="${art.id}" class="py-10 sm:py-12 border-t border-[#E2E4E3] scroll-mt-28">
              <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-2">
                ${art.enTitle}
              </p>
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug mb-5">
                ${isZh ? art.zhTitle : art.enTitle}
              </h2>
              <div class="space-y-4">
                ${paragraphs}
              </div>
            </article>`;
        })
        .join("");
    }

    if (contactEl && cfg.CONTACT_EMAIL) {
      contactEl.innerHTML = `
        <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141514] mb-2">
          ${isZh ? "OFFICIAL CONTACT / 權利與法務聯繫窗口" : "OFFICIAL CONTACT / LEGAL & RIGHTS DESK"}
        </p>
        <p class="text-sm text-[#5E6260] leading-relaxed mb-3">
          ${
            isZh
              ? "如需進行圖片權利通報（48 小時內處理）、著作權授權洽詢或隱私權相關聯繫，請寄信至："
              : "For image takedown notices (handled within 48 hours), copyright permissions, or privacy inquiries, please email:"
          }
        </p>
        <a href="mailto:${cfg.CONTACT_EMAIL}" class="editorial-link text-sm font-semibold tracking-wider text-[#141514]">
          ${cfg.CONTACT_EMAIL}
        </a>`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLegal();
    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderLegal();
    });
  });
})();
