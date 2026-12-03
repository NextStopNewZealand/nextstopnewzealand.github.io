/**
 * NEXT STOP: NEW ZEALAND — Aotearoa 50 Selected Stays Controller
 * 無圓角、無訂房網卡片感與價格標籤的編輯名錄排版，支援北島／南島與氛圍篩選、雙語切換與事件委派。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeIsland = "all";
  let activeMood = "all";

  function getMoodLabel(moodId) {
    const found = (window.HOTELS_50_MOODS || []).find((m) => m.id === moodId);
    return found ? (currentLang === "zh" ? found.zh : found.en) : "";
  }

  function renderHeroCopy() {
    const isZh = currentLang === "zh";
    const lead = document.getElementById("hotels50-hero-lead");
    if (lead) {
      lead.textContent = isZh
        ? "從北島海崖莊園到南島冰川雪峰，精選值得專程停留的紐西蘭住宿。"
        : "From North Island clifftop estates to South Island alpine sanctuaries — New Zealand stays worth the journey.";
    }
  }

  function renderFilters() {
    const islandWrap = document.getElementById("hotels50-island-filters");
    const moodWrap = document.getElementById("hotels50-mood-filters");
    if (!islandWrap || !moodWrap) return;
    const isZh = currentLang === "zh";

    const islands = [
      { id: "all", zh: "全部（50）", en: "All (50)" },
      { id: "North", zh: "北島（20）", en: "North Island (20)" },
      { id: "South", zh: "南島（30）", en: "South Island (30)" }
    ];

    islandWrap.innerHTML = islands
      .map((i) => {
        const isActive = i.id === activeIsland;
        return `<button type="button" data-hisland="${i.id}" class="px-4 py-1.5 text-xs tracking-wider transition-colors cursor-pointer ${
          isActive ? "text-[#141514] font-semibold border-b-[1.5px] border-[#141514]" : "text-[#5E6260] hover:text-[#141514]"
        }">${isZh ? i.zh : i.en}</button>`;
      })
      .join("");

    moodWrap.innerHTML = (window.HOTELS_50_MOODS || [])
      .map((m) => {
        const isActive = m.id === activeMood;
        return `<button type="button" data-hmood="${m.id}" class="px-3.5 py-1.5 text-xs tracking-wider transition-colors cursor-pointer ${
          isActive ? "text-[#141514] font-semibold border-b-[1.5px] border-[#141514]" : "text-[#5E6260] hover:text-[#141514]"
        }">${isZh ? m.zh : m.en}</button>`;
      })
      .join("");

    islandWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIsland = btn.getAttribute("data-hisland");
        renderFilters();
        renderGrid();
      });
    });

    moodWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMood = btn.getAttribute("data-hmood");
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const grid = document.getElementById("hotels50-grid");
    const countEl = document.getElementById("hotels50-count");
    if (!grid || !window.HOTELS_50) return;
    const isZh = currentLang === "zh";

    const items = window.HOTELS_50.filter((h) => {
      const matchIsland = activeIsland === "all" || h.island === activeIsland;
      const matchMood = activeMood === "all" || h.mood === activeMood;
      return matchIsland && matchMood;
    });

    if (countEl) {
      countEl.textContent = isZh ? `目前顯示 ${items.length} 家精選旅宿` : `Showing ${items.length} selected stays`;
    }

    grid.innerHTML = items
      .map((h) => {
        const agodaHref =
          typeof window.resolveHotel50Url === "function"
            ? window.resolveHotel50Url(h, "agoda", currentLang)
            : h.agodaUrl;
        const bookingHref =
          typeof window.resolveHotel50Url === "function"
            ? window.resolveHotel50Url(h, "booking", currentLang)
            : h.bookingUrl;

        return `
          <article class="flex flex-col justify-between gap-3">
            <div>
              <div class="relative w-full h-[210px] overflow-hidden bg-[#F5F6F5] mb-4">
                <img src="${h.img || h.image}" alt="${isZh ? `${h.nameZh}（${h.regionZh}）紐西蘭精選旅宿實景` : `${h.nameEn} in ${h.regionEn}, New Zealand`}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
                ${
                  h.taiwanFamilyPick
                    ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-none bg-[#141514] text-white text-[10px] font-medium tracking-[0.12em]">${isZh ? "推薦台灣親子住宿" : "Taiwan Family Pick"}</span>`
                    : ""
                }
                ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `hotel50-${h.id}`, titleZh: h.nameZh, titleEn: h.nameEn, categoryZh: "精選住宿名錄", categoryEn: "Selected Stays", pageUrl: "./hotels-50.html" }) : ""}
              </div>
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-[11px] tracking-[0.12em] text-[#5E6260]">${isZh ? h.regionZh : h.regionEn}</span>
                <span class="font-serif-editorial italic text-xs text-[#141514]">${getMoodLabel(h.mood)}</span>
              </div>
              <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] leading-snug">
                ${h.nameEn}
              </h3>
              ${isZh ? `<p class="text-xs text-[#141514]/65 mt-0.5">${h.nameZh}</p>` : ""}
              <p class="mt-2 text-xs text-[#5E6260] leading-relaxed">${isZh ? h.noteZh : h.noteEn}</p>
            </div>
            <div class="mt-auto pt-3 border-t border-[#E2E4E3] flex flex-wrap items-center gap-2.5">
              ${(() => {
                const mapped = window.lookupHotelAffiliate ? window.lookupHotelAffiliate(h.nameEn) : null;
                const tripHref = (mapped && mapped.tripUrl) || (h.tripUrl && h.tripUrl.trim()) || "";
                const tripBtn = tripHref
                  ? `<a href="${tripHref}" target="_blank" rel="noopener noreferrer" data-h50-ext="trip" data-hotel-id="${h.id}" class="inline-flex items-center px-3.5 py-1.5 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Trip.com</a>`
                  : "";
                return `${tripBtn}<a href="${bookingHref}" target="_blank" rel="noopener noreferrer" data-h50-ext="booking" data-hotel-id="${h.id}" class="inline-flex items-center px-3.5 py-1.5 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Booking.com</a>`;
              })()}
            </div>
          </article>`;
      })
      .join("");

    // Output ItemList + LodgingBusiness JSON-LD
    let ld = document.getElementById("nsnz-hotels50-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-hotels50-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: isZh ? "紐西蘭南北島精選住宿名錄" : "Aotearoa Selected Stays Directory",
      itemListElement: list.map((h, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "LodgingBusiness",
          name: h.nameEn,
          description: isZh ? h.noteZh : h.noteEn,
          address: {
            "@type": "PostalAddress",
            addressRegion: isZh ? h.regionZh : h.regionEn,
            addressCountry: "NZ"
          }
        }
      }))
    });
  }

  function bindDelegatedLinks() {
    const grid = document.getElementById("hotels50-grid");
    if (!grid) return;
    grid.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-h50-ext]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) e.preventDefault();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeroCopy();
    renderFilters();
    renderGrid();
    bindDelegatedLinks();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderHeroCopy();
      renderFilters();
      renderGrid();
    });
  });
})();
