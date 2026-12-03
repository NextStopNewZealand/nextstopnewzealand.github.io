/**
 * NEXT STOP: NEW ZEALAND — Full-Bleed Zero-Radius Stays Editorial Renderer (12 Sanctuaries)
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeScenario = "all";
  let activeRegion = "all";

  function renderFilters() {
    const scWrap = document.getElementById("stays-scenario-filters");
    const rgWrap = document.getElementById("stays-region-filters");
    if (!scWrap || !rgWrap || !window.STAYS_FILTERS) return;
    const isZh = currentLang === "zh";

    scWrap.innerHTML = window.STAYS_FILTERS.scenarios
      .map((s) => {
        const isActive = s.id === activeScenario;
        return `<button type="button" data-sc="${s.id}" class="px-4 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer ${
          isActive
            ? "bg-[#0F2E26] text-white"
            : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#0F2E26] hover:text-[#0F2E26]"
        }">${isZh ? s.zh : s.en}</button>`;
      })
      .join("");

    rgWrap.innerHTML = window.STAYS_FILTERS.regions
      .map((r) => {
        const isActive = r.id === activeRegion;
        return `<button type="button" data-rg="${r.id}" class="px-4 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer ${
          isActive
            ? "bg-[#1B4338] text-white"
            : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#1B4338] hover:text-[#0F2E26]"
        }">${isZh ? r.zh : r.en}</button>`;
      })
      .join("");

    scWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScenario = btn.getAttribute("data-sc");
        renderFilters();
        renderSanctuaries();
      });
    });

    rgWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegion = btn.getAttribute("data-rg");
        renderFilters();
        renderSanctuaries();
      });
    });
  }

  function renderSanctuaries() {
    const wrap = document.getElementById("stays-editorial-list");
    if (!wrap || !window.STAYS_DATA) return;
    const isZh = currentLang === "zh";

    const filtered = window.STAYS_DATA.filter((item) => {
      const matchSc = activeScenario === "all" || item.cat === activeScenario;
      const matchRg = activeRegion === "all" || item.region === activeRegion;
      return matchSc && matchRg;
    });

    const linkLabel = isZh ? "查看空房與房型細節" : "View Availability & Rooms";

    wrap.innerHTML = filtered
      .map((item, idx) => {
        const isEven = idx % 2 === 1;
        const imgOrder = isEven ? "lg:order-2" : "lg:order-1";
        const textOrder = isEven ? "lg:order-1" : "lg:order-2";
        const href = isZh ? item.urlZh : item.urlEn;

        return `
        <article class="border-b border-[#E5E7E6] bg-white">
          <!-- Full-Width Zero-Radius 60/40 Alternating Split -->
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-7 ${imgOrder} photo-card relative min-h-[320px] sm:min-h-[420px] lg:min-h-[500px] overflow-hidden bg-[#E5E7E6]">
              <img src="${item.img}" alt="${isZh ? item.nameZh : item.nameEn}" class="absolute inset-0 w-full h-full object-cover rounded-none" loading="lazy" />
              <span class="absolute bottom-5 left-5 px-3 py-1 bg-[#0F2E26]/85 text-white text-[11px] tracking-[0.14em] uppercase">
                ${isZh ? item.regionZh : item.regionEn}
              </span>
            </div>

            <div class="lg:col-span-5 ${textOrder} p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B4338] mb-2">${isZh ? item.tagZh : item.tagEn}</p>
                <h2 class="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#111815] leading-tight">${item.nameZh}</h2>
                <p class="text-xs tracking-[0.16em] uppercase text-[#5C6661] mt-1.5">${item.nameEn}</p>
              </div>

              <p class="text-sm sm:text-[15px] text-[#5C6661] leading-loose">${isZh ? item.storyZh : item.storyEn}</p>

              <!-- 3 Hairline Editorial Field Notes (No Boxy Rounded Cards) -->
              <div class="space-y-3 pt-5 border-t border-[#E5E7E6] text-xs leading-relaxed">
                <p><strong class="text-[#0F2E26] uppercase tracking-wider mr-2">${isZh ? "窗外光線／視角" : "LIGHT & VIEW"}</strong><span class="text-[#5C6661]">${isZh ? item.lightZh : item.lightEn}</span></p>
                <p><strong class="text-[#0F2E26] uppercase tracking-wider mr-2">${isZh ? "房型與空間取捨" : "ROOM & SPACE"}</strong><span class="text-[#5C6661]">${isZh ? item.roomZh : item.roomEn}</span></p>
                <p><strong class="text-[#0F2E26] uppercase tracking-wider mr-2">${isZh ? "晚餐與補給實況" : "DINING & RESUPPLY"}</strong><span class="text-[#5C6661]">${isZh ? item.diningZh : item.diningEn}</span></p>
              </div>

              <div class="pt-2">
                <a href="${href}" class="editorial-link text-xs font-semibold uppercase tracking-[0.16em]">${linkLabel}</a>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderFilters();
    renderSanctuaries();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderFilters();
      renderSanctuaries();
    });
  });
})();
