/**
 * NEXT STOP: NEW ZEALAND — Dark Editorial Pre-Trip & Visa Manual Data
 * -------------------------------------------------------------------------
 * 1. window.PRETRIP_VISAS       : 三大簽證類別與紐西蘭移民局／稅務局官方入口
 * 2. window.PRETRIP_ESSENTIALS  : 出發前六項關鍵準備與繁中／EN 雙語服務跳轉欄位
 * 3. window.PRETRIP_BIOSECURITY : 海關生物安全、四季穿搭與插座重點
 * 4. window.PRETRIP_CHECKLIST   : 互動式行前與海關核對清單（儲存於 localStorage）
 */

window.PRETRIP_VISAS = [
  {
    num: "01",
    titleZh: "旅遊與短期停留",
    titleEn: "Tourism & Short Stays",
    subZh: "NZeTA 電子旅行授權與 Visitor Visa 訪客簽證",
    subEn: "NZeTA & General Visitor Visa",
    audienceZh: "適用對象：台灣、香港、歐美等免簽國短期旅客，或計畫停留超過 3 個月之觀光旅人。",
    audienceEn: "For visa-waiver travellers visiting up to 3 months, or tourists planning 3-to-9-month stays.",
    summaryZh: "免簽國護照持有人須於出發前線上申辦 NZeTA 並同步繳納國際旅客保育及旅遊稅（IVL，單次停留最長 3 個月）。若計畫跨季節長住超過 3 個月，須事先申請一般訪客簽證（Visitor Visa）並檢附回程機票與財力證明。",
    summaryEn: "Visa-waiver nationals must request an NZeTA and pay the International Visitor Conservation and Tourism Levy (IVL) before boarding (up to 3 months). Stays beyond 3 months require a pre-approved Visitor Visa.",
    links: [
      {
        labelZh: "紐西蘭移民局 NZeTA 官方申請",
        labelEn: "Official NZeTA Portal (Immigration NZ)",
        url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta"
      },
      {
        labelZh: "Visitor Visa 訪客簽證官方說明",
        labelEn: "Visitor Visa Official Information",
        url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/visitor-visa"
      }
    ]
  },
  {
    num: "02",
    titleZh: "數位遊牧與遠端工作",
    titleEn: "Digital Nomads & Remote Work",
    subZh: "Visitor Visa / NZeTA 海外遠端工作規範",
    subEn: "Remote Work on Visitor Conditions",
    audienceZh: "適用對象：受僱於紐西蘭境外企業、或服務海外客戶的遠端工作者與自由接案者。",
    audienceEn: "For overseas employees and freelancers working remotely for non-NZ employers or clients.",
    summaryZh: "持訪客簽證或 NZeTA 期間可為紐西蘭境外雇主或客戶遠端履約，但嚴格禁止受僱於紐西蘭本地企業、向當地人提供現場服務或以勞務換宿。停留超過 90 天或 183 天可能涉及稅務認定，請行前同步核對移民局與稅務局最新條文。",
    summaryEn: "Visitor visa and NZeTA holders may work remotely for overseas employers, but may not work for NZ employers, provide local in-person services, or exchange labour for accommodation. Check tax thresholds if staying past 90 or 183 days.",
    links: [
      {
        labelZh: "移民局遠端工作官方說明",
        labelEn: "Immigration NZ Remote Work Rules",
        url: "https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/working-in-nz/working-remotely-in-new-zealand"
      },
      {
        labelZh: "紐西蘭稅務局（IRD）稅務居民參考",
        labelEn: "Inland Revenue (IRD) Tax Residency",
        url: "https://www.ird.govt.nz/international-tax/individuals/tax-residency-status-for-individuals"
      }
    ]
  },
  {
    num: "03",
    titleZh: "親子陪讀簽證",
    titleEn: "Guardian of a Student Visa",
    subZh: "Guardian of a Student Visitor Visa",
    audienceZh: "適用對象：陪同 17 歲以下或就讀 1 至 13 年級國際學生之父母或法定監護人。",
    audienceEn: "For parents or legal guardians living with and caring for an international student under 18 (or Years 1–13).",
    summaryZh: "監護人須於紐西蘭境內與學生同住並負起日常照顧責任，簽證效期通常比照學生簽證核發。持陪讀簽證期間不得全職工作，如需於孩子上學時段兼職，須另行向移民局申請條件變更（Variation of Conditions）。",
    summaryEn: "Guardians must live with and care for the student in New Zealand, with visa duration typically aligned to the student's visa. Work is restricted unless a specific Variation of Conditions is approved.",
    links: [
      {
        labelZh: "紐西蘭移民局親子陪讀簽證官方頁面",
        labelEn: "Guardian of a Student Visa (Immigration NZ)",
        url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/guardian-of-a-student-visitor-visa"
      }
    ]
  }
];

window.PRETRIP_SPECIAL_VISAS = [
  {
    titleZh: "海外遠端工作（Visitor Visa / NZeTA 補充）",
    titleEn: "Remote Work (Visitor Visa / NZeTA Note)",
    audienceZh: "海外受僱者與跨境接案者",
    audienceEn: "Overseas employees & freelancers",
    noteZh: "僅限為境外雇主遠端工作，不可服務本地企業或換宿；停留逾 90 天請核對稅務天數。",
    noteEn: "For overseas employers only; no local work or labour exchange. Check tax rules past 90 days.",
    url: "https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/working-in-nz/working-remotely-in-new-zealand"
  },
  {
    titleZh: "特定目的工作與短期演出／賽事",
    titleEn: "Specific Purpose & Short-Term Entertainment",
    audienceZh: "企業專案、高階派駐、藝術演出與國際賽事人員",
    audienceEn: "Project specialists, performers & event crews",
    noteZh: "針對有明確期程的商業專案、外派人員、表演藝術或運動賽事團隊核發之短期專屬工作簽證。",
    noteEn: "Short-term work pathway for time-bound corporate projects, seconded staff, performers, or sports events.",
    url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/specific-purpose-work-visa"
  },
  {
    titleZh: "親子監護人陪讀簽證",
    titleEn: "Guardian of a Student Visitor Visa",
    audienceZh: "未成年國際學生之父母或法定監護人",
    audienceEn: "Parents or legal guardians of young students",
    noteZh: "須與學生同住並負責日常照顧，原則上不可全職工作，兼職須另申請條件變更。",
    noteEn: "Must live with and care for the student; work requires an approved Variation of Conditions.",
    url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/guardian-of-a-student-visitor-visa"
  },
  {
    titleZh: "父母退休居留與臨時退休訪客",
    titleEn: "Parent Retirement & Temporary Retirement Visitor",
    audienceZh: "具資產或子女定居紐西蘭之退休族群",
    audienceEn: "Retirees with NZ adult children or qualifying funds",
    noteZh: "依投資門檻、年收入與醫療保險條件，提供 2 年期臨時退休停留或父母投資居留途徑。",
    noteEn: "Offers 2-year temporary retirement stays or parent resident pathways subject to funds and health cover.",
    url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/temporary-retirement-visitor-visa"
  },
  {
    titleZh: "伴侶與受撫養子女簽證",
    titleEn: "Partner & Dependent Child Visas",
    audienceZh: "紐西蘭公民、居民或工簽持有人之伴侶與子女",
    audienceEn: "Partners & dependent children of NZ visa holders",
    noteZh: "須提出真實且穩定之伴侶關係或親子證明，依主申請人身分對應訪客、工作或學生簽證。",
    noteEn: "Requires genuine partnership or dependency proof, matching visitor, work, or study rights to the sponsor.",
    url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/partnership-visitor-visa"
  }
];

window.PRETRIP_ESSENTIALS = [
  {
    num: "01",
    tagZh: "PASSPORT",
    tagEn: "PASSPORT",
    titleZh: "護照效期確認與代辦服務",
    titleEn: "Passport Validity & Renewal",
    descZh: "護照效期須超過預計離境紐西蘭日期至少 3 個月以上，若即將屆期建議提早透過線上代辦完成換發。",
    descEn: "Ensure your passport remains valid at least 3 months beyond your planned departure from New Zealand.",
    ctaZh: "線上護照換發與代辦查詢",
    ctaEn: "Check Passport Renewal Services",
    urlZh: "https://www.klook.com/zh-TW/search/result/?query=%E8%AD%B7%E7%85%A7%E4%BB%A3%E8%BE%A6",
    urlEn: "https://www.boca.gov.tw/mp-2.html"
  },
  {
    num: "02",
    tagZh: "FLIGHTS",
    tagEn: "FLIGHTS",
    titleZh: "國際機票查詢與航線預訂",
    titleEn: "International Flights & Routes",
    descZh: "比較奧克蘭、基督城與皇后鎮不同點進出航線，提早鎖定長程直飛或經新加坡、香港、雪梨轉機的理想票價。",
    descEn: "Compare open-jaw routes into Auckland, Christchurch, or Queenstown across long-haul carriers.",
    ctaZh: "Trip.com 查詢紐西蘭機票",
    ctaEn: "Search New Zealand Flights on Trip.com",
    urlZh: "https://tw.trip.com/flights/?subid=nsnz_pretrip_flights_zh",
    urlEn: "https://www.trip.com/flights/?subid=nsnz_pretrip_flights_en"
  },
  {
    num: "03",
    tagZh: "CONNECTIVITY",
    tagEn: "CONNECTIVITY",
    titleZh: "eSIM 隨開即用行動網路",
    titleEn: "Instant eSIM Mobile Data",
    descZh: "出發前安裝完成、落地開啟漫遊即連，並保留原門號接收驗證簡訊；高山隘口與偏遠海灣仍建議備妥離線地圖。",
    descEn: "Install before boarding for instant arrival data while keeping your home SIM active; pair with offline maps in alpine passes.",
    ctaZh: "查看紐西蘭 eSIM 流量方案",
    ctaEn: "Explore New Zealand eSIM Plans",
    urlZh: "https://www.airalo.com/zh-TW/new-zealand-esim?subid=nsnz_pretrip_esim_zh",
    urlEn: "https://www.airalo.com/new-zealand-esim?subid=nsnz_pretrip_esim_en"
  },
  {
    num: "04",
    tagZh: "INSURANCE",
    tagEn: "INSURANCE",
    titleZh: "海外醫療與旅遊綜合保險",
    titleEn: "Travel & Medical Insurance",
    descZh: "紐西蘭 ACC 僅涵蓋境內意外傷害，不含一般疾病門診、住院與行程延誤；若安排自駕或健行，務必加保完整醫療與租車自負額保障。",
    descEn: "ACC covers accidents only, not illness or delays. Carry comprehensive medical cover plus rental excess protection for self-drive trips.",
    ctaZh: "查詢海外旅遊與醫療保險方案",
    ctaEn: "Compare Travel Medical Insurance",
    urlZh: "https://safetywing.com/nomad-insurance/?subid=nsnz_pretrip_ins_zh",
    urlEn: "https://safetywing.com/nomad-insurance/?subid=nsnz_pretrip_ins_en"
  },
  {
    num: "05",
    tagZh: "ARRIVAL MOBILITY",
    tagEn: "ARRIVAL MOBILITY",
    titleZh: "機場接送與首日租車安排",
    titleEn: "Airport Transfers & Day-One Car Hire",
    descZh: "長程夜航落地後精神較疲憊，建議首日預約機場專車直達市區飯店，待充分休息後再於翌日取車展開公路自駕。",
    descEn: "After an overnight flight, consider a private airport transfer on Day 1 and pick up your rental vehicle fresh the next morning.",
    ctaZh: "預約機場接送與租車方案",
    ctaEn: "Book Airport Transfer & Car Hire",
    urlZh: "https://www.discovercars.com/zh/new-zealand?subid=nsnz_pretrip_car_zh",
    urlEn: "https://www.discovercars.com/new-zealand?subid=nsnz_pretrip_car_en"
  },
  {
    num: "06",
    tagZh: "OFFICIAL ENTRY",
    tagEn: "OFFICIAL ENTRY",
    titleZh: "紐西蘭旅客聲明（NZTD）線上填報",
    titleEn: "New Zealand Traveller Declaration (NZTD)",
    descZh: "入境前 24 小時內免費線上填寫海關與生物安全電子申報表，系統自動與護照綁定，落地通關更順暢。",
    descEn: "Complete the free official customs and biosecurity declaration online within 24 hours before arrival; it links directly to your passport.",
    ctaZh: "前往 NZTD 官方免費填報入口",
    ctaEn: "Open Official NZTD Portal",
    urlZh: "https://www.travellerdeclaration.govt.nz/",
    urlEn: "https://www.travellerdeclaration.govt.nz/"
  }
];

window.PRETRIP_BIOSECURITY = [
  {
    titleZh: "登山鞋、帳篷與戶外裝備清潔",
    titleEn: "Clean Boots, Tents & Outdoor Gear",
    descZh: "所有曾接觸泥土、草籽或淡水的登山鞋底、登山杖與帳篷釘，行前皆須徹底刷洗乾燥；入境時主動勾選申報並配合檢疫查驗。",
    descEn: "Scrub and dry all hiking boots, poles, and tent pegs free of soil or seeds, and declare all outdoor equipment on arrival."
  },
  {
    titleZh: "食品、中藥與常備藥品申報",
    titleEn: "Food & Medication Declaration",
    descZh: "肉類、蛋奶、蜂蜜、生鮮蔬果與未標示成分之乾貨多數禁止攜入；個人處方藥請保留原包裝與英文醫師處方箋並誠實申報（未申報罰款 NZD 400 起）。",
    descEn: "Fresh produce, honey, meat, and undeclared snacks are heavily restricted. Carry prescription medications in original packaging with an English doctor's note."
  },
  {
    titleZh: "四季洋蔥式穿搭與強紫外線",
    titleEn: "Four-Season Layering & High UV",
    descZh: "紐西蘭常出現一日四季與山區陣風，建議採「美麗諾羊毛底層＋中層保暖＋防風防水外殼」穿搭，並隨身備妥高係數防曬與太陽眼鏡。",
    descEn: "Pack merino base layers, a warm mid-layer, and a windproof rain shell year-round, paired with high-SPF sunscreen and sunglasses."
  },
  {
    titleZh: "230V 八字插座與無現金支付",
    titleEn: "230V Type-I Plug & Cashless Pay",
    descZh: "全境採用 230V / 50Hz 三腳八字型插座（Type I）。信用卡與 Apple Pay / Google Pay 普及率極高，僅須攜帶少量紐幣現金備用。",
    descEn: "New Zealand uses 230V Type-I angled plugs. Contactless cards and mobile wallets work nearly everywhere; minimal cash is needed."
  }
];

window.PRETRIP_CHECKLIST = [
  {
    id: "chk-passport",
    zh: "確認護照效期超過離境日至少 3 個月，並備妥電子備份",
    en: "Confirm passport validity (3+ months past departure) and save digital copies"
  },
  {
    id: "chk-visa",
    zh: "完成 NZeTA（含 IVL）或對應訪客／陪讀簽證核准通知存檔",
    en: "Save approved NZeTA (with IVL) or Visitor / Guardian Visa confirmation"
  },
  {
    id: "chk-nztd",
    zh: "出發前 24 小時內完成紐西蘭旅客聲明（NZTD）免費線上填報",
    en: "Submit the free New Zealand Traveller Declaration (NZTD) within 24h of arrival"
  },
  {
    id: "chk-boots",
    zh: "徹底刷洗登山鞋底與戶外裝備，確保無泥土與植物種子殘留",
    en: "Scrub hiking boots and outdoor gear completely clean of soil and seeds"
  },
  {
    id: "chk-meds",
    zh: "整理常備藥品原包裝與英文處方箋，確認所有食品皆主動申報",
    en: "Pack prescription meds in original boxes with English notes and declare all food"
  },
  {
    id: "chk-esim-plug",
    zh: "行前完成 eSIM 安裝、下載離線地圖，並備妥八字轉接頭與防風雨衣",
    en: "Install eSIM, download offline maps, and pack Type-I adapters and rain shell"
  }
];
