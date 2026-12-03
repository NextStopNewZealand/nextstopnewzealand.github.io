/**
 * NEXT STOP: NEW ZEALAND — Unified Seasons, Routes & Stays Controller
 * 連動四季／1–12 月節氣、精選多日路線與沿線精選旅宿，維持無方框日雜鬆弛排版與雙語切換。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeSeason = "all";
  let activeMonth = null;
  let activeRouteTab = "couple";

  function renderHeroCopy() {
    const isZh = currentLang === "zh";
    const lead = document.getElementById("journeys-hero-lead");
    if (lead) {
      lead.textContent = isZh
        ? "從月份光影出發，挑一條合拍的南北島多日路線，再把沿途最值得停留的旅宿收進行囊。"
        : "Start with the season's light, choose an unhurried route across Aotearoa, and pair it with stays along the way.";
    }
  }

  function renderSeasonsAndMonths() {
    const seasonWrap = document.getElementById("journeys-season-pills");
    const monthWrap = document.getElementById("journeys-month-pills");
    const summaryEl = document.getElementById("journeys-climate-summary");
    if (!seasonWrap || !monthWrap || !summaryEl) return;
    const isZh = currentLang === "zh";

    seasonWrap.innerHTML = (window.JOURNEYS_SEASONS || [])
      .map((s) => {
        const isActive = s.id === activeSeason && activeMonth === null;
        return `<button type="button" data-jseason="${s.id}" class="px-3 py-1.5 text-xs tracking-wider transition-colors cursor-pointer border-b-[1.5px] ${
          isActive ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"
        }">${isZh ? s.zh : s.en}</button>`;
      })
      .join("");

    monthWrap.innerHTML = (window.JOURNEYS_MONTHS || [])
      .map((mo) => {
        const isActive = activeMonth === mo.m;
        const inSeason = activeSeason !== "all" && mo.season === activeSeason;
        return `<button type="button" data-jmonth="${mo.m}" class="px-2.5 py-1 text-[11px] tracking-wider transition-colors cursor-pointer border-b-[1.5px] ${
          isActive
            ? "text-[#141514] font-semibold border-[#141514]"
            : inSeason
              ? "text-[#141514] font-medium border-[#E2E4E3]"
              : "text-[#5E6260] hover:text-[#141514] border-transparent"
        }">${isZh ? mo.zh : mo.en}</button>`;
      })
      .join("");

    const activeData =
      activeMonth !== null
        ? window.JOURNEYS_MONTHS.find((x) => x.m === activeMonth)
        : window.JOURNEYS_SEASONS.find((x) => x.id === activeSeason) || window.JOURNEYS_SEASONS[0];

    if (activeData) {
      const headingLabel =
        activeMonth !== null
          ? isZh
            ? `${activeData.zh} 氣候與行旅實況`
            : `${activeData.en} Climate & Travel Notes`
          : isZh
            ? activeData.rangeZh
            : activeData.rangeEn;

      summaryEl.innerHTML = `
        <div class="pt-7 border-t border-[#E2E4E3]">
          <p class="font-serif-editorial italic text-base text-[#141514] mb-6">${headingLabel}</p>

          <!-- 4 CORE METEOROLOGICAL METRICS (Borderless Typographic Strip) -->
          <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 pb-8 border-b border-[#E2E4E3]">
            <div>
              <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1.5">
                ${isZh ? "北島氣溫範圍" : "North Island Temp"}
              </dt>
              <dd class="font-serif-editorial text-2xl font-semibold text-[#141514]">${activeData.northTemp}</dd>
            </div>
            <div>
              <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1.5">
                ${isZh ? "南島氣溫範圍" : "South Island Temp"}
              </dt>
              <dd class="font-serif-editorial text-2xl font-semibold text-[#141514]">${activeData.southTemp}</dd>
            </div>
            <div>
              <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1.5">
                ${isZh ? "水氣與降雨實況" : "Rainfall & Moisture"}
              </dt>
              <dd class="text-xs text-[#141514]/85 leading-relaxed">${isZh ? activeData.rainZh : activeData.rainEn}</dd>
            </div>
            <div>
              <dt class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1.5">
                ${isZh ? "日照與天黑時間" : "Daylight & Sunset"}
              </dt>
              <dd class="text-xs text-[#141514]/85 leading-relaxed">${isZh ? activeData.daylightZh : activeData.daylightEn}</dd>
            </div>
          </dl>

          <!-- 3 DEEP FIELD BRIEFINGS (Borderless Editorial Columns) -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-7 pt-8">
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-[0.16em] text-[#141514] mb-2">
                ${isZh ? "雨季、雪季與極端天氣提醒" : "Rain, Snow & Weather Alerts"}
              </h3>
              <p class="text-xs sm:text-[13px] text-[#141514]/85 leading-relaxed">
                ${isZh ? activeData.hazardsZh : activeData.hazardsEn}
              </p>
            </div>
            <div class="lg:border-l lg:border-[#E2E4E3] lg:pl-8">
              <h3 class="text-xs font-semibold uppercase tracking-[0.16em] text-[#141514] mb-2">
                ${isZh ? "洋蔥式穿搭與裝備清單" : "Layering & Essential Gear"}
              </h3>
              <p class="text-xs sm:text-[13px] text-[#141514]/85 leading-relaxed">
                ${isZh ? activeData.gearZh : activeData.gearEn}
              </p>
            </div>
            <div class="lg:border-l lg:border-[#E2E4E3] lg:pl-8">
              <h3 class="text-xs font-semibold uppercase tracking-[0.16em] text-[#141514] mb-2">
                ${isZh ? "當季旅行節奏" : "Best Travel Rhythm & Booking"}
              </h3>
              <p class="text-xs sm:text-[13px] text-[#141514]/85 leading-relaxed">
                ${isZh ? activeData.rhythmZh : activeData.rhythmEn}
              </p>
            </div>
          </div>
        </div>`;
    }

    seasonWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSeason = btn.getAttribute("data-jseason");
        activeMonth = null;
        renderSeasonsAndMonths();
        renderRoutes();
      });
    });

    monthWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mNum = Number(btn.getAttribute("data-jmonth"));
        const mo = window.JOURNEYS_MONTHS.find((x) => x.m === mNum);
        activeMonth = mNum;
        activeSeason = mo ? mo.season : "all";
        renderSeasonsAndMonths();
        renderRoutes();
      });
    });
  }

  function renderRouteTabs() {
    const wrap = document.getElementById("journeys-route-tabs");
    if (!wrap || !window.JOURNEYS_ROUTE_TABS) return;
    const isZh = currentLang === "zh";

    wrap.innerHTML = window.JOURNEYS_ROUTE_TABS.map((t) => {
      const isActive = t.id === activeRouteTab;
      return `<button type="button" data-jrtab="${t.id}" class="px-3.5 py-1.5 text-xs tracking-wider transition-colors cursor-pointer border-b-[1.5px] ${
        isActive ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"
      }">${isZh ? t.zh : t.en}</button>`;
    }).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRouteTab = btn.getAttribute("data-jrtab");
        renderRouteTabs();
        renderRoutes();
      });
    });
  }

  const DAY_SCENIC_POOL = [
    encodeURI("紐西蘭照片/首頁/South Island Glaciers & Alpine Lakes.jpg"),
    encodeURI("紐西蘭照片/Expeditions/Milford Sound Nature Cruise.jpg"),
    encodeURI("紐西蘭照片/Expeditions/Hooker Valley Track Guided Walk.jpg"),
    encodeURI("紐西蘭照片/Expeditions/Mt John Observatory Stargazing.jpg"),
    encodeURI("紐西蘭照片/Expeditions/Roy's Peak Sunrise Guided Hike.jpg"),
    encodeURI("紐西蘭照片/Expeditions/Franz Josef Glacier Heli-Hike.jpg"),
    encodeURI("紐西蘭照片/首頁/Rotorua geothermal valleys.jpg"),
    encodeURI("紐西蘭照片/Expeditions/Redwoods Treewalk Day & Nightlights.jpg")
  ];

  function extractDaySpots(d) {
    if (Array.isArray(d.spots) && d.spots.length > 0) return d.spots;
    const zhParts = (d.titleZh || "")
      .split(/[、，,・與及和＋+\-—：:]/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);
    const enParts = (d.titleEn || "")
      .split(/[,&·•+|—\-:]|\band\b|\bto\b/i)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);
    const count = Math.max(zhParts.length, enParts.length);
    const spots = [];
    for (let i = 0; i < count; i++) {
      const zh = zhParts[i] || enParts[i];
      const en = enParts[i] || zhParts[i];
      if (zh && en) spots.push({ zh, en, tripUrl: "" });
    }
    return spots.slice(0, 4);
  }

  function resolveSpotTripUrl(spot) {
    if (spot.tripUrl && spot.tripUrl.trim()) return spot.tripUrl.trim();
    const q = spot.en || spot.zh;
    return `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent(`${q} New Zealand`)}`;
  }

  function renderRoutes() {
    const grid = document.getElementById("journeys-routes-grid");
    if (!grid || !window.JOURNEYS_ROUTES) return;
    const isZh = currentLang === "zh";

    const r = window.JOURNEYS_ROUTES.find((x) => x.id === activeRouteTab) || window.JOURNEYS_ROUTES[0];
    if (!r) return;

    const daysHtml = (r.days || [])
      .map((d, dIdx) => {
        const thumb = d.img || DAY_SCENIC_POOL[dIdx % DAY_SCENIC_POOL.length];
        return `
          <article class="py-7 border-t border-[#E2E4E3] first:border-t-0 first:pt-0 flex flex-col sm:flex-row gap-5 sm:gap-6 items-start">
            <!-- Left Scenic Thumbnail (Zero-Radius) -->
            <div class="w-full sm:w-[172px] h-[180px] sm:h-[120px] shrink-0 overflow-hidden bg-[#F5F6F5]">
              <img src="${thumb}" alt="${isZh ? d.titleZh : d.titleEn}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
            </div>

            <!-- Middle Text Itinerary + Inline Stay Rate Link -->
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-baseline gap-2.5 mb-1.5">
                <span class="font-serif-editorial text-lg font-semibold text-[#141514]">${d.day}</span>
                <h4 class="font-serif-editorial text-xl font-semibold text-[#141514]">${isZh ? d.titleZh : d.titleEn}</h4>
              </div>
              <p class="text-sm text-[#141514]/85 leading-relaxed">
                ${isZh ? d.planZh : d.planEn}
              </p>
              ${
                d.inlineUrlZh || d.gygUrl || d.tripUrl
                  ? `<div class="mt-2.5 flex flex-wrap items-center gap-2">
                       <a href="${(d.tripUrl && d.tripUrl.trim()) || `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent((d.titleEn || d.titleZh) + " New Zealand")}`}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider whitespace-nowrap transition-colors">Trip.com</a>
                       <a href="${d.gygUrl || d.inlineUrlEn || `https://www.getyourguide.com/s/?q=${encodeURIComponent((d.titleEn || d.titleZh) + " New Zealand")}`}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 rounded-none border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider whitespace-nowrap transition-colors">GetYourGuide</a>
                     </div>`
                  : ""
              }
              <div class="mt-3 bg-[#F5F6F5] border-l-2 border-[#141514] px-3.5 py-2.5 rounded-none text-xs leading-relaxed">
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260]">${isZh ? "當晚住宿" : "Stay"}</span>
                  <span class="font-semibold text-[#141514]">${d.stay.name}</span>
                  <a href="${window.resolveAffiliateUrl ? window.resolveAffiliateUrl("trip_hotel", d.stay.tripUrl, d.stay.name) : `https://www.trip.com/hotels/list?keyword=${encodeURIComponent(d.stay.name + " New Zealand")}`}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-2.5 py-0.5 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[10px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Trip.com</a>
                  <a href="${window.resolveAffiliateUrl ? window.resolveAffiliateUrl("booking", d.stay.bookingUrl || d.stay.url, d.stay.name) : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(d.stay.name + " New Zealand")}`}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-2.5 py-0.5 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[10px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Booking.com</a>
                </div>
                <p class="text-[#5E6260]">${isZh ? d.stay.noteZh : d.stay.noteEn}</p>
              </div>
              <div class="mt-2.5 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 text-xs">
                <span class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] shrink-0">${isZh ? "當日景點" : "Day Highlights"}</span>
                ${extractDaySpots(d)
                  .map(
                    (spot) =>
                      `<a href="${resolveSpotTripUrl(spot)}" target="_blank" rel="noopener noreferrer" class="pb-0.5 border-b border-[#0F4C5C]/50 hover:border-[#0F4C5C] font-medium text-[#0F4C5C] hover:text-[#09323D] whitespace-nowrap transition-colors">${isZh ? spot.zh : spot.en}</a>`
                  )
                  .join("")}
              </div>
            </div>
          </article>`;
      })
      .join("");

    const topStaysHtml = (r.topStays || [])
      .map((st) => {
        const tripHref = window.resolveHotelTripUrl
          ? window.resolveHotelTripUrl(st.tripUrl, st.name, "")
          : `https://www.trip.com/hotels/list?locale=en-XX&curr=NZD&keyword=${encodeURIComponent(`${st.name} New Zealand`)}`;
        const bookingHref = window.resolveHotelBookingUrl
          ? window.resolveHotelBookingUrl(st.bookingUrl, st.name, "")
          : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${st.name} New Zealand`)}`;

        return `
          <article class="pb-8 border-b border-[#E2E4E3] last:border-b-0">
            <div class="relative w-full h-[195px] overflow-hidden bg-[#F5F6F5] mb-3.5">
              <img src="${st.img}" alt="${isZh ? `${st.name} 紐西蘭路線精選旅宿實景` : `${st.name} featured stay in New Zealand`}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
              ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `journey-topstay-${st.name}`, titleZh: st.name, titleEn: st.name, categoryZh: "路線精選旅宿", categoryEn: "Route Featured Stay", pageUrl: "./journeys.html#journeys-routes" }) : ""}
            </div>
            <h4 class="font-serif-editorial text-xl font-semibold text-[#141514] leading-snug">${st.name}</h4>
            <p class="mt-1.5 text-xs text-[#5E6260] leading-relaxed">${isZh ? st.noteZh : st.noteEn}</p>
            <div class="mt-3.5 flex flex-wrap items-center gap-2.5">
              <a href="${tripHref}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                Trip.com
              </a>
              <a href="${bookingHref}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 rounded-none border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                Booking.com
              </a>
            </div>
          </article>`;
      })
      .join("");

    grid.innerHTML = `
      <div class="mb-10 flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#E2E4E3]">
        <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514]">${isZh ? r.titleZh : r.titleEn}</h3>
        <span class="font-serif-editorial italic text-sm text-[#141514]">${isZh ? r.nightsZh : r.nightsEn}</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <!-- LEFT COLUMN: COMPLETE DAY 1 TO FINAL DAY + 1 STAY PER DAY -->
        <div class="lg:col-span-8">
          ${daysHtml}
        </div>

        <!-- RIGHT COLUMN: 3 FEATURED RECOMMENDED HOTELS -->
        <aside class="lg:col-span-4 lg:border-l lg:border-[#E2E4E3] lg:pl-10 space-y-8">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-1">
              ${isZh ? "THREE FEATURED STAYS" : "THREE FEATURED STAYS"}
            </p>
            <h3 class="font-serif-editorial text-2xl font-semibold text-[#141514]">
              ${isZh ? "本路線精選三間飯店" : "Three Recommended Hotels"}
            </h3>
          </div>
          <div class="space-y-8">${topStaysHtml}</div>
        </aside>
      </div>`;

    // Output TouristTrip JSON-LD for active route (SEO / GEO)
    let ld = document.getElementById("nsnz-journeys-route-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-journeys-route-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: isZh ? r.titleZh : r.titleEn,
      description: isZh ? r.nightsZh : r.nightsEn,
      itinerary: {
        "@type": "ItemList",
        itemListElement: (r.days || []).map((d, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${d.day} ${isZh ? d.titleZh : d.titleEn}`,
          description: isZh ? d.planZh : d.planEn
        }))
      }
    });
  }

  function renderStays() {
    const grid = document.getElementById("journeys-stays-grid");
    if (!grid || !window.JOURNEYS_STAYS) return;
    const isZh = currentLang === "zh";

    grid.innerHTML = window.JOURNEYS_STAYS.map((s, idx) => {
      const reverse = idx % 2 === 1;
      const imgOrder = reverse ? "lg:order-2" : "lg:order-1";
      const bodyOrder = reverse ? "lg:order-1" : "lg:order-2";
      const tripHref = window.resolveHotelTripUrl
        ? window.resolveHotelTripUrl(s.tripUrl || s.tpTripUrl, s.nameEn, s.regionEn || "")
        : `https://www.trip.com/hotels/list?locale=en-XX&curr=NZD&keyword=${encodeURIComponent(`${s.nameEn} New Zealand`)}`;
      const bookingHref = window.resolveHotelBookingUrl
        ? window.resolveHotelBookingUrl(s.bookingUrl || s.tpBookingUrl, s.nameEn, s.regionEn || "")
        : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${s.nameEn} New Zealand`)}`;

      return `
        <article class="grid grid-cols-1 lg:grid-cols-2 w-full border-t border-[#E2E4E3] bg-[#FFFFFF]">
          <div class="relative ${imgOrder} w-full h-[320px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-[#F5F6F5]">
            <img src="${s.img}" alt="${isZh ? `${s.nameZh}（${s.regionZh}）紐西蘭景觀旅宿實景` : `${s.nameEn} in ${s.regionEn}, New Zealand`}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.02] transition-transform duration-700" loading="lazy" />
            ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `journey-sanctuary-${s.nameEn}`, titleZh: s.nameZh, titleEn: s.nameEn, categoryZh: "特有旅宿選集", categoryEn: "Signature Sanctuary", pageUrl: "./journeys.html#journeys-stays" }) : ""}
          </div>
          <div class="${bodyOrder} flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-12 lg:py-16">
            <div class="max-w-lg space-y-4">
              <p class="font-serif-editorial italic text-sm text-[#141514]">${isZh ? s.fitZh : s.fitEn}</p>
              <p class="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5E6260]">${isZh ? s.regionZh : s.regionEn}</p>
              <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">
                ${isZh ? s.nameZh : s.nameEn}
              </h3>
              <p class="text-xs tracking-[0.12em] text-[#5E6260]">${isZh ? s.nameEn : s.nameZh}</p>
              <p class="text-sm text-[#141514]/85 leading-relaxed pt-2">
                ${isZh ? s.noteZh : s.noteEn}
              </p>
              <div class="pt-5 border-t border-[#E2E4E3] flex flex-wrap items-center gap-3">
                <a href="${tripHref}" target="_blank" rel="noopener noreferrer" class="px-5 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                  Trip.com
                </a>
                <a href="${bookingHref}" target="_blank" rel="noopener noreferrer" class="px-5 py-2 rounded-none border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                  Booking.com
                </a>
              </div>
            </div>
          </div>
        </article>`;
    }).join("");

    // Output ItemList / LodgingBusiness JSON-LD for GEO/SEO
    let ld = document.getElementById("nsnz-journeys-stays-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-journeys-stays-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: isZh ? "紐西蘭特有旅宿與空間選集" : "New Zealand Signature Stays & Sanctuaries",
      itemListElement: window.JOURNEYS_STAYS.map((s, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "LodgingBusiness",
          name: isZh ? s.nameZh : s.nameEn,
          description: isZh ? s.noteZh : s.noteEn,
          address: {
            "@type": "PostalAddress",
            addressRegion: isZh ? s.regionZh : s.regionEn,
            addressCountry: "NZ"
          }
        }
      }))
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeroCopy();
    renderSeasonsAndMonths();
    renderRouteTabs();
    renderRoutes();
    renderStays();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderHeroCopy();
      renderSeasonsAndMonths();
      renderRouteTabs();
      renderRoutes();
      renderStays();
    });
  });
})();
