/**
 * NEXT STOP: NEW ZEALAND — Remote Stay (Japanese Magazine / Kinfolk Editorial)
 * 無編號、無方框、精簡短句、日雜感小字點綴與完整實景照片呈現，整合簽證、長住飯店、咖啡、社群與 eSIM。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeTab = "all";
  let activeStayRegion = null;

  const TABS = [
    { id: "all", zh: "全部", en: "All" },
    { id: "esim", zh: "eSIM 網路", en: "eSIM Data" },
    { id: "visa", zh: "簽證規範", en: "Visa Rules" },
    { id: "housing", zh: "長住與旅居飯店", en: "Long-Stay & Hotels" },
    { id: "cafes", zh: "咖啡與工作", en: "Cafes & Work" },
    { id: "wellbeing", zh: "聚會與身心靈", en: "Meetups & Wellbeing" }
  ];

  const CITY_IMGS = [
    encodeURI("紐西蘭照片/Remote Stay/AUCKLAND.jpg"),
    encodeURI("紐西蘭照片/Remote Stay/WELLINGTON.jpg"),
    encodeURI("紐西蘭照片/Remote Stay/CHRISTCHURCH.jpg"),
    encodeURI("紐西蘭照片/Remote Stay/The Boatshed Cafe Queenstown.jpg")
  ];

  const CAFE_WELLBEING_IMGS = {
    cafes: [
      encodeURI("紐西蘭照片/Remote Stay/Red Rabbit Coffee Co.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/Customs by Coffee Supreme.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/C1 Espresso & Tu\u0304ranga Library.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/The Boatshed Cafe Queenstown.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/The Shack Raglan.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/Sublime Coffee Roasters.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/Underground Coffee Roasters.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/Vanguard Specialty Coffee.jpg")
    ],
    wellbeing: [
      encodeURI("紐西蘭照片/Remote Stay/GridAKL Wynyard Quarter.jpg"),
      encodeURI("紐西蘭照片/Sports/He Puna Taimoana Hot Pools.jpg"),
      encodeURI("紐西蘭照片/Sports/Wa\u0304naka Lakeside Sauna.jpg"),
      encodeURI("紐西蘭照片/Sports/Saturday Parkrun 5km.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/Remote Stay.jpg"),
      encodeURI("紐西蘭照片/Remote Stay/VISA & LONG-STAY RULES.jpg")
    ]
  };

  function renderHeroCopy() {
    const isZh = currentLang === "zh";
    const lead = document.getElementById("remote-hero-lead");
    if (lead) {
      lead.textContent = isZh
        ? "把辦公室搬到南半球，在簽證合規、好住公寓、晨間咖啡與自然節奏之間找到平衡。"
        : "Bring your work south — balancing clear visa rules, calm apartments, morning coffee, and nature.";
    }
  }

  function renderTabs() {
    const wrap = document.getElementById("remote-tabs");
    if (!wrap) return;
    const isZh = currentLang === "zh";

    wrap.innerHTML = TABS.map((t) => {
      const isActive = t.id === activeTab;
      return `<button type="button" data-rtab="${t.id}" class="px-4 py-1.5 text-xs tracking-wider transition-colors cursor-pointer ${
        isActive ? "text-[#141514] font-semibold border-b-[1.5px] border-[#141514]" : "text-[#5E6260] hover:text-[#141514]"
      }">${isZh ? t.zh : t.en}</button>`;
    }).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-rtab");
        renderTabs();
        renderChapters();
      });
    });
  }

  function renderChapters() {
    const container = document.getElementById("remote-chapters");
    if (!container || !window.REMOTE_FEATURES || !window.REMOTE_ESIM) return;
    const isZh = currentLang === "zh";
    const sections = [];

    const show = (id) => activeTab === "all" || activeTab === id;

    // 0. ESIM (TOP FEATURED EDITORIAL BAND WITH 3 PROVIDERS)
    if (show("esim")) {
      const es = window.REMOTE_ESIM;
      const nzPortals = window.NZ_ESIM_CONFIG && window.NZ_ESIM_CONFIG.portals ? window.NZ_ESIM_CONFIG.portals.slice(0, 4) : [];
      const shortNotes = {
        trip: { zh: "中英文介面、多天數彈性方案", en: "Bilingual app & flexible day passes" },
        klook: { zh: "繁中操作直覺、落地即開通", en: "Fast setup for Asia-Pacific travellers" },
        airalo: { zh: "多國介面、隨時線上加購流量", en: "Global app with instant data top-ups" },
        saily: { zh: "資安團隊打造、安裝簡潔穩定", en: "Security-first eSIM with clean setup" }
      };
      const providersHtml = nzPortals
        .map((p) => {
          const href = window.resolveNzEsimUrl ? window.resolveNzEsimUrl(p) : p.fallbackUrl;
          const sn = shortNotes[p.id] || { zh: p.noteZh, en: p.noteEn };
          return `
            <div class="bg-[#FFFFFF]/92 backdrop-blur-sm border border-[#E2E4E3] p-6 flex flex-col justify-between h-full rounded-none hover:border-[#141514] transition-colors">
              <div>
                <p class="font-serif-editorial italic text-[11px] text-[#5E6260] mb-1">${isZh ? p.audienceZh : p.audienceEn}</p>
                <h3 class="font-serif-editorial text-xl font-semibold text-[#141514]">${p.name}</h3>
                <p class="mt-2 text-xs text-[#5E6260] leading-relaxed">${isZh ? sn.zh : sn.en}</p>
              </div>
              <div class="mt-5 pt-3 border-t border-[#E2E4E3]">
                <a href="${href}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center whitespace-nowrap rounded-none editorial-link text-xs font-medium tracking-wider text-[#141514] shrink-0">
                  ${isZh ? p.ctaZh : p.ctaEn}
                </a>
              </div>
            </div>`;
        })
        .join("");

      const esimBgImg = encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/banner.jpg");

      sections.push(`
        <article class="w-full bg-[#F5F6F5] py-16 sm:py-24">
          <div class="max-w-6xl mx-auto px-6 sm:px-8">
            <div class="section-header">
              <h2 class="bilingual-section-heading text-[#141514]">
                <span class="heading-en">${es.titleEn}</span>
                <span class="heading-zh">${es.titleZh}</span>
              </h2>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
              <div class="lg:col-span-7 w-full h-[260px] sm:h-[360px] overflow-hidden bg-[#FFFFFF]">
                <img src="${es.img}" alt="${isZh ? es.titleZh : es.titleEn}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.02] transition-transform duration-700" loading="lazy" />
              </div>
              <div class="lg:col-span-5 space-y-4">
                <p class="font-serif-editorial italic text-sm text-[#141514]">
                  ${isZh ? "stay connected / 落地即連的數位日常" : "stay connected · land & go online"}
                </p>
                <p class="text-sm sm:text-[15px] text-[#141514]/90 leading-relaxed">
                  ${isZh ? es.leadZh : es.leadEn}
                </p>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-none p-6 sm:p-8 border border-[#E2E4E3]">
              <img src="${esimBgImg}" alt="New Zealand South Island highway" class="absolute inset-0 w-full h-full object-cover object-center opacity-35 rounded-none pointer-events-none select-none" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/65 via-[#F5F6F5]/55 to-[#FFFFFF]/70 pointer-events-none"></div>
              <div class="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                ${providersHtml}
              </div>
            </div>
          </div>
        </article>`);
    }

    // 1. VISA
    if (show("visa")) {
      const ch = window.REMOTE_FEATURES.find((x) => x.id === "visa");
      sections.push(`
        <article class="w-full bg-[#FFFFFF] py-16 sm:py-24">
          <div class="max-w-6xl mx-auto px-6 sm:px-8">
            <div class="section-header">
              <h2 class="bilingual-section-heading text-[#141514]">
                <span class="heading-en">VISA &amp; LONG-STAY RULES</span>
                <span class="heading-zh">簽證與久住工作</span>
              </h2>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-7 w-full h-[280px] sm:h-[380px] overflow-hidden bg-[#F5F6F5]">
                <img src="${ch.heroImg}" alt="${ch.titleZh}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" />
              </div>
              <div class="lg:col-span-5 space-y-5">
                <p class="font-serif-editorial italic text-sm text-[#141514]">${isZh ? "stay legal / 合規慢旅" : "stay legal · clear boundaries"}</p>
                <p class="text-sm text-[#141514]/85 leading-relaxed">
                  ${
                    isZh
                      ? "持訪客簽證或 NZeTA 可替海外雇主遠端工作，但不可受僱於紐西蘭本地企業或以勞務換宿。"
                      : "Visitor visa and NZeTA holders may work remotely for overseas employers, never for NZ businesses or labour-exchange stays."
                  }
                </p>
                <p class="text-xs text-[#5E6260] leading-relaxed">
                  ${
                    isZh
                      ? "若計畫當地任職或陪讀，須改申辦打工度假、工作簽證或親子陪讀簽證，並留意 90/183 天稅務規定。"
                      : "For local work or student guardianship, apply for the appropriate WHV, Work, or Guardian visa and check 90/183-day tax rules."
                  }
                </p>
                <div class="pt-2 flex flex-wrap gap-6">
                  <a href="https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/working-in-nz/working-remotely-in-new-zealand" target="_blank" rel="noopener noreferrer" class="editorial-link text-xs font-medium text-[#141514]">
                    ${isZh ? "移民局遠端工作官方說明" : "Immigration NZ Remote Rules"}
                  </a>
                  <a href="https://www.ird.govt.nz/international-tax/individuals/tax-residency-status-for-individuals" target="_blank" rel="noopener noreferrer" class="editorial-link text-xs font-medium text-[#141514]">
                    ${isZh ? "IRD 稅務天數參考" : "IRD Tax Residency"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>`);
    }

    // 2. HOUSING & LONG-STAY HOTELS
    if (show("housing")) {
      const ch = window.REMOTE_FEATURES.find((x) => x.id === "housing");
      const citiesHtml = (ch.cityIndex || [])
        .map((c, i) => {
          const isSelected = activeStayRegion === c.regionId;
          return `
            <div role="button" tabindex="0" data-city-filter="${c.regionId}" aria-pressed="${isSelected}" class="min-w-0 w-full flex flex-col rounded-none text-left group cursor-pointer transition-colors p-3 border ${
              isSelected ? "border-[#141514] bg-[#F5F6F5]" : "border-[#E2E4E3] hover:border-[#141514]/60 bg-[#FFFFFF]"
            } focus:outline-none focus-visible:ring-1 focus-visible:ring-[#141514]">
              <div class="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-[#F5F6F5]">
                <img src="${CITY_IMGS[i % CITY_IMGS.length]}" alt="${isZh ? `${c.cityZh}紐西蘭遠端旅居城市實景` : `${c.cityEn} New Zealand remote stay city`}" class="h-full w-full object-cover object-center block rounded-none group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
                ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `remote-city-${c.regionId}`, titleZh: c.cityZh, titleEn: c.cityEn, categoryZh: "遠端旅居城市", categoryEn: "Remote Stay City", pageUrl: "./remote-stay.html#remote-longstay-hotels" }) : ""}
              </div>
              <div class="pt-3 flex flex-col gap-1 text-left min-w-0">
                <div class="flex items-baseline justify-between gap-2 min-w-0">
                  <h4 class="font-serif-editorial text-lg sm:text-xl font-semibold tracking-wide text-[#141514] leading-snug">${c.cityEn}</h4>
                  <span class="text-[10px] font-medium tracking-wider whitespace-nowrap shrink-0 ${isSelected ? "text-[#141514] border-b border-[#141514]" : "text-[#5E6260]"}">${
                    isSelected ? (isZh ? "已選取" : "Selected") : isZh ? "查看旅宿" : "View Stays"
                  }</span>
                </div>
                ${isZh ? `<p class="text-xs text-[#141514]/70">${c.cityZh}</p>` : ""}
                <p class="mt-0.5 text-xs text-[#5E6260] leading-relaxed">${isZh ? c.taglineZh : c.taglineEn}</p>
              </div>
            </div>`;
        })
        .join("");

      const allHotels = ch.longStayHotels || [];
      const orderedHotels = activeStayRegion
        ? [
            ...allHotels.filter((h) => h.regionId === activeStayRegion),
            ...allHotels.filter((h) => h.regionId !== activeStayRegion)
          ].slice(0, 8)
        : [];

      const hotelsHtml = orderedHotels
        .map((h) => {
          const oneLine = (isZh ? h.noteZh : h.noteEn).split(/[。.]/)[0] + (isZh ? "。" : ".");
          const tripHref = window.resolveAffiliateUrl
            ? window.resolveAffiliateUrl("trip_hotel", h.tripUrl || h.tpTripUrl, `${h.nameEn || h.nameZh} ${h.cityEn || ""}`)
            : (window.resolveHotelTripUrl ? window.resolveHotelTripUrl(s) : "https://trip.tpk.lu/bOWMb12T");
          const bookingHref = window.resolveAffiliateUrl
            ? window.resolveAffiliateUrl("booking", h.bookingUrl || h.tpBookingUrl, `${h.nameEn || h.nameZh} ${h.cityEn || ""}`)
            : "https://booking.tpk.lu/lxERA9sG";
          return `
            <article class="min-w-0 w-full flex flex-col justify-between rounded-none bg-[#FFFFFF] border border-[#141514]/15">
              <div class="relative aspect-[4/3] w-full overflow-hidden rounded-none bg-[#F5F6F5]">
                <img src="${h.img}" alt="${isZh ? `${h.nameZh}（${h.cityZh}）紐西蘭平實長住旅宿實景` : `${h.nameEn} in ${h.cityEn}, New Zealand`}" class="h-full w-full object-cover object-center block rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
                ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `remote-stay-${h.nameEn}`, titleZh: h.nameZh, titleEn: h.nameEn, categoryZh: "遠端長住旅宿", categoryEn: "Long-Stay Hotel", pageUrl: "./remote-stay.html#remote-longstay-hotels" }) : ""}
              </div>
              <div class="p-4 flex-1 flex flex-col gap-1.5 min-w-0 text-left">
                <p class="text-[11px] tracking-[0.12em] text-[#5E6260]">${isZh ? h.cityZh : h.cityEn}</p>
                <h4 class="font-serif-editorial text-base sm:text-lg font-semibold leading-snug text-[#141514]">${h.nameEn}</h4>
                ${isZh ? `<p class="text-xs text-[#141514]/65">${h.nameZh}</p>` : ""}
                <p class="mt-0.5 text-xs text-[#5E6260] leading-relaxed">${oneLine}</p>
              </div>
              <div class="px-4 pb-4 pt-2 mt-auto flex items-center gap-2 min-w-0">
                <a href="${tripHref}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider whitespace-nowrap inline-flex items-center justify-center shrink-0 transition-colors">Trip.com</a>
                <a href="${bookingHref}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-none bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider whitespace-nowrap inline-flex items-center justify-center shrink-0 transition-colors">Booking.com</a>
              </div>
            </article>`;
        })
        .join("");

      const activeCityObj = (ch.cityIndex || []).find((c) => c.regionId === activeStayRegion);
      const activeRegionLabel = activeCityObj ? (isZh ? activeCityObj.cityZh : activeCityObj.cityEn) : "";

      sections.push(`
        <section class="bg-[#FFFFFF] py-16">
          <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div class="section-header">
              <h2 class="bilingual-section-heading text-[#141514]">
                <span class="heading-en">LONG-STAY &amp; RENTALS</span>
                <span class="heading-zh">長期住宿、城市節奏與旅居飯店</span>
              </h2>
              <p class="mt-3 text-xs sm:text-sm text-[#5E6260] max-w-2xl mx-auto">
                ${isZh ? "點選任一城市卡片，即可展開 8 間主打平實預算與穩定光纖網路的旅居飯店。" : "Select any city card below to expand 8 budget-friendly stays with reliable fibre Wi-Fi."}
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
              ${citiesHtml}
            </div>

            ${
              activeStayRegion
                ? `<div id="remote-longstay-hotels" class="scroll-mt-24 mt-14 pt-8 border-t border-[#E2E4E3]">
                     <div class="flex flex-wrap items-center justify-between gap-4 pb-6">
                       <p class="font-serif-editorial italic text-sm text-[#141514]">
                         ${isZh ? `home away from home / ${activeRegionLabel} 優先・8 間平實穩網旅居飯店` : `home away from home · ${activeRegionLabel} first · 8 budget-friendly fibre stays`}
                       </p>
                       <button type="button" data-city-filter="collapse" class="px-3.5 py-1.5 rounded-none border border-[#141514] text-xs font-medium text-[#141514] hover:bg-[#F5F6F5] whitespace-nowrap inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors">
                         ${isZh ? "收合列表" : "Collapse"}
                       </button>
                     </div>
                     <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                       ${hotelsHtml}
                     </div>
                   </div>`
                : ""
            }
          </div>
        </section>`);

      // Output ItemList / LodgingBusiness JSON-LD for GEO/SEO
      let ld = document.getElementById("nsnz-remote-stays-jsonld");
      if (!ld) {
        ld = document.createElement("script");
        ld.id = "nsnz-remote-stays-jsonld";
        ld.type = "application/ld+json";
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: isZh ? "紐西蘭遠端旅居平實穩網長住飯店" : "New Zealand Budget-Friendly Fibre Long-Stay Hotels",
        itemListElement: allHotels.slice(0, 8).map((h, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "LodgingBusiness",
            name: isZh ? h.nameZh : h.nameEn,
            description: isZh ? h.noteZh : h.noteEn,
            address: {
              "@type": "PostalAddress",
              addressLocality: isZh ? h.cityZh : h.cityEn,
              addressCountry: "NZ"
            }
          }
        }))
      });
    }

    // 3. CAFES (12 Cafes — click store name to confirm navigation, no separate Map link)
    if (show("cafes")) {
      const ch = window.REMOTE_FEATURES.find((x) => x.id === "cafes");
      const cafesHtml = (ch.cards || [])
        .map((card, i) => {
          const title = isZh ? card.titleZh : card.titleEn;
          return `
          <div>
            <div class="relative w-full h-[195px] overflow-hidden bg-[#F5F6F5] mb-3.5">
              <img src="${CAFE_WELLBEING_IMGS.cafes[i % CAFE_WELLBEING_IMGS.cafes.length]}" alt="${title}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
              ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `remote-cafe-${i}-${card.titleEn}`, titleZh: card.titleZh, titleEn: card.titleEn, categoryZh: "旅居咖啡館", categoryEn: "Work-Friendly Café", pageUrl: "./remote-stay.html" }) : ""}
            </div>
            <p class="text-[11px] tracking-[0.12em] text-[#5E6260] mb-1">${isZh ? card.tagZh : card.tagEn}</p>
            <h4 class="font-serif-editorial text-lg font-semibold text-[#141514] leading-snug">
              <button type="button" data-nav-map="${card.mapUrl}" data-nav-name="${title}" class="text-left hover:text-[#141514] hover:underline underline-offset-4 transition-colors cursor-pointer" title="${isZh ? "點擊前往導航" : "Click for map navigation"}">${title}</button>
            </h4>
            <p class="mt-1.5 text-xs text-[#5E6260] leading-relaxed">${isZh ? card.descZh : card.descEn}</p>
          </div>`;
        })
        .join("");

      sections.push(`
        <article class="w-full bg-[#FFFFFF] py-16 sm:py-24">
          <div class="max-w-6xl mx-auto px-6 sm:px-8">
            <div class="section-header">
              <h2 class="bilingual-section-heading text-[#141514]">
                <span class="heading-en">WORK-FRIENDLY CAFES</span>
                <span class="heading-zh">適合旅居的咖啡店</span>
              </h2>
              <p class="mt-3 text-xs sm:text-sm text-[#5E6260] max-w-xl mx-auto">
                ${isZh ? "紐西蘭咖啡館多於下午三點打烊，建議上午離峰入座；點擊店名可直接開啟地圖導航。" : "Most cafés close by 3 PM — click any café name to open map navigation."}
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              ${cafesHtml}
            </div>
          </div>
        </article>`);
    }

    // 4. WELLBEING & MEETUPS (8 Curated Spaces, 4 per row — click name to confirm navigation)
    if (show("wellbeing")) {
      const ch = window.REMOTE_FEATURES.find((x) => x.id === "wellbeing");
      const wbHtml = (ch.cards || [])
        .map((card, i) => {
          const title = isZh ? card.titleZh : card.titleEn;
          return `
          <div>
            <div class="relative w-full h-[195px] overflow-hidden bg-[#F5F6F5] mb-3.5">
              <img src="${CAFE_WELLBEING_IMGS.wellbeing[i % CAFE_WELLBEING_IMGS.wellbeing.length]}" alt="${title}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
              ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `remote-wellbeing-${i}-${card.titleEn}`, titleZh: card.titleZh, titleEn: card.titleEn, categoryZh: "聚會與身心靈", categoryEn: "Meetups & Wellbeing", pageUrl: "./remote-stay.html" }) : ""}
            </div>
            <p class="font-serif-editorial italic text-xs text-[#141514] mb-1">${isZh ? card.tagZh : card.tagEn}</p>
            <h4 class="font-serif-editorial text-lg font-semibold text-[#141514] leading-snug">
              <button type="button" data-nav-map="${card.mapUrl || ""}" data-nav-name="${title}" class="text-left hover:text-[#141514] hover:underline underline-offset-4 transition-colors cursor-pointer" title="${isZh ? "點擊前往導航" : "Click for map navigation"}">${title}</button>
            </h4>
            <p class="mt-1.5 text-xs text-[#5E6260] leading-relaxed">${isZh ? card.descZh : card.descEn}</p>
          </div>`;
        })
        .join("");

      sections.push(`
        <article class="w-full bg-[#FFFFFF] py-16 sm:py-24">
          <div class="max-w-6xl mx-auto px-6 sm:px-8">
            <div class="section-header">
              <h2 class="bilingual-section-heading text-[#141514]">
                <span class="heading-en">MEETUPS &amp; WELLBEING</span>
                <span class="heading-zh">工作聚會與身心靈日常</span>
              </h2>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              ${wbHtml}
            </div>
          </div>
        </article>`);
    }

    container.innerHTML = sections.join("");
  }

  function bindMapConfirmNavigation() {
    const container = document.getElementById("remote-chapters");
    if (!container) return;
    container.addEventListener("click", (e) => {
      const cityBtn = e.target.closest("[data-city-filter]");
      if (cityBtn) {
        const targetRegion = cityBtn.getAttribute("data-city-filter");
        if (targetRegion === "collapse" || activeStayRegion === targetRegion) {
          activeStayRegion = null;
          renderChapters();
          return;
        }
        activeStayRegion = targetRegion;
        renderChapters();
        const targetEl = document.getElementById("remote-longstay-hotels");
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      const btn = e.target.closest("button[data-nav-map]");
      if (!btn) return;
      const url = btn.getAttribute("data-nav-map");
      const name = btn.getAttribute("data-nav-name") || "";
      if (!url) return;
      const isZh = currentLang === "zh";
      const msg = isZh
        ? `確定要跳轉至地圖導航「${name}」嗎？`
        : `Open Google Maps navigation for "${name}"?`;
      if (window.confirm(msg)) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeroCopy();
    renderTabs();
    renderChapters();
    bindMapConfirmNavigation();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderHeroCopy();
      renderTabs();
      renderChapters();
    });
  });
})();
