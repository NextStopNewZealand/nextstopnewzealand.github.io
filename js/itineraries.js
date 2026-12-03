/**
 * NEXT STOP: NEW ZEALAND — Visual Full-Days Itinerary Renderer
 * 1. 依旅伴分群（親子／情侶／獨旅／不自駕）× 天數（7／10／14 天）動態呈現不同路線重點與體驗
 * 2. 每一天左側加入「當日重點景點實景圖」
 * 3. 每一天右側加入「當晚飯店實景圖＋中英文名稱」
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeGroup = "family";
  let activeDays = 7;
  let familyMobilityOverride = null; // null | "rental" | "transfer"

  // Town highlight photos & hotel photos for crisp visual presentation
  const TOWN_MEDIA = {
    chc: {
      spot: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    },
    tekapo: {
      spot: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
    },
    mtcook: {
      spot: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80"
    },
    wanaka: {
      spot: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80"
    },
    queenstown: {
      spot: "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80"
    },
    teanau: {
      spot: "https://images.unsplash.com/photo-1600208669687-f19af3638cb9?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
    },
    westcoast: {
      spot: "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80"
    },
    auckland: {
      spot: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    },
    rotorua: {
      spot: "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=700&q=80",
      hotel: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80"
    }
  };

  // Group-specific day tailoring so Family / Couple / Solo / Car-Free each get distinct activities & pacing
  const GROUP_TAILORING = {
    family: {
      prefixZh: "【親子慢節奏】",
      prefixEn: "[Family Pace] ",
      queenstownSpots: [
        { id: 11, zh: "TSS 百年蒸汽船牧場", en: "TSS Earnslaw Farm" },
        { id: 16, zh: "鮑伯峰纜車滑車", en: "Skyline Gondola & Luge" }
      ],
      tekapoSpots: [
        { id: 7, zh: "高山鮭魚農場", en: "Alpine Salmon Farm" },
        { id: 4, zh: "蒂卡波湖畔溫泉池", en: "Tekapo Springs" }
      ],
      noteZh: "單日車程控制溫和，預留草地奔跑與超市採買時間。",
      noteEn: "Gentle drive times with open lawns and easy family meal stops."
    },
    couple: {
      prefixZh: "【雙人質感旅】",
      prefixEn: "[Couple Escape] ",
      queenstownSpots: [
        { id: 12, zh: "昂森山谷木桶湯屋", en: "Onsen Hot Pools" },
        { id: 15, zh: "吉布斯頓酒莊品酒", en: "Gibbston Wine Tour" }
      ],
      tekapoSpots: [
        { id: 3, zh: "約翰山天文台觀星", en: "Mt John Stargazing" },
        { id: 4, zh: "蒂卡波星空溫泉", en: "Tekapo Star Pools" }
      ],
      noteZh: "保留黃昏觀景、品酒與高隱私旅宿的靜謐相處時段。",
      noteEn: "Designed around golden-hour views, vineyard tastings, and private stays."
    },
    solo: {
      prefixZh: "【獨旅戶外線】",
      prefixEn: "[Solo Active] ",
      queenstownSpots: [
        { id: 9, zh: "卡瓦勞大橋高空彈跳", en: "Kawarau Bungy" },
        { id: 10, zh: "沙特歐瓦峽谷噴射船", en: "Shotover Jet Boat" }
      ],
      tekapoSpots: [
        { id: 3, zh: "約翰山天文台觀星", en: "Mt John Stargazing" },
        { id: 8, zh: "阿爾卑斯山單車道", en: "Alps 2 Ocean Cycle" }
      ],
      noteZh: "高彈性自由步調，串聯經典步道與高人氣戶外體驗。",
      noteEn: "Flexible active pace linking iconic day hikes and outdoor thrills."
    },
    carfree: {
      prefixZh: "【無車接駁線】",
      prefixEn: "[Car-Free Transit] ",
      queenstownSpots: [
        { id: 19, zh: "米佛峽灣巴士＋遊船", en: "Milford Coach & Cruise" },
        { id: 11, zh: "TSS 百年蒸汽船", en: "TSS Earnslaw" }
      ],
      tekapoSpots: [
        { id: 3, zh: "約翰山接駁觀星", en: "Mt John Shuttle Stars" },
        { id: 4, zh: "蒂卡波溫泉步行可達", en: "Walkable Tekapo Springs" }
      ],
      noteZh: "全程以 InterCity 城際巴士、景觀火車與當地小團銜接。",
      noteEn: "Seamless InterCity coaches, scenic trains, and town-centre pickups."
    }
  };

  function renderGroupTabs() {
    const wrap = document.getElementById("group-tabs");
    if (!wrap || !window.ITINERARIES_MATRIX) return;

    wrap.innerHTML = window.ITINERARIES_MATRIX.groups
      .map((g) => {
        const isActive = g.id === activeGroup;
        return `<button type="button" data-group="${g.id}" class="px-5 py-2.5 rounded-md text-xs sm:text-sm font-medium tracking-wider transition-colors cursor-pointer ${
          isActive
            ? "bg-[#0F2E26] text-white shadow-sm"
            : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#0F2E26] hover:text-[#0F2E26]"
        }">${currentLang === "zh" ? g.zh : g.en}</button>`;
      })
      .join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGroup = btn.getAttribute("data-group");
        familyMobilityOverride = null;
        renderAll();
      });
    });
  }

  function renderDayTabs() {
    const wrap = document.getElementById("day-tabs");
    if (!wrap || !window.ITINERARIES_MATRIX) return;

    wrap.innerHTML = window.ITINERARIES_MATRIX.durations
      .map((d) => {
        const isActive = d.days === activeDays;
        return `<button type="button" data-days="${d.days}" class="px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
          isActive
            ? "bg-[#1B4338] text-white"
            : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#1B4338] hover:text-[#0F2E26]"
        }">${currentLang === "zh" ? d.zh : d.en}</button>`;
      })
      .join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDays = Number(btn.getAttribute("data-days"));
        renderAll();
      });
    });
  }

  function renderTimelineRows() {
    const wrap = document.getElementById("itinerary-full-list");
    if (!wrap || !window.ITINERARIES_MATRIX) return;

    const isZh = currentLang === "zh";
    const groupObj = window.ITINERARIES_MATRIX.groups.find((g) => g.id === activeGroup) || window.ITINERARIES_MATRIX.groups[0];
    const tailor = GROUP_TAILORING[activeGroup] || GROUP_TAILORING.family;
    const daysList = window.ITINERARIES_MATRIX.routeTemplates[activeDays] || [];
    const charterText = isZh ? groupObj.charterZh : groupObj.charterEn;
    const stayTone = isZh ? groupObj.stayToneZh : groupObj.stayToneEn;
    const viewStayText = isZh ? "查看住宿資訊" : "View Stay Details";

    // Build Day 1 Top Arrival Mobility Banner
    const banners = window.ITINERARIES_MATRIX.mobilityBanners;
    let bannerType = activeGroup === "family" || activeGroup === "carfree" ? "transfer" : "rental";
    if (activeGroup === "family" && familyMobilityOverride) {
      bannerType = familyMobilityOverride;
    }

    let bannerHtml = "";
    if (banners && banners[bannerType]) {
      const b = banners[bannerType];
      const bHref = isZh ? b.urlZh : b.urlEn;
      const switchHtml =
        activeGroup === "family"
          ? `<button id="family-mobility-toggle" type="button" class="editorial-link-light text-xs font-medium cursor-pointer">${
              bannerType === "transfer"
                ? isZh ? "切換為自駕租車" : "Switch to Self-Drive Rental"
                : isZh ? "切換為機場專車" : "Switch to Airport Transfer"
            }</button>`
          : "";

      bannerHtml = `
      <section class="relative overflow-hidden min-h-[190px] sm:min-h-[220px] flex items-center bg-[#0F2E26] mb-4 group">
        <img src="${b.img}" alt="${isZh ? b.titleZh : b.titleEn}" class="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
        <div class="absolute inset-0 bg-gradient-to-r from-[#0F2E26]/90 via-[#0F2E26]/60 to-[#0F2E26]/25"></div>
        <div class="relative z-10 w-full p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div class="max-w-xl text-white">
            <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3B8AE] mb-2">${isZh ? b.badgeZh : b.badgeEn}</p>
            <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold leading-snug mb-2">${isZh ? b.titleZh : b.titleEn}</h3>
            <p class="text-xs sm:text-sm text-white/85 leading-relaxed">${isZh ? b.descZh : b.descEn}</p>
            ${switchHtml ? `<div class="mt-3">${switchHtml}</div>` : ""}
          </div>
          <a href="${bHref}" class="inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-[#F8F9F8] text-[#0F2E26] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0">
            ${isZh ? b.ctaZh : b.ctaEn}
          </a>
        </div>
      </section>`;
    }

    const daysHtml = daysList
      .map((dayObj, idx) => {
        const dayNum = idx + 1;
        const baseTitle = isZh ? dayObj.titleZh : dayObj.titleEn;
        const title = dayNum === 1 ? `${isZh ? tailor.prefixZh : tailor.prefixEn}${baseTitle}` : baseTitle;
        const baseDesc = isZh ? dayObj.descZh : dayObj.descEn;
        const desc = dayNum === 1 ? `${baseDesc} ${isZh ? tailor.noteZh : tailor.noteEn}` : baseDesc;

        // Tailor Queenstown & Tekapo spots to the selected traveler group
        let activeSpots = dayObj.spots;
        if (dayObj.town === "queenstown" && tailor.queenstownSpots) activeSpots = tailor.queenstownSpots;
        if (dayObj.town === "tekapo" && tailor.tekapoSpots) activeSpots = tailor.tekapoSpots;

        const media = TOWN_MEDIA[dayObj.town] || TOWN_MEDIA.queenstown;

        const spotLinks = activeSpots
          .map((s) => {
            const expHref = isZh ? `./expeditions.html#exp-${s.id}` : `./expeditions.html#exp-${s.id}`;
            return `<a href="${expHref}" class="editorial-link text-xs font-medium">${isZh ? s.zh : s.en}</a>`;
          })
          .join('<span class="text-[#D1D5D3] select-none">・</span>');

        const townDining =
          (window.ITINERARIES_MATRIX.diningByTown && window.ITINERARIES_MATRIX.diningByTown[dayObj.town]) || [];

        const diningHtml = townDining
          .map((dn) => {
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dn.mapQuery)}`;
            return `
            <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 text-xs">
              <div>
                <span class="font-semibold text-[#111815]">${isZh ? dn.nameZh : dn.nameEn}</span>
                <span class="mx-1.5 text-[#1B4338] font-medium">[${isZh ? dn.typeZh : dn.typeEn}]</span>
                <span class="text-[#5C6661]">${isZh ? dn.noteZh : dn.noteEn}</span>
              </div>
              <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="editorial-link font-semibold shrink-0">Map</a>
            </div>`;
          })
          .join("");

        const townStays =
          (window.ITINERARIES_MATRIX.staysByTown[dayObj.town] &&
            window.ITINERARIES_MATRIX.staysByTown[dayObj.town][activeGroup]) ||
          [];

        const staysHtml = townStays
          .map(
            (st) => `
            <div class="space-y-2.5">
              <div class="aspect-[16/9] rounded-lg overflow-hidden bg-[#E5E7E6] relative">
                <img src="${media.hotel}" alt="${st.nameZh}" class="w-full h-full object-cover" loading="lazy" />
                <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/90 backdrop-blur-sm text-[#0F2E26] text-[10px] font-semibold">${stayTone}</span>
              </div>
              <div>
                <p class="text-[11px] font-semibold tracking-wider text-[#1B4338] mb-0.5">${isZh ? st.locZh : st.locEn}</p>
                <h4 class="font-serif-editorial text-lg font-semibold text-[#111815] leading-snug">${st.nameZh} <span class="block text-xs font-sans font-normal text-[#5C6661]">${st.nameEn}</span></h4>
                <p class="text-xs text-[#5C6661] leading-relaxed mt-1.5 mb-2.5">${isZh ? st.noteZh : st.noteEn}</p>
                <a href="${st.url}" class="editorial-link text-xs font-semibold tracking-wider">${viewStayText}</a>
              </div>
            </div>`
          )
          .join('<hr class="my-4 border-[#E5E7E6]" />');

        const lblSpots = isZh ? "精選景點" : "Featured Stops";
        const lblTransport = isZh ? "包車與當地小團" : "Charter & Small-Group Tours";
        const lblAsiaTour = isZh ? "當地小團／亞洲路線" : "Local Small-Group Tours";
        const lblDining = isZh ? "餐飲、咖啡與特色推薦" : "Dining, Bakeries & Cafés";

        return `
        <article class="bg-white rounded-2xl border border-[#E5E7E6] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <!-- Left Column (8 cols): Highlight Spot Photo + Full-Day Narrative + 3 Structured Blocks -->
          <div class="lg:col-span-8 flex flex-col sm:flex-row">
            <div class="sm:w-48 md:w-56 shrink-0 aspect-[16/10] sm:aspect-auto relative overflow-hidden bg-[#E5E7E6]">
              <img src="${media.spot}" alt="${title}" class="w-full h-full object-cover" loading="lazy" />
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0F2E26]/90 text-white text-xs font-semibold tracking-wider">Day ${dayNum}</span>
            </div>

            <div class="flex-1 p-6 flex flex-col justify-between space-y-5">
              <div>
                <h3 class="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#111815] mb-2.5">${title}</h3>
                <p class="text-sm text-[#5C6661] leading-relaxed">${desc}</p>
              </div>

              <!-- 3 Clean Editorial Sub-Blocks -->
              <div class="space-y-3.5 pt-4 border-t border-[#F0F2F1]">
                <!-- Block 1: Featured Spots -->
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0F2E26] mr-1">${lblSpots}</span>
                  ${spotLinks}
                </div>

                <!-- Block 2: Private Charter & Small-Group Tours -->
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0F2E26] mr-1">${lblTransport}</span>
                  <a href="#charter-day-${dayNum}" class="px-3 py-1 rounded bg-[#0F2E26] hover:bg-[#1B4338] text-white text-[11px] font-medium tracking-wider transition-colors">
                    ${charterText}
                  </a>
                  <a href="#trip-tour-day-${dayNum}" class="editorial-link text-xs font-medium">
                    ${lblAsiaTour}
                  </a>
                </div>

                <!-- Block 3: Dining, Coffee & Google Map -->
                ${
                  diningHtml
                    ? `<div class="rounded-xl bg-[#F8F9F8] border border-[#E5E7E6] p-3.5 space-y-2">
                        <p class="text-[11px] font-semibold uppercase tracking-wider text-[#1B4338]">${lblDining}</p>
                        ${diningHtml}
                      </div>`
                    : ""
                }
              </div>
            </div>
          </div>

          <!-- Right Column (4 cols): Night's Matched Stay with Photo + Name -->
          <aside class="lg:col-span-4 bg-[#F8F9F8] border-t lg:border-t-0 lg:border-l border-[#E5E7E6] p-5 sm:p-6 flex flex-col justify-center">
            ${staysHtml}
          </aside>
        </article>`;
      })
      .join("");

    wrap.innerHTML = bannerHtml + daysHtml;

    const toggleBtn = document.getElementById("family-mobility-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        familyMobilityOverride = bannerType === "transfer" ? "rental" : "transfer";
        renderTimelineRows();
      });
    }
  }

  function renderAll() {
    renderGroupTabs();
    renderDayTabs();
    renderTimelineRows();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderAll();
    });
  });
})();
