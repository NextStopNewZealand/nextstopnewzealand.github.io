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
      titleEn: "BRAND & COMMERCIAL COLLABORATIONS",
      titleZh: "商業與品牌合作",
      leadZh: "以真實現場感與中英雙語深度紀錄，為重視質感的旅遊、旅宿、戶外裝備、交通與生活風格品牌打造長期可閱讀的專題內容。",
      leadEn: "Editorial field storytelling in Traditional Chinese and English for hospitality, outdoor gear, mobility, and lifestyle brands that value substance over noise.",
      bulletsZh: [
        "品牌專題企劃與實地體驗紀錄（飯店、露營車、航空、戶外服飾與攝影裝備）",
        "繁體中文與英文雙語原創長文、高解析實景影像與結構化搜尋呈現",
        "結合站內主題路線、自駕筆記與在地角落專欄之自然整合露出"
      ],
      bulletsEn: [
        "On-location brand features for stays, campervans, aviation, outdoor apparel, and camera gear",
        "Original bilingual long-form essays, high-resolution field photography, and structured discovery",
        "Natural integration across thematic routes, self-drive field notes, and regional showcases"
      ],
      subjectZh: "【商業與品牌合作邀約】NEXT STOP: NEW ZEALAND",
      subjectEn: "[Brand Collaboration Inquiry] NEXT STOP: NEW ZEALAND"
    },
    {
      id: "storytelling",
      no: "02",
      tagZh: "旅遊分享與內容共創",
      tagEn: "Storytelling & Co-Creation",
      titleEn: "TRAVEL STORYTELLING & CO-CREATION",
      titleZh: "旅遊分享與內容共創",
      leadZh: "與旅遊局、區域觀光單位、藝文空間、講座主辦方及獨立媒體合作，透過主題路線策展與現場分享，傳遞紐西蘭四季與小鎮的真實節奏。",
      leadEn: "Co-creating regional route curations, seasonal features, and live talks with tourism boards, cultural spaces, and independent publications.",
      bulletsZh: [
        "紐西蘭南北島主題路線策展、在地人物與小鎮餐桌深度觀察",
        "線下旅遊分享會、品牌沙龍講座、對談與影音專題共創",
        "跨平台圖文紀錄與雙語讀者社群交流企劃"
      ],
      bulletsEn: [
        "North and South Island thematic route curations, local profiles, and regional dining notes",
        "Live travel talks, brand salons, panel conversations, and co-produced editorial series",
        "Cross-channel visual storytelling tailored for bilingual independent travellers"
      ],
      subjectZh: "【旅遊分享與內容共創邀約】NEXT STOP: NEW ZEALAND",
      subjectEn: "[Travel Storytelling & Co-Creation] NEXT STOP: NEW ZEALAND"
    },
    {
      id: "filming",
      no: "03",
      tagZh: "紐西蘭拍攝與遊學贊助",
      tagEn: "Filming & Study Sponsorship",
      titleEn: "NEW ZEALAND FILMING & STUDY SPONSORSHIP",
      titleZh: "紐西蘭拍攝與遊學贊助",
      leadZh: "開放企業、教育機構或品牌贊助團隊赴紐西蘭進行實地影像拍攝、公路自然紀錄，或中長期遊學、語言進修與親子旅居體驗紀錄。",
      leadEn: "Structured sponsorships supporting on-location New Zealand filming, highway and nature documentaries, or study-abroad and family remote-stay chronicles.",
      bulletsZh: [
        "赴紐西蘭實地公路、雪山、冰川、峽灣與星空影像拍攝專案贊助",
        "紐西蘭語言學校、短期遊學、親子共學與中長期旅居真實生活紀錄",
        "完整授權實景素材、品牌冠名專題與多篇系列連載呈現"
      ],
      bulletsEn: [
        "Sponsored New Zealand field production across alpine passes, glaciers, fiords, and dark skies",
        "Authentic documentation of language schools, short-term study programs, and family stays",
        "Licensed field visual assets, titled editorial series, and multi-part bilingual dispatches"
      ],
      subjectZh: "【紐西蘭拍攝／遊學贊助洽談】NEXT STOP: NEW ZEALAND",
      subjectEn: "[New Zealand Filming / Study Sponsorship] NEXT STOP: NEW ZEALAND"
    },
    {
      id: "bespoke",
      no: "04",
      tagZh: "客製化商業模式",
      tagEn: "Bespoke Models",
      titleEn: "BESPOKE PARTNERSHIP MODELS",
      titleZh: "客製化商業模式",
      leadZh: "除既有專題與贊助架構外，亦歡迎跨界聯名、年度內容顧問、私有包團路線策劃與其他具長期價值的多元商業合作提案。",
      leadEn: "Open to cross-industry editions, annual editorial advisory, private route curation, and flexible commercial structures built around shared quality standards.",
      bulletsZh: [
        "年度品牌內容顧問、雙語網站視覺與敘事企劃合作",
        "企業獎勵旅遊或小眾質感路線之行程策展與實況手冊製作",
        "跨界選物聯名、出版合作與其他客製化專案洽談"
      ],
      bulletsEn: [
        "Annual bilingual editorial advisory, visual direction, and narrative consulting",
        "Curated field handbooks and route design for boutique group or retreat travel",
        "Cross-brand editions, print or digital publications, and custom commercial ventures"
      ],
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

    root.innerHTML = `
      <!-- HERO -->
      <section class="max-w-5xl mx-auto px-6 sm:px-8 pt-6 pb-14 text-center">
        <p class="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0F4C5C] mb-4">
          NEXT STOP: NEW ZEALAND · EDITORIAL DESK
        </p>
        <h1 class="text-center space-y-3">
          <span class="block font-serif-editorial text-3xl sm:text-5xl font-normal tracking-[0.14em] uppercase text-[#141514] leading-tight">
            COLLABORATIONS &amp; PARTNERSHIPS
          </span>
          <span class="block text-base sm:text-xl font-normal tracking-[0.16em] text-[#5E6260]">
            邀約合作與多元商業模式
          </span>
        </h1>
        <p class="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-[#5E6260] leading-relaxed">
          ${
            isZh
              ? "「下一站，紐西蘭」以深度實地紀錄、雙語雜誌排版與真實旅人視角為核心。歡迎品牌、觀光單位、教育機構與跨界團隊來信洽談長期且具質感的合作專案。"
              : "Next Stop: New Zealand is built on field-tested storytelling, minimalist bilingual design, and authentic travel reporting. We welcome brands, regional boards, schools, and creative teams to collaborate."
          }
        </p>

        <!-- FILTER BAR -->
        <div class="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          ${filters
            .map((f) => {
              const active = f.id === activeFilter;
              return `<button type="button" data-collab-filter="${f.id}" class="px-4 py-2 text-xs tracking-wider rounded-none border transition-colors whitespace-nowrap inline-flex items-center shrink-0 cursor-pointer ${
                active
                  ? "bg-[#141514] text-white border-[#141514]"
                  : "bg-[#FFFFFF] text-[#141514] border-[#E2E5E3] hover:border-[#141514]"
              }">${isZh ? f.labelZh : f.labelEn}</button>`;
            })
            .join("")}
        </div>
      </section>

      <!-- 4 COLLABORATION PILLARS -->
      <section class="max-w-6xl mx-auto px-6 sm:px-8 pb-20">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          ${visiblePillars
            .map((p) => {
              const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(isZh ? p.subjectZh : p.subjectEn)}`;
              return `
                <article id="pillar-${p.id}" class="flex flex-col bg-[#F5F6F5] border border-[#E2E5E3] p-7 sm:p-9 rounded-none">
                  <div class="flex items-center justify-between gap-4 border-b border-[#141514]/15 pb-4 mb-6">
                    <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F4C5C]">${p.no} · ${isZh ? p.tagZh : p.tagEn}</span>
                  </div>
                  <h2 class="text-center space-y-1.5 mb-5">
                    <span class="block font-serif-editorial text-xl sm:text-2xl font-normal tracking-[0.1em] uppercase text-[#141514] leading-snug">${p.titleEn}</span>
                    <span class="block text-sm sm:text-base font-medium tracking-[0.1em] text-[#5E6260]">${p.titleZh}</span>
                  </h2>
                  <p class="text-sm text-[#2B2F2D] leading-relaxed mb-5">${isZh ? p.leadZh : p.leadEn}</p>
                  <ul class="space-y-2.5 text-xs sm:text-sm text-[#5E6260] leading-relaxed flex-1 mb-7">
                    ${(isZh ? p.bulletsZh : p.bulletsEn)
                      .map((b) => `<li class="pl-3 border-l-2 border-[#0F4C5C]">${b}</li>`)
                      .join("")}
                  </ul>
                  <div class="pt-4 border-t border-[#141514]/10 flex flex-wrap items-center justify-between gap-3">
                    <a href="${mailHref}" class="px-5 py-2.5 bg-[#141514] hover:bg-[#0F4C5C] text-white text-xs font-medium tracking-wider rounded-none whitespace-nowrap inline-flex items-center shrink-0 transition-colors">
                      ${isZh ? "寄送此類合作提案" : "Inquire About This Model"}
                    </a>
                    <span class="text-[11px] font-mono text-[#5E6260]">${CONTACT_EMAIL}</span>
                  </div>
                </article>`;
            })
            .join("")}
        </div>
      </section>

      <!-- PROCESS -->
      <section class="bg-[#F5F6F5] border-y border-[#E2E5E3] py-20">
        <div class="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 class="text-center space-y-2 mb-12">
            <span class="block font-serif-editorial text-2xl sm:text-4xl font-normal tracking-[0.14em] uppercase text-[#141514]">
              COLLABORATION PROCESS
            </span>
            <span class="block text-sm sm:text-base tracking-[0.14em] text-[#5E6260]">
              合作洽談與執行流程
            </span>
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            ${STEPS.map(
              (s) => `
              <div class="bg-[#FFFFFF] border border-[#E2E5E3] p-6 rounded-none">
                <p class="text-xs font-semibold tracking-[0.22em] text-[#0F4C5C] mb-3">${s.no}</p>
                <h3 class="font-serif-editorial text-lg font-semibold text-[#141514] mb-2">${isZh ? s.titleZh : s.titleEn}</h3>
                <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${isZh ? s.descZh : s.descEn}</p>
              </div>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- CONTACT & QUICK INQUIRY -->
      <section id="contact-desk" class="max-w-4xl mx-auto px-6 sm:px-8 pt-20">
        <h2 class="text-center space-y-2 mb-10">
          <span class="block font-serif-editorial text-2xl sm:text-4xl font-normal tracking-[0.14em] uppercase text-[#141514]">
            START A CONVERSATION
          </span>
          <span class="block text-sm sm:text-base tracking-[0.14em] text-[#5E6260]">
            聯絡洽談與專案來信
          </span>
        </h2>

        <div class="bg-[#FFFFFF] border border-[#141514]/20 p-7 sm:p-10 rounded-none space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label for="collab-type" class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-2">
                ${isZh ? "合作類型" : "Partnership Type"}
              </label>
              <select id="collab-type" class="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F5] border border-[#E2E5E3] text-[#141514] rounded-none focus:outline-none focus:border-[#141514]">
                ${PILLARS.map((p) => `<option value="${isZh ? p.subjectZh : p.subjectEn}">${isZh ? p.tagZh : p.tagEn}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="collab-org" class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-2">
                ${isZh ? "品牌／單位名稱" : "Brand / Organization"}
              </label>
              <input id="collab-org" type="text" placeholder="${isZh ? "例如：紐西蘭旅宿品牌、戶外裝備或教育機構" : "e.g. Boutique Lodge, Outdoor Brand, School"}" class="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F5] border border-[#E2E5E3] text-[#141514] rounded-none focus:outline-none focus:border-[#141514]" />
            </div>
          </div>
          <div>
            <label for="collab-notes" class="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6260] mb-2">
              ${isZh ? "合作簡述與預計時程" : "Project Brief & Timeline"}
            </label>
            <textarea id="collab-notes" rows="4" placeholder="${isZh ? "請簡述合作內容、拍攝／體驗需求、預期時程與聯絡方式。" : "Share your concept, filming or study scope, preferred dates, and contact details."}" class="w-full px-3.5 py-2.5 text-sm bg-[#F5F6F5] border border-[#E2E5E3] text-[#141514] rounded-none focus:outline-none focus:border-[#141514]"></textarea>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div class="flex flex-wrap items-center gap-3">
              <button type="button" id="collab-send-btn" class="px-6 py-3 bg-[#141514] hover:bg-[#0F4C5C] text-white text-xs font-medium tracking-[0.16em] uppercase rounded-none whitespace-nowrap inline-flex items-center shrink-0 cursor-pointer transition-colors">
                ${isZh ? "開啟信件寄送提案" : "Compose Email Proposal"}
              </button>
              <a href="mailto:${CONTACT_EMAIL}" class="px-5 py-3 bg-[#FFFFFF] border border-[#141514] text-[#141514] hover:bg-[#F5F6F5] text-xs font-medium tracking-wider rounded-none whitespace-nowrap inline-flex items-center shrink-0 transition-colors">
                ${isZh ? "直接寄信聯繫我們" : "Email Contact Desk"}
              </a>
            </div>
            <a href="./index.html" class="text-xs font-medium tracking-wider text-[#5E6260] hover:text-[#141514] underline underline-offset-4 whitespace-nowrap inline-flex items-center shrink-0">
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
