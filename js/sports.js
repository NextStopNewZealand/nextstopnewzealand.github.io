/**
 * NEXT STOP: NEW ZEALAND — Full-Bleed Multi-Band Sports & Active Controller
 * 交替渲染「深森林綠 #0F2E26」「淺灰 #F4F6F5」「純白 #FFFFFF」全寬專題帶，並同步更新代表性場次總覽表。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  const CHECK_KEY = "nsnz_sports_checklist";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeCat = "all";
  let activeEffort = "all";
  let activeHotelCat = "all";

  function getLabel(list, id) {
    const found = (list || []).find((x) => x.id === id);
    return found ? (currentLang === "zh" ? found.zh : found.en) : "";
  }

  function renderFilters() {
    const catWrap = document.getElementById("sports-cat-filters");
    const effWrap = document.getElementById("sports-effort-filters");
    if (!catWrap || !effWrap || !window.SPORTS_FILTERS) return;
    const isZh = currentLang === "zh";

    catWrap.innerHTML = window.SPORTS_FILTERS.categories
      .map((c) => {
        const isActive = c.id === activeCat;
        return `<button type="button" data-spcat="${c.id}" class="px-4 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer ${
          isActive ? "bg-[#0F2E26] text-white" : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#0F2E26]"
        }">${isZh ? c.zh : c.en}</button>`;
      })
      .join("");

    effWrap.innerHTML = window.SPORTS_FILTERS.efforts
      .map((e) => {
        const isActive = e.id === activeEffort;
        return `<button type="button" data-speff="${e.id}" class="px-4 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer ${
          isActive ? "bg-[#1B4338] text-white" : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#1B4338]"
        }">${isZh ? e.zh : e.en}</button>`;
      })
      .join("");

    catWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-spcat");
        activeHotelCat = activeCat;
        renderFilters();
        renderEditorialBands();
        renderDirectoryTable();
        renderHotelFilters();
        renderHotels();
      });
    });

    effWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeEffort = btn.getAttribute("data-speff");
        renderFilters();
        renderEditorialBands();
        renderDirectoryTable();
      });
    });
  }

  function getFilteredItems() {
    return (window.SPORTS_ITEMS || []).filter((it) => {
      const matchCat = activeCat === "all" || it.cat === activeCat;
      const matchEff = activeEffort === "all" || it.effort === activeEffort;
      return matchCat && matchEff;
    });
  }

  // Alternating Full-Bleed Bands: #0F2E26 (Dark Green) -> #F4F6F5 (Soft Gray) -> #FFFFFF (Pure White)
  function renderEditorialBands() {
    const wrap = document.getElementById("sports-editorial-bands");
    if (!wrap) return;
    const isZh = currentLang === "zh";
    const items = getFilteredItems();

    const bandThemes = [
      { bg: "bg-[#0F2E26] text-white", sub: "text-[#A3B8AE]", body: "text-white/85", border: "border-white/15", link: "editorial-link-light" },
      { bg: "bg-[#F4F6F5] text-[#111815]", sub: "text-[#1B4338]", body: "text-[#5C6661]", border: "border-[#E5E7E6]", link: "editorial-link" },
      { bg: "bg-white text-[#111815]", sub: "text-[#1B4338]", body: "text-[#5C6661]", border: "border-[#E5E7E6]", link: "editorial-link" }
    ];

    wrap.innerHTML = items
      .map((item, idx) => {
        const theme = bandThemes[idx % 3];
        const isEven = idx % 2 === 1;
        const catLabel = getLabel(window.SPORTS_FILTERS.categories, item.cat);
        const effLabel = getLabel(window.SPORTS_FILTERS.efforts, item.effort);

        return `
        <article class="w-full ${theme.bg}">
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"} photo-card relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] overflow-hidden bg-[#1B4338]">
              <img src="${item.img}" alt="${isZh ? item.titleZh : item.titleEn}" class="absolute inset-0 w-full h-full object-cover rounded-none" loading="lazy" />
              ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `sports-item-${item.id}`, titleZh: item.titleZh, titleEn: item.titleEn, categoryZh: "運動賽事與路線", categoryEn: "Sports & Trails", pageUrl: "./sports.html" }) : ""}
            </div>

            <div class="lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"} p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-[0.2em] ${theme.sub} mb-2">${catLabel} ・ ${isZh ? item.regionZh : item.regionEn}</p>
                <h2 class="font-serif-editorial text-3xl sm:text-4xl font-semibold leading-tight">${isZh ? item.titleZh : item.titleEn}</h2>
              </div>

              <!-- Core Spec Strip -->
              <div class="grid grid-cols-3 gap-3 py-4 border-y ${theme.border} text-xs">
                <div>
                  <p class="text-[10px] uppercase tracking-wider ${theme.sub}">${isZh ? "最佳季節" : "SEASON"}</p>
                  <p class="font-semibold mt-0.5">${isZh ? item.seasonZh : item.seasonEn}</p>
                </div>
                <div>
                  <p class="text-[10px] uppercase tracking-wider ${theme.sub}">${isZh ? "體能強度" : "EFFORT"}</p>
                  <p class="font-semibold mt-0.5">${effLabel}</p>
                </div>
                <div>
                  <p class="text-[10px] uppercase tracking-wider ${theme.sub}">${isZh ? "地形與風向" : "TERRAIN"}</p>
                  <p class="font-semibold mt-0.5">${isZh ? item.terrainZh : item.terrainEn}</p>
                </div>
              </div>

              <p class="text-sm sm:text-[15px] ${theme.body} leading-loose">${isZh ? item.descZh : item.descEn}</p>

              <div class="pt-1">
                <a href="${item.linkHref}" class="${theme.link} text-xs font-semibold uppercase tracking-[0.16em]">${isZh ? item.linkTextZh : item.linkTextEn}</a>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function resolveOfficialUrl(it) {
    if (it.officialUrl && it.officialUrl.trim()) return it.officialUrl.trim();
    return `https://www.google.com/search?q=${encodeURIComponent(`${it.titleEn} New Zealand official`)}`;
  }

  function renderDirectoryTable() {
    const tbody = document.getElementById("sports-directory-body");
    if (!tbody) return;
    const isZh = currentLang === "zh";
    const items = getFilteredItems();

    tbody.innerHTML = items
      .map((it) => {
        const catLabel = getLabel(window.SPORTS_FILTERS.categories, it.cat);
        const effLabel = getLabel(window.SPORTS_FILTERS.efforts, it.effort);
        const officialHref = resolveOfficialUrl(it);
        const name = isZh ? it.titleZh : it.titleEn;
        return `
        <tr class="border-b border-[#E2E4E3] hover:bg-[#F5F6F5] transition-colors">
          <td class="py-4 pr-4 font-semibold text-[#141514] whitespace-nowrap">${isZh ? it.seasonZh : it.seasonEn}</td>
          <td class="py-4 pr-4 font-serif-editorial text-lg font-semibold text-[#141514]">
            <a href="${officialHref}" target="_blank" rel="noopener noreferrer" class="pb-0.5 border-b border-[#141514]/45 hover:border-[#141514] text-[#141514] hover:text-[#2B2D2B] transition-colors">${name}</a>
          </td>
          <td class="py-4 pr-4 text-[#5E6260] whitespace-nowrap">${isZh ? it.regionZh : it.regionEn}</td>
          <td class="py-4 pr-4 text-[#141514] whitespace-nowrap">${catLabel}</td>
          <td class="py-4 pr-4 text-[#5E6260] whitespace-nowrap">${effLabel}</td>
          <td class="py-4 text-[#5E6260]">${isZh ? it.pairingZh : it.pairingEn}</td>
        </tr>`;
      })
      .join("");

    // Output ItemList / SportsEvent JSON-LD for GEO/SEO
    let ld = document.getElementById("nsnz-sports-directory-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-sports-directory-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: isZh ? "紐西蘭運動賽事與戶外路線總覽" : "New Zealand Sports Events & Outdoor Routes Directory",
      itemListElement: items.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": it.cat === "events" ? "SportsEvent" : "TouristAttraction",
          name: isZh ? it.titleZh : it.titleEn,
          url: resolveOfficialUrl(it),
          description: isZh ? it.pairingZh : it.pairingEn,
          location: {
            "@type": "Place",
            name: isZh ? it.regionZh : it.regionEn,
            address: { "@type": "PostalAddress", addressCountry: "NZ" }
          }
        }
      }))
    });
  }

  function renderLogisticsSection() {
    const wrap = document.getElementById("sports-logistics-content");
    if (!wrap || !window.SPORTS_LOGISTICS) return;
    const isZh = currentLang === "zh";
    const lg = window.SPORTS_LOGISTICS;

    wrap.innerHTML = `
      <!-- Block 1 & 2: Soft Gray & White Editorial Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 border-y border-[#E5E7E6]">
        <!-- Block 1: Asian Premium Flights -->
        <article class="lg:col-span-6 bg-[#F4F6F5] p-8 sm:p-12 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E5E7E6]">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B4338] mb-2">${isZh ? lg.flights.eyebrowZh : lg.flights.eyebrowEn}</p>
            <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#111815] mb-4">${isZh ? lg.flights.titleZh : lg.flights.titleEn}</h3>
            <p class="text-sm text-[#5C6661] leading-loose mb-8">${isZh ? lg.flights.descZh : lg.flights.descEn}</p>
          </div>
          <div>
            <a href="${isZh ? lg.flights.urlZh : lg.flights.urlEn}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-6 py-3 bg-[#0F2E26] hover:bg-[#1B4338] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors">
              ${isZh ? lg.flights.ctaZh : lg.flights.ctaEn}
            </a>
          </div>
        </article>

        <!-- Block 2: Golf & Bicycle Carriage -->
        <article class="lg:col-span-6 bg-white p-8 sm:p-12 lg:p-14 space-y-6">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E6260] mb-2">${isZh ? lg.gear.eyebrowZh : lg.gear.eyebrowEn}</p>
            <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514]">${isZh ? lg.gear.titleZh : lg.gear.titleEn}</h3>
          </div>
          <div class="space-y-5 pt-4 border-t border-[#E2E4E3]">
            <div>
              <h4 class="text-sm font-bold text-[#141514] mb-1.5">${isZh ? lg.gear.golfTitleZh : lg.gear.golfTitleEn}</h4>
              <p class="text-sm text-[#5E6260] leading-relaxed mb-2.5">${isZh ? lg.gear.golfDescZh : lg.gear.golfDescEn}</p>
              <a href="${(lg.gear.golfGygUrl && lg.gear.golfGygUrl.trim()) || (lg.gear.golfViatorUrl && lg.gear.golfViatorUrl.trim()) || lg.gear.golfFallbackUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center whitespace-nowrap rounded-none pb-0.5 border-b border-[#141514]/60 hover:border-[#141514] text-xs font-semibold tracking-wider text-[#141514] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#141514] focus-visible:ring-offset-2 transition-colors">${isZh ? lg.gear.golfLinkZh : lg.gear.golfLinkEn}</a>
            </div>
            <div class="pt-4 border-t border-[#F5F6F5]">
              <h4 class="text-sm font-bold text-[#141514] mb-1.5">${isZh ? lg.gear.bikeTitleZh : lg.gear.bikeTitleEn}</h4>
              <p class="text-sm text-[#5E6260] leading-relaxed mb-2.5">${isZh ? lg.gear.bikeDescZh : lg.gear.bikeDescEn}</p>
              <a href="${(lg.gear.bikeGygUrl && lg.gear.bikeGygUrl.trim()) || (lg.gear.bikeViatorUrl && lg.gear.bikeViatorUrl.trim()) || lg.gear.bikeFallbackUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center whitespace-nowrap rounded-none pb-0.5 border-b border-[#141514]/60 hover:border-[#141514] text-xs font-semibold tracking-wider text-[#141514] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#141514] focus-visible:ring-offset-2 transition-colors">${isZh ? lg.gear.bikeLinkZh : lg.gear.bikeLinkEn}</a>
            </div>
          </div>
        </article>
      </div>

      <!-- Block 3: Full-Bleed Photo Campaign Banner for Airport Transfer -->
      <article class="relative w-full min-h-[260px] sm:min-h-[300px] flex items-center overflow-hidden bg-[#0F2E26] group">
        <img src="${lg.transfer.img}" alt="${isZh ? lg.transfer.titleZh : lg.transfer.titleEn}" class="absolute inset-0 w-full h-full object-cover object-center rounded-none group-hover:scale-105 transition-transform duration-700" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-r from-[#0F2E26]/90 via-[#0F2E26]/55 to-[#0F2E26]/25"></div>
        <div class="relative z-10 w-full max-w-7xl mx-auto px-8 sm:px-12 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
          <div class="max-w-xl">
            <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3B8AE] mb-2">${isZh ? lg.transfer.eyebrowZh : lg.transfer.eyebrowEn}</p>
            <h3 class="font-serif-editorial text-2xl sm:text-4xl font-semibold leading-tight mb-2.5">${isZh ? lg.transfer.titleZh : lg.transfer.titleEn}</h3>
            <p class="text-sm text-white/85 leading-relaxed">${isZh ? lg.transfer.descZh : lg.transfer.descEn}</p>
          </div>
          <div class="shrink-0">
            <a href="${isZh ? lg.transfer.urlZh : lg.transfer.urlEn}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-7 py-3.5 bg-white hover:bg-[#F4F6F5] text-[#0F2E26] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap">
              ${isZh ? lg.transfer.ctaZh : lg.transfer.ctaEn}
            </a>
          </div>
        </div>
      </article>`;

    // Output HowTo JSON-LD for Oversized Sports Baggage (SEO / GEO)
    let ld = document.getElementById("nsnz-sports-gear-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-sports-gear-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: isZh ? lg.gear.titleZh : lg.gear.titleEn,
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: isZh ? lg.gear.golfTitleZh : lg.gear.golfTitleEn,
          text: isZh ? lg.gear.golfDescZh : lg.gear.golfDescEn
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: isZh ? lg.gear.bikeTitleZh : lg.gear.bikeTitleEn,
          text: isZh ? lg.gear.bikeDescZh : lg.gear.bikeDescEn
        }
      ]
    });
  }

  function renderHotelFilters() {
    const wrap = document.getElementById("sports-hotel-filters");
    if (!wrap || !window.SPORTS_HOTEL_FILTERS) return;
    const isZh = currentLang === "zh";

    wrap.innerHTML = window.SPORTS_HOTEL_FILTERS.map((f) => {
      const isActive = f.id === activeHotelCat;
      return `<button type="button" data-shotel="${f.id}" class="px-4 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer ${
        isActive ? "bg-[#0F2E26] text-white" : "bg-white text-[#5C6661] border border-[#E5E7E6] hover:border-[#0F2E26]"
      }">${isZh ? f.zh : f.en}</button>`;
    }).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeHotelCat = btn.getAttribute("data-shotel");
        renderHotelFilters();
        renderHotels();
      });
    });
  }

  function renderHotels() {
    const list = document.getElementById("sports-hotels-list");
    if (!list || !window.SPORTS_HOTELS) return;
    const isZh = currentLang === "zh";
    const items = window.SPORTS_HOTELS.filter((h) => activeHotelCat === "all" || h.cat === activeHotelCat);

    const catLabel = (catId) => {
      const found = (window.SPORTS_HOTEL_FILTERS || []).find((f) => f.id === catId);
      return found ? (isZh ? found.zh : found.en) : "";
    };

    list.innerHTML = items
      .map((h, idx) => {
        const reverse = idx % 2 === 1;
        const imgOrder = reverse ? "lg:order-2" : "lg:order-1";
        const bodyOrder = reverse ? "lg:order-1" : "lg:order-2";

        const tripHref = window.resolveHotelTripUrl
          ? window.resolveHotelTripUrl(h.tripUrl || h.tpTripUrl, h.nameEn, h.regionEn || "")
          : `https://www.trip.com/hotels/list?locale=en-XX&curr=NZD&keyword=${encodeURIComponent(`${h.nameEn} New Zealand`)}`;
        const bookingHref = window.resolveHotelBookingUrl
          ? window.resolveHotelBookingUrl(h.bookingUrl || h.tpBookingUrl, h.nameEn, h.regionEn || "")
          : `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${h.nameEn} New Zealand`)}`;

        return `
          <article class="bg-white border border-[#E2E4E3] rounded-none grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
            <div class="relative lg:col-span-5 ${imgOrder} h-[260px] sm:h-[320px] lg:h-[400px] bg-[#F5F6F5] overflow-hidden">
              <img src="${h.img}" alt="${isZh ? `${h.nameZh}（${h.regionZh}）紐西蘭運動旅宿實景` : `${h.nameEn} in ${h.regionEn}, New Zealand`}" class="w-full h-full object-cover object-center rounded-none hover:scale-105 transition-transform duration-700" loading="lazy" />
              ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `sports-hotel-${h.nameEn}`, titleZh: h.nameZh, titleEn: h.nameEn, categoryZh: "運動賽事旅宿", categoryEn: "Athlete Stay", pageUrl: "./sports.html" }) : ""}
            </div>
            <div class="lg:col-span-7 ${bodyOrder} p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-5">
              <div>
                <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-2">
                  <span class="text-[#141514]">${catLabel(h.cat)}</span>
                  <span class="text-[#E2E4E3]">/</span>
                  <span>${isZh ? h.regionZh : h.regionEn}</span>
                </div>
                <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">
                  ${isZh ? h.nameZh : h.nameEn}
                  <span class="block text-xs font-sans font-normal tracking-[0.12em] text-[#5E6260] mt-1">${isZh ? h.nameEn : h.nameZh}</span>
                </h3>
                <p class="mt-4 text-sm text-[#5E6260] leading-relaxed">${isZh ? h.noteZh : h.noteEn}</p>

                <dl class="mt-6 pt-5 border-t border-[#E2E4E3] space-y-3 text-xs">
                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt class="sm:col-span-4 font-semibold text-[#141514]">${isZh ? "裝備存放與動線" : "Gear Storage & Access"}</dt>
                    <dd class="sm:col-span-8 text-[#5E6260] leading-relaxed">${isZh ? h.gearZh : h.gearEn}</dd>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 pt-2.5 border-t border-[#F5F6F5]">
                    <dt class="sm:col-span-4 font-semibold text-[#141514]">${isZh ? "距球場／賽道距離" : "Course / Trail Proximity"}</dt>
                    <dd class="sm:col-span-8 text-[#5E6260] leading-relaxed">${isZh ? h.distanceZh : h.distanceEn}</dd>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 pt-2.5 border-t border-[#F5F6F5]">
                    <dt class="sm:col-span-4 font-semibold text-[#141514]">${isZh ? "恢復與餐食設施" : "Recovery & Dining"}</dt>
                    <dd class="sm:col-span-8 text-[#5E6260] leading-relaxed">${isZh ? h.recoveryZh : h.recoveryEn}</dd>
                  </div>
                </dl>
              </div>

              <div class="pt-5 border-t border-[#E2E4E3] flex flex-wrap items-center gap-3">
                <a href="${tripHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-5 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                  Trip.com
                </a>
                <a href="${bookingHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-5 py-2 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                  Booking.com
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");

    // Output ItemList / LodgingBusiness JSON-LD for GEO/SEO
    let ld = document.getElementById("nsnz-sports-hotels-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-sports-hotels-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: isZh ? "紐西蘭運動與高爾夫專屬旅宿" : "New Zealand Athlete & Golfer Sanctuaries",
      itemListElement: items.map((h, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "LodgingBusiness",
          name: isZh ? h.nameZh : h.nameEn,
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

  document.addEventListener("DOMContentLoaded", () => {
    renderFilters();
    renderEditorialBands();
    renderDirectoryTable();
    renderHotelFilters();
    renderHotels();
    renderLogisticsSection();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderFilters();
      renderEditorialBands();
      renderDirectoryTable();
      renderHotelFilters();
      renderHotels();
      renderLogisticsSection();
    });
  });
})();
