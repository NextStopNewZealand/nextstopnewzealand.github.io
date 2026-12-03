/**
 * NEXT STOP: NEW ZEALAND — Locals' Corners (Japanese Magazine / Kinfolk Editorial)
 * 無編號、無方框、精簡短句、日雜感小字點綴與完整實景照片呈現，支援繁中 | EN 雙語切換。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeCat = "all";

  const MICRO_NOTES = {
    "lyttelton-market": { zh: "morning market / 港口早市", en: "morning market · harbour hills" },
    "matakana-tawharanui": { zh: "slow table / 河畔與白沙灣", en: "slow table · white sand cove" },
    "otago-peninsula": { zh: "ocean wind / 午後沙丘海風", en: "ocean wind · wild dune shore" },
    "catlins-coast": { zh: "quiet tide / 退潮與靜謐海角", en: "quiet tide · dark sky edge" },
    "banks-peninsula": { zh: "valley bay / 翻越山稜的沙灣", en: "valley bay · quiet peninsula" },
    "ulva-island": { zh: "birdsong / 無圍籬原生林", en: "birdsong · mossy sanctuary" },
    "whirinaki-forest": { zh: "forest mist / 千年羅漢松晨霧", en: "forest mist · ancient podocarps" }
  };

  const SHORT_COPY = {
    "lyttelton-market": {
      zh: "週六上午穿過隧道買杯長黑咖啡與酸種麵包，沿山坡看渡輪緩緩離港。請將車停於港口外圍，不佔用居民巷弄。",
      en: "Cross the tunnel Saturday morning for sourdough and harbour views. Park in outer bays to keep residential lanes clear."
    },
    "matakana-tawharanui": {
      zh: "清晨逛完馬塔卡納河畔農夫市集，午後轉進塔瓦拉努伊白沙海灣聽鳥鳴。入園前請清潔鞋底並帶走所有垃圾。",
      en: "Pair Saturday's riverside market with an afternoon on Tāwharanui's predator-free sands. Check boots for seeds and pack out all waste."
    },
    "otago-peninsula": {
      zh: "午後三點沿 Highcliff 公路下切沙蠅灣，在南大洋海風裡遠望沙灘海獅。請保持 10 公尺以上距離並維持安靜。",
      en: "Descend the dunes to Sandfly Bay in late afternoon light. Keep 10+ metres from resting sea lions and stay quiet near wildlife."
    },
    "catlins-coast": {
      zh: "配合退潮時刻在庫里歐灣望見侏羅紀石化林，在無訊號海角徹底放慢腳步。請於觀景台遠觀，不踐踏或拾取岩塊。",
      en: "Time your visit to Curio Bay's low-tide petrified forest where reception fades. Observe from platforms without touching the rock shelf."
    },
    "banks-peninsula": {
      zh: "翻越阿卡羅阿東側稜線，走進幾乎無人的奧凱恩斯灣與勒邦斯灣沙灘。支線山路狹窄，請放慢車速禮讓農用車。",
      en: "Cross the ridge past Akaroa into empty eastern valleys and broad sandy bays. Yield slowly to local farm vehicles on narrow lanes."
    },
    "ulva-island": {
      zh: "從史都華島搭船十分鐘登島，在無掠食者的苔蘚林道聽見最原始的鳥鳴。登島前務必刷淨鞋底並帶回所有隨身物。",
      en: "Ten minutes by water taxi into a predator-free mossy forest alive with native birds. Scrub boots clean and carry everything back."
    },
    "whirinaki-forest": {
      zh: "雨後清晨走進北島千年羅漢松巨木林冠，兩小時環線即可沉澱心緒。請停留於步道內，尊重在地毛利部落聖林。",
      en: "Walk beneath 60-metre millennial podocarps in cool morning mist. Stay strictly on marked tracks out of respect for Ngāti Whare."
    }
  };

  const STAY_PHOTO_POOL = [
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1499955085172-a104c9463ece?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85"
  ];

  function renderHeroCopy() {
    const isZh = currentLang === "zh";
    const lead = document.getElementById("locals-hero-lead");
    if (lead) {
      lead.textContent = isZh
        ? "遠離熱門動線，走進紐西蘭人週末清晨的市集、無人海灣與原生林。"
        : "Step off the main track into weekend markets, quiet bays, and native bush.";
    }
  }

  function renderMobilityStrip() {
    const strip = document.getElementById("locals-mobility-strip");
    if (!strip || !window.LOCALS_MOBILITY) return;
    const isZh = currentLang === "zh";
    const car = window.LOCALS_MOBILITY[0];
    const camper = window.LOCALS_MOBILITY[1];

    const links = window.NSNZ_PARTNER_LINKS || {};
    const carUrl = (car && (isZh ? car.urlZh : car.urlEn)) || links.trip || "https://trip.tpk.lu/5lJiJcRC";
    const camperUrl = (camper && (isZh ? camper.urlZh : camper.urlEn)) || links.expedia || "https://expedia.tpk.lu/wUUxd1BI";
    const expUrl = (window.LOCALS_MOBILITY[2] && (isZh ? window.LOCALS_MOBILITY[2].urlZh : window.LOCALS_MOBILITY[2].urlEn)) || links.getyourguide || "https://getyourguide.tpk.lu/6HupJNot";

    strip.innerHTML = `
      <span class="font-serif-editorial italic text-sm text-[#5E6260] mr-1">${isZh ? "在地移動與體驗：" : "Getting around:"}</span>
      <a href="${carUrl}" target="_blank" rel="noopener noreferrer" class="whitespace-nowrap inline-flex items-center shrink-0 px-3 py-1 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider transition-colors">
        ${isZh ? "Trip.com 自駕租車" : "Trip.com Car Rental"}
      </a>
      <a href="${camperUrl}" target="_blank" rel="noopener noreferrer" class="whitespace-nowrap inline-flex items-center shrink-0 px-3 py-1 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider transition-colors">
        ${isZh ? "Expedia 露營車與行程" : "Expedia Campervans"}
      </a>
      <a href="${expUrl}" target="_blank" rel="noopener noreferrer" class="whitespace-nowrap inline-flex items-center shrink-0 px-3 py-1 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider transition-colors">
        ${isZh ? "GetYourGuide 在地小團" : "GetYourGuide Local Tours"}
      </a>`;
  }

  function renderFilters() {
    const wrap = document.getElementById("locals-filters");
    if (!wrap || !window.LOCALS_FILTERS) return;
    const isZh = currentLang === "zh";

    wrap.innerHTML = window.LOCALS_FILTERS.map((f) => {
      const isActive = f.id === activeCat;
      return `<button type="button" data-loccat="${f.id}" class="px-3.5 py-1.5 text-xs tracking-wider transition-colors cursor-pointer ${
        isActive ? "text-[#141514] font-semibold border-b-[1.5px] border-[#141514]" : "text-[#5E6260] hover:text-[#141514]"
      }">${isZh ? f.zh : f.en}</button>`;
    }).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-loccat");
        renderFilters();
        renderEditorialBands();
      });
    });
  }

  function renderEditorialBands() {
    const container = document.getElementById("locals-editorial-bands");
    if (!container || !window.LOCALS_CORNERS) return;
    const isZh = currentLang === "zh";
    const items = window.LOCALS_CORNERS.filter((it) => activeCat === "all" || it.cat === activeCat);

    container.innerHTML = items
      .map((item, idx) => {
        const bgClass = idx % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#FFFFFF]";
        const micro = MICRO_NOTES[item.id] || { zh: "slow living / 慢旅日常", en: "slow living" };
        const shortDesc = SHORT_COPY[item.id] ? (isZh ? SHORT_COPY[item.id].zh : SHORT_COPY[item.id].en) : isZh ? item.observationZh : item.observationEn;

        const hotelsHtml = (item.hotels || [])
          .map((h, hIdx) => {
            const stayImg = h.img || STAY_PHOTO_POOL[(idx * 3 + hIdx) % STAY_PHOTO_POOL.length];
            const oneLine = (isZh ? h.noteZh : h.noteEn).split(/[。.]/)[0] + (isZh ? "。" : ".");

            const tripHref = window.resolveHotelTripUrl
              ? window.resolveHotelTripUrl(h.tripUrl || h.tpTripUrl, h.nameEn || h.nameZh, h.townEn || "")
              : `https://www.trip.com/hotels/list?locale=en-XX&curr=NZD&keyword=${encodeURIComponent(`${h.nameEn || h.nameZh} New Zealand`)}`;
            const bookingHref = window.resolveHotelBookingUrl
              ? window.resolveHotelBookingUrl(h.bookingUrl || h.tpBookingUrl, h.nameEn || h.nameZh, h.townEn || "")
              : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${h.nameEn || h.nameZh} New Zealand`)}`;

            return `
              <div class="flex flex-col gap-3 h-full">
                <div>
                  <div class="relative w-full h-[185px] overflow-hidden bg-[#F5F6F5] mb-3.5">
                    <img src="${stayImg}" alt="${isZh ? `${h.nameZh}（${h.townZh}）紐西蘭在地旅宿實景` : `${h.nameEn} in ${h.townEn}, New Zealand`}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
                    ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `locals-stay-${h.nameEn || h.nameZh}`, titleZh: h.nameZh, titleEn: h.nameEn, categoryZh: "在地角落旅宿", categoryEn: "Locals' Stay", pageUrl: "./locals-corners.html" }) : ""}
                  </div>
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-[11px] tracking-[0.12em] text-[#5E6260]">${isZh ? h.townZh : h.townEn}</span>
                    ${
                      h.isFamilyPick
                        ? `<span class="text-[10px] font-medium tracking-[0.12em] text-[#141514]">${isZh ? "適合親子" : "Family Friendly"}</span>`
                        : ""
                    }
                  </div>
                  <h4 class="font-serif-editorial text-lg font-semibold text-[#141514] leading-snug">
                    ${isZh ? h.nameZh : h.nameEn}
                  </h4>
                  <p class="mt-1.5 text-xs text-[#5E6260] leading-relaxed">${oneLine}</p>
                </div>
                <div class="mt-auto pt-3 border-t border-[#E2E4E3] flex flex-wrap items-center gap-2.5">
                  <a href="${tripHref}" target="_blank" rel="noopener noreferrer" data-ext-stay="trip" class="inline-flex items-center px-3.5 py-1.5 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                    Trip.com
                  </a>
                  <a href="${bookingHref}" target="_blank" rel="noopener noreferrer" data-ext-stay="booking" class="inline-flex items-center px-3.5 py-1.5 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                    Booking.com
                  </a>
                </div>
              </div>`;
          })
          .join("");

        return `
          <article class="w-full ${bgClass} py-16 sm:py-24">
            <div class="max-w-6xl mx-auto px-6 sm:px-8">
              <!-- TOP PHOTO + AIRY CAPTION -->
              <div class="relative w-full h-[280px] sm:h-[400px] lg:h-[480px] overflow-hidden bg-[#F5F6F5]">
                <img src="${item.img}" alt="${isZh ? item.titleZh : item.titleEn}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.02] transition-transform duration-700" loading="lazy" />
                ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `locals-corner-${item.id}`, titleZh: item.titleZh, titleEn: item.titleEn, categoryZh: "在地角落", categoryEn: "Locals' Corner", pageUrl: "./locals-corners.html" }) : ""}
              </div>

              <!-- CONCISE EDITORIAL INTRO -->
              <div class="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div class="lg:col-span-5">
                  <p class="font-serif-editorial italic text-sm text-[#141514] mb-2">${isZh ? micro.zh : micro.en}</p>
                  <h3 class="font-serif-editorial text-2xl sm:text-4xl font-semibold text-[#141514] leading-tight">
                    ${item.titleEn}
                  </h3>
                  ${
                    isZh
                      ? `<p class="text-xs sm:text-sm font-normal tracking-[0.06em] text-[#5E6260] mt-2">${item.titleZh}</p>`
                      : ""
                  }
                  <p class="text-[11px] tracking-[0.14em] text-[#5E6260] mt-1.5">${isZh ? item.regionZh : item.regionEn}</p>
                </div>
                <div class="lg:col-span-7 space-y-4">
                  ${
                    item.geoFactZh
                      ? `<div class="bg-[#F5F6F5] border-l-2 border-[#141514] p-4 sm:p-5 rounded-none">
                           <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5E6260] mb-1.5">${isZh ? "核心實況與交通提醒" : "FIELD FACT & ACCESS"}</p>
                           <p class="text-sm text-[#141514] leading-relaxed">${isZh ? item.geoFactZh : item.geoFactEn}</p>
                         </div>`
                      : ""
                  }
                  <div>
                    <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5E6260] mb-1.5">${isZh ? "當地人特色與氛圍" : "LOCAL CHARACTER"}</p>
                    <p class="text-sm sm:text-[15px] text-[#141514]/85 leading-relaxed">${isZh ? (item.localVibeZh || shortDesc) : (item.localVibeEn || shortDesc)}</p>
                  </div>
                </div>
              </div>

              ${
                item.localRhythm
                  ? `<!-- LOCAL RHYTHM: MORNING / AFTERNOON / EVENING + RAIN PLAN -->
                     <div class="mt-10 border-t border-[#E2E4E3] pt-8">
                       <p class="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5E6260] mb-5">
                         ${isZh ? "LOCAL RHYTHM · 當地人一日／半日生活節奏" : "LOCAL RHYTHM · HOW LOCALS SPEND THE DAY"}
                       </p>
                       <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                         <div class="bg-[#F5F6F5] p-5 rounded-none">
                           <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#141514] mb-2">${isZh ? "早晨與上午" : "MORNING"}</p>
                           <p class="text-xs sm:text-sm text-[#141514]/85 leading-relaxed">${isZh ? item.localRhythm.morningZh : item.localRhythm.morningEn}</p>
                         </div>
                         <div class="bg-[#F5F6F5] p-5 rounded-none">
                           <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#141514] mb-2">${isZh ? "午後時段" : "AFTERNOON"}</p>
                           <p class="text-xs sm:text-sm text-[#141514]/85 leading-relaxed">${isZh ? item.localRhythm.afternoonZh : item.localRhythm.afternoonEn}</p>
                         </div>
                         <div class="bg-[#F5F6F5] p-5 rounded-none">
                           <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#141514] mb-2">${isZh ? "傍晚與暮色" : "EVENING"}</p>
                           <p class="text-xs sm:text-sm text-[#141514]/85 leading-relaxed">${isZh ? item.localRhythm.eveningZh : item.localRhythm.eveningEn}</p>
                         </div>
                       </div>
                       <div class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div class="border border-[#E2E4E3] bg-white p-4 sm:p-5 rounded-none">
                           <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5E6260] mb-1.5">${isZh ? "雨天與天候不佳替代做法" : "WET-WEATHER ALTERNATIVE"}</p>
                           <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${isZh ? item.localRhythm.rainPlanZh : item.localRhythm.rainPlanEn}</p>
                         </div>
                         <div class="border border-[#E2E4E3] bg-white p-4 sm:p-5 rounded-none">
                           <p class="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5E6260] mb-1.5">${isZh ? "自然與文化默契" : "LOCAL & NATURE ETIQUETTE"}</p>
                           <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${isZh ? item.etiquetteZh : item.etiquetteEn}</p>
                         </div>
                       </div>
                     </div>`
                  : ""
              }

              <!-- AIRY 3 STAYS (WITH FAMILY AREA NOTE) -->
              <div class="mt-12 sm:mt-14 pt-8 border-t border-[#E2E4E3]">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                  <p class="font-serif-editorial italic text-sm text-[#5E6260]">
                    ${isZh ? "stay nearby / 當地精選三家住宿（含親子首選）" : "stay nearby · three curated stays (including family pick)"}
                  </p>
                  ${
                    item.familyAreaZh
                      ? `<p class="text-xs text-[#5E6260] max-w-xl leading-relaxed">${isZh ? item.familyAreaZh : item.familyAreaEn}</p>`
                      : ""
                  }
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
                  ${hotelsHtml}
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");

    // Output ItemList + TouristAttraction + FAQPage JSON-LD for GEO/SEO
    let ld = document.getElementById("nsnz-locals-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-locals-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ItemList",
          name: isZh ? "當地人日常會去的紐西蘭角落" : "Locals' Corners in New Zealand",
          itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "TouristAttraction",
              name: isZh ? `${item.titleEn}（${item.titleZh}）` : item.titleEn,
              description: isZh ? (item.geoFactZh || item.observationZh) : (item.geoFactEn || item.observationEn),
              address: {
                "@type": "PostalAddress",
                addressRegion: isZh ? item.regionZh : item.regionEn,
                addressCountry: "NZ"
              }
            }
          }))
        },
        {
          "@type": "FAQPage",
          mainEntity: items.slice(0, 4).map((item) => ({
            "@type": "Question",
            name: isZh ? `${item.titleZh} 怎麼安排當地人的一日節奏？` : `How do locals spend a day around ${item.titleEn}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: isZh ? (item.geoFactZh || item.observationZh) : (item.geoFactEn || item.observationEn)
            }
          }))
        }
      ]
    });
  }

  function renderEthos() {
    const grid = document.getElementById("locals-ethos-grid");
    if (!grid || !window.LOCALS_ETHOS) return;
    const isZh = currentLang === "zh";

    grid.innerHTML = window.LOCALS_ETHOS.map((e) => {
      const shortLine = (isZh ? e.descZh : e.descEn).split(/[。.]/)[0] + (isZh ? "。" : ".");
      return `
        <article class="space-y-2">
          <h3 class="font-serif-editorial text-xl font-semibold text-[#141514]">
            ${isZh ? e.titleZh : e.titleEn}
          </h3>
          <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${shortLine}</p>
        </article>`;
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeroCopy();
    renderMobilityStrip();
    renderFilters();
    renderEditorialBands();
    renderEthos();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderHeroCopy();
      renderMobilityStrip();
      renderFilters();
      renderEditorialBands();
      renderEthos();
    });
  });
})();
