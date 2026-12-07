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

    const s1 = (art.sections && art.sections[0]) || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const s2 = (art.sections && art.sections[1]) || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const s3 = (art.sections && art.sections[2]) || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };
    const s4 = (art.sections && art.sections[3]) || { headingZh: "", headingEn: "", bodyZh: "", bodyEn: "" };

    // Auto-enrich unlinked high-intent keywords across all 47 articles (max 1 per keyword per article, never nesting inside existing <a>)
    const PL = window.NSNZ_PARTNER_LINKS || {
      booking: "https://booking.tpk.lu/lxERA9sG",
      trip: "https://trip.tpk.lu/5lJiJcRC",
      expedia: "https://expedia.tpk.lu/wUUxd1BI",
      getyourguide: "https://getyourguide.tpk.lu/6HupJNot",
      airalo: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117",
      saily: "https://www.klook.com/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%ADesim&search_scope=main_search",
      yesim: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117"
    };
    const linkCls = "underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0";
    const zhRules = [
      { key: "airalo", re: /Airalo/, url: PL.airalo },
      { key: "saily", re: /Saily/, url: PL.saily },
      { key: "yesim", re: /Yesim/, url: PL.yesim },
      { key: "esim", re: /eSIM/, url: PL.airalo },
      { key: "glacier", re: /(塔斯曼冰川|法蘭茲約瑟夫冰川|福斯冰川|直升機冰川|冰川健行|冰川直升機)/, url: PL.getyourguide },
      { key: "thrill", re: /(高空彈跳|高空鞦韆|高空跳傘|噴射快艇)/, url: PL.getyourguide },
      { key: "fjord", re: /(米佛峽灣|神奇峽灣)/, url: PL.getyourguide },
      { key: "attractions", re: /(螢火蟲洞|哈比屯|天空纜車|觀星體驗|暗空觀星|賞鯨|海豚巡航)/, url: PL.getyourguide },
      { key: "onsen", re: /(私人溫泉|峽谷私人溫泉|湖畔湯屋|溫泉)/, url: PL.getyourguide },
      { key: "campervan", re: /(綠標露營車|露營車)/, url: PL.expedia },
      { key: "car", re: /(自駕租車|租車|包車)/, url: PL.expedia },
      { key: "flights", re: /(聯程機票|機場貴賓室|機票)/, url: PL.trip }
    ];
    const enRules = [
      { key: "airalo", re: /\bAiralo\b/, url: PL.airalo },
      { key: "saily", re: /\bSaily\b/, url: PL.saily },
      { key: "yesim", re: /\bYesim\b/, url: PL.yesim },
      { key: "esim", re: /\beSIM\b/, url: PL.airalo },
      { key: "glacier", re: /\b(Tasman Glacier|Franz Josef Glacier|Fox Glacier|glacier heli-hike|glacier flight)\b/i, url: PL.getyourguide },
      { key: "thrill", re: /\b(bungy|skydive|jet boat)\b/i, url: PL.getyourguide },
      { key: "fjord", re: /\b(Milford Sound|Doubtful Sound)\b/i, url: PL.getyourguide },
      { key: "attractions", re: /\b(Hobbiton|Skyline Gondola|stargazing|whale watching)\b/i, url: PL.getyourguide },
      { key: "onsen", re: /\b(hot pools|Onsen Hot Pools)\b/i, url: PL.getyourguide },
      { key: "campervan", re: /\b(campervan|sleepervan)\b/i, url: PL.expedia },
      { key: "car", re: /\b(rental car|car hire)\b/i, url: PL.expedia },
      { key: "flights", re: /\b(airport lounge|domestic flights)\b/i, url: PL.trip }
    ];
    const linkedKeys = new Set();
    const enrichBody = (raw) => {
      if (!raw) return "";
      const rules = isZh ? zhRules : enRules;
      const parts = String(raw).split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/gi);
      return parts
        .map((chunk) => {
          if (!chunk || chunk.startsWith("<")) return chunk;
          let out = chunk;
          for (const r of rules) {
            if (linkedKeys.has(r.key)) continue;
            if (r.re.test(out)) {
              linkedKeys.add(r.key);
              out = out.replace(
                r.re,
                (m) => `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="${linkCls}">${m}</a>`
              );
            }
          }
          return out;
        })
        .join("");
    };

    const editorialBodyHtml = `
      <!-- PHOTO 1: LEAD SPREAD + SECTION 1 (Left-Aligned Editorial Column) -->
      <div class="max-w-6xl mx-auto px-6 sm:px-8 mb-16">
        <figure class="w-full">
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
            <img src="${photos[0].url}" alt="${isZh ? photos[0].altZh : photos[0].altEn}" fetchpriority="high" decoding="async" class="w-full h-full object-cover object-center rounded-none" />
            ${window.NSNZ_SAVED ? window.NSNZ_SAVED.buttonHtml({ id: `blog-${art.slug}`, titleZh: art.titleZh, titleEn: art.titleEn, categoryZh: catLabel, categoryEn: getCatLabel(art.cat, false), pageUrl: `./article.html?slug=${encodeURIComponent(art.slug)}` }) : ""}
          </div>
          <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">
            ${isZh ? photos[0].captionZh : photos[0].captionEn}${
              photos[0].creditUrl
                ? ` · <a href="${photos[0].creditUrl}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0">${isZh ? "查看原始出處" : "Source"}</a>`
                : ""
            }
          </figcaption>
        </figure>
      </div>

      <div class="max-w-5xl mx-auto px-6 sm:px-8 py-8 lg:py-12 space-y-20 lg:space-y-28">
        <!-- GEO FACT + SECTION 1 (Left Main Column) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div class="lg:col-span-8 space-y-8">
            <div class="bg-[#F5F6F5] border-l-2 border-[#141514] px-6 py-5 rounded-none">
              <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E6260] mb-2">${isZh ? "核心現場事實摘要" : "KEY FIELD SUMMARY"}</p>
              <p class="text-sm sm:text-base text-[#141514] leading-relaxed font-medium">${geoFact}</p>
            </div>
            <section class="space-y-3">
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514]">${isZh ? s1.headingZh : s1.headingEn}</h2>
              <p class="text-sm sm:text-base text-[#141514]/85 leading-loose">${enrichBody(isZh ? s1.bodyZh : s1.bodyEn)}</p>
            </section>
          </div>
        </div>

        <!-- PHOTO 2 + SECTION 2 (Asymmetric: Left Large Photo / Right Offset Text) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <figure class="lg:col-span-7">
            <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
              <img src="${photos[1].url}" alt="${isZh ? photos[1].altZh : photos[1].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
            </div>
            <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[1].captionZh : photos[1].captionEn}</figcaption>
          </figure>
          <section class="lg:col-span-5 lg:pt-16 space-y-4">
            <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? s2.headingZh : s2.headingEn}</h2>
            <p class="text-sm sm:text-base text-[#141514]/85 leading-loose">${enrichBody(isZh ? s2.bodyZh : s2.bodyEn)}</p>
          </section>
        </div>

        <!-- PHOTO 3 + PULL QUOTE + SECTION 3 (Wide Editorial Photo + Narrow Essay) -->
        <div class="space-y-12">
          <figure class="w-full">
            <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
              <img src="${photos[2].url}" alt="${isZh ? photos[2].altZh : photos[2].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
            </div>
            <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[2].captionZh : photos[2].captionEn}</figcaption>
          </figure>
          <div class="max-w-2xl mx-auto space-y-6">
            <blockquote class="font-serif-editorial italic text-xl sm:text-2xl text-[#141514] leading-relaxed border-y border-[#E2E4E3] py-6 text-center">
              “${isZh ? art.summaryZh : art.summaryEn}”
            </blockquote>
            <section class="space-y-3">
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514]">${isZh ? s3.headingZh : s3.headingEn}</h2>
              <p class="text-sm sm:text-base text-[#141514]/85 leading-loose">${enrichBody(isZh ? s3.bodyZh : s3.bodyEn)}</p>
            </section>
          </div>
        </div>

        <!-- SECTION 4 + PHOTO 4 (Reversed Asymmetric: Left Raised Text / Right Large Photo) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <section class="lg:col-span-5 lg:order-1 space-y-4">
            <h2 class="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#141514] leading-snug">${isZh ? s4.headingZh : s4.headingEn}</h2>
            <p class="text-sm sm:text-base text-[#141514]/85 leading-loose">${enrichBody(isZh ? s4.bodyZh : s4.bodyEn)}</p>
          </section>
          <figure class="lg:col-span-7 lg:order-2">
            <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
              <img src="${photos[3].url}" alt="${isZh ? photos[3].altZh : photos[3].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
            </div>
            <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[3].captionZh : photos[3].captionEn}</figcaption>
          </figure>
        </div>

        <!-- PHOTO 5: CLOSING HORIZON SPREAD -->
        <figure class="w-full">
          <div class="aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
            <img src="${photos[4].url}" alt="${isZh ? photos[4].altZh : photos[4].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
          </div>
          <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[4].captionZh : photos[4].captionEn}</figcaption>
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
                     <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[5].captionZh : photos[5].captionEn}</figcaption>
                   </figure>
                   <figure class="lg:col-span-5">
                     <div class="aspect-[4/5] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                       <img src="${photos[6].url}" alt="${isZh ? photos[6].altZh : photos[6].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                     </div>
                     <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[6].captionZh : photos[6].captionEn}</figcaption>
                   </figure>
                 </div>
                 <!-- 8: Full-Width Panoramic Cinema Spread -->
                 <figure class="w-full">
                   <div class="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                     <img src="${photos[7].url}" alt="${isZh ? photos[7].altZh : photos[7].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                   </div>
                   <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? photos[7].captionZh : photos[7].captionEn}</figcaption>
                 </figure>
                 <!-- 9: Centered Gallery Print Finale -->
                 <figure class="max-w-4xl mx-auto">
                   <div class="aspect-[16/10] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                     <img src="${photos[8].url}" alt="${isZh ? photos[8].altZh : photos[8].altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                   </div>
                   <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260] text-center">${isZh ? photos[8].captionZh : photos[8].captionEn}</figcaption>
                 </figure>
                 ${
                   photos.length > 9
                     ? `<!-- 10+: Closing 3-Column Magazine Gallery Strip -->
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                          ${photos
                            .slice(9)
                            .map(
                              (p) => `
                                <figure>
                                  <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                                    <img src="${p.url}" alt="${isZh ? p.altZh : p.altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                                  </div>
                                  <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? p.captionZh : p.captionEn}</figcaption>
                                </figure>`
                            )
                            .join("")}
                        </div>`
                     : ""
                 }
               </div>`
            : photos.length > 5
            ? `<!-- EXTRA EDITORIAL PHOTOS (6+) -->
               <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                 ${photos
                   .slice(5)
                   .map(
                     (p) => `
                       <figure>
                         <div class="aspect-[4/3] w-full overflow-hidden bg-[#F5F6F5] rounded-none">
                           <img src="${p.url}" alt="${isZh ? p.altZh : p.altEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" decoding="async" />
                         </div>
                         <figcaption class="mt-3 text-[11px] tracking-[0.1em] text-[#5E6260]">${isZh ? p.captionZh : p.captionEn}</figcaption>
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
        const tripHref = window.resolveAffiliateUrl
          ? window.resolveAffiliateUrl("trip_hotel", st.tripUrl, `${st.nameEn} ${st.regionEn}`)
          : "https://trip.tpk.lu/5lJiJcRC";
        const bookingHref = window.resolveAffiliateUrl
          ? window.resolveAffiliateUrl("booking", st.bookingUrl, `${st.nameEn} ${st.regionEn}`)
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
        { name: "Trip.com eSIM", fallbackUrl: "https://trip.tpk.lu/5lJiJcRC" },
        { name: "Klook eSIM", fallbackUrl: "https://trip.tpk.lu/5lJiJcRC" },
        { name: "Airalo", fallbackUrl: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117" },
        { name: "Saily", fallbackUrl: "https://www.klook.com/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%ADesim&search_scope=main_search" }
      ];

    const esimBtnsHtml = esimPortals
      .slice(0, 4)
      .map((p, idx) => {
        const href = window.resolveNzEsimUrl ? window.resolveNzEsimUrl(p) : p.fallbackUrl;
        const btnClass =
          idx === 0
            ? "inline-flex items-center px-5 py-2.5 rounded-none bg-white hover:bg-[#F5F6F5] text-[#141514] text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors"
            : "inline-flex items-center px-5 py-2.5 rounded-none border border-white/80 text-white hover:bg-white hover:text-[#141514] text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors";
        return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${btnClass}">${p.name}</a>`;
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

        <div class="max-w-4xl mx-auto px-6 sm:px-8 pb-16 space-y-14">

          ${
            art.perspective === "airport"
              ? (() => {
                  const lCfg = window.BLOG_LOUNGE_CONFIG || {};
                  const loungeHref = isZh
                    ? (lCfg.loungeUrlZh && lCfg.loungeUrlZh.trim()) || lCfg.fallbackZh || "https://trip.tpk.lu/5lJiJcRC"
                    : (lCfg.loungeUrlEn && lCfg.loungeUrlEn.trim()) || lCfg.fallbackEn || "https://trip.tpk.lu/5lJiJcRC";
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
                  const tripAsiaUrl = window.resolveFlightPartnerUrl ? window.resolveFlightPartnerUrl("trip", "asia", currentLang) : "https://trip.tpk.lu/5lJiJcRC";
                  const tripWestUrl = window.resolveFlightPartnerUrl ? window.resolveFlightPartnerUrl("trip", "western", currentLang) : "https://trip.tpk.lu/5lJiJcRC";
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
            <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
              ${esimBtnsHtml}
            </div>
          </div>
        </section>
      </article>`;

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
