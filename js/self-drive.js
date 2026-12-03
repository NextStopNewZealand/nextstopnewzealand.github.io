/**
 * NEXT STOP: NEW ZEALAND — Self-Drive Field Manual Interactive Tools
 * 1. 真實行車時間與日落前抵達計算器（路線 × 車款 × 天候）
 * 2. 10 秒路權與標誌快查卡（4 大情境）
 * 3. 露營車合規與營地適配判斷器（3 條件即時判斷）
 * 4. 行前準備與每日上路前雙組可勾選檢核清單（localStorage 持久化）
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  const CHECKLIST_KEY = "nsnz_selfdrive_checklist_v2";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";

  // -------------------------------------------------------------------------
  // Tool 1: Real Drive Time & Sunset Arrival Calculator
  // -------------------------------------------------------------------------
  const DRIVE_ROUTES = [
    { id: "chc-tekapo", km: 225, baseMins: 185, stopMins: 30, destEn: "Lake Tekapo", nameZh: "基督城 至 蒂卡波湖（SH1 / SH79 / SH8）", nameEn: "Christchurch to Lake Tekapo", noteZh: "傑拉爾丁後進入丘陵彎道，午後偶有農業慢車，請勿於雙黃線超車。", noteEn: "Rolling hills past Geraldine with occasional farm vehicles—never overtake on double yellows." },
    { id: "tekapo-qt", km: 255, baseMins: 205, stopMins: 40, destEn: "Queenstown", nameZh: "蒂卡波湖 至 皇后鎮（林迪斯隘口 SH8）", nameEn: "Tekapo to Queenstown (Lindis Pass)", noteZh: "林迪斯隘口開闊河谷側風明顯，冬季清晨路面易有暗冰。", noteEn: "Open valley crosswinds across Lindis Pass; watch for morning black ice in winter." },
    { id: "teanau-milford", km: 118, baseMins: 115, stopMins: 35, destEn: "Milford Sound", nameZh: "蒂阿瑙 至 米佛峽灣（SH94 米佛公路）", nameEn: "Te Anau to Milford Sound (SH94)", noteZh: "全線無加油站且多數路段無訊號，荷馬隧道口常採單線輪流放行。", noteEn: "No fuel or mobile signal along SH94; expect alternating traffic lights at Homer Tunnel." },
    { id: "wanaka-franz", km: 285, baseMins: 235, stopMins: 45, destEn: "Franz Josef", nameZh: "瓦納卡 至 法蘭茲約瑟夫（哈斯特隘口 SH6）", nameEn: "Wānaka to Franz Josef (Haast Pass)", noteZh: "西岸單線橋密集且降雨機率高，過橋前務必先看箭頭優先權。", noteEn: "Frequent one-lane bridges and high West Coast rainfall—check bridge priority signs early." }
  ];

  function initDriveCalc() {
    const routeSel = document.getElementById("calc-route");
    const vehSel = document.getElementById("calc-vehicle");
    const wxSel = document.getElementById("calc-weather");
    const outKm = document.getElementById("calc-km");
    const outTime = document.getElementById("calc-real-time");
    const outDepart = document.getElementById("calc-latest-depart");
    const outNote = document.getElementById("calc-route-note");
    if (!routeSel || !vehSel || !wxSel) return;

    function populate() {
      const isZh = currentLang === "zh";
      const prev = routeSel.value || DRIVE_ROUTES[0].id;
      routeSel.innerHTML = DRIVE_ROUTES.map(
        (r) => `<option value="${r.id}">${isZh ? r.nameZh : r.nameEn}</option>`
      ).join("");
      routeSel.value = prev;
      compute();
    }

    function compute() {
      const isZh = currentLang === "zh";
      const route = DRIVE_ROUTES.find((r) => r.id === routeSel.value) || DRIVE_ROUTES[0];
      const vehFactor = Number(vehSel.value) || 1.0;
      const wxFactor = Number(wxSel.value) || 1.15;
      const totalMins = Math.round(route.baseMins * vehFactor * wxFactor + route.stopMins);
      const hrs = Math.floor(totalMins / 60);
      const mins = totalMins % 60;

      if (outKm) outKm.textContent = `${route.km} km`;
      if (outTime) {
        outTime.textContent = isZh
          ? `約 ${hrs} 小時 ${mins} 分鐘（含山路節奏與休息）`
          : `Approx. ${hrs}h ${mins}m (incl. alpine pace & stops)`;
      }

      const latestStartMins = 17 * 60 - totalMins;
      const depH = Math.max(7, Math.floor(latestStartMins / 60));
      const depM = Math.max(0, latestStartMins % 60);
      const pad = (n) => String(n).padStart(2, "0");
      if (outDepart) {
        outDepart.textContent = isZh
          ? `最晚 ${pad(depH)}:${pad(depM)} 出發（日落前抵達）`
          : `Depart by ${pad(depH)}:${pad(depM)} (arrive before dusk)`;
      }
      if (outNote) outNote.textContent = isZh ? route.noteZh : route.noteEn;

      const tripLink = document.getElementById("calc-trip-link");
      const rentalLink = document.getElementById("calc-rental-link");
      const routesLink = document.getElementById("calc-routes-link");
      const factLead = document.getElementById("calc-fact-lead");
      if (factLead) {
        factLead.textContent = isZh
          ? "紐西蘭山區國道多為雙向單線彎道，實際行車時間普遍比地圖預估多出 20%；建議一律規劃於日落前抵達當晚城鎮。"
          : "New Zealand state highways are largely two-lane winding roads where real driving times run about 20% longer than map estimates; always plan to arrive before dusk.";
      }
      if (tripLink) {
        tripLink.href = `https://www.trip.com/hotels/list?keyword=${encodeURIComponent(`${route.destEn} New Zealand`)}`;
        tripLink.textContent = "Trip.com";
      }
      if (rentalLink) {
        rentalLink.href = isZh
          ? "https://www.discovercars.com/zh/new-zealand"
          : "https://www.discovercars.com/new-zealand";
        rentalLink.textContent = isZh ? "查詢租車與露營車" : "Browse Rentals";
      }
      if (routesLink) {
        routesLink.textContent = isZh ? "查看完整多日路線" : "View Multi-Day Routes";
      }

      // Output HowTo JSON-LD for SEO/GEO
      let ld = document.getElementById("nsnz-pacing-jsonld");
      if (!ld) {
        ld = document.createElement("script");
        ld.id = "nsnz-pacing-jsonld";
        ld.type = "application/ld+json";
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: isZh ? "紐西蘭公路自駕行車時間與日落前抵達規劃" : "Planning Real Drive Times & Dusk Arrivals in New Zealand",
        description: isZh
          ? "依據紐西蘭山區國道、車型與天候條件，估算真實行車時間並於日落前抵達當晚城鎮。"
          : "Estimate real New Zealand highway driving times by vehicle and weather to arrive safely before dusk."
      });
    }

    routeSel.addEventListener("change", compute);
    vehSel.addEventListener("change", compute);
    wxSel.addEventListener("change", compute);
    populate();
    document.addEventListener("nsnz:langchange", populate);
  }

  // -------------------------------------------------------------------------
  // Tool 2: 10-Second Right-of-Way & Signs Quick Lookup (4 Tabs)
  // -------------------------------------------------------------------------
  const SIGN_CARDS = [
    {
      id: "roundabout",
      labelZh: "右駕與圓環",
      labelEn: "Right-Hand Drive & Roundabouts",
      ruleZh: "靠左行駛、順時針進圓環，一律禮讓右側環內所有來車；離開圓環前務必打左方向燈。",
      ruleEn: "Keep left, circulate clockwise, yield to all traffic from your right, and signal left before exiting.",
      pitfallZh: "常見誤判：右轉時習慣靠右駛入逆向車道，或進圓環前忘記看右後方快速駛來的車輛。",
      pitfallEn: "Watch out: drifting into the right lane after turning, or underestimating fast traffic approaching from your right."
    },
    {
      id: "bridge",
      labelZh: "單線橋優先權",
      labelEn: "One-Lane Bridge Priority",
      ruleZh: "前進方向為「白色大箭頭」擁有優先權；若為「紅色小箭頭」則必須在橋前白線停讓。",
      ruleEn: "Large white arrow in your direction has priority; small red arrow means stop and give way before the white line.",
      pitfallZh: "常見誤判：看到白色大箭頭就直接加速上橋，未確認對向大型露營車是否已駛入橋面。",
      pitfallEn: "Watch out: rushing onto the bridge when an oncoming campervan is already mid-span."
    },
    {
      id: "giveway",
      labelZh: "給路與停止標線",
      labelEn: "Give Way & Stop Lines",
      ruleZh: "紅底八角形 Stop 必須在白線前完全靜止三秒；倒三角形 Give Way 則減速禮讓主幹道來車。",
      ruleEn: "Come to a complete stop at red Stop signs; slow and yield to main-road traffic at Give Way triangles.",
      pitfallZh: "常見誤判：鄉間無號誌路口轉彎時，未禮讓對向直行或左轉車輛。",
      pitfallEn: "Watch out: turning right across oncoming straight or left-turning vehicles at rural intersections."
    },
    {
      id: "wildlife",
      labelZh: "山區與野生動物注意",
      labelEn: "Alpine Roads & Wildlife",
      ruleZh: "黃昏與清晨鄉間道路常有羊群、牛隻或負鼠穿越；阿瑟隘口與荷馬隧道常見啄羊鸚鵡（Kea）。",
      ruleEn: "Watch for livestock at dawn/dusk and curious kea parrots near Arthur's Pass and Homer Tunnel.",
      pitfallZh: "常見誤判：停車餵食 Kea（嚴格禁止）或未收好車頂物品被啄咬膠條。",
      pitfallEn: "Watch out: never feed kea—they can damage rubber seals and roof gear."
    }
  ];

  function initSignLookup() {
    const tabsWrap = document.getElementById("sign-tabs");
    const ruleEl = document.getElementById("sign-rule");
    const pitfallEl = document.getElementById("sign-pitfall");
    if (!tabsWrap || !ruleEl || !pitfallEl) return;

    let activeId = SIGN_CARDS[0].id;

    function render() {
      const isZh = currentLang === "zh";
      tabsWrap.innerHTML = SIGN_CARDS.map((s) => {
        const isActive = s.id === activeId;
        return `<button type="button" data-sign="${s.id}" class="px-4 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
          isActive ? "text-[#141514] font-semibold border-b-[1.5px] border-[#141514]" : "bg-[#F8F9F8] text-[#5C6661] border border-[#E5E7E6] hover:border-[#141514]"
        }">${isZh ? s.labelZh : s.labelEn}</button>`;
      }).join("");

      const cur = SIGN_CARDS.find((s) => s.id === activeId) || SIGN_CARDS[0];
      ruleEl.textContent = isZh ? cur.ruleZh : cur.ruleEn;
      pitfallEl.textContent = isZh ? cur.pitfallZh : cur.pitfallEn;

      tabsWrap.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-sign");
          render();
        });
      });
    }

    render();
    document.addEventListener("nsnz:langchange", render);
  }

  // -------------------------------------------------------------------------
  // Tool 3: Campervan Compliance & Campsite Matcher (3 Conditions)
  // -------------------------------------------------------------------------
  function initCampMatcher() {
    const vehSel = document.getElementById("camp-vehicle");
    const prioSel = document.getElementById("camp-priority");
    const seasonSel = document.getElementById("camp-season");
    const resEl = document.getElementById("camp-result");
    if (!vehSel || !prioSel || !seasonSel || !resEl) return;

    function update() {
      const isZh = currentLang === "zh";
      const v = vehSel.value;
      const p = prioSel.value;
      const s = seasonSel.value;

      let zh = "";
      let en = "";
      if (v === "car") {
        zh = "一般轎車與 SUV 不可於自由露營區過夜，建議預訂城鎮汽車旅館或假日公園（Holiday Park）獨立木屋。";
        en = "Standard cars and SUVs cannot freedom camp—book town motels or Holiday Park cabins.";
      } else if (v === "camper-green" && p === "nature") {
        zh = "具備固定式馬桶綠色認證卡（Green Warrant），可合法停靠指定自由露營區與 DOC 營地。";
        en = "Your fixed-toilet Green Warrant allows legal Freedom Camping zones and DOC campsites.";
      } else if (v === "camper-green" && p === "comfort") {
        zh = "建議每 1 至 2 晚入住假日公園插電營位，兼顧車用電瓶充電、傾倒灰黑水與熱水淋浴。";
        en = "Alternate with powered Holiday Park sites every 1–2 nights for charging, dump stations, and hot showers.";
      } else {
        zh = "無綠卡認證露營車禁止自由露營，每晚須預約附設公廁的 DOC 營地或假日公園。";
        en = "Non-certified campervans cannot freedom camp—reserve DOC toilet sites or Holiday Parks nightly.";
      }

      if (s === "peak") {
        zh += " 旺季（12 至 2 月）熱門湖畔營位極易額滿，務必提前數週線上預約。";
        en += " In peak summer (Dec–Feb), book lakeside sites weeks ahead.";
      } else {
        zh += " 淡旺季交替或冬季山區夜晚低溫，建議確認營地供電與車內暖氣運作正常。";
        en += " In cooler months, verify powered hookups and cabin heaters.";
      }

      resEl.textContent = isZh ? zh : en;
    }

    [vehSel, prioSel, seasonSel].forEach((el) => el.addEventListener("change", update));
    update();
    document.addEventListener("nsnz:langchange", update);
  }

  // -------------------------------------------------------------------------
  // Tool 4: Two-Group Persistent Checklist (Pre-Trip & Daily Pre-Drive)
  // -------------------------------------------------------------------------
  const CHECKLIST_GROUPS = {
    pretrip: [
      {
        id: "p1",
        zh: "確認各國有效駕照正本皆已備妥；若駕照非英文版，須同時攜帶核准英文譯本或有效國際駕照（IDP）",
        en: "Confirm your valid home-country driver licence is packed; if not in English, carry an approved English translation or valid International Driving Permit (IDP)"
      },
      { id: "p2", zh: "核對租車保險是否涵蓋擋風玻璃、輪胎、底盤與碎石路，並記下道路救援電話", en: "Confirm windscreen, tyre, underbody & gravel coverage plus roadside contact" },
      { id: "p3", zh: "手機預先下載 Google Maps 離線地圖與 CamperMate 營地／加油站 App", en: "Download offline Google Maps and CamperMate before leaving town" },
      { id: "p4", zh: "若搭庫克海峽渡輪（Interislander / Bluebridge），確認車輛全長與 60–90 分鐘前報到", en: "Confirm vehicle length and 60–90 min check-in for Cook Strait ferries" }
    ],
    daily: [
      { id: "d1", zh: "出門前花兩分鐘查看 NZTA 即時公路封路狀況與 MetService 山區風速", en: "Check NZTA road closures and MetService alpine wind gusts each morning" },
      { id: "d2", zh: "進入米佛公路、西海岸或偏遠隘口前，於大鎮先將油箱加滿至四分之三以上", en: "Refuel above 3/4 before entering Milford Road, West Coast, or remote passes" },
      { id: "d3", zh: "確認日落時間，規劃於天黑前抵達當晚旅宿，避免無路燈山路夜駕", en: "Verify sunset time and plan arrival before dark on unlit mountain roads" },
      { id: "d4", zh: "露營車出發前確認車窗、天窗、瓦斯開關與外部電源線皆已收妥上鎖", en: "For campervans, verify vents, gas valves, and power cables are secured" }
    ]
  };

  function initDualChecklist() {
    const preWrap = document.getElementById("checklist-pretrip");
    const dailyWrap = document.getElementById("checklist-daily");
    if (!preWrap || !dailyWrap) return;

    let state = {};
    try {
      state = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
    } catch (e) {
      state = {};
    }

    function renderGroup(wrap, items) {
      const isZh = currentLang === "zh";
      wrap.innerHTML = items
        .map((item) => {
          const done = Boolean(state[item.id]);
          return `
          <label class="flex items-start gap-3 p-3.5 rounded-none bg-[#FFFFFF] border border-[#E2E4E3] cursor-pointer hover:border-[#141514] transition-colors">
            <input type="checkbox" data-chk="${item.id}" ${done ? "checked" : ""} class="mt-1 rounded-none accent-[#141514] w-4 h-4 shrink-0" />
            <span class="text-sm leading-relaxed ${done ? "line-through text-[#5E6260]/60" : "text-[#141514]"}">${isZh ? item.zh : item.en}</span>
          </label>`;
        })
        .join("");

      wrap.querySelectorAll("input").forEach((cb) => {
        cb.addEventListener("change", () => {
          state[cb.getAttribute("data-chk")] = cb.checked;
          localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
          renderAll();
        });
      });
    }

    function renderAll() {
      renderGroup(preWrap, CHECKLIST_GROUPS.pretrip);
      renderGroup(dailyWrap, CHECKLIST_GROUPS.daily);
    }

    renderAll();
    document.addEventListener("nsnz:langchange", renderAll);
  }

  function renderFleetCuration() {
    const grid = document.getElementById("selfdrive-fleet-grid");
    const lead = document.getElementById("selfdrive-fleet-lead");
    if (!grid || !window.SELFDRIVE_FLEET_ITEMS) return;
    const isZh = currentLang === "zh";

    if (lead) {
      lead.textContent = isZh
        ? "自 2026 年 6 月 7 日起紐西蘭露營車全面以固定式馬桶「綠標認證（Green Warrant）」為準；冬季高山隘口則須預先加選雪鏈與確認保單碎石條款。"
        : "From 7 June 2026, only fixed-toilet Green Warrant campervans qualify for freedom camping; winter passes require pre-booked snow chains and verified gravel coverage.";
    }

    const cfg = window.SELFDRIVE_FLEET_CONFIG || {};
    grid.innerHTML = window.SELFDRIVE_FLEET_ITEMS.map((item) => {
      const tripHref = window.resolveAffiliateUrl
        ? window.resolveAffiliateUrl("trip_car", item.type === "campervan" ? cfg.campervanTripUrl : cfg.tripCarUrl, item.titleEn)
        : "https://www.trip.com/carhire/";
      const discoverHref = window.resolveAffiliateUrl
        ? window.resolveAffiliateUrl("discovercars", item.type === "campervan" ? cfg.campervanDiscoverUrl : cfg.discoverCarsUrl, item.titleEn)
        : "https://www.discovercars.com/new-zealand";

      return `
        <article class="flex flex-col h-full bg-[#FFFFFF] border border-[#E2E4E3] rounded-none">
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
            <img src="${item.img}" alt="${isZh ? item.altZh : item.altEn}" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" />
            ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: item.id, titleZh: item.titleZh, titleEn: item.titleEn, categoryZh: "自駕車款選配", categoryEn: "Fleet Curation", pageUrl: "./self-drive.html#fleet-curation" }) : ""}
          </div>
          <div class="p-6 sm:p-7 flex-1 flex flex-col gap-2">
            <p class="font-serif-editorial text-lg font-light tracking-[0.18em] text-[#5E6260]">${item.num}</p>
            <h3 class="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#141514] leading-snug">${item.titleEn}</h3>
            ${isZh ? `<p class="text-xs text-[#141514]/70">${item.titleZh}</p>` : ""}
            <p class="mt-2 text-xs font-medium text-[#141514] leading-relaxed">${isZh ? item.routesZh : item.routesEn}</p>
            <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${isZh ? item.noteZh : item.noteEn}</p>
          </div>
          <div class="px-6 sm:px-7 pb-6 pt-4 mt-auto border-t border-[#E2E4E3] flex items-center gap-3">
            <a href="${tripHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Trip.com</a>
            <a href="${discoverHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 py-2 rounded-none bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">DiscoverCars</a>
          </div>
        </article>`;
    }).join("");

    // Output ItemList + FAQPage JSON-LD for GEO/SEO
    let ld = document.getElementById("nsnz-fleet-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-fleet-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ItemList",
          name: isZh ? "紐西蘭自駕車款與路況選配" : "New Zealand Fleet & Rental Curation",
          itemListElement: window.SELFDRIVE_FLEET_ITEMS.map((it, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: isZh ? `${it.titleEn}（${it.titleZh}）` : it.titleEn,
            description: isZh ? it.noteZh : it.noteEn
          }))
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: isZh ? "2026 年 6 月 7 日起紐西蘭自由露營車有什麼新規定？" : "What changes for New Zealand freedom camping campervans from 7 June 2026?",
              acceptedAnswer: {
                "@type": "Answer",
                text: isZh ? "自 2026 年 6 月 7 日起舊藍標全面失效，須具備綠標認證（Green Warrant）與固定式馬桶方可合法停靠允許自由露營的公有營地。" : "From 7 June 2026, legacy blue stickers are invalid—a Green Warrant with a fixed toilet is required for legal freedom camping on public land."
              }
            },
            {
              "@type": "Question",
              name: isZh ? "冬季在紐西蘭租車是否標配雪胎？" : "Do New Zealand rental cars come with winter tyres as standard?",
              acceptedAnswer: {
                "@type": "Answer",
                text: isZh ? "紐西蘭租車多數標配四季胎、並非每間車行皆提供四輪雪胎，冬季行經皇冠山脈或高山隘口務必預訂雪鏈並遵守掛鏈標誌。" : "Most NZ rentals fit all-season tyres rather than winter tyres; pre-book snow chains for winter alpine passes and obey mandatory chain signs."
              }
            }
          ]
        }
      ]
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDriveCalc();
    initSignLookup();
    initCampMatcher();
    initDualChecklist();
    renderFleetCuration();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderFleetCuration();
    });
  });
})();

/* =========================================================================
   ON-ROAD RULES & REGIONAL LICENCE CONTROLLER (self-drive-data.js)
   ========================================================================= */
(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeRegionId = "asia";
  let activeCountryId = "tw";

  function renderOnRoadRules() {
    const grid = document.getElementById("selfdrive-rules-grid");
    if (!grid || !window.SELF_DRIVE_RULES) return;
    const isZh = currentLang === "zh";

    grid.innerHTML = window.SELF_DRIVE_RULES.map(
      (r) => `
        <article class="pt-6 border-t border-[#E2E4E3] space-y-2.5">
          <p class="font-serif-editorial italic text-sm text-[#141514]">${isZh ? r.microZh : r.microEn}</p>
          <h3 class="font-serif-editorial text-2xl font-semibold text-[#141514]">${isZh ? r.titleZh : r.titleEn}</h3>
          <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${isZh ? r.descZh : r.descEn}</p>
        </article>`
    ).join("");
  }

  function renderRegionalLicences() {
    const regionWrap = document.getElementById("selfdrive-region-tabs");
    const countryWrap = document.getElementById("selfdrive-country-pills");
    const detailWrap = document.getElementById("selfdrive-licence-detail");
    const leadEl = document.getElementById("selfdrive-atlas-lead");
    if (!regionWrap || !countryWrap || !detailWrap || !window.SELF_DRIVE_REGIONS) return;
    const isZh = currentLang === "zh";

    if (leadEl) {
      leadEl.textContent = isZh
        ? "點選出發地區與國家，一眼確認駕照正本、國際駕照或翻譯件規定，以及取車押金與還車重點。"
        : "Select your region and country to review physical licence, IDP/translation rules, and rental desk procedures.";
    }

    const currentRegion =
      window.SELF_DRIVE_REGIONS.find((r) => r.id === activeRegionId) || window.SELF_DRIVE_REGIONS[0];
    const currentCountry =
      currentRegion.countries.find((c) => c.id === activeCountryId) || currentRegion.countries[0];
    activeCountryId = currentCountry.id;

    // Tier 1: Pure typographic region index with crisp underline (No heavy box buttons)
    regionWrap.innerHTML = window.SELF_DRIVE_REGIONS.map((r) => {
      const isActive = r.id === currentRegion.id;
      return `<button type="button" data-sdregion="${r.id}" class="pb-1.5 text-sm tracking-[0.14em] transition-colors cursor-pointer ${
        isActive
          ? "text-[#141514] font-semibold border-b-2 border-[#141514]"
          : "text-[#5E6260] hover:text-[#141514] border-b-2 border-transparent"
      }">${isZh ? r.labelZh : r.labelEn}</button>`;
    }).join("");

    // Tier 2: Airy bilingual country index
    countryWrap.innerHTML = currentRegion.countries
      .map((c) => {
        const isActive = c.id === currentCountry.id;
        return `<button type="button" data-sdcountry="${c.id}" class="py-1 text-xs tracking-[0.1em] transition-colors cursor-pointer ${
          isActive
            ? "text-[#141514] font-semibold underline underline-offset-8 decoration-[#141514]/70"
            : "text-[#5E6260] hover:text-[#141514]"
        }">${c.nameZh} <span class="font-serif-editorial italic text-[13px] opacity-80 ml-1">${c.nameEn}</span></button>`;
      })
      .join("");

    // Tier 3: Borderless Editorial Briefing
    detailWrap.innerHTML = `
      <div class="pt-10 border-t border-[#E2E4E3]">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p class="font-serif-editorial italic text-sm text-[#141514] mb-1">
              atlas &amp; licence index · ${isZh ? currentRegion.labelZh : currentRegion.labelEn}
            </p>
            <h3 class="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#141514] leading-tight">
              ${isZh ? currentCountry.nameZh : currentCountry.nameEn}
              <span class="text-base font-normal tracking-[0.12em] text-[#5E6260] ml-2">${isZh ? currentCountry.nameEn : currentCountry.nameZh}</span>
            </h3>
          </div>
          <a href="https://www.nzta.govt.nz/driver-licences/new-residents-and-visitors/driving-on-nz-roads/" target="_blank" rel="noopener noreferrer" class="editorial-link text-xs font-medium tracking-wider text-[#141514] shrink-0">
            ${isZh ? "NZTA 駕照與翻譯官方參考" : "Official NZTA Licence & Translation Rules"}
          </a>
        </div>

        <dl class="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8">
          <div class="lg:col-span-6 space-y-5">
            <div>
              <dt class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-2">
                ${isZh ? "需攜帶證件" : "Required Documents"}
              </dt>
              <dd class="text-sm text-[#141514]/90 leading-relaxed">${isZh ? currentCountry.docsZh : currentCountry.docsEn}</dd>
            </div>
            <div class="pt-5 border-t border-[#E2E4E3]">
              <dt class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-2">
                ${isZh ? "國際駕照（IDP）與英文翻譯規定" : "IDP & English Translation Rules"}
              </dt>
              <dd class="text-sm text-[#141514]/90 leading-relaxed">${isZh ? currentCountry.idpZh : currentCountry.idpEn}</dd>
            </div>
          </div>

          <div class="lg:col-span-6 lg:border-l lg:border-[#E2E4E3] lg:pl-12">
            <dt class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-2">
              ${isZh ? "租車取件、押金與還車重點流程" : "Pickup, Bond & Return Essentials"}
            </dt>
            <dd class="text-sm text-[#141514]/90 leading-relaxed">${isZh ? currentCountry.rentalZh : currentCountry.rentalEn}</dd>
          </div>
        </dl>

        <p class="mt-10 pt-5 border-t border-[#E2E4E3] text-[11px] text-[#5E6260]">
          ${
            isZh
              ? "備註：實際證件審核、押金預授權與年齡規定皆以 Waka Kotahi NZTA 及各租車公司最新官方公告為準。"
              : "Note: Exact document verification, bond holds, and age rules are governed by Waka Kotahi NZTA and each rental company."
          }
        </p>
      </div>`;

    regionWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegionId = btn.getAttribute("data-sdregion");
        const nextRegion = window.SELF_DRIVE_REGIONS.find((r) => r.id === activeRegionId);
        activeCountryId = nextRegion && nextRegion.countries[0] ? nextRegion.countries[0].id : "";
        renderRegionalLicences();
      });
    });

    countryWrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCountryId = btn.getAttribute("data-sdcountry");
        renderRegionalLicences();
      });
    });
  }

  function renderScenicInterludes() {
    if (!window.SELF_DRIVE_INTERLUDES) return;
    const isZh = currentLang === "zh";

    const mount = (elId, data) => {
      const el = document.getElementById(elId);
      if (!el || !data) return;
      if (Array.isArray(data.imgs) && data.imgs.length === 3) {
        el.innerHTML = `
          <figure class="w-full bg-[#FFFFFF]">
            <div class="w-full grid grid-cols-1 md:grid-cols-3 gap-1.5 bg-[#FFFFFF]">
              ${data.imgs
                .map(
                  (src, idx) => `
                    <div class="w-full h-[260px] sm:h-[320px] lg:h-[380px] overflow-hidden bg-[#141514] rounded-none">
                      <img src="${src}" alt="${isZh ? `${data.altZh} 0${idx + 1}` : `${data.altEn} 0${idx + 1}`}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" />
                    </div>`
                )
                .join("")}
            </div>
            <figcaption class="max-w-6xl mx-auto px-6 sm:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-[#5E6260]">
              <span class="font-serif-editorial italic text-xs text-[#141514]">${isZh ? data.microZh : data.microEn}</span>
              <span>${isZh ? data.captionZh : data.captionEn}</span>
            </figcaption>
          </figure>`;
        return;
      }
      el.innerHTML = `
        <figure class="w-full bg-[#FFFFFF]">
          <div class="w-full h-[300px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-[#141514] rounded-none">
            <img src="${data.img}" alt="${isZh ? data.altZh : data.altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" />
          </div>
          <figcaption class="max-w-6xl mx-auto px-6 sm:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-[#5E6260]">
            <span class="font-serif-editorial italic text-xs text-[#141514]">${isZh ? data.microZh : data.microEn}</span>
            <span>${isZh ? data.captionZh : data.captionEn}</span>
          </figcaption>
        </figure>`;
    };

    mount("selfdrive-interlude-1", window.SELF_DRIVE_INTERLUDES.interlude1);
    mount("selfdrive-interlude-2", window.SELF_DRIVE_INTERLUDES.interlude2);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderOnRoadRules();
    renderScenicInterludes();
    renderRegionalLicences();
    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderOnRoadRules();
      renderScenicInterludes();
      renderRegionalLicences();
    });
  });
})();
