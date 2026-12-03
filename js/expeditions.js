/**
 * NEXT STOP: NEW ZEALAND — Expeditions Multi-Filter, Field Notes & Saved Trip List
 * 支援：地區 / 主題 / 季節 / 關鍵字即時篩選、45 張體驗卡展開四項現場備忘、加入收藏清單與一鍵複製。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  const SAVED_KEY = "nsnz_saved_expeditions";

  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeRegion = "all";
  let activeTheme = "all";
  let activeSeason = "all";
  let searchQuery = "";
  let savedIds = [];

  try {
    savedIds = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
    if (!Array.isArray(savedIds)) savedIds = [];
  } catch (e) {
    savedIds = [];
  }

  const SEASONS = [
    { id: "all", zh: "全部季節", en: "All Seasons" },
    { id: "all-year", zh: "全年皆可", en: "Year-Round" },
    { id: "spring-summer", zh: "春夏日照長", en: "Spring & Summer" },
    { id: "autumn-winter", zh: "秋冬雪景與星空", en: "Autumn & Winter" }
  ];

  // Assign season tag deterministically by theme/id if not explicitly set
  function getItemSeason(item) {
    if (item.season) return item.season;
    if (item.theme === "stars") return "autumn-winter";
    if (item.theme === "adventure" && (item.id === 18 || item.id === 45 || item.id === 8 || item.id === 34)) {
      return "spring-summer";
    }
    return "all-year";
  }

  // Contextual 4-point field notes per experience
  function getFieldNotes(item, lang) {
    const isZh = lang === "zh";
    if (item.theme === "glacier") {
      return isZh
        ? {
            weather: "高海拔能見度受低雲與陣風影響大，若停飛通常可免費改期或全額退費，建議排在上午場次。",
            effort: "需具備基本冰面步行平衡感，多數冰川健行有最低年齡限制（約 8 至 10 歲）。",
            gear: "防風防水外套、保暖中層、墨鏡與防曬；冰爪與防水靴通常由現場提供。",
            nearby: "可順遊普卡基湖、胡克谷步道或西岸馬瑟森湖晨霧倒影。"
          }
        : {
            weather: "Flights depend on cloud ceiling and ridge winds; canceled slots usually reschedule or refund in full.",
            effort: "Requires steady footing on uneven ice; minimum age typically 8–10 years.",
            gear: "Windproof waterproof shell, warm mid-layer, sunglasses; crampons and boots are supplied.",
            nearby: "Pairs naturally with Lake Pukaki, Hooker Valley, or Lake Matheson."
          };
    }
    if (item.theme === "fiord") {
      return isZh
        ? {
            weather: "峽灣與海域風雨照常出航，雨天山壁反而會出現數百道飛瀑；強浪時海上獨木舟可能改為遊船。",
            effort: "自然巡航全齡適宜；海上獨木舟需具備基礎划槳體力。",
            gear: "防風雨外套、防滑鞋與防沙蠅噴霧，甲板風大建議備毛帽。",
            nearby: "可銜接蒂阿瑙螢火蟲洞、94 號鏡湖公路或凱庫拉半島海豹步道。"
          }
        : {
            weather: "Cruises sail rain or shine—rain creates dramatic waterfalls; high swells may shift kayaks to boats.",
            effort: "Scenic cruises suit all ages; sea kayaking requires moderate upper-body stamina.",
            gear: "Rain jacket, grippy footwear, sandfly repellent, and a warm hat for open decks.",
            nearby: "Connects with Te Anau Glowworm Caves, Mirror Lakes, or Kaikōura Peninsula."
          };
    }
    if (item.theme === "stars") {
      return isZh
        ? {
            weather: "觀星體驗若遇全陰天多提供室內天文解說或改期；地熱公園與溫泉池則不受微雨影響。",
            effort: "輕鬆溫和，多為平緩步道或室內外靜態停留。",
            gear: "夜間觀星即使夏季也接近個位數氣溫，務必帶羽絨外套與毛帽；溫泉請自備泳衣。",
            nearby: "可串聯好牧羊人教堂、羅托魯瓦紅木森林或湯加里羅周邊小鎮。"
          }
        : {
            weather: "Overcast stargazing slots often offer indoor dome alternatives or rescheduling; hot pools run in light rain.",
            effort: "Relaxed pace with flat paths and minimal elevation gain.",
            gear: "Down jacket and beanie for chilly dark-sky nights; swimwear for geothermal pools.",
            nearby: "Links with Lake Tekapo village, Redwoods Forest, or Rotorua lakeside."
          };
    }
    if (item.theme === "adventure") {
      return isZh
        ? {
            weather: "高空跳傘與山脊長程步道對風速敏感，建議保留半天彈性緩衝。",
            effort: "中等至偏高，請依自身體能與懼高程度評估，並留意體重或年齡限制。",
            gear: "包覆式運動鞋或健行鞋、多層次排汗衣與充足飲水。",
            nearby: "可搭配箭鎮歷史街區、格萊諾基湖岸或陶波湖畔休整。"
          }
        : {
            weather: "Skydives and exposed alpine ridges are wind-sensitive; keep a half-day buffer.",
            effort: "Moderate to active; verify age, weight, and fitness requirements beforehand.",
            gear: "Closed-toe athletic or hiking shoes, breathable layers, and water.",
            nearby: "Combine with Arrowtown, Glenorchy, or Lake Taupō."
          };
    }
    return isZh
      ? {
          weather: "多數文化導覽、洞穴與酒莊體驗全年穩定開放，是山區陰雨天的理想安排。",
          effort: "輕鬆友善，適合親子、長輩與慢旅節奏。",
          gear: "輕便步行鞋與薄外套（石灰岩洞穴全年恆溫約 12 度）。",
          nearby: "可順路拜訪小鎮農夫市集、在地烘焙坊或鄰近港灣步道。"
        }
      : {
          weather: "Cultural tours, caves, and wineries run reliably year-round—ideal for wet-weather days.",
          effort: "Easy and accessible for families and relaxed travel paces.",
          gear: "Comfortable walking shoes and a light jacket (limestone caves stay around 12°C).",
          nearby: "Pairs well with local farmers' markets, bakeries, or harbour walks."
        };
  }

  function saveToStorage() {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
  }

  function toggleSaved(id) {
    const idx = savedIds.indexOf(id);
    if (idx >= 0) {
      savedIds.splice(idx, 1);
    } else {
      savedIds.push(id);
    }
    saveToStorage();
    renderSavedBar();
    renderCards();
  }

  function renderSavedBar() {
    const bar = document.getElementById("saved-list-bar");
    const countBadge = document.getElementById("saved-count-badge");
    const itemsWrap = document.getElementById("saved-items-chips");
    if (!bar || !countBadge || !itemsWrap) return;

    countBadge.textContent = String(savedIds.length);
    if (savedIds.length === 0) {
      bar.classList.add("hidden");
      return;
    }

    bar.classList.remove("hidden");
    const savedObjs = window.EXPEDITIONS_DATA.filter((item) => savedIds.includes(item.id));
    itemsWrap.innerHTML = savedObjs
      .map((item) => {
        const title = currentLang === "zh" ? item.titleZh : item.titleEn;
        return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F9F8] border border-[#E5E7E6] text-xs text-[#111815]">
          <span>${title}</span>
          <button type="button" data-remove-saved="${item.id}" class="text-[#5C6661] hover:text-[#0F2E26] font-bold cursor-pointer" aria-label="Remove">×</button>
        </span>`;
      })
      .join("");

    itemsWrap.querySelectorAll("[data-remove-saved]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleSaved(Number(btn.getAttribute("data-remove-saved")));
      });
    });
  }

  function renderFilterPills() {
    const regionWrap = document.getElementById("region-filters");
    const themeWrap = document.getElementById("theme-filters");
    const searchInput = document.getElementById("expedition-search");
    if (searchInput) {
      searchInput.placeholder = currentLang === "zh" ? "搜尋體驗或地點..." : "Search experiences...";
    }
    if (!regionWrap || !themeWrap || !window.EXPEDITION_FILTERS) return;

    regionWrap.innerHTML = window.EXPEDITION_FILTERS.regions
      .map((r) => {
        const isActive = r.id === activeRegion;
        return `<button type="button" data-region="${r.id}" class="py-1 text-xs tracking-wide whitespace-nowrap transition-colors cursor-pointer border-b-[1.5px] ${
          isActive ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"
        }">${currentLang === "zh" ? r.zh : r.en}</button>`;
      })
      .join("");

    themeWrap.innerHTML = window.EXPEDITION_FILTERS.themes
      .map((t) => {
        const isActive = t.id === activeTheme;
        return `<button type="button" data-theme="${t.id}" class="py-1 text-xs tracking-wide whitespace-nowrap transition-colors cursor-pointer border-b-[1.5px] ${
          isActive ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"
        }">${currentLang === "zh" ? t.zh : t.en}</button>`;
      })
      .join("");

    regionWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegion = btn.getAttribute("data-region");
        renderFilterPills();
        renderCards();
      });
    });

    themeWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTheme = btn.getAttribute("data-theme");
        renderFilterPills();
        renderCards();
      });
    });
  }

  function getLabel(list, id) {
    const found = list.find((item) => item.id === id);
    return found ? (currentLang === "zh" ? found.zh : found.en) : "";
  }

  function renderCards() {
    const grid = document.getElementById("expeditions-grid");
    if (!grid || !window.EXPEDITIONS_DATA) return;

    const q = searchQuery.trim().toLowerCase();

    const filtered = window.EXPEDITIONS_DATA.filter((item) => {
      const matchRegion = activeRegion === "all" || item.region === activeRegion;
      const matchTheme = activeTheme === "all" || item.theme === activeTheme;
      const itemSeason = getItemSeason(item);
      const matchSeason = activeSeason === "all" || itemSeason === activeSeason || itemSeason === "all-year";
      const matchSearch =
        !q ||
        item.titleZh.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.noteZh.toLowerCase().includes(q) ||
        item.noteEn.toLowerCase().includes(q);
      return matchRegion && matchTheme && matchSeason && matchSearch;
    });

    const isZh = currentLang === "zh";
    const notesSummary = isZh ? "展開四項現場備忘" : "View 4 Field Notes";

    grid.innerHTML = filtered
      .map((item) => {
        const title = isZh ? item.titleZh : item.titleEn;
        const note = isZh ? item.noteZh : item.noteEn;
        const duration = isZh ? item.durationZh : item.durationEn;
        const regionLabel = getLabel(window.EXPEDITION_FILTERS.regions, item.region);
        const themeLabel = getLabel(window.EXPEDITION_FILTERS.themes, item.theme);
        const gygHref =
          typeof window.resolveExpeditionUrl === "function"
            ? window.resolveExpeditionUrl(item, "gyg", currentLang)
            : `https://www.getyourguide.com/s/?q=${encodeURIComponent(item.titleEn + " New Zealand")}`;
        const kkdayHref =
          typeof window.resolveExpeditionUrl === "function"
            ? window.resolveExpeditionUrl(item, "kkday", currentLang)
            : `https://www.kkday.com/zh-tw/product/productlist?keyword=${encodeURIComponent(item.titleZh + " 紐西蘭")}`;
        const isSaved = savedIds.includes(item.id);
        const saveAria = isSaved
          ? isZh ? "取消收藏" : "Remove from saved"
          : isZh ? "加入收藏" : "Save experience";
        const fn = getFieldNotes(item, currentLang);

        return `
        <article id="exp-${item.id}" class="bg-white rounded-none scroll-mt-24 flex flex-col justify-between">
          <div>
            <div class="aspect-[16/10] overflow-hidden bg-[#F5F6F5] relative mb-4">
              <a href="${isZh ? kkdayHref : gygHref}" target="_blank" rel="noopener noreferrer" data-exp-ext="photo" class="block w-full h-full">
                <img src="${item.img}" alt="${title}" class="w-full h-full object-cover rounded-none hover:scale-[1.03] transition-transform duration-500" loading="lazy" />
              </a>
              <span class="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[11px] font-medium text-[#141514]">${duration}</span>
              <button type="button" data-save-exp="${item.id}" aria-label="${saveAria}" title="${saveAria}" class="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4 ${isSaved ? "text-rose-500 fill-rose-500" : "text-[#141514] fill-none"}" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-2 text-[11px] text-[#5E6260] font-medium mb-1.5">
              <span>${regionLabel}</span>
              <span class="text-[#E2E4E3]">・</span>
              <span>${themeLabel}</span>
            </div>
            <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] leading-snug mb-2">
              <a href="${(item.tripUrl && item.tripUrl.trim()) || `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent(item.titleEn + " New Zealand")}`}" target="_blank" rel="noopener noreferrer" data-exp-ext="title" class="hover:underline underline-offset-4 transition-colors">${title}</a>
            </h3>
            <p class="text-sm text-[#5E6260] leading-relaxed mb-4">${note}</p>

            <!-- Expandable 4-Point Field Notes (Zero Arrows / Triangles, Crisp High-Contrast Toggle) -->
            <details class="mb-4 group rounded-none">
              <summary class="inline-flex items-center whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#141514] hover:text-white text-xs font-medium tracking-wider cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#141514] focus-visible:ring-offset-2 transition-colors">
                <span class="group-open:hidden">${isZh ? "觀看行程" : "View Itinerary"}</span>
                <span class="hidden group-open:inline">${isZh ? "收合行程" : "Hide Itinerary"}</span>
              </summary>
              <div class="mt-3 bg-[#F5F6F5] px-4 py-3 text-xs text-[#5E6260] space-y-2 leading-relaxed border border-[#E2E4E3] rounded-none">
                <p><strong class="text-[#141514]">${isZh ? "天氣與取消：" : "Weather: "}</strong>${fn.weather}</p>
                <p><strong class="text-[#141514]">${isZh ? "體力與門檻：" : "Effort: "}</strong>${fn.effort}</p>
                <p><strong class="text-[#141514]">${isZh ? "穿著與物品：" : "Gear: "}</strong>${fn.gear}</p>
                <p><strong class="text-[#141514]">${isZh ? "周邊串聯：" : "Nearby: "}</strong>${fn.nearby}</p>
              </div>
            </details>
          </div>

          <!-- Dual-Platform Zero-Radius Buttons: Trip.com Priority / GetYourGuide Secondary -->
          <div class="pt-3.5 border-t border-[#E2E4E3] grid grid-cols-2 gap-2.5">
            <a href="${(item.tripUrl && item.tripUrl.trim()) || `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent(item.titleEn + " New Zealand")}`}" target="_blank" rel="noopener noreferrer" data-exp-ext="trip" class="py-2 px-3 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-center text-xs font-medium tracking-wider whitespace-nowrap transition-colors">
              Trip.com
            </a>
            <a href="${gygHref}" target="_blank" rel="noopener noreferrer" data-exp-ext="gyg" class="py-2 px-3 rounded-none border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-center text-xs font-medium tracking-wider whitespace-nowrap transition-colors">
              GetYourGuide
            </a>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-save-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleSaved(Number(btn.getAttribute("data-save-exp")));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderFilterPills();
    renderSavedBar();
    renderCards();

    const searchInput = document.getElementById("expedition-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        renderCards();
      });
    }

    const copyBtn = document.getElementById("copy-saved-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const savedObjs = window.EXPEDITIONS_DATA.filter((item) => savedIds.includes(item.id));
        const text = savedObjs
          .map((item, i) => `${i + 1}. ${currentLang === "zh" ? item.titleZh : item.titleEn} (${currentLang === "zh" ? item.durationZh : item.durationEn})`)
          .join("\n");
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).then(() => {
            const orig = copyBtn.textContent;
            copyBtn.textContent = currentLang === "zh" ? "已複製清單" : "Copied";
            setTimeout(() => {
              copyBtn.textContent = orig;
            }, 1800);
          });
        }
      });
    }

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderFilterPills();
      renderSavedBar();
      renderCards();
    });
  });
})();
