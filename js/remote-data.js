/**
 * NEXT STOP: NEW ZEALAND — Remote Stay & Slow Living Data
 * 模組化收錄 4 大遠端旅居專題（簽證與久住工作、長期住宿與租房、適合旅居的咖啡店、工作聚會與身心靈課程），支援繁中 | EN 雙語切換。
 */

window.REMOTE_TABS = [
  { id: "all", zh: "全部專題", en: "All Chapters" },
  { id: "visa", zh: "簽證與久住工作", en: "Visa & Long-Stay Rules" },
  { id: "housing", zh: "長期住宿與租房推薦", en: "Long-Stay & Rentals" },
  { id: "cafes", zh: "適合旅居的咖啡店", en: "Work-Friendly Cafes" },
  { id: "wellbeing", zh: "工作聚會與身心靈課程", en: "Meetups & Wellbeing" }
];

window.REMOTE_CHAPTERS = [
  {
    id: "visa",
    num: "01",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/VISA%20%26%20LONG-STAY%20RULES.jpg",
    eyebrowZh: "CHAPTER 01 / VISA & LONG-STAY RULES",
    eyebrowEn: "CHAPTER 01 / VISA & LONG-STAY RULES",
    titleZh: "簽證與久住工作",
    titleEn: "Visa & Long-Stay Rules",
    leadZh: "紐西蘭於 2025 年起放寬訪客簽證與 NZeTA 持有人為海外雇主進行遠端工作，但在停留天數、在地雇主限制與稅務認定上仍有明確紅線，出發前務必先釐清身分界線。",
    leadEn: "New Zealand updated visitor visa and NZeTA settings to allow remote work for overseas employers, while maintaining clear boundaries around local employment, duration, and tax residency.",
    sideNotes: [
      {
        labelZh: "訪客簽證與 NZeTA 遠端邊界",
        labelEn: "Visitor Visa & NZeTA Boundaries",
        textZh: "僅限為紐西蘭境外雇主或海外客戶遠端履約；嚴格禁止替紐西蘭在地企業工作、向當地人提供現場服務，亦不得以勞務換取免費住宿或餐食。",
        textEn: "Permitted only for overseas employers or clients outside New Zealand. Working for local NZ businesses, providing in-person services, or exchanging labour for accommodation is strictly prohibited."
      },
      {
        labelZh: "打工度假與工作簽證取捨",
        labelEn: "Working Holiday vs. Work Visas",
        textZh: "若計畫同時在當地咖啡館、酒莊或企業接案任職，須申請打工度假簽證（WHV）或認證雇主工作簽證（AEWV），不可持訪客身分跨越邊界。",
        textEn: "If you plan to take local café, vineyard, or NZ company roles, apply for a Working Holiday Visa (WHV) or Accredited Employer Work Visa (AEWV) rather than entering as a visitor."
      },
      {
        labelZh: "官方公告與稅務天數提醒",
        labelEn: "Official Updates & Tax Residency",
        textZh: "在任何 12 個月內停留超過 90 天或達 183 天可能觸發紐西蘭稅務居民認定（IRD）。行前請務必查閱 Immigration New Zealand 與 IRD 最新條文。",
        textEn: "Staying beyond 90 days or reaching 183 days in any 12-month period can trigger NZ tax obligations. Always verify current rules on Immigration New Zealand and IRD."
      }
    ],
    cards: [
      {
        tagZh: "短期旅居（3 個月內）",
        tagEn: "Short Remote Stay (Up to 90 Days)",
        titleZh: "NZeTA 免簽遠端工作實況",
        titleEn: "NZeTA Remote Work Reality",
        descZh: "適合台灣、香港、歐美等免簽護照持有人，單次入境最多停留 3 個月。入境時如實說明為觀光兼顧海外遠端職務，並備妥回程機票與財力證明。",
        descEn: "Suited to visa-waiver passport holders staying up to 3 months. Be transparent at the border about combining travel with overseas remote work, and carry onward tickets."
      },
      {
        tagZh: "中期長住（3 至 9 個月）",
        tagEn: "Extended Stay (3 to 9 Months)",
        titleZh: "訪客簽證（Visitor Visa）延展規劃",
        titleEn: "Visitor Visa Extended Planning",
        descZh: "若希望跨季節長住南島或北島，可於出發前申請一般訪客簽證（最長可達 9 個月），並留意停留超過 90 天後的海外所得申報諮詢。",
        descEn: "For multi-season stays, apply for a general Visitor Visa (up to 9 months) before departure and review cross-border tax advice if remaining past 90 days."
      },
      {
        tagZh: "實務核對",
        tagEn: "Practical Verification",
        titleZh: "醫療保險與跨國連線備案",
        titleEn: "Health Insurance & Connectivity",
        descZh: "訪客身分不納入紐西蘭公費醫療（除 ACC 意外傷害外），長住務必投保涵蓋門診與住院的國際旅平險，並確認公司 VPN 與時區會議安排。",
        descEn: "Visitors are not covered by public healthcare outside ACC accident cover. Secure comprehensive medical insurance and confirm company VPN and time-zone overlap."
      }
    ]
  },
  {
    id: "housing",
    num: "02",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1800&q=85",
    eyebrowZh: "CHAPTER 02 / LONG-STAY & RENTALS",
    eyebrowEn: "CHAPTER 02 / LONG-STAY & RENTALS",
    titleZh: "長期住宿與租房推薦",
    titleEn: "Long-Stay & Rentals",
    leadZh: "紐西蘭住宅市場以週租計價為主，1 至 6 個月的中期旅居需在「附家具分租」、「服務式公寓」與「淡季月租」之間做出取捨，並特別留意冬季保暖與光纖網路品質。",
    leadEn: "New Zealand rentals are priced weekly. For 1-to-6-month stays, balance furnished flatshares, serviced apartments, and shoulder-season monthly lets while checking fibre speed and winter warmth.",
    sideNotes: [
      {
        labelZh: "主流找房管道方向",
        labelEn: "Primary Housing Channels",
        textZh: "中短期附家具房源可透過 Trade Me Property（Flatmates Wanted 分類）、Airbnb 月租方案、服務式公寓（如 Quest）或 Kiwi House Sitters 照看屋主寵物換宿。",
        textEn: "Browse Trade Me Property (Flatmates Wanted), monthly Airbnb stays, Quest serviced apartments, or Kiwi House Sitters for longer furnished stays."
      },
      {
        labelZh: "看房必查三項硬體",
        labelEn: "Three Hardware Checks",
        textZh: "務必確認屋內是否已拉設 UFB 光纖網路（Fibre）、客廳與臥室有無冷暖變頻空調（Heat Pump）或除濕機，以及雙層玻璃（Double Glazing）隔寒效果。",
        textEn: "Confirm UFB Fibre broadband availability, a working heat pump or dehumidifier, and double glazing — especially for autumn and winter stays."
      },
      {
        labelZh: "帳單與押金明細",
        labelEn: "Bills & Bond Clarity",
        textZh: "簽約或入住前確認每週租金是否內含電費、水費與網路（Expenses Included），紐西蘭冬季電費差異大，獨立電表與押金退還條件應白紙黑字載明。",
        textEn: "Clarify whether weekly rent includes power, water, and fibre. Winter heating costs vary significantly, so confirm utility splits and bond return terms in writing."
      }
    ],
    cards: [
      {
        tagZh: "奧克蘭 Auckland",
        tagEn: "Auckland",
        titleZh: "商業機能完整、跨國航班最便",
        titleEn: "Full City Amenities & Flight Hub",
        descZh: "適合需要頻繁飛往亞洲或澳洲的遠端工作者。Ponsonby、Devonport 與 Takapuna 生活感佳，海灣步道與咖啡館密集，但租金為全國偏高區間。",
        descEn: "Ideal for frequent flyers. Ponsonby, Devonport, and Takapuna offer strong neighbourhood rhythm and coastal walks, though weekly rents sit at the upper tier."
      },
      {
        tagZh: "威靈頓 Wellington",
        tagEn: "Wellington",
        titleZh: "步行友善、獨立咖啡與創意氛圍",
        titleEn: "Walkable & Creative Capital",
        descZh: "無須租車即可靠雙腳走遍市中心、海港與山坡住宅。咖啡文化與科技業聚落成熟，惟海風強勁，選房時務必挑選有良好日照與暖氣的朝北物件。",
        descEn: "Easily navigated on foot with dense specialty coffee and tech circles. Wind is brisk, so prioritize north-facing sunlit rooms with reliable heating."
      },
      {
        tagZh: "基督城 Christchurch",
        tagEn: "Christchurch",
        titleZh: "南島門戶、新建築多且性價比高",
        titleEn: "South Island Base with Modern Stock",
        descZh: "震後重建帶來大量雙層玻璃新屋與寬敞單車道，租金相對平實。平日專注工作，週末兩小時內即可抵達班克斯半島或南阿爾卑斯山麓。",
        descEn: "Post-rebuild housing brings warmer double-glazed homes and flat cycleways at sensible rents, with Banks Peninsula and alpine foothills within easy weekend reach."
      },
      {
        tagZh: "皇后鎮／瓦納卡 Queenstown & Wānaka",
        tagEn: "Queenstown & Wānaka",
        titleZh: "湖山戶外生活、須提早避開旺季",
        titleEn: "Alpine Lifestyle — Book Off-Peak",
        descZh: "瓦納卡節奏比皇后鎮沉靜許多，適合熱愛晨跑、滑雪與湖畔寫作的旅居者。房源競爭激烈，建議於春秋淡季（4–5 月、10–11 月）提前三個月鎖定。",
        descEn: "Wānaka moves at a calmer pace than Queenstown and suits outdoor-focused writers and engineers. Housing is tight, so secure shoulder-season leases months ahead."
      }
    ]
  },
  {
    id: "cafes",
    num: "03",
    img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=85",
    eyebrowZh: "CHAPTER 03 / WORK-FRIENDLY CAFES",
    eyebrowEn: "CHAPTER 03 / WORK-FRIENDLY CAFES",
    titleZh: "適合旅居的咖啡店",
    titleEn: "Work-Friendly Cafes",
    leadZh: "紐西蘭咖啡館多半下午 3 點即打烊，且重視翻桌與鄰里交流。掌握「離峰時段入座」、「自備行動熱點」與「點餐禮儀」，才能自在融入在地咖啡日常。",
    leadEn: "Most New Zealand cafés close by 3 PM and focus on lively neighbourhood dining. Arriving off-peak, carrying mobile data backup, and respecting table flow make café work seamless.",
    sideNotes: [
      {
        labelZh: "營業時間與離峰節奏",
        labelEn: "Hours & Off-Peak Windows",
        textZh: "多數店家於清晨 7:00 開門、下午 2:30 至 3:00 打烊。建議避開 12:00–13:30 午餐尖峰，選擇上午 9:30–11:30 或午後 13:30 後使用筆電。",
        textEn: "Cafés open around 7:00 AM and close by 2:30–3:00 PM. Avoid the 12:00–1:30 PM lunch rush; aim for 9:30–11:30 AM or after 1:30 PM for laptop sessions."
      },
      {
        labelZh: "網路、插座與通話禮儀",
        labelEn: "Wi-Fi, Power & Call Etiquette",
        textZh: "許多精品烘焙坊不提供插座或限時 Wi-Fi，建議筆電充飽電並搭配本地 4G/5G SIM 卡熱點；視訊會議請移至共享辦公空間或住處進行。",
        textEn: "Specialty roasteries often lack power outlets or limit Wi-Fi. Arrive charged with a local mobile hotspot, and keep video calls for coworking spaces or home."
      },
      {
        labelZh: "午後續戰空間替代",
        labelEn: "Afternoon Alternatives",
        textZh: "下午 3 點過後，各城市市立圖書館（如基督城 Tūranga、奧克蘭中央圖書館）提供免費高速光纖、充足插座與安靜閱讀長桌，是旅居者的秘密基地。",
        textEn: "After 3 PM, public libraries such as Tūranga in Christchurch or Auckland Central Library offer free fast Wi-Fi, abundant power, and calm architectural work tables."
      }
    ],
    cards: [
      {
        tagZh: "奧克蘭・Parnell / CBD",
        tagEn: "Auckland · Parnell / CBD",
        titleZh: "Red Rabbit Coffee Co. & 烘豆空間",
        titleEn: "Red Rabbit Coffee Co.",
        descZh: "挑高工業風空間與自然採光充足，長桌座位友善，適合上午處理深度文字與郵件，午後可步行至鄰近海港散步。",
        descEn: "High-ceilinged roastery with generous natural light and communal tables, well suited to focused morning writing sessions.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Red+Rabbit+Coffee+Co+Auckland"
      },
      {
        tagZh: "威靈頓・Te Aro",
        tagEn: "Wellington · Te Aro",
        titleZh: "Flight Coffee Hangar & 共享長桌",
        titleEn: "Flight Coffee Hangar",
        descZh: "威靈頓指標性烘焙品牌據點，平日上午九點半後氛圍沉穩，咖啡品質穩定，鄰近多間共享辦公空間方便銜接會議。",
        descEn: "Flagship Wellington roastery with a calm mid-morning weekday rhythm and easy walking access to nearby coworking hubs.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Flight+Coffee+Hangar+Wellington"
      },
      {
        tagZh: "基督城・市中心",
        tagEn: "Christchurch · Central",
        titleZh: "C1 Espresso & Tūranga 圖書館",
        titleEn: "C1 Espresso & Tūranga Library",
        descZh: "老郵局改建的寬敞咖啡館鄰近大教堂廣場，早午餐後可直接步行兩分鐘進入 Tūranga 圖書館高樓層窗邊長桌工作至傍晚。",
        descEn: "Spacious former post-office café minutes from Tūranga Central Library, making an effortless morning-to-evening work pairing.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Turanga+Christchurch+Central+Library"
      },
      {
        tagZh: "瓦納卡・湖畔",
        tagEn: "Wānaka · Lakeside",
        titleZh: "Federal Diner & Pembroke 社區日常",
        titleEn: "Federal Diner & Local Bakeries",
        descZh: "離峰時段適合閱讀與整理筆記，若需穩定視訊會議建議搭配鎮上的 The Cellar Door 或共享空間單日通行證。",
        descEn: "Great for off-peak reading and planning; pair with a local coworking day pass when you need uninterrupted video calls.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Federal+Diner+Wanaka"
      }
    ]
  },
  {
    id: "wellbeing",
    num: "04",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/C1%20Espresso%20%26%20Tu%CC%84ranga%20Library.jpg",
    eyebrowZh: "CHAPTER 04 / MEETUPS & WELLBEING",
    eyebrowEn: "CHAPTER 04 / MEETUPS & WELLBEING",
    titleZh: "工作聚會與身心靈課程",
    titleEn: "Meetups & Wellbeing",
    leadZh: "紐西蘭獨有的時區優勢（比亞洲快 4 至 5 小時）讓旅居者能在清晨完成運動與伸展，午後再銜接跨國工作；透過共享空間與在地身心課程，更容易建立穩定的生活社群。",
    leadEn: "New Zealand's time zone lets remote workers enjoy morning movement before overseas meetings begin. Coworking hubs and wellbeing studios anchor a balanced daily rhythm.",
    sideNotes: [
      {
        labelZh: "共享辦公與社群活動",
        labelEn: "Coworking & Community",
        textZh: "奧克蘭 GridAKL、威靈頓 BizDojo、基督城 Saltworks 與皇后鎮 Mountain Club 皆提供彈性單日／月租通行證，並定期舉辦週五交流與主題講座。",
        textEn: "GridAKL (Auckland), BizDojo (Wellington), Saltworks (Christchurch), and Mountain Club (Queenstown) offer flexible passes and weekly community socials."
      },
      {
        labelZh: "瑜伽、呼吸與桑拿恢復",
        labelEn: "Yoga, Breathwork & Sauna",
        textZh: "各大城鎮與瓦納卡、拉格蘭（Raglan）等衝浪小鎮皆有高水準瑜伽館、熱桑拿與冷泉呼吸課程，單堂體驗約 NZD 25–35，多數支援線上預約。",
        textEn: "Cities and coastal towns like Raglan and Wānaka host studio yoga, breathwork, and sauna/cold-plunge sessions (typically NZD 25–35 drop-in)."
      },
      {
        labelZh: "免費戶外社群節奏",
        labelEn: "Free Outdoor Rituals",
        textZh: "每週六上午 8:00 全紐西蘭超過 40 個公園同步舉行免費 5 公里 Parkrun 晨跑，以及各海灣的週末晨泳團，是認識當地朋友最自然的方式。",
        textEn: "Free 5 km Parkrun events take place every Saturday at 8:00 AM across 40+ NZ parks alongside local ocean-swim groups — an effortless way to meet locals."
      }
    ],
    cards: [
      {
        tagZh: "共享空間聚落",
        tagEn: "Coworking Hubs",
        titleZh: "跨國遠端工作者的專屬電話亭與社交",
        titleEn: "Phone Booths & Friday Socials",
        descZh: "當住處網路不穩或需要高專注度簡報時，共享空間提供隔音電話亭、雙螢幕租借與在地創業者交流圈，降低獨自旅居的孤立感。",
        descEn: "Soundproof call booths, reliable fibre, and local founder communities keep remote weeks productive and socially grounded."
      },
      {
        tagZh: "身心靈與靜心",
        tagEn: "Mindfulness & Yoga",
        titleZh: "拉格蘭、瓦納卡與城市瑜伽教室",
        titleEn: "Coastal & Alpine Yoga Studios",
        descZh: "從陰瑜伽、阿斯坦加到聲音療癒（Sound Bath）與森林靜心工作坊，許多課程安排於傍晚 5:30 下班後，正好為一天畫下平靜句點。",
        descEn: "From yin yoga and breathwork to evening sound baths, classes at 5:30 PM create a restorative boundary between screen time and rest."
      },
      {
        tagZh: "冷熱交替與健行",
        tagEn: "Contrast Therapy & Trails",
        titleZh: "海灣桑拿、地熱泡湯與下班後山徑",
        titleEn: "Harbour Saunas & After-Work Trails",
        descZh: "夏季日落晚至晚間九點，下班後仍有充裕時間走一趟鄰近山丘步道，或在羅托魯瓦、漢默溫泉與湖畔木造桑拿釋放肩頸壓力。",
        descEn: "Long summer evenings allow after-work ridge walks, geothermal soaks, or lakeside wood-fired saunas to reset body and mind."
      }
    ]
  }
];

/* =========================================================================
   INSTANT ESIM & CONNECTIVITY (eSIM 隨開即用行動網路專區)
   - esimUrlZh / esimUrlEn : 預留繁中與英文外部合作連結欄位（可直接替換為
     Airalo / Saily / Klook 等 Travelpayouts 追蹤網址並附加 subid）
   ========================================================================= */
window.REMOTE_ESIM = {
  titleEn: "INSTANT ESIM & CONNECTIVITY",
  titleZh: "落地即用行動網路與遠端工作備援",
  leadZh:
    "對需要隨時回覆工作訊息、切換咖啡館或跨城鎮移動的遠端旅居者而言，eSIM 能省去機場排隊換卡的不便，同時保留原門號接收銀行與雙重驗證簡訊，並依停留天數與流量彈性調整方案。",
  leadEn:
    "For remote travellers moving between cafés and towns, an eSIM eliminates airport SIM queues, keeps your home number active for banking 2FA codes, and scales flexibly by trip length and data needs.",
  advantages: [
    {
      zh: "落地免排隊取卡，降落開啟數據即可連線",
      en: "Skip airport SIM counters — connect as soon as you land"
    },
    {
      zh: "保留原實體 SIM 卡接收銀行與工作雙重驗證簡訊",
      en: "Keep your primary SIM active for banking and 2FA SMS"
    },
    {
      zh: "作為移動途中與咖啡店不穩 Wi-Fi 的即時熱點備援",
      en: "Instant hotspot backup for transit days and café Wi-Fi"
    },
    {
      zh: "依 7 天、30 天或長住流量需求線上彈性加購",
      en: "Flexible top-ups tailored to 7-day, 30-day, or extended stays"
    }
  ],
  notes: [
    {
      titleZh: "啟用與裝置確認",
      titleEn: "Activation & Device Check",
      descZh: "出發前請先確認手機型號支援 eSIM 且無電信鎖（Unlocked），建議於出境前在穩定 Wi-Fi 環境完成安裝，抵達紐西蘭後開啟行動數據與漫遊即可立即連線。",
      descEn: "Confirm your handset is eSIM-compatible and carrier-unlocked before departure. Install the profile over stable Wi-Fi beforehand, then toggle data roaming on upon arrival."
    },
    {
      titleZh: "山區與偏遠路段",
      titleEn: "Alpine Passes & Remote Coasts",
      descZh: "南島高山隘口、米爾福德峽灣與卡特林斯等偏遠海岸仍有訊號起伏，建議行前下載離線地圖，並於城鎮住處搭配定點光纖寬頻使用。",
      descEn: "Signal fluctuates across South Island alpine passes, Milford Sound, and remote bays. Keep offline maps downloaded and rely on fixed fibre at your base."
    },
    {
      titleZh: "高流量工作建議",
      titleEn: "High-Bandwidth Work Sessions",
      descZh: "大型素材上傳、雲端備份與長時間視訊會議建議於住處光纖或共享辦公空間進行，將 eSIM 作為外出移動、即時通訊與緊急開會的備援主力。",
      descEn: "Reserve heavy file uploads and multi-hour video calls for home fibre or coworking hubs, using eSIM as your dependable mobile and backup connection."
    }
  ],
  ctaZh: "查看紐西蘭 eSIM 流量方案",
  ctaEn: "Explore New Zealand eSIM Plans",
  esimUrlZh: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117",
  esimUrlEn: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117"
};
