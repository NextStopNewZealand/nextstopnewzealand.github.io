/**
 * NEXT STOP: NEW ZEALAND — Collaborations & Partnerships Page
 * Bilingual (zh-Hant | en), zero rounded corners, zero arrows, zero forbidden words.
 */
(function () {
  "use strict";

  const CONTACT_EMAIL = "himydream.studio0220@gmail.com";
  let activeFilter = "all";

  const PILLARS = [
    {
      id: "brand",
      no: "01",
      tagZh: "商業與品牌合作",
      tagEn: "Brand & Commercial",
      titleEn: "BRAND & COMMERCIAL",
      titleZh: "商業與品牌合作",
      leadZh: "旅宿、露營車、航空與戶外品牌之雙語實地專題企劃。",
      leadEn: "Bilingual editorial features for stays, campervans, aviation & outdoor brands.",
      subjectZh: "【商業與品牌合作邀約】NEXT STOP: NEW ZEALAND",
      subjectEn: "[Brand Collaboration Inquiry] NEXT STOP: NEW ZEALAND"
    },
    {
      id: "storytelling",
      no: "02",
      tagZh: "旅遊分享與內容共創",
      tagEn: "Storytelling & Co-Creation",
      titleEn: "STORYTELLING & CO-CREATION",
      titleZh: "旅遊分享與內容共創",
      leadZh: "觀光單位、藝文空間與獨立媒體之主題路線策展與講座分享。",
      leadEn: "Route curations, live travel talks & co-produced stories with tourism boards.",
      subjectZh: "【旅遊分享與內容共創邀約】NEXT STOP: NEW ZEALAND",
      subjectEn: "[Travel Storytelling & Co-Creation] NEXT STOP: NEW ZEALAND"
    },
    {
      id: "filming",
      no: "03",
      tagZh: "紐西蘭拍攝與遊學贊助",
      tagEn: "Filming & Study Sponsorship",
      titleEn: "FILMING & STUDY SPONSORSHIP",
      titleZh: "紐西蘭拍攝與遊學贊助",
      leadZh: "贊助團隊赴紐西蘭進行冰川公路影像拍攝，或語言遊學與旅居紀錄。",
      leadEn: "Sponsored on-location New Zealand filming, alpine production & study stays.",
      subjectZh: "【紐西蘭拍攝／遊學贊助洽談】NEXT STOP: NEW ZEALAND",
      subjectEn: "[New Zealand Filming / Study Sponsorship] NEXT STOP: NEW ZEALAND"
    },
    {
      id: "bespoke",
      no: "04",
      tagZh: "客製化商業模式",
      tagEn: "Bespoke Partnerships",
      titleEn: "BESPOKE PARTNERSHIPS",
      titleZh: "客製化商業模式",
      leadZh: "年度內容顧問、跨界聯名、出版與彈性商業專案洽談。",
      leadEn: "Annual editorial advisory, cross-brand editions & custom commercial ventures.",
      subjectZh: "【客製化商業合作洽談】NEXT STOP: NEW ZEALAND",
      subjectEn: "[Bespoke Partnership Inquiry] NEXT STOP: NEW ZEALAND"
    }
  ];

  const STEPS = [
    {
      no: "01",
      titleZh: "初步提案與需求寄送",
      titleEn: "Initial Brief",
      descZh: "來信簡述合作方向、預計檔期、目標對象與預算區間，編輯部將於 2 至 3 個工作天內回覆。",
      descEn: "Email your concept, target timeline, audience, and scope; our editorial desk responds within 2–3 business days."
    },
    {
      no: "02",
      titleZh: "企劃對焦與架構確認",
      titleEn: "Editorial Alignment",
      descZh: "共同確認內容角度、雙語呈現形式、實地拍攝或體驗清單與預期交付項目。",
      descEn: "Align on story angle, bilingual format, on-location coverage list, and clear deliverables."
    },
    {
      no: "03",
      titleZh: "實地體驗與深度紀錄",
      titleEn: "Field Execution",
      descZh: "以現場觀察、真實體驗與高規格影像進行採訪、拍攝與撰寫，維持全站一致的品牌質感。",
      descEn: "Conduct on-site visits, photography, and bilingual writing grounded in genuine field observation."
    },
    {
      no: "04",
      titleZh: "雙語發布與長期延伸",
      titleEn: "Publication & Longevity",
      descZh: "於「下一站，紐西蘭」全站正式上線並整合結構化搜尋索引，讓合作內容持續累積長尾能見度。",
      descEn: "Publish across Next Stop: New Zealand with structured search indexing for lasting bilingual reach."
    }
  ];

  function getLang() {
    return (window.NSNZ_GET_LANG && window.NSNZ_GET_LANG()) || localStorage.getItem("nsnz_lang") || "zh";
  }

  function render() {
    const root = document.getElementById("collab-root");
    if (!root) return;
    const isZh = getLang() !== "en";

    const filters = [
      { id: "all", labelZh: "全部合作模式", labelEn: "All Models" },
      ...PILLARS.map((p) => ({ id: p.id, labelZh: p.tagZh, labelEn: p.tagEn }))
    ];

    const visiblePillars = activeFilter === "all" ? PILLARS : PILLARS.filter((p) => p.id === activeFilter);

    const heroBanner = encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/banner.jpg");
    const bottomBanner = encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/banner.jpg");

    root.innerHTML = `
      <!-- LUXURY DARK HERO BANNER + OFFICIAL BRAND LOGO MASTHEAD -->
      <section class="relative w-full min-h-[540px] sm:min-h-[620px] flex items-center justify-center overflow-hidden bg-[#0D0E0D] border-b border-white/10 rounded-none">
        <img
          src="${heroBanner}"
          alt="New Zealand Glacier & Southern Alps — Next Stop: New Zealand Official Brand Collaborations"
          class="absolute inset-0 w-full h-full object-cover object-center opacity-55 scale-[1.01] rounded-none"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-[#0D0E0D]/80 via-[#0D0E0D]/55 to-[#0D0E0D]"></div>

        <div class="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 py-20 text-center">
          <!-- OFFICIAL BRAND LOGO LOCKUP -->
          <div class="inline-flex flex-col items-center justify-center mb-10 pb-8 border-b border-[#D4C4A8]/30">
            <img
              src="./assets/nz-collab-logo.png"
              alt="NEXT STOP: NEW ZEALAND Official Logo"
              class="h-28 sm:h-36 w-auto object-contain rounded-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
            />
            <p class="-mt-5 sm:-mt-7 font-serif-editorial text-sm sm:text-base font-normal tracking-[0.36em] uppercase text-[#F4F1EA] pl-[0.36em]">
              NEXT STOP: NEW ZEALAND
            </p>
          </div>

          <h1 class="text-center">
            <span class="block font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-light tracking-[0.16em] uppercase text-white leading-tight">
              COLLABORATIONS &amp; PARTNERSHIPS
            </span>
          </h1>
        </div>
      </section>

      <!-- 4 COLLABORATION PILLARS (DARK OBSIDIAN GALLERY CARDS) -->
      <section class="max-w-6xl mx-auto px-6 sm:px-8 py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          ${visiblePillars
            .map((p) => {
              return `
                <article id="pillar-${p.id}" class="flex flex-col items-center text-center bg-[#141615] border border-white/10 hover:border-[#D4C4A8]/50 px-8 py-10 sm:px-10 sm:py-12 rounded-none transition-colors">
                  <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4C4A8] mb-5">${p.no}</span>
                  <h2 class="space-y-2 mb-5">
                    <span class="block font-serif-editorial text-xl sm:text-2xl font-normal tracking-[0.14em] uppercase text-[#F4F1EA] leading-snug">${p.titleEn}</span>
                    <span class="block text-sm sm:text-base font-normal tracking-[0.16em] text-[#D4C4A8]">${p.titleZh}</span>
                  </h2>
                  <p class="text-sm text-[#D6DAD7] leading-relaxed">${p.leadZh}</p>
                  <p class="mt-2 text-xs text-[#9FA6A2] leading-relaxed tracking-[0.02em]">${p.leadEn}</p>
                </article>`;
            })
            .join("")}
        </div>
      </section>

      <!-- CONTACT & QUICK INQUIRY (DARK LUXURY DESK) -->
      <section id="contact-desk" class="max-w-4xl mx-auto px-6 sm:px-8 pt-20">
        <h2 class="text-center space-y-2 mb-12">
          <span class="block font-serif-editorial text-2xl sm:text-4xl font-light tracking-[0.16em] uppercase text-[#F4F1EA]">
            CONTACT US
          </span>
          ${isZh ? `<span class="block text-sm sm:text-base tracking-[0.16em] text-[#D4C4A8]">聯繫我們</span>` : ""}
        </h2>

        <div class="bg-[#141615] border border-white/15 p-7 sm:p-10 rounded-none space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label for="collab-type" class="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4C4A8] mb-2">
                ${isZh ? "合作類型" : "Partnership Type"}
              </label>
              <select id="collab-type" class="w-full px-3.5 py-3 text-sm bg-[#0D0E0D] border border-white/15 text-[#F4F1EA] rounded-none focus:outline-none focus:border-[#D4C4A8]">
                ${PILLARS.map((p) => `<option value="${isZh ? p.subjectZh : p.subjectEn}">${isZh ? p.tagZh : p.tagEn}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="collab-org" class="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4C4A8] mb-2">
                ${isZh ? "品牌／單位名稱" : "Brand / Organization"}
              </label>
              <input id="collab-org" type="text" placeholder="${isZh ? "例如：紐西蘭旅宿品牌、戶外裝備或教育機構" : "e.g. Boutique Lodge, Outdoor Brand, School"}" class="w-full px-3.5 py-3 text-sm bg-[#0D0E0D] border border-white/15 text-[#F4F1EA] placeholder-[#707773] rounded-none focus:outline-none focus:border-[#D4C4A8]" />
            </div>
          </div>
          <div>
            <label for="collab-notes" class="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4C4A8] mb-2">
              ${isZh ? "合作簡述與預計時程" : "Project Brief & Timeline"}
            </label>
            <textarea id="collab-notes" rows="4" placeholder="${isZh ? "請簡述合作內容、拍攝／體驗需求、預期時程與聯絡方式。" : "Share your concept, filming or study scope, preferred dates, and contact details."}" class="w-full px-3.5 py-3 text-sm bg-[#0D0E0D] border border-white/15 text-[#F4F1EA] placeholder-[#707773] rounded-none focus:outline-none focus:border-[#D4C4A8]"></textarea>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-4 pt-3">
            <button type="button" id="collab-send-btn" class="px-8 py-3 bg-[#D4C4A8] hover:bg-[#F4F1EA] text-[#0D0E0D] text-xs font-semibold tracking-[0.2em] uppercase rounded-none whitespace-nowrap inline-flex items-center shrink-0 cursor-pointer transition-colors">
              ${isZh ? "發送" : "Send"}
            </button>
            <a href="./index.html" class="text-xs font-medium tracking-wider text-[#9FA6A2] hover:text-[#F4F1EA] underline underline-offset-4 whitespace-nowrap inline-flex items-center shrink-0">
              ${isZh ? "返回首頁" : "Back to Home"}
            </a>
          </div>
        </div>
      </section>
    `;

    root.querySelectorAll("button[data-collab-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-collab-filter") || "all";
        render();
      });
    });

    const sendBtn = document.getElementById("collab-send-btn");
    if (sendBtn) {
      sendBtn.addEventListener("click", () => {
        const subject = (document.getElementById("collab-type") || {}).value || "Collaboration Inquiry";
        const org = ((document.getElementById("collab-org") || {}).value || "").trim();
        const notes = ((document.getElementById("collab-notes") || {}).value || "").trim();
        const body = isZh
          ? `品牌／單位：${org || "（請填寫）"}\n\n合作簡述與時程：\n${notes || "（請填寫合作想法）"}\n`
          : `Brand / Organization: ${org || "(please fill)"}\n\nProject Brief & Timeline:\n${notes || "(please share details)"}\n`;
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    document.addEventListener("nsnz:langchange", render);
  });
})();
