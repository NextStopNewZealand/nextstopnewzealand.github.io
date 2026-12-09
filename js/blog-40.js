/**
 * NEXT STOP: NEW ZEALAND — 40-Article Asymmetric Editorial Directory & Full-Page Reader
 * 1. journal.html：三層高端雜誌不規則排版（封面故事 → 非對稱編輯精選 → 3 欄畫廊網格）＋側邊英文裝飾
 * 2. article.html：全版深度長文閱讀頁＋側邊直排英文裝飾＋文末三組模組（含零圓角 Map 導航確認彈窗與極簡純文字飯店連結）
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeCat = "all";
  let activeFlightTab = "asia";
  let pendingMapUrl = "";

  function getCatLabel(catId, isZh) {
    const found = (window.BLOG_CATEGORIES || []).find((c) => c.id === catId);
    return found ? (isZh ? found.zh : found.en) : "";
  }

  function ensureMapModal() {
    if (document.getElementById("nsnz-map-confirm-modal")) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="nsnz-map-confirm-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4">
        <div id="nsnz-map-backdrop" class="absolute inset-0 bg-[#141514]/55"></div>
        <div role="dialog" aria-modal="true" class="relative z-10 w-full max-w-sm bg-[#FFFFFF] border border-[#141514] p-6 sm:p-8 rounded-none space-y-5">
          <div class="space-y-1.5">
            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5E6260]">GOOGLE MAPS NAVIGATION</p>
            <h3 id="nsnz-map-modal-title" class="font-serif-editorial text-xl font-semibold text-[#141514]"></h3>
            <p id="nsnz-map-modal-place" class="text-xs text-[#5E6260]"></p>
          </div>
          <div class="flex items-center justify-end gap-3 pt-2 border-t border-[#E2E4E3]">
            <button id="nsnz-map-cancel" type="button" class="px-4 py-2 rounded-none bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors"></button>
            <button id="nsnz-map-confirm" type="button" class="px-4 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors"></button>
          </div>
        </div>
      </div>`
    );

    const modal = document.getElementById("nsnz-map-confirm-modal");
    const close = () => {
      pendingMapUrl = "";
      if (modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    };
    document.getElementById("nsnz-map-backdrop").addEventListener("click", close);
    document.getElementById("nsnz-map-cancel").addEventListener("click", close);
    document.getElementById("nsnz-map-confirm").addEventListener("click", () => {
      if (pendingMapUrl) {
        window.open(pendingMapUrl, "_blank", "noopener,noreferrer");
      }
      close();
    });
  }

  function openMapConfirm(url, placeName) {
    ensureMapModal();
    const isZh = currentLang === "zh";
    pendingMapUrl = url;
    const modal = document.getElementById("nsnz-map-confirm-modal");
    document.getElementById("nsnz-map-modal-title").textContent = isZh
      ? "確定要開啟地圖導航嗎？"
      : "Open map navigation?";
    document.getElementById("nsnz-map-modal-place").textContent = placeName || "";
    document.getElementById("nsnz-map-cancel").textContent = isZh ? "取消" : "Cancel";
    document.getElementById("nsnz-map-confirm").textContent = isZh ? "確定導航" : "Confirm";
    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }
  }

  // -------------------------------------------------------------------------
  // 1. Three-Tier Asymmetric Editorial Directory (journal.html)
  // -------------------------------------------------------------------------
  function renderDirectory() {
    const tabsWrap = document.getElementById("blog-cat-tabs");
    const grid = document.getElementById("blog-40-grid");
    const countEl = document.getElementById("blog-40-count");
    if (!tabsWrap || !grid || !window.BLOG_40_ARTICLES) return;

    const isZh = currentLang === "zh";

    tabsWrap.innerHTML = (window.BLOG_CATEGORIES || [])
      .map((c) => {
        const isActive = c.id === activeCat;
        return `<button type="button" data-blog-cat="${c.id}" class="py-1.5 text-xs tracking-wider whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] transition-colors ${
          isActive
            ? "text-[#141514] font-semibold border-[#141514]"
            : "text-[#5E6260] hover:text-[#141514] border-transparent"
        }">${isZh ? c.zh : c.en}</button>`;
      })
      .join("");

    tabsWrap.querySelectorAll("button[data-blog-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-blog-cat");
        renderDirectory();
      });
    });

    const items = window.BLOG_40_ARTICLES.filter((a) => activeCat === "all" || a.cat === activeCat);
    if (countEl) {
      countEl.textContent = isZh ? `共 ${items.length} 篇深度現場筆記` : `${items.length} editorial field articles`;
    }

    // Reset grid container to block so we can render the 3 distinct editorial tiers cleanly
    grid.className = "space-y-16";

    if (items.length === 0) {
      grid.innerHTML = "";
      return;
    }

    const cover = items[0];
    const picks = items.slice(1, 4);
    const rest = items.slice(4);

    const favBtn = (a) =>
      window.NSNZ_SAVED
        ? window.NSNZ_SAVED.buttonHtml({
            id: `blog-${a.slug}`,
            titleZh: a.titleZh,
            titleEn: a.titleEn,
            categoryZh: getCatLabel(a.cat, true),
            categoryEn: getCatLabel(a.cat, false),
            pageUrl: `./article.html?slug=${encodeURIComponent(a.slug)}`
          })
        : "";

    // TIER 1: COVER STORY (Cereal / Kinfolk Editorial — Clean Horizontal Hairline + Eyebrow)
    const coverHref = `./article.html?slug=${encodeURIComponent(cover.slug)}`;
    const tier1Html = `
      <section class="pb-16 border-b border-[#E2E4E3]">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-[#E2E4E3] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5E6260]">
          <span>ISSUE 01 — COVER FEATURE</span>
          <span>${getCatLabel(cover.cat, isZh)} · ${cover.date}</span>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <a href="${coverHref}" class="lg:col-span-7 group block">
            <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
              <img src="${cover.img}" alt="${isZh ? cover.altZh : cover.altEn}" class="w-full h-full object-cover object-center rounded-none group-hover:scale-[1.02] transition-transform duration-700" />
              ${favBtn(cover)}
            </div>
          </a>
          <div class="lg:col-span-5 space-y-5">
            <a href="${coverHref}" class="block group">
              <h2 class="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#141514] leading-tight group-hover:underline underline-offset-4">
                ${isZh ? cover.titleZh : cover.titleEn}
              </h2>
            </a>
            <p class="text-sm text-[#5E6260] leading-loose">${isZh ? cover.geoFactZh : cover.geoFactEn}</p>
            <div class="pt-2">
              <a href="${coverHref}" class="editorial-link text-xs font-medium tracking-wider text-[#141514] whitespace-nowrap">
                ${isZh ? "閱讀封面專題" : "Read Cover Feature"}
              </a>
            </div>
          </div>
        </div>
      </section>`;

    // TIER 2: BALANCED ASYMMETRIC EDITORS' PICKS (#2 - #4)
    const tier2Html =
      picks.length > 0
        ? `<section class="pb-16 border-b border-[#E2E4E3]">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-[#E2E4E3] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5E6260]">
              <span>CURATED FIELD NOTES</span>
              <span>${isZh ? "編輯精選" : "EDITORS' SELECTION"}</span>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              ${
                picks[0]
                  ? `<article class="lg:col-span-7 flex flex-col">
                      <a href="./article.html?slug=${encodeURIComponent(picks[0].slug)}" class="group flex flex-col h-full">
                        <div class="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] mb-5 rounded-none">
                          <img src="${picks[0].img}" alt="${isZh ? picks[0].altZh : picks[0].altEn}" class="w-full h-full object-cover object-center rounded-none group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" decoding="async" />
                          ${favBtn(picks[0])}
                        </div>
                        <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E6260] mb-2">${getCatLabel(picks[0].cat, isZh)} · ${picks[0].date}</p>
                        <h3 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug group-hover:underline underline-offset-4">${isZh ? picks[0].titleZh : picks[0].titleEn}</h3>
                        <p class="mt-3 text-sm text-[#5E6260] leading-relaxed">${isZh ? picks[0].summaryZh : picks[0].summaryEn}</p>
                      </a>
                    </article>`
                  : ""
              }
              <div class="lg:col-span-5 flex flex-col justify-between gap-8">
                ${picks
                  .slice(1)
                  .map(
                    (p) => `
                  <article class="flex flex-col w-full">
                    <a href="./article.html?slug=${encodeURIComponent(p.slug)}" class="group block">
                      <div class="relative w-full aspect-[16/9] overflow-hidden bg-[#F5F6F5] mb-3.5 rounded-none">
                        <img src="${p.img}" alt="${isZh ? p.altZh : p.altEn}" class="w-full h-full object-cover object-center rounded-none group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" decoding="async" />
                        ${favBtn(p)}
                      </div>
                      <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1">${getCatLabel(p.cat, isZh)} · ${p.date}</p>
                      <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] leading-snug group-hover:underline underline-offset-4">${isZh ? p.titleZh : p.titleEn}</h3>
                      <p class="mt-1.5 text-xs text-[#5E6260] leading-relaxed">${isZh ? p.summaryZh : p.summaryEn}</p>
                    </a>
                  </article>`
                  )
                  .join("")}
              </div>
            </div>
          </section>`
        : "";

    // TIER 3: 3-COLUMN GALLERY GRID (#5 - #40)
    const tier3Html =
      rest.length > 0
        ? `<section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            ${rest
              .map((a) => {
                const href = `./article.html?slug=${encodeURIComponent(a.slug)}`;
                return `
                <article class="flex flex-col h-full rounded-none min-w-0">
                  <a href="${href}" class="group block">
                    <div class="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] mb-3.5 rounded-none">
                      <img src="${a.img}" alt="${isZh ? a.altZh : a.altEn}" class="w-full h-full object-cover object-center rounded-none group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" decoding="async" />
                      ${favBtn(a)}
                    </div>
                    <div class="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1.5">
                      <span>${getCatLabel(a.cat, isZh)}</span>
                      <span>${a.date}</span>
                    </div>
                    <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] leading-snug group-hover:underline underline-offset-4">
                      ${isZh ? a.titleZh : a.titleEn}
                    </h3>
                    <p class="mt-2 text-xs text-[#5E6260] leading-relaxed">${isZh ? a.summaryZh : a.summaryEn}</p>
                  </a>
                </article>`;
              })
              .join("")}
          </section>`
        : "";

    grid.innerHTML = tier1Html + tier2Html + tier3Html;
  }

  // -------------------------------------------------------------------------
  // 2. Standalone Full-Page Reader (article.html)
  // -------------------------------------------------------------------------
  function renderArticlePage() {
    const mount = document.getElementById("article-reader-root");
    if (!mount || !window.BLOG_40_ARTICLES) return;

    const isZh = currentLang === "zh";
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const art =
      window.BLOG_40_ARTICLES.find((a) => a.slug === slug) || window.BLOG_40_ARTICLES[0];
    if (!art) return;

    const catLabel = getCatLabel(art.cat, isZh);
    const title = isZh ? art.titleZh : art.titleEn;
    const geoFact = isZh ? art.geoFactZh : art.geoFactEn;
    const issueNo = String(art.id).padStart(2, "0");

    document.documentElement.lang = isZh ? "zh-Hant" : "en";
    document.title = `${title}｜${isZh ? "下一站，紐西蘭" : "NEXT STOP: NEW ZEALAND"}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", geoFact);

    const photos =
      Array.isArray(art.galleryImages) && art.galleryImages.length >= 5
        ? art.galleryImages
        : [
            { url: art.img, altZh: art.altZh, altEn: art.altEn, captionZh: art.titleZh, captionEn: art.titleEn },
            { url: art.img, altZh: art.altZh, altEn: art.altEn, captionZh: art.titleZh, captionEn: art.titleEn },
            { url: art.img, altZh: art.altZh, altEn: art.altEn, captionZh: art.titleZh, captionEn: art.titleEn },
            { url: art.img, altZh: art.altZh, altEn: art.altEn, captionZh: art.titleZh, captionEn: art.titleEn },
            { url: art.img, altZh: art.altZh, altEn: art.altEn, captionZh: art.titleZh, captionEn: art.titleEn }
          ];

    const allSections = Array.isArray(art.sections) ? art.sections : [];
    const s1 = allSections[0] || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const s2 = allSections[1] || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const s3 = allSections[2] || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const s4 = allSections[3] || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const extraSections = allSections.slice(4);

    // Smart photo place-name subtitle from filename:
    // strips timestamps & sequence numbers, hides banner / generic / unimportant names.
    const getPhotoPlaceTag = (idx) => {
      const photo = photos[idx];
      if (!photo) return "";
      let raw = photo.file || "";
      if (!raw && photo.url) {
        try {
          raw = decodeURIComponent(String(photo.url).split("/").pop() || "");
        } catch (e) {
          raw = "";
        }
      }
      if (!raw) return "";
      let name = raw
        .replace(/\.(jpg|jpeg|png|webp|gif)$/i, "")
        .replace(/\s*\d{4}-\d{2}-\d{2}\s*(上午|下午)?\s*\d{1,2}\.\d{2}\.\d{2}/g, "")
        .replace(/^\d+\s*/, "")
        .replace(/\s*\d+$/, "")
        .trim();
      if (!name || name.length < 3) return "";
      const genericRe = /^(banner|plate|img|image|photo|gle|10-day south island|driving in fog|right-hand drive|new zealand car hire|aurora australis in new zealand|pak'nsave|two weeks working|two-berth|west coast glaciers)/i;
      if (genericRe.test(name)) return "";
      return name;
    };
    const renderPhotoCaption = (idx, creditUrl) => {
      const tag = getPhotoPlaceTag(idx);
      if (!tag && !creditUrl) return "";
      return `<figcaption class="mt-2.5 flex items-center justify-between text-[10px] tracking-[0.16em] text-[#7A8280]"><span>${tag}</span>${
        creditUrl
          ? `<a href="${creditUrl}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0">${isZh ? "查看原始出處" : "Source"}</a>`
          : ""
      }</figcaption>`;
    };

    // Centralized NZ Attraction & Experience Link Resolver (strictly NZ links, zero Iceland links, zero date params)
    const PL = window.NSNZ_PARTNER_LINKS || {
      booking: "https://booking.tpk.lu/lxERA9sG",
      trip: "https://trip.tpk.lu/5lJiJcRC",
      tripAlt: "https://trip.tpk.lu/RTRN16G6",
      tripTasmanBoat: "https://trip.tpk.lu/7JR6Agwo",
      expedia: "https://expedia.tpk.lu/wUUxd1BI",
      getyourguide: "https://getyourguide.tpk.lu/6HupJNot",
      klookEsim: "https://klook.tpk.lu/3Ih3N5Fl",
      tripEsim: "https://trip.tpk.lu/CiMpUGPJ",
      airalo: "https://airalo.tpk.lu/6vcPZlFF",
      saily: "https://saily.tpk.lu/u9oYyzqx",
      yesim: "https://yesim.tpk.lu/avP6PK4b"
    };
    const buildTripExpUrl = (kw) =>
      `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent(String(kw || "New Zealand").trim() + " New Zealand")}&allianceid=1094387&SID=2209817&trip_sub1=blog_exp`;

    const NZ_ATTRACTION_LINKS = {
      tasmanBoat: { re: /(塔斯曼冰川湖遊船|塔斯曼冰川船|Tasman Glacier Boat|Tasman Glacier Explorer)/i, customUrl: PL.tripTasmanBoat || "https://trip.tpk.lu/7JR6Agwo" },
      glacier: { re: /(塔斯曼冰川|法蘭茲約瑟夫冰川|福斯冰川|直升機冰川|冰川健行|冰川直升機|Franz Josef|Fox Glacier|Tasman Glacier|heli-hike|glacier flight)/i, category: "exp" },
      ferry: { re: /(Interislander|Bluebridge|庫克海峽渡輪|跨海渡輪|米佛峽灣遊船|峽灣遊船|Cook Strait ferry|Milford Sound cruise)/i, category: "exp" },
      thrill: { re: /(高空彈跳|高空鞦韆|高空跳傘|噴射快艇|卡瓦勞大橋|沙特歐瓦河|bungy|skydive|jet boat|Shotover Jet)/i, category: "exp" },
      geothermal: { re: /(羅托魯瓦地熱|地熱公園|懷奧塔普|地獄之門|私人溫泉|峽谷私人溫泉|湖畔湯屋|溫泉|geothermal|Wai-O-Tapu|Onsen Hot Pools|hot pools)/i, category: "exp" },
      stargazing: { re: /(南極光|觀星體驗|暗空觀星|暗空保護區|約翰山天文台|Aurora Australis|stargazing|Dark Sky)/i, category: "exp" },
      winery: { re: /(馬爾堡酒莊|中奧塔哥酒莊|霍克斯灣酒莊|酒莊品酒|winery tour|wine tasting)/i, category: "exp" },
      car: { re: /(綠標露營車|露營車|自駕租車|租車|包車|campervan|sleepervan|rental car|car hire)/i, category: "car" }
    };
    const resolveAttractionLink = (label, category, customUrl) => {
      if (customUrl && /^https:\/\//i.test(customUrl)) return customUrl;
      const clean = String(label || "").replace(/<[^>]+>/g, "").trim();
      if (NZ_ATTRACTION_LINKS.tasmanBoat.re.test(clean)) return NZ_ATTRACTION_LINKS.tasmanBoat.customUrl;
      if (category === "car") return PL.expedia;
      if (category === "flight") return PL.trip;
      if (category === "stay") return PL.booking;
      if (category === "esim") return PL.klookEsim || "https://klook.tpk.lu/3Ih3N5Fl";
      const gygKw = clean && !/getyourguide|trip\.com|expedia|booking/i.test(clean) ? clean : "New Zealand";
      return typeof window.buildGygSearchUrl === "function"
        ? window.buildGygSearchUrl(gygKw)
        : `https://www.getyourguide.com/s/?q=${encodeURIComponent(gygKw + " New Zealand")}&partner_id=0P5GPUI&utm_medium=online_publisher`;
    };
    window.NZ_ATTRACTION_LINKS = NZ_ATTRACTION_LINKS;
    window.resolveAttractionLink = resolveAttractionLink;

    const linkCls = "underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0";
    const zhRules = [
      { key: "airalo", re: /Airalo/, url: PL.airalo },
      { key: "saily", re: /Saily/, url: PL.saily },
      { key: "yesim", re: /Yesim/, url: PL.yesim },
      { key: "esim", re: /eSIM/, url: PL.klookEsim || "https://klook.tpk.lu/3Ih3N5Fl" },
      { key: "tasmanBoat", re: /(塔斯曼冰川湖遊船|塔斯曼冰川船)/, url: PL.tripTasmanBoat || "https://trip.tpk.lu/7JR6Agwo" },
      { key: "glacier", re: /(塔斯曼冰川|法蘭茲約瑟夫冰川|福斯冰川|直升機冰川|冰川健行|冰川直升機|景觀直升機)/, url: PL.getyourguide },
      { key: "ferry", re: /(Interislander|Bluebridge|庫克海峽渡輪|跨海渡輪)/, url: PL.trip },
      { key: "thrill", re: /(高空彈跳|高空鞦韆|高空跳傘|噴射快艇)/, url: PL.getyourguide },
      { key: "fjord", re: /(米佛峽灣|神奇峽灣)/, url: PL.getyourguide },
      { key: "attractions", re: /(螢火蟲洞|哈比屯|天空纜車|天際纜車|觀星體驗|暗空觀星|南極光|賞鯨|海豚巡航)/, url: PL.getyourguide },
      { key: "geothermal", re: /(羅托魯瓦地熱|地熱公園|私人溫泉|峽谷私人溫泉|湖畔湯屋|溫泉)/, url: PL.getyourguide },
      { key: "winery", re: /(酒莊品酒|酒莊巡禮)/, url: PL.getyourguide },
      { key: "campervan", re: /(綠標露營車|露營車)/, url: PL.expedia },
      { key: "car", re: /(自駕租車|租車|包車)/, url: PL.expedia },
      { key: "flights", re: /(聯程機票|機場貴賓室|機票)/, url: PL.trip }
    ];
    const enRules = [
      { key: "airalo", re: /\bAiralo\b/, url: PL.airalo },
      { key: "saily", re: /\bSaily\b/, url: PL.saily },
      { key: "yesim", re: /\bYesim\b/, url: PL.yesim },
      { key: "esim", re: /\beSIM\b/, url: PL.klookEsim || "https://klook.tpk.lu/3Ih3N5Fl" },
      { key: "tasmanBoat", re: /\b(Tasman Glacier Boat|Tasman Glacier Explorer)\b/i, url: PL.tripTasmanBoat || "https://trip.tpk.lu/7JR6Agwo" },
      { key: "glacier", re: /\b(Tasman Glacier|Franz Josef Glacier|Fox Glacier|glacier heli-hike|glacier flight|scenic helicopter)\b/i, url: PL.getyourguide },
      { key: "ferry", re: /\b(Interislander|Bluebridge|Cook Strait ferry)\b/i, url: PL.trip },
      { key: "thrill", re: /\b(bungy|skydive|jet boat)\b/i, url: PL.getyourguide },
      { key: "fjord", re: /\b(Milford Sound|Doubtful Sound)\b/i, url: PL.getyourguide },
      { key: "attractions", re: /\b(Hobbiton|Skyline Gondola|stargazing|Aurora Australis|whale watching)\b/i, url: PL.getyourguide },
      { key: "geothermal", re: /\b(geothermal park|hot pools|Onsen Hot Pools)\b/i, url: PL.getyourguide },
      { key: "winery", re: /\b(winery tour|wine tasting)\b/i, url: PL.getyourguide },
      { key: "campervan", re: /\b(campervan|sleepervan)\b/i, url: PL.expedia },
      { key: "car", re: /\b(rental car|car hire)\b/i, url: PL.expedia },
      { key: "flights", re: /\b(airport lounge|domestic flights)\b/i, url: PL.trip }
    ];
    const linkedKeys = new Set();
    const enrichBody = (raw) => {
      if (!raw) return "";
      const rules = isZh ? zhRules : enRules;
      // 1. Upgrade generic GetYourGuide links and inline Trip.com Things-to-Do search links to prioritize GetYourGuide dynamic search deep links (partner_id=0P5GPUI)
      const toGygDeep = (kw) =>
        typeof window.buildGygSearchUrl === "function"
          ? window.buildGygSearchUrl(kw)
          : `https://www.getyourguide.com/s/?q=${encodeURIComponent(String(kw || "New Zealand").trim() + " New Zealand")}&partner_id=0P5GPUI&utm_medium=online_publisher`;
      let upgraded = String(raw)
        .replace(
          /<a\b([^>]*?)href="https:\/\/getyourguide\.tpk\.lu\/6HupJNot"([^>]*)>([\s\S]*?)<\/a>/gi,
          (full, pre, post, label) => {
            const cleanLabel = label.replace(/<[^>]+>/g, "").replace(/GetYourGuide/gi, "").trim() || art.titleEn || "New Zealand";
            return `<a${pre}href="${toGygDeep(cleanLabel)}"${post}>${label}</a>`;
          }
        )
        .replace(
          /<a\b([^>]*?)href="https:\/\/www\.trip\.com\/things-to-do\/list\?keyword=([^"&]+)[^"]*"([^>]*)>([\s\S]*?)<\/a>/gi,
          (full, pre, encodedKw, post, label) => {
            let kw = "";
            try { kw = decodeURIComponent(encodedKw); } catch (_) { kw = encodedKw; }
            return `<a${pre}href="${toGygDeep(kw || label.replace(/<[^>]+>/g, "").trim())}"${post}>${label}</a>`;
          }
        );
      // 2. Ensure every external <a> tag has whitespace-nowrap inline-flex items-center shrink-0
      upgraded = upgraded.replace(/<a\b([^>]*?)class="([^"]*)"([^>]*)>/gi, (m, pre, cls, post) => {
        if (cls.includes("whitespace-nowrap")) return m;
        return `<a${pre}class="${cls} whitespace-nowrap inline-flex items-center shrink-0"${post}>`;
      });
      const parts = upgraded.split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/gi);
      return parts
        .map((chunk) => {
          if (!chunk || chunk.startsWith("<")) return chunk;
          let out = chunk;
          for (const r of rules) {
            if (linkedKeys.has(r.key)) continue;
            if (r.re.test(out)) {
              linkedKeys.add(r.key);
              const isExpRule = ["glacier", "ferry", "thrill", "fjord", "attractions", "geothermal", "winery"].includes(r.key);
              out = out.replace(
                r.re,
                (m) => {
                  const targetUrl = r.key === "tasmanBoat"
                    ? r.url
                    : (isExpRule ? resolveAttractionLink(m, "exp") : r.url);
                  return `<a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="${linkCls}">${m}</a>`;
                }
              );
            }
          }
          return out;
        })
        .join("");
    };

    // Editorial Typography Formatter: breaks long walls of text into breathable paragraphs,
    // highlights keyword lead-ins, and styles multi-point items as glacier-tinted callout cards.
    const formatEditorialBody = (raw) => {
      if (!raw) return "";
      const enriched = enrichBody(raw);
      // If already structured with block HTML, ensure tables never squish first columns and add subtle mobile swipe hint
      if (/<(p|ul|ol|div|table)\b/i.test(enriched)) {
        const swipeHint = isZh
          ? '<p class="md:hidden text-[10px] tracking-[0.16em] text-[#5E6260] mb-1.5">左右滑動查看完整表格</p>'
          : '<p class="md:hidden text-[10px] uppercase tracking-[0.16em] text-[#5E6260] mb-1.5">SWIPE HORIZONTALLY TO VIEW FULL TABLE</p>';
        return enriched
          .replace(/<div class="overflow-x-auto/gi, `${swipeHint}<div class="overflow-x-auto`)
          .replace(
            /<(th|td) class="([^"]*)"/gi,
            (m, tag, cls) => `<${tag} class="${cls} align-top"`
          );
      }

      // Highlight short lead-in phrases before full-width colon (：) outside HTML tags
      const highlightLeadIns = (text) => {
        if (!isZh) {
          return text.replace(
            /^([A-Z][^:<]{2,36}:)(\s+)/,
            '<strong class="text-[#0F4C5C] font-semibold">$1</strong>$2'
          );
        }
        return text.replace(
          /^([^，。；：<]{2,18}：)/,
          '<strong class="text-[#0F4C5C] font-semibold">$1</strong>'
        );
      };

      // Split into sentences safely without breaking inside <a>...</a>
      const placeholders = [];
      const masked = enriched.replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, (m) => {
        const idx = placeholders.length;
        placeholders.push(m);
        return `@@LINK_${idx}@@`;
      });
      const unmask = (str) => str.replace(/@@LINK_(\d+)@@/g, (_, i) => placeholders[Number(i)] || "");

      const sentences = isZh
        ? (masked.match(/[^。]+。?/g) || [masked]).map((s) => s.trim()).filter(Boolean)
        : (masked.match(/[^.!?]+[.!?]*(?:\s+|$)/g) || [masked]).map((s) => s.trim()).filter(Boolean);

      if (sentences.length <= 1) {
        return `<p class="leading-[1.95] text-[#2B2F2D]">${highlightLeadIns(unmask(masked))}</p>`;
      }

      const blocks = [];
      for (let i = 0; i < sentences.length; i++) {
        const sent = sentences[i];
        // Turn dense semicolon-separated multi-point sentences into clean tinted callout cards
        const semiParts = isZh ? sent.split("；").map((x) => x.trim()).filter(Boolean) : [];
        if (isZh && semiParts.length >= 3) {
          blocks.push(
            `<div class="my-4 space-y-2.5">${semiParts
              .map(
                (item) =>
                  `<div class="bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-[14.5px] leading-[1.85] text-[#2B2F2D] rounded-none">${highlightLeadIns(unmask(item))}</div>`
              )
              .join("")}</div>`
          );
        } else {
          // Group max 2 short sentences per paragraph for airy magazine rhythm
          const next = sentences[i + 1];
          const nextSemi = next && isZh ? next.split("；").length : 0;
          if (next && nextSemi < 3 && (sent.length + next.length) < (isZh ? 135 : 280)) {
            blocks.push(
              `<p class="leading-[1.95] text-[#2B2F2D]">${highlightLeadIns(unmask(sent))}${isZh ? "" : " "}${unmask(next)}</p>`
            );
            i++;
          } else {
            blocks.push(
              `<p class="leading-[1.95] text-[#2B2F2D]">${highlightLeadIns(unmask(sent))}</p>`
            );
          }
        }
      }
      return blocks.join("");
    };

    const sectionIndexHtml = allSections
      .filter((sec) => (isZh ? sec.headingZh : sec.headingEn))
      .map(
        (sec, idx) => `
          <li class="flex items-start gap-3 text-xs sm:text-[13px] leading-relaxed text-[#2B2F2D]">
            <span class="font-mono text-[11px] font-semibold text-[#0F4C5C] shrink-0 pt-0.5">${String(idx + 1).padStart(2, "0")}</span>
            <span>${isZh ? sec.headingZh : sec.headingEn}</span>
          </li>`
      )
      .join("");

    const editorialBodyHtml = `
      <!-- PHOTO 1: LEAD SPREAD + SECTION 1 (Left-Aligned Editorial Column) -->
      <div class="max-w-6xl mx-auto px-6 sm:px-8 mb-14">
        <figure class="w-full">
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
            <img src="${photos[0].url}" alt="${isZh ? photos[0].altZh : photos[0].altEn}" fetchpriority="high" decoding="async" class="w-full h-full object-cover object-center rounded-none" />
            ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `blog-${art.slug}`, titleZh: art.titleZh, titleEn: art.titleEn, categoryZh: catLabel, categoryEn: getCatLabel(art.cat, false), pageUrl: `./article.html?slug=${encodeURIComponent(art.slug)}` }) : ""}
          </div>
          ${renderPhotoCaption(0, photos[0].creditUrl)}
        </figure>
      </div>

      <div class="max-w-5xl mx-auto px-6 sm:px-8 py-8 lg:py-12 space-y-20 lg:space-y-28">
        <!-- GEO FACT + SECTION 1 (Left Main Column) + EDITORIAL INDEX (Right Sidebar) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div class="lg:col-span-8 space-y-8">
            <div class="bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-6 py-5 rounded-none">
              <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0F4C5C] mb-2">${isZh ? "核心現場摘要 · FIELD BRIEF" : "KEY FIELD BRIEF"}</p>
              <p class="text-sm sm:text-[15px] text-[#141514] leading-[1.85] font-medium">${geoFact}</p>
            </div>
            <section class="space-y-4">
              <p class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F4C5C]">01</p>
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? s1.headingZh : s1.headingEn}</h2>
              <div class="space-y-4 text-[15px] sm:text-base">${formatEditorialBody(isZh ? s1.bodyZh : s1.bodyEn)}</div>
            </section>
          </div>
          <aside class="lg:col-span-4 lg:sticky lg:top-24 bg-[#F5F6F5] border border-[#E5E7E6] p-6 rounded-none space-y-4">
            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0F4C5C]">${isZh ? "本篇重點與行程速覽" : "EDITORIAL INDEX"}</p>
            <ol class="space-y-3 border-t border-[#E5E7E6] pt-4">
              ${sectionIndexHtml}
            </ol>
          </aside>
        </div>

        <!-- PHOTO 2 + SECTION 2 (Asymmetric: Left Large Photo / Right Offset Text) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <figure class="lg:col-span-6">
            <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
              <img src="${photos[1].url}" alt="${isZh ? photos[1].altZh : photos[1].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
            </div>
            ${renderPhotoCaption(1)}
          </figure>
          <section class="lg:col-span-6 lg:pt-6 space-y-4">
            <p class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F4C5C]">02</p>
            <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? s2.headingZh : s2.headingEn}</h2>
            <div class="space-y-4 text-[15px] sm:text-base">${formatEditorialBody(isZh ? s2.bodyZh : s2.bodyEn)}</div>
          </section>
        </div>

        <!-- PHOTO 3 + PULL QUOTE + SECTION 3 (Wide Editorial Photo + Narrow Essay) -->
        <div class="space-y-12">
          <figure class="w-full">
            <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
              <img src="${photos[2].url}" alt="${isZh ? photos[2].altZh : photos[2].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
            </div>
            ${renderPhotoCaption(2)}
          </figure>
          <div class="max-w-2xl mx-auto space-y-6">
            <blockquote class="font-serif-editorial italic text-xl sm:text-2xl text-[#141514] leading-relaxed border-y border-[#E2E4E3] py-6 text-center">
              “${isZh ? art.summaryZh : art.summaryEn}”
            </blockquote>
            ${
              (isZh ? s3.headingZh : s3.headingEn)
                ? `<section class="space-y-4">
                    <p class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F4C5C]">03</p>
                    <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? s3.headingZh : s3.headingEn}</h2>
                    <div class="space-y-4 text-[15px] sm:text-base">${formatEditorialBody(isZh ? s3.bodyZh : s3.bodyEn)}</div>
                  </section>`
                : ""
            }
          </div>
        </div>

        <!-- SECTION 4 + PHOTO 4 (Reversed Asymmetric: Left Raised Text / Right Large Photo) -->
        ${
          (isZh ? s4.headingZh : s4.headingEn)
            ? `<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <section class="lg:col-span-6 lg:order-1 space-y-4">
                  <p class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F4C5C]">04</p>
                  <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? s4.headingZh : s4.headingEn}</h2>
                  <div class="space-y-4 text-[15px] sm:text-base">${formatEditorialBody(isZh ? s4.bodyZh : s4.bodyEn)}</div>
                </section>
                <figure class="lg:col-span-6 lg:order-2">
                  <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                    <img src="${photos[3].url}" alt="${isZh ? photos[3].altZh : photos[3].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                  </div>
                  ${renderPhotoCaption(3)}
                </figure>
              </div>`
            : `<figure class="w-full">
                <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                  <img src="${photos[3].url}" alt="${isZh ? photos[3].altZh : photos[3].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                </div>
                ${renderPhotoCaption(3)}
              </figure>`
        }

        ${
          extraSections.length > 0
            ? `<!-- EXTRA EDITORIAL SECTIONS (05+) -->
               <div class="max-w-3xl mx-auto space-y-14">
                 ${extraSections
                   .map(
                     (sec, idx) => `
                       <section class="space-y-4 border-t border-[#E5E7E6] pt-10">
                         <p class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F4C5C]">${String(idx + 5).padStart(2, "0")}</p>
                         <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? sec.headingZh : sec.headingEn}</h2>
                         <div class="space-y-4 text-[15px] sm:text-base">${formatEditorialBody(isZh ? sec.bodyZh : sec.bodyEn)}</div>
                       </section>`
                   )
                   .join("")}
               </div>`
            : ""
        }

        <!-- PHOTO 5: CLOSING HORIZON SPREAD -->
        <figure class="w-full">
          <div class="aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
            <img src="${photos[4].url}" alt="${isZh ? photos[4].altZh : photos[4].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
          </div>
          ${renderPhotoCaption(4)}
        </figure>

        ${
          photos.length >= 9
            ? `<!-- INTERNATIONAL MAGAZINE PHOTO ESSAY SPREAD (PHOTOS 6–9) -->
               <div class="pt-4 space-y-12 sm:space-y-16">
                 <!-- 6 & 7: Asymmetric 7/5 Editorial Diptych -->
                 <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
                   <figure class="lg:col-span-7">
                     <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                       <img src="${photos[5].url}" alt="${isZh ? photos[5].altZh : photos[5].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                     </div>
                     ${renderPhotoCaption(5)}
                   </figure>
                   <figure class="lg:col-span-5">
                     <div class="aspect-[4/5] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                       <img src="${photos[6].url}" alt="${isZh ? photos[6].altZh : photos[6].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                     </div>
                     ${renderPhotoCaption(6)}
                   </figure>
                 </div>
                 <!-- 8: Full-Width Panoramic Cinema Spread -->
                 <figure class="w-full">
                   <div class="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                     <img src="${photos[7].url}" alt="${isZh ? photos[7].altZh : photos[7].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                   </div>
                   ${renderPhotoCaption(7)}
                 </figure>
                 <!-- 9: Full-Width Editorial Spread -->
                 <figure class="w-full">
                   <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                     <img src="${photos[8].url}" alt="${isZh ? photos[8].altZh : photos[8].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                   </div>
                   ${renderPhotoCaption(8)}
                 </figure>
                 ${
                   photos.length > 9
                     ? `<!-- 10+: Large Full-Width Editorial Plates -->
                        <div class="space-y-12 sm:space-y-16">
                          ${photos
                            .slice(9)
                            .map(
                              (p, i) => `
                                <figure class="w-full">
                                  <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                                    <img src="${p.url}" alt="${isZh ? p.altZh : p.altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                                  </div>
                                  ${renderPhotoCaption(9 + i)}
                                </figure>`
                            )
                            .join("")}
                        </div>`
                     : ""
                 }
               </div>`
            : photos.length > 5
            ? `<!-- EXTRA EDITORIAL PHOTOS (6+, Large Full-Width Plates, No Captions) -->
               <div class="space-y-12 sm:space-y-16">
                 ${photos
                   .slice(5)
                   .map(
                     (p) => `
                       <figure class="w-full">
                         <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                           <img src="${p.url}" alt="${isZh ? p.altZh : p.altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                         </div>
                       </figure>`
                   )
                   .join("")}
               </div>`
            : ""
        }
      </div>`;

    const faqsHtml = (art.faqs || [])
      .map(
        (f) => `
        <details class="border-t border-[#E2E4E3] py-4 group">
          <summary class="font-serif-editorial text-lg font-semibold text-[#141514] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            ${isZh ? f.qZh : f.qEn}
          </summary>
          <p class="mt-2.5 text-sm text-[#5E6260] leading-relaxed">${isZh ? f.aZh : f.aEn}</p>
        </details>`
      )
      .join("");

    // Module 1: Restaurants & Cafés (3 by default, or custom diningLimit e.g. 8 for Auckland Café Index)
    const diningHtml = (art.dining || [])
      .slice(0, art.diningLimit || 3)
      .map((d, dIdx) => {
        const mapQuery = d.address ? `${d.nameEn} ${d.address}` : `${d.nameEn} ${d.area} New Zealand`;
        const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
        return `
          <article class="flex flex-col h-full rounded-none min-w-0">
            <div class="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] mb-3.5 rounded-none">
              <img src="${d.img}" alt="${d.nameEn} (${d.area}, New Zealand)" class="w-full h-full object-cover object-center rounded-none hover:scale-[1.03] transition-transform duration-700" loading="lazy" decoding="async" />
              ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `blog-dining-${art.slug}-${dIdx}`, titleZh: `${d.nameEn}（${d.nameZh}）`, titleEn: d.nameEn, categoryZh: "餐廳與咖啡", categoryEn: "Dining & Coffee", pageUrl: `./article.html?slug=${encodeURIComponent(art.slug)}` }) : ""}
            </div>
            <div class="flex-1 flex flex-col gap-1">
              <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260]">${d.area}</p>
              <h3 class="font-serif-editorial text-lg font-semibold text-[#141514] leading-snug">${d.nameEn}</h3>
              ${isZh ? `<p class="text-xs text-[#141514]/65">${d.nameZh}</p>` : ""}
              ${d.address ? `<p class="text-[11px] text-[#5E6260] font-mono leading-snug mt-0.5">${d.address}</p>` : ""}
              <p class="mt-1 text-xs text-[#5E6260] leading-relaxed">${isZh ? d.noteZh : d.noteEn}</p>
            </div>
            <div class="mt-auto pt-3">
              <button type="button" data-blog-map-url="${mapUrl}" data-blog-map-name="${d.nameEn} · ${d.area}" class="inline-flex items-center px-3 py-1 rounded-none bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#141514] hover:text-white text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors">
                Map
              </button>
            </div>
          </article>`;
      })
      .join("");

    // Module 2: 3 Selected Hotels (Minimalist Underlined Pure Text Links: Trip.com + Booking.com)
    const staysHtml = (art.stays || [])
      .slice(0, 3)
      .map((st) => {
        const tripHref = window.resolveHotelTripUrl
          ? window.resolveHotelTripUrl("", st.nameEn || st.nameZh, st.regionEn || "")
          : "https://trip.tpk.lu/bOWMb12T";
        const bookingHref = window.resolveHotelBookingUrl
          ? window.resolveHotelBookingUrl("", st.nameEn || st.nameZh, st.regionEn || "")
          : "https://booking.tpk.lu/lxERA9sG";

        return `
          <div class="pt-5 border-t border-[#E2E4E3] flex flex-col h-full min-w-0">
            <div class="flex-1">
              <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-1">${isZh ? st.regionZh : st.regionEn}</p>
              <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] leading-snug">${st.nameEn}</h3>
              ${isZh ? `<p class="text-xs text-[#141514]/65 mt-0.5">${st.nameZh}</p>` : ""}
            </div>
            <div class="mt-auto pt-4 flex flex-wrap items-center gap-5">
              <a href="${tripHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center pb-0.5 border-b border-[#141514] text-xs font-semibold tracking-wider text-[#141514] hover:text-[#5E6260] whitespace-nowrap shrink-0 transition-colors">
                Trip.com
              </a>
              <a href="${bookingHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center pb-0.5 border-b border-[#141514]/50 hover:border-[#141514] text-xs font-medium tracking-wider text-[#5E6260] hover:text-[#141514] whitespace-nowrap shrink-0 transition-colors">
                Booking.com
              </a>
            </div>
          </div>`;
      })
      .join("");

    // Module 3: Full-Bleed eSIM Banner + 4 Portals
    const esimPortals =
      (window.NZ_ESIM_CONFIG && window.NZ_ESIM_CONFIG.portals) || [
        { name: "Trip.com eSIM", fallbackUrl: "https://trip.tpk.lu/CiMpUGPJ" },
        { name: "Klook eSIM", fallbackUrl: "https://klook.tpk.lu/3Ih3N5Fl" },
        { name: "Airalo", fallbackUrl: "https://airalo.tpk.lu/6vcPZlFF" },
        { name: "Saily", fallbackUrl: "https://saily.tpk.lu/u9oYyzqx" }
      ];

    const esimBtnsHtml = esimPortals
      .slice(0, 4)
      .map((p) => {
        const href = window.resolveNzEsimUrl ? window.resolveNzEsimUrl(p) : p.fallbackUrl;
        return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center py-1 text-white/95 hover:opacity-75 text-xs sm:text-[13px] font-medium tracking-[0.14em] whitespace-nowrap transition-opacity">${p.name}</a>`;
      })
      .join("");

    mount.innerHTML = `
      <article class="relative w-full bg-[#FFFFFF]">
        <div class="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none">
          <span class="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#5E6260]/55 [writing-mode:vertical-rl] rotate-180">
            ISSUE NO. ${issueNo} · AOTEAROA JOURNAL
          </span>
        </div>

        <div class="max-w-4xl mx-auto px-6 sm:px-8 pt-10 pb-8">
          <nav aria-label="Breadcrumb" class="flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-[0.14em] text-[#5E6260] mb-8">
            <a href="./journal.html" class="hover:text-[#141514] underline-offset-4 hover:underline">blog</a>
            <span>/</span>
            <span>${catLabel}</span>
            <span>/</span>
            <span>${isZh ? art.perspectiveZh || "現場記者實錄" : art.perspectiveEn || "Field Dispatch"}</span>
            <span>/</span>
            <span>NO. ${issueNo} · ${art.date}</span>
          </nav>

          <h1 class="bilingual-hero-heading text-[#141514] text-center">
            <span class="heading-en !text-3xl sm:!text-5xl !text-[#141514]">${art.titleEn}</span>
            <span class="heading-zh !text-[#5E6260]">${art.titleZh}</span>
          </h1>
        </div>

        ${editorialBodyHtml}

        ${(() => {
          const buildSmartShowcase = () => {
            if (art.editorialShowcase && Array.isArray(art.editorialShowcase.items) && art.editorialShowcase.items.length) {
              return art.editorialShowcase;
            }
            const blob = `${art.slug} ${art.titleEn} ${art.titleZh} ${art.cat}`.toLowerCase();
            // 1. Glacier / Iceberg / Mount Cook / Alpine articles -> 3 Glacier Hiking & Heli-Hike Cards
            if (/glacier|ice|hooker|mount cook|aoraki|alpine|tasman|fox|franz|冰川|庫克山|高山/.test(blob)) {
              return {
                cols: 3,
                eyebrow: "GLACIER EXPEDITIONS · HELI-HIKES & BOATS",
                titleZh: "紐西蘭 3 大冰川健行與冰河湖體驗推薦",
                titleEn: "3 Signature New Zealand Glacier Hiking & Boat Experiences",
                introZh: "結合直升機冰面降落、冰爪健行與冰川湖遊船，點選即可定位與查看當日出團方案。",
                introEn: "Pair glacier heli-hikes with glacial lake cruises—each linked to Google Maps and live tour options.",
                items: [
                  { nameEn: "Tasman Glacier Boat & Heli-Hike", regionZh: "庫克山 · 冰川湖", regionEn: "Aoraki / Mount Cook", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Hooker Valley Track/banner.jpg"), descZh: "搭船近距離欣賞庫克山冰川湖浮冰，或結合直升機降落塔斯曼冰川漫步藍冰地形。", descEn: "Cruise among icebergs on Tasman Glacier Lake or fly onto New Zealand's longest glacier.", mapQuery: "Tasman Glacier Lake Mount Cook New Zealand", expUrl: "https://trip.tpk.lu/7JR6Agwo" },
                  { nameEn: "Franz Josef Glacier Heli-Hike", regionZh: "西海岸 · 直升機健行", regionEn: "Franz Josef", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Franz Josef.jpg"), descZh: "直升機越過溫帶雨林直上冰川高處，穿冰爪跟隨專業嚮導穿越藍冰裂隙與冰洞。", descEn: "Fly above rainforest straight onto Franz Josef Glacier to explore blue ice caves with a guide.", mapQuery: "Franz Josef Glacier New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Franz%20Josef%20Glacier%20Heli%20Hike%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "Fox Glacier Heli-Hike", regionZh: "西海岸 · 冰河谷", regionEn: "Fox Glacier", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Fox Glacier2.jpg"), descZh: "步調靜謐的西岸冰川據點，搭直升機降落冰面健行並順遊馬瑟森湖鏡面倒影。", descEn: "Quiet West Coast base for unforgettable heli-hikes paired with Lake Matheson mirror walks.", mapQuery: "Fox Glacier New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Fox%20Glacier%20Heli%20Hike%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" }
                ]
              };
            }
            // 2. Wine / Dining / Seafood / Cafe / Market articles -> 6 Dining & Wine Cards (3 per row)
            if (/wine|winer|dining|cafe|coffee|snack|supermarket|market|酒莊|餐飲|美食|咖啡|市集|小吃|超市/.test(blob)) {
              return {
                cols: 3,
                eyebrow: "WINERIES · SEAFOOD & ICONIC TABLES",
                titleZh: "紐西蘭 6 間精選酒莊、海鮮與人氣餐飲據點",
                titleEn: "6 Curated New Zealand Wineries, Seafood & Dining Stops",
                introZh: "串聯酒莊品酒、冰川帝王鮭、湖畔牛排與城市咖啡烘焙，附地圖定位與周邊餐酒行程。",
                introEn: "Six standout wine, seafood, and café stops across New Zealand with Google Maps pins and tour links.",
                items: [
                  { nameEn: "Cloudy Bay Vineyards", regionZh: "馬爾堡 · 生蠔白酒", regionEn: "Marlborough", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/banner.jpg"), descZh: "白蘇維濃地標酒莊，季節限定 Jack's Raw Bar 供應現剖生蠔、蛤蜊與冰鎮白酒。", descEn: "Iconic Sauvignon Blanc estate with seasonal oysters and clams at Jack's Raw Bar.", mapQuery: "Cloudy Bay Vineyards Blenheim New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Marlborough%20Winery%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "Amisfield Bistro", regionZh: "皇后鎮 · 餐酒名店", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Tussock Hill Vineyard and Cellar Door Restaurant.jpg"), descZh: "石砌山谷酒莊餐廳，以南島當季漁獲、鹿肉與頂級中奧塔哥黑皮諾享譽國際。", descEn: "Stone-walled alpine bistro celebrated for South Island seafood, venison, and Pinot Noir.", mapQuery: "Amisfield Bistro Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "Gibbston Valley Winery & Cheesery", regionZh: "吉布斯頓谷 · 起司酒窖", regionEn: "Gibbston Valley", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Tussock Hill Vineyard and Cellar Door Restaurant5.jpg"), descZh: "紐西蘭最大地下岩洞酒窖與專屬手工起司坊，品飲黑皮諾同時享受現切起司盤。", descEn: "New Zealand's largest wine cave plus an on-site Cheesery serving handcrafted cheeses.", mapQuery: "Gibbston Valley Winery Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Gibbston%20Valley%20Winery%20Cave%20Tour&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "Mt Cook Alpine Salmon", regionZh: "普卡基湖 · 帝王鮭", regionEn: "Lake Pukaki", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/New Zealand Self-Contained Campervan/Mt Cook Alpine Salmon Shop.jpg"), descZh: "直面牛奶藍普卡基湖與雪峰，現點一盒冰川冷水養殖的鮮甜帝王鮭生魚片。", descEn: "Lakeside shop facing turquoise Lake Pukaki serving fresh glacier-fed King Salmon sashimi.", mapQuery: "Mt Cook Alpine Salmon Lake Pukaki New Zealand", expUrl: "https://trip.tpk.lu/7JR6Agwo" },
                  { nameEn: "Botswana Butchery", regionZh: "皇后鎮湖畔 · 牛排海鮮", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Queenstown Pacing/banner.jpg"), descZh: "瓦卡蒂普湖畔百年木造別墅，必點中奧塔哥羊排、熟成草飼肋眼與南島生蠔。", descEn: "Historic lakeside cottage serving Central Otago lamb, aged ribeye, and South Island oysters.", mapQuery: "Botswana Butchery Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Queenstown%20TSS%20Earnslaw%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "The Mussel Inn", regionZh: "黃金灣 · 淡菜精釀", regionEn: "Golden Bay", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Bestie Cafe.jpg"), descZh: "黃金灣傳奇木造酒館，現蒸綠唇貽貝配自釀麥盧卡啤酒，感受最道地小鎮夜色。", descEn: "Legendary timber microbrewery famous for steamed Greenshell mussels and Manuka beer.", mapQuery: "The Mussel Inn Onekaka New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Nelson%20Abel%20Tasman%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" }
                ]
              };
            }
            // 3. Fiordland / Milford / Ferry / Catlins / Coast articles -> 3 Fiord & Coastal Cards
            if (/milford|fiord|te anau|catlins|ferry|cook strait|峽灣|蒂阿瑙|卡特林斯|渡輪/.test(blob)) {
              return {
                cols: 3,
                eyebrow: "FIORDLAND & COASTAL EXPERIENCES",
                titleZh: "南境峽灣與跨海公路 3 大核心體驗",
                titleEn: "3 Essential Fiordland & Coastal Experiences",
                introZh: "精選米佛峽灣遊船、蒂阿瑙螢火蟲洞與跨海渡輪，直接跳轉對應行程與地圖。",
                introEn: "Book Milford Sound cruises, Te Anau Glowworm Caves, and Cook Strait crossings directly.",
                items: [
                  { nameEn: "Milford Sound Nature Cruise", regionZh: "米佛峽灣 · 遊船", regionEn: "Milford Sound", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Milford Road/banner.jpg"), descZh: "深入冰川切割的陡峭岩壁與飛瀑之間，近距離欣賞野生海豹與峽灣雨林奇景。", descEn: "Sail beneath sheer granite cliffs and waterfalls with close-up views of wild fur seals.", mapQuery: "Milford Sound Cruise Terminal New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "Te Anau Glowworm Caves", regionZh: "蒂阿瑙 · 螢火蟲洞", regionEn: "Te Anau", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Milford Road (SH94)/RealNZ | Te Anau Glowworm Caves.jpg"), descZh: "搭船橫越蒂阿瑙湖進入石灰岩洞穴，在無光地下水道仰望滿天藍光螢火蟲。", descEn: "Cruise across Lake Te Anau into limestone caverns illuminated by thousands of glowworms.", mapQuery: "RealNZ Te Anau Glowworm Caves New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Te%20Anau%20Glowworm%20Caves%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                  { nameEn: "Cook Strait Scenic Ferry", regionZh: "威靈頓・皮克頓 · 跨島渡輪", regionEn: "Cook Strait", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Crossing Cook Strait by/banner.jpg"), descZh: "航程約 3.5 小時橫越庫克海峽並駛入馬爾堡峽灣，自駕與露營車跨島首選。", descEn: "3.5-hour sea crossing linking Wellington and Picton through the scenic Marlborough Sounds.", mapQuery: "Interislander Ferry Terminal Wellington New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Cook%20Strait%20Ferry%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" }
                ]
              };
            }
            // 4. Default South Island / Queenstown / Campervan / Self-Drive / Remote Work -> 3 Signature NZ Experience Cards
            return {
              cols: 3,
              eyebrow: "SIGNATURE NEW ZEALAND EXPERIENCES",
              titleZh: "紐西蘭 3 大經典體驗與順路行程推薦",
              titleEn: "3 Signature New Zealand Experiences to Pair With This Route",
              introZh: "精選與本文路線最契合的三大代表體驗，附地圖定位與專屬行程入口。",
              introEn: "Three signature New Zealand experiences matching this route with Google Maps pins and tour links.",
              items: [
                { nameEn: "Skyline Queenstown Gondola & Luge", regionZh: "皇后鎮 · 高空纜車", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Queenstown Pacing/banner.jpg"), descZh: "登上鮑勃峰俯瞰瓦卡蒂普湖與卓越山脈，適合獨旅、情侶看夕陽與親子玩滑板車。", descEn: "Ascend Bob's Peak for sweeping Lake Wakatipu panoramas, sunset views, and family Luge runs.", mapQuery: "Skyline Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                { nameEn: "Milford Sound Scenic Cruise", regionZh: "峽灣國家公園 · 遊船", regionEn: "Fiordland", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Milford Road/banner.jpg"), descZh: "南島最具震撼力的峽灣航行，雨天更能一次收穫數十道自山壁傾瀉的臨時瀑布。", descEn: "The South Island's iconic fiord voyage—even more dramatic in rain when cliff waterfalls multiply.", mapQuery: "Milford Sound New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" },
                { nameEn: "Lake Tekapo Dark-Sky Stargazing", regionZh: "蒂卡波湖 · 暗空觀星", regionEn: "Lake Tekapo", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/banner.jpg"), descZh: "走進國際暗空保護區核心，跟隨天文導覽員用專業望遠鏡探索南半球銀河與星雲。", descEn: "Explore southern constellations through observatory telescopes in the Aoraki Mackenzie Dark Sky Reserve.", mapQuery: "Lake Tekapo Dark Sky Project New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Lake%20Tekapo%20Stargazing%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_card" }
              ]
            };
          };
          const sc = buildSmartShowcase();
          return sc && Array.isArray(sc.items) && sc.items.length
            ? `<section class="max-w-7xl mx-auto px-6 sm:px-8 py-14 border-t border-[#141514]/15">
                <div class="text-center mb-10">
                  <h2 class="font-serif-editorial text-2xl sm:text-3xl font-normal tracking-[0.18em] uppercase text-[#141514]">
                    RECOMMENDED EXPERIENCES
                  </h2>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 ${sc.cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-6">
                  ${sc.items
                    .map(
                      (item, idx) => `
                      <article class="flex flex-col bg-[#FFFFFF] border border-[#E2E5E3] rounded-none group">
                        <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                          <img src="${item.img}" alt="${item.nameEn} — ${item.regionEn}, New Zealand" class="w-full h-full object-cover object-center rounded-none group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" decoding="async" />
                        </div>
                        <div class="p-4 flex-1 flex flex-col">
                          <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F4C5C] mb-1">0${idx + 1} · ${isZh ? item.regionZh : item.regionEn}</p>
                          <h3 class="font-serif-editorial text-base font-semibold text-[#141514] leading-snug mb-1.5">${item.nameEn}</h3>
                          <p class="text-xs text-[#5E6260] leading-relaxed flex-1">${isZh ? item.descZh : item.descEn}</p>
                          <div class="mt-4 pt-3 border-t border-[#E2E5E3]/80 flex items-center justify-between gap-3">
                            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141514] hover:text-[#0F4C5C] underline underline-offset-4 whitespace-nowrap inline-flex items-center shrink-0 transition-colors">MAP</a>
                            ${
                              item.expUrl
                                ? (() => {
                                    const finalExpUrl = /trip\.com\/things-to-do\/list/i.test(item.expUrl)
                                      ? (typeof window.buildGygSearchUrl === "function"
                                          ? window.buildGygSearchUrl(item.nameEn)
                                          : `https://www.getyourguide.com/s/?q=${encodeURIComponent(item.nameEn + " New Zealand")}&partner_id=0P5GPUI&utm_medium=online_publisher`)
                                      : item.expUrl;
                                    return `<a href="${finalExpUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F4C5C] hover:text-[#141514] underline underline-offset-4 whitespace-nowrap inline-flex items-center shrink-0 transition-colors">${isZh ? "探索行程" : "TOURS"}</a>`;
                                  })()
                                : ""
                            }
                          </div>
                        </div>
                      </article>`
                    )
                    .join("")}
                </div>
              </section>`
            : "";
        })()}

        <div class="max-w-4xl mx-auto px-6 sm:px-8 pb-16 space-y-14">

          ${
            art.perspective === "airport"
              ? (() => {
                  const lCfg = window.BLOG_LOUNGE_CONFIG || {};
                  const loungeHref = isZh
                    ? (lCfg.loungeUrlZh && lCfg.loungeUrlZh.trim()) || lCfg.fallbackZh || "https://trip.tpk.lu/V5hcHgPF"
                    : (lCfg.loungeUrlEn && lCfg.loungeUrlEn.trim()) || lCfg.fallbackEn || "https://trip.tpk.lu/V5hcHgPF";
                  return `
                  <section class="bg-[#F5F6F5] border border-[#E2E4E3] p-6 sm:p-8 rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div class="space-y-1.5 max-w-xl">
                      <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5E6260]">AIRPORT LOUNGES &amp; TRANSIT REST</p>
                      <h3 class="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#141514]">
                        ${isZh ? "長途轉機淋浴與機場貴賓室入口" : "Long-Haul Transit Showers & Airport Lounges"}
                      </h3>
                      <p class="text-xs text-[#5E6260] leading-relaxed">
                        ${isZh ? "跨夜飛抵紐西蘭或經新加坡、香港中轉時，預約機場貴賓室沖澡、補充熱食與小睡能顯著降低時差疲勞。" : "Booking lounge access for hot showers, quiet rest, and light meals during Singapore, Hong Kong, or Auckland transits eases long-haul fatigue."}
                      </p>
                    </div>
                    <a href="${loungeHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-5 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">
                      ${isZh ? "Trip.com 貴賓室" : "Trip.com Lounges"}
                    </a>
                  </section>`;
                })()
              : ""
          }

          ${
            art.slug === "flights-compare"
              ? (() => {
                  const isAsia = activeFlightTab === "asia";
                  const tripAsiaUrl = window.resolveFlightPartnerUrl ? window.resolveFlightPartnerUrl("trip", "asia", currentLang) : (window.resolveHotelTripUrl ? window.resolveHotelTripUrl(h) : "https://trip.tpk.lu/bOWMb12T");
                  const tripWestUrl = window.resolveFlightPartnerUrl ? window.resolveFlightPartnerUrl("trip", "western", currentLang) : (window.resolveHotelTripUrl ? window.resolveHotelTripUrl(h) : "https://trip.tpk.lu/bOWMb12T");
                  const expediaUrl = window.resolveFlightPartnerUrl ? window.resolveFlightPartnerUrl("expedia", "western", currentLang) : "https://expedia.tpk.lu/wUUxd1BI";
                  return `
                  <section class="pt-12 border-t border-[#141514]/20">
                    <div class="text-center mb-10">
                      <h2 class="bilingual-section-heading text-[#141514]">
                        <span class="heading-en !text-2xl sm:!text-3xl">FLIGHT ROUTES &amp; HUB PLANNING</span>
                        <span class="heading-zh">跨洲航線與中轉規劃</span>
                      </h2>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                      <div class="lg:col-span-5">
                        <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85" alt="New Zealand alpine cloudscape and flight approach" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                        </div>
                      </div>
                      <div class="lg:col-span-7 space-y-6">
                        <div class="flex items-center gap-8 border-b border-[#E2E4E3] pb-3">
                          <button type="button" data-flight-tab="asia" class="pb-1 text-xs tracking-wider whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] transition-colors ${isAsia ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"}">
                            ${isZh ? "亞洲出發" : "ASIA DEPARTURES"}
                          </button>
                          <button type="button" data-flight-tab="western" class="pb-1 text-xs tracking-wider whitespace-nowrap shrink-0 cursor-pointer border-b-[1.5px] transition-colors ${!isAsia ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"}">
                            ${isZh ? "歐美出發" : "EUROPE & NORTH AMERICA"}
                          </button>
                        </div>

                        <dl class="space-y-4 text-xs sm:text-sm leading-relaxed">
                          <div>
                            <dt class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141514] mb-1">${isZh ? "常見起飛樞紐" : "Departure Hubs"}</dt>
                            <dd class="text-[#5E6260]">${
                              isAsia
                                ? isZh ? "台北（TPE）、香港（HKG）、新加坡（SIN）、東京（NRT/HND）、上海（PVG）" : "Taipei (TPE), Hong Kong (HKG), Singapore (SIN), Tokyo (NRT/HND), Shanghai (PVG)"
                                : isZh ? "洛杉磯（LAX）、舊金山（SFO）、溫哥華（YVR）、休士頓（IAH）及歐洲經新加坡／北美中轉" : "LAX, SFO, YVR, IAH direct, or Europe connecting via Singapore, Hong Kong, or North America"
                            }</dd>
                          </div>
                          <div>
                            <dt class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141514] mb-1">${isZh ? "主要抵達與轉機" : "Gateways & Transfers"}</dt>
                            <dd class="text-[#5E6260]">${
                              isAsia
                                ? isZh ? "以奧克蘭（AKL）為主，轉國內線須先領行李清關重掛，建議預留 3 小時緩衝。" : "Primarily Auckland (AKL); allow 3 hours for biosecurity clearance and domestic baggage re-check."
                                : isZh ? "北美西岸直飛奧克蘭（AKL）；歐洲出發多經亞洲或北美樞紐銜接奧克蘭與基督城（CHC）。" : "Direct West Coast routes into AKL; European routes connect into AKL or Christchurch (CHC)."
                            }</dd>
                          </div>
                          <div>
                            <dt class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141514] mb-1">${isZh ? "落地首日節奏" : "Arrival-Day Pace"}</dt>
                            <dd class="text-[#5E6260]">${
                              isAsia
                                ? isZh ? "直飛約 10.5 至 11.5 小時，首日建議安排市區輕步行與超市補給。" : "10.5–11.5h direct flights; keep day one light with town walks and grocery stops."
                                : isZh ? "跨時區飛行 13 至 24 小時，首日務必留在城鎮休息調時差，隔日再展開公路自駕。" : "13–24h long-haul flights; rest in town on arrival day before starting highway drives."
                            }</dd>
                          </div>
                        </dl>

                        <div class="pt-2 flex items-center gap-3">
                          ${
                            isAsia
                              ? `<a href="${tripAsiaUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-5 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Trip.com</a>`
                              : `<a href="${expediaUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-5 py-2 rounded-none bg-[#141514] hover:bg-[#2B2D2B] text-white text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Expedia</a>
                                 <a href="${tripWestUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-5 py-2 rounded-none bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors">Trip.com</a>`
                          }
                        </div>
                      </div>
                    </div>
                  </section>`;
                })()
              : ""
          }

          <section class="pt-8 border-t border-[#E2E4E3]">
            <h2 class="bilingual-section-heading text-[#141514] mb-6">
              <span class="heading-en !text-2xl sm:!text-3xl">FREQUENT QUESTIONS</span>
              <span class="heading-zh">行前常見問答</span>
            </h2>
            <div class="border-b border-[#E2E4E3]">
              ${faqsHtml}
            </div>
          </section>

          <!-- FIXED MODULE 1: 3 RESTAURANTS & CAFÉS (Photo + Map Confirm Modal) -->
          <section class="pt-10 border-t border-[#141514]/20">
            <h2 class="bilingual-section-heading text-[#141514] mb-8">
              <span class="heading-en !text-2xl sm:!text-3xl">DINING &amp; COFFEE NOTES</span>
              <span class="heading-zh">延伸閱讀：餐廳與咖啡 3 家</span>
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              ${diningHtml}
            </div>
          </section>

          <!-- FIXED MODULE 2: 3 SELECTED HOTELS (Distinct Glacier Cool Gray Panel + Minimalist Pure Text Links) -->
          <section class="bg-[#F5F6F5] border border-[#E2E4E3] p-8 sm:p-10 rounded-none">
            <h2 class="bilingual-section-heading text-[#141514] mb-8">
              <span class="heading-en !text-2xl sm:!text-3xl">SELECTED STAYS</span>
              <span class="heading-zh">延伸閱讀：精選飯店 3 家</span>
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              ${staysHtml}
            </div>
          </section>

          <div class="pt-6 text-center">
            <a href="./journal.html" class="editorial-link text-xs font-medium tracking-wider text-[#141514]">
              ${isZh ? "返回全部紐西蘭旅誌" : "Back to Field Journal"}
            </a>
          </div>
        </div>

        <!-- FIXED MODULE 3: FULL-BLEED eSIM BANNER + 4 PORTALS -->
        <section class="relative w-full min-h-[300px] flex items-center justify-center overflow-hidden bg-[#141514] rounded-none">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"
            alt="New Zealand alpine highway mobile connectivity"
            class="absolute inset-0 w-full h-full object-cover object-center rounded-none"
            loading="lazy" decoding="async"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-[#141514]/75 via-[#141514]/65 to-[#141514]/80"></div>
          <div class="relative z-10 max-w-4xl mx-auto px-6 py-12 text-center text-white space-y-5">
            <h2 class="bilingual-hero-heading text-white">
              <span class="heading-en !text-2xl sm:!text-4xl">MOBILE CONNECTIVITY &amp; eSIM</span>
              <span class="heading-zh">紐西蘭行動網路與 eSIM</span>
            </h2>
            <div class="mt-6 pt-5 border-t border-white/25 max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
              ${esimBtnsHtml}
            </div>
          </div>
        </section>

        <!-- RELATED JOURNAL: 3 SAME-CATEGORY STORIES -->
        ${(() => {
          const allArts = window.BLOG_40_ARTICLES || [];
          const sameCat = allArts.filter((x) => x.slug !== art.slug && x.cat === art.cat);
          const others = allArts.filter((x) => x.slug !== art.slug && x.cat !== art.cat);
          const related = [...sameCat, ...others].slice(0, 3);
          if (!related.length) return "";
          return `
            <section class="max-w-7xl mx-auto px-6 sm:px-8 py-16">
              <div class="text-center mb-10">
                <h2 class="font-serif-editorial text-2xl sm:text-3xl font-normal tracking-[0.18em] uppercase text-[#141514]">
                  RELATED JOURNAL
                </h2>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
                ${related
                  .map(
                    (r) => `
                    <a href="./article.html?slug=${encodeURIComponent(r.slug)}" class="group flex flex-col bg-[#FFFFFF] border border-[#E2E5E3] rounded-none">
                      <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                        <img src="${r.img}" alt="${isZh ? r.titleZh : r.titleEn}" class="w-full h-full object-cover object-center rounded-none group-hover:scale-[1.03] transition-transform duration-700" loading="lazy" decoding="async" />
                      </div>
                      <div class="p-5 flex-1 flex flex-col">
                        <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F4C5C] mb-1.5">${r.date || ""}</p>
                        <h3 class="font-serif-editorial text-base font-semibold text-[#141514] group-hover:text-[#0F4C5C] leading-snug mb-2 transition-colors">${isZh ? r.titleZh : r.titleEn}</h3>
                        <p class="text-xs text-[#5E6260] leading-relaxed line-clamp-2">${isZh ? r.summaryZh : r.summaryEn}</p>
                      </div>
                    </a>`
                  )
                  .join("")}
              </div>
            </section>`;
        })()}
      </article>`;

    // Update OpenGraph (og:title, og:description, og:image, og:url) & Canonical URL for SEO/GEO
    const setMeta = (attr, key, val) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", val);
    };
    const absImg = /^https?:\/\//i.test(art.img)
      ? art.img
      : `https://himydream.github.io/NewZealand/${String(art.img || "").replace(/^\.?\//, "")}`;
    const canonicalHref = `https://himydream.github.io/NewZealand/article.html?slug=${encodeURIComponent(art.slug)}`;
    setMeta("name", "description", geoFact);
    setMeta("property", "og:title", `${title} | NEXT STOP: NEW ZEALAND`);
    setMeta("property", "og:description", geoFact);
    setMeta("property", "og:image", absImg);
    setMeta("property", "og:url", canonicalHref);
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement("link");
      canon.setAttribute("rel", "canonical");
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", canonicalHref);

    // Bind Flight Tab switcher
    mount.querySelectorAll("button[data-flight-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFlightTab = btn.getAttribute("data-flight-tab");
        renderArticlePage();
      });
    });

    // Bind Map confirmation triggers
    mount.querySelectorAll("button[data-blog-map-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openMapConfirm(btn.getAttribute("data-blog-map-url"), btn.getAttribute("data-blog-map-name"));
      });
    });

    // Output BlogPosting + BreadcrumbList + FAQPage JSON-LD
    let ld = document.getElementById("nsnz-article-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-article-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          headline: title,
          description: geoFact,
          datePublished: art.date,
          inLanguage: isZh ? "zh-Hant" : "en",
          image: photos.map((p) => p.url),
          publisher: {
            "@type": "Organization",
            name: "NEXT STOP: NEW ZEALAND"
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "blog", item: `${window.location.origin}/journal.html` },
            { "@type": "ListItem", position: 2, name: catLabel },
            { "@type": "ListItem", position: 3, name: title }
          ]
        },
        {
          "@type": "FAQPage",
          mainEntity: (art.faqs || []).map((f) => ({
            "@type": "Question",
            name: isZh ? f.qZh : f.qEn,
            acceptedAnswer: {
              "@type": "Answer",
              text: isZh ? f.aZh : f.aEn
            }
          }))
        }
      ]
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderDirectory();
    renderArticlePage();
    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderDirectory();
      renderArticlePage();
    });
  });
})();
