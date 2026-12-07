/**
 * NEXT STOP: NEW ZEALAND — Light Editorial Pre-Trip & Visa Manual Controller
 * 純白畫廊紙（#FFFFFF）× 極淡冰川冷灰（#F5F6F5）× 玄武岩碳黑（#141514）輕量化排版。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  const CHECK_KEY = "nsnz_pretrip_checklist_v2";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";

  function loadChecked() {
    try {
      return JSON.parse(localStorage.getItem(CHECK_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveChecked(state) {
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function renderHeroCopy() {
    const isZh = currentLang === "zh";
    const lead = document.getElementById("pretrip-hero-lead");
    if (lead) {
      lead.textContent = isZh
        ? "簽證入境、起飛轉機與行前通訊重點"
        : "Visas, flight hubs, connectivity, and arrival essentials.";
    }
  }

  function renderVisas() {
    const wrap = document.getElementById("pretrip-visas-list");
    if (!wrap || !window.PRETRIP_VISAS) return;
    const isZh = currentLang === "zh";

    wrap.innerHTML = window.PRETRIP_VISAS.map((v) => {
      const linksHtml = v.links
        .map(
          (l) => `
            <a
              href="${l.url}"
              target="_blank"
              rel="noopener noreferrer"
              data-pretrip-ext="official"
              class="inline-flex items-center whitespace-nowrap shrink-0 pb-0.5 border-b border-[#141514]/60 hover:border-[#141514] text-xs font-medium tracking-wider text-[#141514] transition-colors"
            >${isZh ? l.labelZh : l.labelEn}</a>`
        )
        .join("");

      return `
        <article class="py-8 sm:py-10 border-t border-[#E2E4E3] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div class="lg:col-span-5">
            <p class="font-serif-editorial text-2xl font-light tracking-[0.2em] text-[#5E6260] mb-2">${v.num}</p>
            <h3 class="font-serif-editorial text-2xl font-semibold text-[#141514] leading-snug">
              ${isZh ? v.titleZh : v.titleEn}
            </h3>
            <p class="text-[11px] tracking-[0.14em] uppercase text-[#5E6260] mt-1">
              ${isZh ? v.subZh : v.subEn}
            </p>
            <p class="mt-3 text-xs text-[#141514]/80 leading-relaxed">
              ${isZh ? v.audienceZh : v.audienceEn}
            </p>
          </div>
          <div class="lg:col-span-7 space-y-5">
            <p class="text-sm text-[#5E6260] leading-relaxed">
              ${isZh ? v.summaryZh : v.summaryEn}
            </p>
            <div class="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              ${linksHtml}
            </div>
          </div>
        </article>`;
    }).join("");

    const specialWrap = document.getElementById("pretrip-special-visas");
    const disclaimer = document.getElementById("pretrip-special-disclaimer");
    if (disclaimer) {
      disclaimer.textContent = isZh
        ? "以下僅作方向索引，一切申請條件、費用與停留規範皆以紐西蘭移民局最新官方公告為準。"
        : "For directional reference only — all eligibility criteria, fees, and conditions are governed by Immigration New Zealand.";
    }
    if (specialWrap && window.PRETRIP_SPECIAL_VISAS) {
      specialWrap.innerHTML = window.PRETRIP_SPECIAL_VISAS.map((sv) => {
        const href = (sv.url || "").trim();
        const linkLabel = isZh ? sv.linkZh || "官方頁面" : sv.linkEn || "Official Page";
        const shortNote = (isZh ? sv.noteZh : sv.noteEn).split(/[。.]/)[0] + (isZh ? "。" : ".");
        return `
        <article class="bg-[#F5F6F5] border border-[#E2E4E3] p-6 rounded-none flex flex-col justify-between gap-4">
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1">${isZh ? sv.audienceZh || "" : sv.audienceEn || ""}</p>
            <h3 class="font-serif-editorial text-lg font-semibold text-[#141514]">
              ${isZh ? sv.titleZh : sv.titleEn}
            </h3>
            <p class="mt-2 text-xs text-[#5E6260] leading-relaxed">${shortNote}</p>
          </div>
          ${
            href
              ? `<div>
                   <a href="${href}" target="_blank" rel="noopener noreferrer" data-pretrip-ext="official" class="inline-flex items-center whitespace-nowrap shrink-0 pb-0.5 border-b border-[#141514]/60 hover:border-[#141514] text-xs font-medium text-[#141514] transition-colors">
                     ${linkLabel}
                   </a>
                 </div>`
              : ""
          }
        </article>`;
      }).join("");
    }
  }

  const PRETRIP_FLIGHTS_HUBS = [
    {
      id: "asia",
      eyebrowZh: "ASIA DEPARTURES",
      eyebrowEn: "ASIA DEPARTURES",
      titleZh: "亞洲出發（直飛與亞洲樞紐中轉）",
      titleEn: "Asia Departures (Direct & Hub Connections)",
      hubsZh: "台北（TPE）、香港（HKG）、新加坡（SIN）、東京（NRT）、上海（PVG）",
      hubsEn: "Taipei (TPE), Hong Kong (HKG), Singapore (SIN), Tokyo (NRT), Shanghai (PVG)",
      arrivalZh: "以奧克蘭（AKL）為主，部分季節或經新加坡／雪梨航線可直抵基督城（CHC）。",
      arrivalEn: "Primarily Auckland (AKL), with seasonal and Singapore/Sydney connections directly into Christchurch (CHC).",
      pacingZh: "直飛約 10.5 至 11.5 小時；抵達奧克蘭國際航廈須先入境領取行李再轉國內線，建議預留至少 3 小時銜接緩衝。",
      pacingEn: "Direct flights run 10.5–11.5 hours; international arrivals at AKL must clear biosecurity with bags before domestic transfers—allow at least 3 hours.",
      links: [
        { label: "Trip.com", provider: "trip", primary: true }
      ]
    },
    {
      id: "western",
      eyebrowZh: "EUROPE & NORTH AMERICA",
      eyebrowEn: "EUROPE & NORTH AMERICA",
      titleZh: "歐美出發（北美西岸與跨洲中轉）",
      titleEn: "Europe & North America Departures",
      hubsZh: "洛杉磯（LAX）、舊金山（SFO）、溫哥華（YVR）、倫敦（LHR）、法蘭克福（FRA）",
      hubsEn: "Los Angeles (LAX), San Francisco (SFO), Vancouver (YVR), London (LHR), Frankfurt (FRA)",
      arrivalZh: "北美西岸多直飛奧克蘭（AKL）；歐洲出發常經新加坡、杜拜或北美西岸銜接奧克蘭與基督城。",
      arrivalEn: "North American West Coast routes fly direct to AKL; European routes connect smoothly via Singapore, Dubai, or LAX/SFO into AKL or CHC.",
      pacingZh: "長途跨時區飛行約 13 至 24 小時；落地首日建議安排市區輕步調與早睡調時差，避免下機後立即展開長途山路自駕。",
      pacingEn: "Long-haul journeys span 13–24 hours; keep arrival day light in town to adjust to NZ time before starting rural highway drives.",
      links: [
        { label: "Expedia", provider: "expedia", primary: true },
        { label: "Trip.com", provider: "trip", primary: false }
      ]
    }
  ];

  function renderFlightsHubs() {
    const grid = document.getElementById("pretrip-flights-grid");
    const lead = document.getElementById("pretrip-flights-lead");
    if (!grid) return;
    const isZh = currentLang === "zh";

    if (lead) {
      lead.textContent = isZh
        ? "依出發地區整理直飛與中轉樞紐、國際轉國內航廈緩衝時間，以及落地首日調時差節奏。"
        : "Compare Asia and Europe/North America flight hubs, domestic transfer buffers, and arrival-day pacing.";
    }

    grid.innerHTML = PRETRIP_FLIGHTS_HUBS.map((f) => {
      const btnsHtml = f.links
        .map((l) => {
          const href = window.resolveFlightPartnerUrl
            ? window.resolveFlightPartnerUrl(l.provider, f.id, currentLang)
            : "https://trip.tpk.lu/RTRN16G6";
          const cls = l.primary
            ? "inline-flex items-center px-4 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors"
            : "inline-flex items-center px-4 py-2 rounded-none bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors";
          return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${cls}">${l.label}</a>`;
        })
        .join("");

      return `
        <article class="bg-[#F5F6F5] border border-[#E2E4E3] p-6 sm:p-8 rounded-none flex flex-col h-full">
          <div class="flex-1 space-y-4">
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5E6260] mb-1.5">${isZh ? f.eyebrowZh : f.eyebrowEn}</p>
              <h3 class="font-serif-editorial text-2xl font-semibold text-[#141514]">${isZh ? f.titleZh : f.titleEn}</h3>
            </div>
            <dl class="space-y-3 pt-3 border-t border-[#E2E4E3] text-xs leading-relaxed">
              <div>
                <dt class="font-semibold text-[#141514] mb-0.5">${isZh ? "常見起飛與中轉樞紐" : "Major Hubs"}</dt>
                <dd class="text-[#5E6260]">${isZh ? f.hubsZh : f.hubsEn}</dd>
              </div>
              <div>
                <dt class="font-semibold text-[#141514] mb-0.5">${isZh ? "主要抵達機場" : "Primary Gateways"}</dt>
                <dd class="text-[#5E6260]">${isZh ? f.arrivalZh : f.arrivalEn}</dd>
              </div>
              <div>
                <dt class="font-semibold text-[#141514] mb-0.5">${isZh ? "轉機緩衝與首日節奏" : "Transfer Buffer & Arrival Pacing"}</dt>
                <dd class="text-[#5E6260]">${isZh ? f.pacingZh : f.pacingEn}</dd>
              </div>
            </dl>
          </div>
          <div class="mt-auto pt-6 border-t border-[#E2E4E3] flex flex-wrap items-center gap-2.5">
            ${btnsHtml}
          </div>
        </article>`;
    }).join("");

    let ld = document.getElementById("nsnz-pretrip-flights-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-pretrip-flights-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: isZh ? "亞洲與歐美飛往紐西蘭航班與轉機規劃" : "Planning Asia, Europe & North America Flights to New Zealand",
      step: PRETRIP_FLIGHTS_HUBS.map((f, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: isZh ? f.titleZh : f.titleEn,
        text: isZh ? f.pacingZh : f.pacingEn
      }))
    });
  }

  function renderEssentials() {
    const wrap = document.getElementById("pretrip-essentials-list");
    if (!wrap || !window.PRETRIP_ESSENTIALS) return;
    const isZh = currentLang === "zh";

    wrap.innerHTML = window.PRETRIP_ESSENTIALS.map((item) => {
      const href = (isZh ? item.urlZh || item.linkUrl : item.urlEn || item.linkUrl) || "";
      const label = (isZh ? item.ctaZh || item.linkZh : item.ctaEn || item.linkEn) || "";
      const shortDesc = (isZh ? item.descZh : item.descEn).split(/[。.]/)[0] + (isZh ? "。" : ".");
      return `
      <article class="bg-[#FFFFFF] border border-[#E2E4E3] p-6 sm:p-7 rounded-none flex flex-col justify-between gap-4">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5E6260] mb-1.5">${item.num} · ${isZh ? item.tagZh || "" : item.tagEn || ""}</p>
          <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] mb-2">
            ${isZh ? item.titleZh : item.titleEn}
          </h3>
          <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">
            ${shortDesc}
          </p>
        </div>
        ${
          item.num === "03" && window.NZ_ESIM_CONFIG && Array.isArray(window.NZ_ESIM_CONFIG.portals)
            ? `<div class="pt-3 border-t border-[#E2E4E3] flex flex-wrap items-center gap-2">
                 ${window.NZ_ESIM_CONFIG.portals
                   .slice(0, 4)
                   .map((p, pIdx) => {
                     const pHref = window.resolveNzEsimUrl ? window.resolveNzEsimUrl(p) : p.fallbackUrl;
                     const cls =
                       pIdx === 0
                         ? "inline-flex items-center whitespace-nowrap shrink-0 px-3 py-1 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-[11px] font-medium tracking-wider transition-colors"
                         : "inline-flex items-center whitespace-nowrap shrink-0 px-3 py-1 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-[11px] font-medium tracking-wider transition-colors";
                     return `<a href="${pHref}" target="_blank" rel="noopener noreferrer" data-pretrip-ext="esim" class="${cls}">${p.name}</a>`;
                   })
                   .join("")}
               </div>`
            : href && label
            ? `<div>
                 <a href="${href}" target="_blank" rel="noopener noreferrer" data-pretrip-ext="essential" class="inline-flex items-center whitespace-nowrap shrink-0 pb-0.5 border-b border-[#141514]/60 hover:border-[#141514] text-xs font-medium text-[#141514] transition-colors">
                   ${label}
                 </a>
               </div>`
            : ""
        }
      </article>`;
    }).join("");
  }

  function renderEsimSection() {
    const cfg = window.NZ_ESIM_CONFIG;
    if (!cfg) return;
    const isZh = currentLang === "zh";

    const introEl = document.getElementById("pretrip-esim-intro");
    if (introEl) introEl.textContent = isZh ? cfg.introZh : cfg.introEn;

    const factsWrap = document.getElementById("pretrip-esim-facts");
    if (factsWrap) {
      factsWrap.innerHTML = cfg.practicalFacts
        .map(
          (f) => `
          <article class="bg-[#F5F6F5] border border-[#E2E4E3] p-5 rounded-none space-y-2">
            <p class="font-serif-editorial text-lg font-light tracking-[0.18em] text-[#5E6260]">${f.num}</p>
            <h3 class="font-serif-editorial text-lg font-semibold text-[#141514]">
              ${isZh ? f.titleZh : f.titleEn}
            </h3>
            <p class="text-xs text-[#5E6260] leading-relaxed">
              ${isZh ? f.textZh : f.textEn}
            </p>
          </article>`
        )
        .join("");
    }

    const portalsHeading = document.getElementById("pretrip-esim-portals-heading");
    if (portalsHeading) {
      portalsHeading.textContent = isZh
        ? "紐西蘭 eSIM 分流入口（亞洲 2 家・歐美 2 家）"
        : "NEW ZEALAND eSIM PORTALS (2 ASIA · 2 INTERNATIONAL)";
    }

    const portalsWrap = document.getElementById("pretrip-esim-portals");
    if (portalsWrap) {
      const portals = (cfg.portals || []).slice(0, 4);
      portalsWrap.innerHTML = portals
        .map((p, idx) => {
          const href = window.resolveNzEsimUrl ? window.resolveNzEsimUrl(p) : p.fallbackUrl;
          const btnClass =
            idx === 0
              ? "inline-flex items-center px-4 py-1.5 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors"
              : "inline-flex items-center px-4 py-1.5 rounded-none bg-white border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors";
          return `
            <article class="bg-[#FFFFFF] border border-[#E2E4E3] p-4 rounded-none flex flex-col justify-between gap-4 h-full">
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1">
                  ${isZh ? p.audienceZh : p.audienceEn}
                </p>
                <h3 class="font-serif-editorial text-lg font-semibold text-[#141514] leading-snug">
                  ${p.name}
                </h3>
              </div>
              <div>
                <a href="${href}" target="_blank" rel="noopener noreferrer" data-pretrip-ext="esim" class="${btnClass}">
                  ${p.name}
                </a>
              </div>
            </article>`;
        })
        .join("");
    }

    let ld = document.getElementById("nsnz-esim-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-esim-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: isZh ? "紐西蘭行前 eSIM 安裝與離線地圖準備" : "Setting Up New Zealand eSIM & Offline Maps Before Travel",
      description: isZh ? cfg.introZh : cfg.introEn,
      step: cfg.practicalFacts.map((f, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: isZh ? f.titleZh : f.titleEn,
        text: isZh ? f.textZh : f.textEn
      }))
    });
  }

  function renderBiosecurityAndChecklist() {
    const bioWrap = document.getElementById("pretrip-bio-grid");
    const chkWrap = document.getElementById("pretrip-checklist");
    const statusEl = document.getElementById("pretrip-checklist-status");
    const isZh = currentLang === "zh";

    if (bioWrap && window.PRETRIP_BIOSECURITY) {
      bioWrap.innerHTML = window.PRETRIP_BIOSECURITY.map(
        (b) => `
        <article class="bg-[#FFFFFF] border border-[#E2E4E3] p-6 rounded-none space-y-2.5">
          <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5E6260]">${b.tag}</p>
          <h3 class="font-serif-editorial text-xl font-semibold text-[#141514]">
            ${isZh ? b.titleZh : b.titleEn}
          </h3>
          <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">
            ${isZh ? b.descZh : b.descEn}
          </p>
        </article>`
      ).join("");
    }

    if (chkWrap && window.PRETRIP_CHECKLIST) {
      const checked = loadChecked();
      const total = window.PRETRIP_CHECKLIST.length;
      const doneCount = window.PRETRIP_CHECKLIST.filter((i) => checked[i.id]).length;

      if (statusEl) {
        statusEl.textContent = isZh
          ? `已完成 ${doneCount} / ${total} 項行前檢核（自動保存於本機瀏覽器）`
          : `${doneCount} of ${total} items checked (saved automatically in this browser)`;
      }

      chkWrap.innerHTML = window.PRETRIP_CHECKLIST.map((item) => {
        const isDone = Boolean(checked[item.id]);
        return `
          <label class="py-3.5 border-t border-[#E2E4E3] flex items-start gap-3.5 cursor-pointer group">
            <input
              type="checkbox"
              data-chk-id="${item.id}"
              ${isDone ? "checked" : ""}
              class="mt-1 h-4 w-4 rounded-none accent-[#141514] cursor-pointer shrink-0"
            />
            <span class="text-xs sm:text-sm leading-relaxed transition-colors ${
              isDone ? "line-through text-[#5E6260]/50" : "text-[#141514]"
            }">${isZh ? item.zh : item.en}</span>
          </label>`;
      }).join("");

      chkWrap.querySelectorAll("input[data-chk-id]").forEach((input) => {
        input.addEventListener("change", () => {
          const state = loadChecked();
          state[input.getAttribute("data-chk-id")] = input.checked;
          saveChecked(state);
          renderBiosecurityAndChecklist();
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeroCopy();
    renderVisas();
    renderFlightsHubs();
    renderEssentials();
    renderEsimSection();
    renderBiosecurityAndChecklist();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderHeroCopy();
      renderVisas();
      renderFlightsHubs();
      renderEssentials();
      renderEsimSection();
      renderBiosecurityAndChecklist();
    });
  });
})();
