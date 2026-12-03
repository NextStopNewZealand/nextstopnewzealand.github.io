/**
 * NEXT STOP: NEW ZEALAND — 40-Article Journal Filter, Search & Editorial Reader
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeCat = "all";
  let searchQuery = "";
  let activeModalId = null;

  function getCatLabel(catId) {
    const found = (window.JOURNAL_CATEGORIES || []).find((c) => c.id === catId);
    return found ? (currentLang === "zh" ? found.zh : found.en) : "";
  }

  function renderCategories() {
    const wrap = document.getElementById("journal-cat-filters");
    if (!wrap || !window.JOURNAL_CATEGORIES) return;

    wrap.innerHTML = window.JOURNAL_CATEGORIES.map((c) => {
      const isActive = c.id === activeCat;
      return `<button type="button" data-jcat="${c.id}" class="px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
        isActive ? "bg-[#0F2E26] text-white" : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#0F2E26]"
      }">${currentLang === "zh" ? c.zh : c.en}</button>`;
    }).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-jcat");
        renderCategories();
        renderList();
      });
    });
  }

  function renderFeatured() {
    const wrap = document.getElementById("journal-featured-slot");
    if (!wrap || !window.JOURNAL_ARTICLES) return;
    const lead = window.JOURNAL_ARTICLES[0];
    const isZh = currentLang === "zh";

    wrap.innerHTML = `
      <article class="photo-card group bg-white rounded-2xl border border-[#E5E7E6] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-7 aspect-[16/10] lg:aspect-auto min-h-[280px] overflow-hidden bg-[#E5E7E6] cursor-pointer" data-open-article="${lead.id}">
          <img src="${lead.img}" alt="${isZh ? lead.titleZh : lead.titleEn}" class="w-full h-full object-cover" />
        </div>
        <div class="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
          <div class="flex items-center gap-3 text-xs mb-3">
            <span class="px-2.5 py-0.5 rounded bg-[#EBF0EE] text-[#0F2E26] font-semibold">${isZh ? "精選深度長文" : "Featured Essay"}</span>
            <span class="text-slate-400">${isZh ? lead.readZh : lead.readEn}</span>
          </div>
          <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#111815] leading-snug mb-3 group-hover:text-[#0F2E26] transition-colors cursor-pointer" data-open-article="${lead.id}">
            ${isZh ? lead.titleZh : lead.titleEn}
          </h2>
          <p class="text-sm text-[#5C6661] leading-relaxed mb-6">${isZh ? lead.excerptZh : lead.excerptEn}</p>
          <div>
            <button type="button" data-open-article="${lead.id}" class="editorial-link text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer">
              ${isZh ? "展開閱讀全文" : "Read Full Essay"}
            </button>
          </div>
        </div>
      </article>`;

    bindModalTriggers(wrap);
  }

  function renderList() {
    const grid = document.getElementById("journal-articles-grid");
    if (!grid || !window.JOURNAL_ARTICLES) return;

    const q = searchQuery.trim().toLowerCase();
    const isZh = currentLang === "zh";

    const filtered = window.JOURNAL_ARTICLES.filter((a) => {
      const matchCat = activeCat === "all" || a.cat === activeCat;
      const matchQ =
        !q ||
        a.titleZh.toLowerCase().includes(q) ||
        a.titleEn.toLowerCase().includes(q) ||
        a.excerptZh.toLowerCase().includes(q) ||
        a.excerptEn.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const readBtnText = isZh ? "閱讀筆記" : "Read Note";

    grid.innerHTML = filtered
      .map((a) => {
        const title = isZh ? a.titleZh : a.titleEn;
        const excerpt = isZh ? a.excerptZh : a.excerptEn;
        const readTime = isZh ? a.readZh : a.readEn;
        const catLabel = getCatLabel(a.cat);

        return `
        <article class="bg-white rounded-xl border border-[#E5E7E6] p-6 flex flex-col justify-between hover:border-[#0F2E26]/40 transition-colors">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] mb-2.5">
              <span class="font-semibold text-[#1B4338]">${catLabel}</span>
              <span class="text-slate-400">${readTime}</span>
            </div>
            <h3 class="font-serif-editorial text-xl font-semibold text-[#111815] leading-snug mb-2.5 cursor-pointer hover:text-[#0F2E26]" data-open-article="${a.id}">${title}</h3>
            <p class="text-sm text-[#5C6661] leading-relaxed mb-5">${excerpt}</p>
          </div>
          <div class="pt-3 border-t border-[#F0F2F1]">
            <button type="button" data-open-article="${a.id}" class="editorial-link text-xs font-semibold tracking-wider cursor-pointer">${readBtnText}</button>
          </div>
        </article>`;
      })
      .join("");

    bindModalTriggers(grid);
  }

  function renderModal(id) {
    const modal = document.getElementById("journal-reader-modal");
    const item = (window.JOURNAL_ARTICLES || []).find((a) => a.id === id);
    if (!modal || !item) return;

    const isZh = currentLang === "zh";
    document.getElementById("jmodal-img").src = item.img;
    document.getElementById("jmodal-cat").textContent = getCatLabel(item.cat);
    document.getElementById("jmodal-read").textContent = isZh ? item.readZh : item.readEn;
    document.getElementById("jmodal-title").textContent = isZh ? item.titleZh : item.titleEn;

    const sections = isZh ? item.sectionsZh : item.sectionsEn;
    const bodyEl = document.getElementById("jmodal-body");
    if (sections && sections.length) {
      bodyEl.innerHTML = sections
        .map(
          (s) => `
          <div class="space-y-2">
            <h4 class="text-base sm:text-lg font-bold text-[#111815]">${s.h}</h4>
            <p class="text-sm sm:text-[15px] text-[#5C6661] leading-relaxed">${s.p}</p>
          </div>`
        )
        .join("");
    } else {
      bodyEl.innerHTML = `
        <p class="text-sm sm:text-base text-[#111815] leading-relaxed">${isZh ? item.excerptZh : item.excerptEn}</p>
        <div class="rounded-xl bg-[#F8F9F8] border border-[#E5E7E6] p-5 text-xs text-[#5C6661] leading-relaxed">
          ${
            isZh
              ? "本篇完整現場紀錄段落結構已預留於 js/journal-data.js（編號 #" + item.id + "），可直接於資料陣列中補入各小標全文。"
              : "Full field-note paragraphs are structured and ready to expand in js/journal-data.js (Article #" + item.id + ")."
          }
        </div>`;
    }
  }

  function bindModalTriggers(container) {
    const modal = document.getElementById("journal-reader-modal");
    if (!modal) return;
    container.querySelectorAll("[data-open-article]").forEach((el) => {
      el.addEventListener("click", () => {
        activeModalId = Number(el.getAttribute("data-open-article"));
        renderModal(activeModalId);
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCategories();
    renderFeatured();
    renderList();

    const searchInput = document.getElementById("journal-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderList();
      });
    }

    const modal = document.getElementById("journal-reader-modal");
    const close = () => {
      if (modal) modal.classList.add("hidden");
      document.body.style.overflow = "";
      activeModalId = null;
    };
    const closeBtn = document.getElementById("jmodal-close");
    const backdrop = document.getElementById("jmodal-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) close();
    });

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderCategories();
      renderFeatured();
      renderList();
      if (activeModalId !== null) renderModal(activeModalId);
    });
  });
})();
