/**
 * NEXT STOP: NEW ZEALAND — Remote Stay & Slow Living Editorial Data
 * -------------------------------------------------------------------------
 * 1. window.REMOTE_TABS     : 4 大主題快速切換按鈕（含全部專題）
 * 2. window.REMOTE_FEATURES : 4 篇深度雜誌專題（含滿版主圖、雙拼實景圖、完整長文敘事、
 *                             專題二內建 5 間長住飯店與 Travelpayouts 雙平台跳轉欄位）
 * 3. window.REMOTE_ESIM     : 獨立「eSIM 隨開即用行動網路」專區（含實景圖與雙語預訂連結）
 */

window.REMOTE_TABS = [
  { id: "all", zh: "全部專題", en: "All Features" },
  { id: "visa", zh: "簽證與久住工作", en: "Visa & Long-Stay Rules" },
  { id: "housing", zh: "長期住宿與租房", en: "Long-Stay & Rentals" },
  { id: "cafes", zh: "旅居咖啡店", en: "Work-Friendly Cafes" },
  { id: "wellbeing", zh: "工作聚會與身心靈", en: "Meetups & Wellbeing" }
];

window.REMOTE_FEATURES = [
  {
    id: "visa",
    num: "01",
    heroImg: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/VISA%20%26%20LONG-STAY%20RULES.jpg",
    diptychImgs: [
      {
        src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=85",
        capZh: "跨時區遠端工作前的行程與文件核對",
        capEn: "Preparing cross-border remote documentation before arrival"
      },
      {
        src: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=85",
        capZh: "合規停留才能安心感受南北島的慢活節奏",
        capEn: "Clear visa compliance allows an unhurried North-to-South rhythm"
      }
    ],
    eyebrowZh: "FEATURE 01 / VISA & LONG-STAY RULES",
    eyebrowEn: "FEATURE 01 / VISA & LONG-STAY RULES",
    titleZh: "簽證與久住工作規範",
    titleEn: "VISA & LONG-STAY RULES",
    essayZh: [
      "紐西蘭自 2025 年起正式更新訪客簽證（Visitor Visa）與電子旅行授權（NZeTA）條文，允許海外旅人在觀光停留期間，為紐西蘭境外的雇主或客戶遠端處理職務。這項政策讓許多亞洲與歐美的遠端工作者，得以將一至三個月的季節慢旅與日常工作自然銜接。",
      "然而，訪客身分的法律紅線依然十分明確：不可替任何紐西蘭本地企業工作、不可向當地居民提供現場服務，也不得以勞務換取免費食宿（例如未持工作簽證的換宿行為）。若計畫一邊在當地咖啡館、酒莊或企業任職，則須依年齡與條件申請打工度假簽證（WHV）或認證雇主工作簽證（AEWV）。"
    ],
    essayEn: [
      "New Zealand updated its Visitor Visa and NZeTA settings to allow travellers to work remotely for overseas employers or clients while exploring Aotearoa — making 1-to-3-month slow stays far more practical.",
      "The legal boundary remains strict: visitors may not work for New Zealand employers, provide local in-person services, or exchange labour for accommodation. Anyone planning local employment must hold a Working Holiday Visa (WHV) or Accredited Employer Work Visa (AEWV)."
    ],
    sideNotes: [
      {
        labelZh: "停留天數與免簽範圍",
        labelEn: "Stay Duration & NZeTA",
        textZh: "免簽國護照持有人憑 NZeTA 單次最多停留 3 個月；若計畫跨季節長住 3 至 9 個月，須於行前申請一般訪客簽證並備妥財力與回程證明。",
        textEn: "Visa-waiver travellers on an NZeTA may stay up to 3 months per visit; stays of 3 to 9 months require a pre-approved Visitor Visa with onward proof."
      },
      {
        labelZh: "稅務天數與官方核對",
        labelEn: "Tax Thresholds & Official Notices",
        textZh: "在任何 12 個月內停留超過 90 天或累積達 183 天，可能涉及紐西蘭稅務居民（IRD）申報義務。出發前請務必以 Immigration New Zealand 與 IRD 最新公告為準。",
        textEn: "Remaining beyond 90 days or reaching 183 days in a 12-month window can trigger NZ tax obligations. Always confirm current rules with Immigration NZ and IRD."
      },
      {
        labelZh: "醫療保險與職場連線",
        labelEn: "Insurance & Connectivity",
        textZh: "訪客身分不享有紐西蘭公費門診與住院保障（僅涵蓋 ACC 意外傷害），長住務必投保完整國際醫療險並確認公司 VPN 與時區會議節奏。",
        textEn: "Visitors are excluded from public healthcare outside ACC accident cover. Carry comprehensive travel medical insurance and confirm company VPN policies."
      }
    ]
  },
  {
    id: "housing",
    num: "02",
    heroImg: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1800&q=85",
    diptychImgs: [
      {
        src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
        capZh: "採光書桌與穩定光纖是長住挑房的首要條件",
        capEn: "Natural-light desks and reliable fibre come first for long stays"
      },
      {
        src: "https://images.unsplash.com/photo-1499955085172-a104c9463ece?auto=format&fit=crop&w=1200&q=85",
        capZh: "紐西蘭住宅重視雙層玻璃與冬季暖氣除濕設備",
        capEn: "Double glazing, heat pumps, and dehumidifiers matter in cooler months"
      }
    ],
    eyebrowZh: "FEATURE 02 / LONG-STAY & RENTALS",
    eyebrowEn: "FEATURE 02 / LONG-STAY & RENTALS",
    titleZh: "長期住宿與租房推薦",
    titleEn: "LONG-STAY & RENTALS",
    essayZh: [
      "紐西蘭租屋市場習慣以「週租」計價，1 至 6 個月的中期旅居通常會在 Trade Me Property（附家具分租）、服務式公寓（Serviced Apartments）與月租長住飯店之間做取捨。四座主要城市的節奏各有性格：奧克蘭航班與商業機能最完整；威靈頓步行友善且咖啡文化濃厚；基督城震後新屋多、雙層玻璃普及且租金平實；皇后鎮與瓦納卡則坐擁湖山日常，但旺季房源競爭激烈，建議於春秋淡季提早三個月鎖定。",
      "無論選擇租屋或長住公寓，簽約與訂房前務必核對三項現場硬體：屋內是否已拉設 UFB 光纖寬頻（Fibre）、客廳與臥室有無冷暖變頻空調（Heat Pump）與除濕機，以及每週費用是否包含電費、水費與網路帳單（Expenses Included）。"
    ],
    essayEn: [
      "New Zealand rentals are quoted weekly. For 1-to-6-month stays, remote workers typically weigh furnished flatshares on Trade Me Property against serviced apartments and monthly hotel suites. Auckland offers flight connectivity, Wellington rewards walkers, Christchurch pairs modern double-glazed homes with sensible rents, and Wānaka or Queenstown deliver alpine mornings best booked in shoulder seasons.",
      "Before committing, verify three essentials: UFB Fibre broadband speed, a heat pump or dehumidifier for crisp southern nights, and clear written terms on whether power, water, and internet are included."
    ],
    sideNotes: [
      {
        labelZh: "主流中期找房管道",
        labelEn: "Mid-Term Housing Channels",
        textZh: "Trade Me Property（Flatmates Wanted）、服務式公寓長住方案、Airbnb 月租折扣，以及適合喜愛動物旅人的 Kiwi House Sitters。",
        textEn: "Trade Me Property (Flatmates Wanted), serviced apartment monthly rates, long-stay Airbnb discounts, and Kiwi House Sitters."
      },
      {
        labelZh: "網路、暖氣與帳單核對",
        labelEn: "Fibre, Heating & Utility Checks",
        textZh: "紐西蘭冬季電費落差顯著，確認獨立書桌、雙層玻璃、洗衣烘衣機與帳單明細，能省去入住後的隱形成本。",
        textEn: "Winter power bills vary widely; confirm a dedicated desk, double glazing, in-unit laundry, and transparent utility terms upfront."
      }
    ],
    cityIndex: [
      {
        regionId: "auckland",
        cityZh: "奧克蘭",
        cityEn: "AUCKLAND",
        taglineZh: "跨國航班與商業機能最完整",
        taglineEn: "Best international flight access & city amenities",
        noteZh: "海灣生活圈成熟，租金屬全國偏高區間。",
        noteEn: "Vibrant harbour neighbourhoods with upper-tier rents."
      },
      {
        regionId: "wellington",
        cityZh: "威靈頓",
        cityEn: "WELLINGTON",
        taglineZh: "步行友善、獨立咖啡與創意氛圍",
        taglineEn: "Walkable capital with dense specialty coffee",
        noteZh: "海風強勁，挑房以朝北日照與暖氣為先。",
        noteEn: "Brisk coastal winds; prioritize sunlit north-facing rooms."
      },
      {
        regionId: "christchurch",
        cityZh: "基督城",
        cityEn: "CHRISTCHURCH",
        taglineZh: "南島門戶、新建築多且租金平實",
        taglineEn: "South Island base with modern warm homes",
        noteZh: "雙層玻璃普及，週末兩小時可抵山海。",
        noteEn: "Double glazing is common; mountains and coast sit close."
      },
      {
        regionId: "queenstown-wanaka",
        cityZh: "皇后鎮與瓦納卡",
        cityEn: "QUEENSTOWN & WĀNAKA",
        taglineZh: "湖山戶外日常，瓦納卡節奏更沉靜",
        taglineEn: "Alpine living — Wānaka moves at a calmer pace",
        noteZh: "旺季房源緊俏，建議春秋淡季提早鎖定。",
        noteEn: "Tight peak supply; book shoulder seasons months ahead."
      }
    ],
    /* -----------------------------------------------------------------------
       8 家主打「價格平實＋穩定高速網路／工作空間」的長住旅居飯店（四區各 2 間）
       ----------------------------------------------------------------------- */
    longStayHotels: [
      {
        regionId: "auckland",
        nameZh: "奧克蘭海港服務式公寓",
        nameEn: "Quest on Queen Serviced Apartments",
        cityZh: "奧克蘭・市中心",
        cityEn: "Auckland · Central",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Quest%20on%20Queen%20Serviced%20Apartments.jpg",
        noteZh: "週租方案平實、內建獨立廚房與洗烘衣機，提供穩定光纖 Wi-Fi 與標準書桌。",
        noteEn: "Practical weekly rates with full kitchenette, in-room laundry, dedicated desk, and reliable fibre Wi-Fi.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "auckland",
        nameZh: "奧克蘭內蘇托體育場公寓",
        nameEn: "Nesuto Stadium Hotel & Apartments",
        cityZh: "奧克蘭・布里托馬特旁",
        cityEn: "Auckland · Near Britomart",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/AUCKLAND.jpg",
        noteZh: "房價較港灣一線飯店親民，公寓套房附寬敞工作桌與高速無線網路，步行可抵超市。",
        noteEn: "Budget-conscious serviced apartments near Britomart with fast Wi-Fi, work desks, and easy grocery access.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "wellington",
        nameZh: "威靈頓海港橡樹套房公寓",
        nameEn: "Oaks Wellington Hotel",
        cityZh: "威靈頓・Te Aro",
        cityEn: "Wellington · Te Aro",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/WELLINGTON.jpg",
        noteZh: "位處咖啡與共享辦公街區且定價合理，室內隔音佳、無線網路穩定不斷線。",
        noteEn: "Well-priced central rooms in Te Aro with quiet acoustics and dependable Wi-Fi for daily video calls.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "wellington",
        nameZh: "威靈頓約翰斯頓服務式公寓",
        nameEn: "Quest on Johnston",
        cityZh: "威靈頓・市中心",
        cityEn: "Wellington · Central",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/WELLINGTON.jpg",
        noteZh: "專為商務與中長住設計的平實公寓，備妥完整廚具、書桌與不限流量高速光纖。",
        noteEn: "Value-focused extended-stay studios featuring full kitchens, work desks, and unlimited UFB fibre.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "christchurch",
        nameZh: "基督城卡舍爾簡約旅居飯店",
        nameEn: "BreakFree on Cashel",
        cityZh: "基督城・市中心",
        cityEn: "Christchurch · Central",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/CHRISTCHURCH.jpg",
        noteZh: "南島門戶高性價比首選，大廳附設共享工作長桌與穩定光纖，步行可達圖書館與市集。",
        noteEn: "Budget-friendly central base with lobby coworking tables, fast fibre Wi-Fi, and easy walks to Tūranga Library.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "christchurch",
        nameZh: "基督城大教堂廣場服務式公寓",
        nameEn: "Quest Cathedral Junction",
        cityZh: "基督城・市中心",
        cityEn: "Christchurch · Central",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/CHRISTCHURCH.jpg",
        noteZh: "長住價格平實且含雙層玻璃暖氣、洗衣設備與獨立工作桌面，冬季遠端工作安穩舒適。",
        noteEn: "Affordable multi-week apartments with double glazing, in-unit laundry, and stable fibre connectivity.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "queenstown-wanaka",
        nameZh: "皇后鎮松林靜謐長住公寓",
        nameEn: "Pinewood Lodge & Apartments",
        cityZh: "皇后鎮・鎮中心旁",
        cityEn: "Queenstown · Quiet Edge",
        img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/CHRISTCHURCH.jpg",
        noteZh: "皇后鎮難得的平實長住選擇，附設共用與獨立廚房及穩定免費 Wi-Fi，步行十餘分鐘進鎮。",
        noteEn: "One of Queenstown's most practical budget stays with self-catering studios and dependable free Wi-Fi.",
        tripUrl: "",
        bookingUrl: ""
      },
      {
        regionId: "queenstown-wanaka",
        nameZh: "瓦納卡橡樹海岸長住公寓",
        nameEn: "Oakridge Resort Lake Wānaka",
        cityZh: "瓦納卡・靜謐住宅區",
        cityEn: "Wānaka · Quiet Quarter",
        img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1000&q=85",
        noteZh: "淡季與長住價格平實，套房空間寬裕、光纖網路穩定，下班後可直接泡溫水池舒緩。",
        noteEn: "Reasonably priced shoulder-season apartments with spacious desks, steady Wi-Fi, and heated pools.",
        tripUrl: "",
        bookingUrl: ""
      }
    ]
  },
  {
    id: "cafes",
    num: "03",
    heroImg: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=85",
    diptychImgs: [
      {
        src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
        capZh: "紐西蘭咖啡館多於清晨七點開門、午後三點打烊",
        capEn: "Most NZ cafés open by 7 AM and wind down around 3 PM"
      },
      {
        src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=85",
        capZh: "離峰時段入座並搭配市立圖書館，是最自在的工作節奏",
        capEn: "Pairing off-peak café mornings with public library afternoons"
      }
    ],
    eyebrowZh: "FEATURE 03 / WORK-FRIENDLY CAFES",
    eyebrowEn: "FEATURE 03 / WORK-FRIENDLY CAFES",
    titleZh: "適合旅居的咖啡店與工作角落",
    titleEn: "WORK-FRIENDLY CAFES",
    essayZh: [
      "在紐西蘭以咖啡館作為流動書房，首先要適應的是「早開早收」的在地作息——多數精品烘焙坊清晨 7:00 即開始出杯，下午 2:30 至 3:00 便陸續收桌。比起整天佔據窗邊座位，當地遠端工作者更習慣在上午 9:30 至 11:30 的離峰空檔點一杯 Flat White 處理文字與郵件，避開正午用餐尖峰。",
      "由於不少獨立咖啡店不設插座或未提供高速 Wi-Fi，建議出門前先充飽筆電電量並備妥行動熱點；若有視訊會議需求或下午三點後仍需專注工作，各城市市立圖書館（如基督城 Tūranga 與奧克蘭中央圖書館）皆提供免費高速光纖與寬敞窗邊長桌。"
    ],
    essayEn: [
      "Working from New Zealand cafés starts with respecting their early-to-rise rhythm: specialty roasteries open by 7:00 AM and close around 3:00 PM. Locals favour the 9:30–11:30 AM off-peak window for writing and email, leaving tables clear during the midday lunch rush.",
      "Because many independent spots skip wall sockets or cap Wi-Fi, arrive charged with mobile hotspot backup — and transition to architectural public libraries like Christchurch's Tūranga for quiet afternoon focus."
    ],
    sideNotes: [
      {
        labelZh: "座位、插座與離峰禮儀",
        labelEn: "Seating, Power & Etiquette",
        textZh: "避開 12:00–13:30 午餐尖峰，點餐後適度留意翻桌率；長時間語音通話請移步至共享辦公空間或住處。",
        textEn: "Avoid the 12:00–1:30 PM lunch peak, keep video calls out of quiet cafés, and carry mobile data backup."
      }
    ],
    cards: [
      {
        tagZh: "奧克蘭・Parnell",
        tagEn: "Auckland · Parnell",
        titleZh: "Red Rabbit Coffee Co.",
        titleEn: "Red Rabbit Coffee Co.", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/Red%20Rabbit%20Coffee%20Co.jpg",
        descZh: "挑高採光與共享長桌，適合上午離峰靜心寫作。",
        descEn: "Sunlit roastery with communal tables for quiet morning writing.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Red+Rabbit+Coffee+Co+Auckland"
      },
      {
        tagZh: "奧克蘭・Ponsonby",
        tagEn: "Auckland · Ponsonby",
        titleZh: "Allpress Espresso Roastery",
        titleEn: "Allpress Espresso Roastery",
        descZh: "紅磚倉庫與內庭院綠意，咖啡水準穩定且節奏俐落。",
        descEn: "Brick roastery with a leafy courtyard and crisp morning focus.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Allpress+Espresso+Roastery+Auckland"
      },
      {
        tagZh: "奧克蘭・Newmarket",
        tagEn: "Auckland · Newmarket",
        titleZh: "Daily Bread & 烘焙長桌",
        titleEn: "Daily Bread Newmarket",
        descZh: "現烤酸種麵包香氣伴隨柔和晨光，平日十點後格外清幽。",
        descEn: "Warm sourdough aromas and soft morning light after 10 AM.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Daily+Bread+Newmarket+Auckland"
      },
      {
        tagZh: "威靈頓・Te Aro",
        tagEn: "Wellington · Te Aro",
        titleZh: "Flight Coffee Hangar",
        titleEn: "Flight Coffee Hangar",
        descZh: "平日九點半後氛圍沉穩，緊鄰多間共享辦公空間。",
        descEn: "Calm weekday mid-mornings steps from local coworking hubs.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Flight+Coffee+Hangar+Wellington"
      },
      {
        tagZh: "威靈頓・Cuba Street",
        tagEn: "Wellington · Cuba Street",
        titleZh: "Raglan Roast & 巷弄工作角",
        titleEn: "Customs by Coffee Supreme", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/Customs%20by%20Coffee%20Supreme.jpg",
        descZh: "極簡木質長桌與深焙香氣，適合快速清空信箱與筆記。",
        descEn: "Minimalist timber tables suited to clearing morning emails.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Customs+Coffee+Supreme+Wellington"
      },
      {
        tagZh: "基督城・市中心",
        tagEn: "Christchurch · Central",
        titleZh: "C1 Espresso & Tūranga 圖書館",
        titleEn: "C1 Espresso & Tūranga Library", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/C1%20Espresso%20%26%20Tu%CC%84ranga%20Library.jpg",
        descZh: "早午餐後步行兩分鐘接軌圖書館光纖窗邊長桌。",
        descEn: "Morning coffee paired with Tūranga Library's sunlit fibre desks.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Turanga+Christchurch+Central+Library"
      },
      {
        tagZh: "基督城・Sydenham",
        tagEn: "Christchurch · Sydenham",
        titleZh: "Child Sister & 獨立烘豆坊",
        titleEn: "Underground Coffee Roasters", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/Underground%20Coffee%20Roasters.jpg",
        descZh: "工業風大空間與寬敞木桌，鄰近文創街區適合換腦袋。",
        descEn: "Spacious industrial roastery tables near creative studios.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Underground+Coffee+Christchurch"
      },
      {
        tagZh: "瓦納卡・湖畔",
        tagEn: "Wānaka · Lakeside",
        titleZh: "Federal Diner & 社區烘焙坊",
        titleEn: "Federal Diner & Local Bakeries",
        descZh: "離峰時段適合閱讀整理筆記，會議可搭配鎮上共享空間。",
        descEn: "Unhurried off-peak reading; pair with a day pass for calls.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Federal+Diner+Wanaka"
      },
      {
        tagZh: "皇后鎮・Frankton",
        tagEn: "Queenstown · Frankton",
        titleZh: "The Boatshed Cafe 湖畔老屋",
        titleEn: "The Boatshed Cafe Queenstown", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/The%20Boatshed%20Cafe%20Queenstown.jpg",
        descZh: "遠離市中心人潮的百年湖畔木屋，平日清晨面向雪山工作。",
        descEn: "Historic lakeside timber house facing alpine peaks in quiet mornings.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Boatshed+Cafe+Queenstown"
      },
      {
        tagZh: "但尼丁・市中心",
        tagEn: "Dunedin · Central",
        titleZh: "Vanguard Specialty Coffee",
        titleEn: "Vanguard Specialty Coffee", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/Vanguard%20Specialty%20Coffee.jpg",
        descZh: "紅磚老建築裡的專業烘豆空間，安靜專注且咖啡極佳。",
        descEn: "Quiet heritage brick roastery with focused weekday energy.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Vanguard+Specialty+Coffee+Dunedin"
      },
      {
        tagZh: "拉格蘭・西岸小鎮",
        tagEn: "Raglan · West Coast",
        titleZh: "The Shack & 衝浪小鎮早茶",
        titleEn: "The Shack Raglan", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/The%20Shack%20Raglan.jpg",
        descZh: "衝完早浪後的陽光木桌，體會北島西岸最鬆弛的遠端節奏。",
        descEn: "Sunlit timber tables after a dawn surf on the West Coast.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Shack+Raglan+New+Zealand"
      },
      {
        tagZh: "尼爾森・南島北端",
        tagEn: "Nelson · Top of the South",
        titleZh: "Sublime Coffee Roasters",
        titleEn: "Sublime Coffee Roasters", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/Sublime%20Coffee%20Roasters.jpg",
        descZh: "紐西蘭日照最充足的城鎮裡，簡潔明亮的日常咖啡工作角。",
        descEn: "Bright, clean roastery tables in New Zealand's sunniest town.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Sublime+Coffee+Roasters+Nelson"
      }
    ]
  },
  {
    id: "wellbeing",
    num: "04",
    heroImg: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/Sublime%20Coffee%20Roasters.jpg",
    diptychImgs: [
      {
        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
        capZh: "透過共享辦公聚會與跨國同行建立真實連結",
        capEn: "Building real community through coworking hubs and founder socials"
      },
      {
        src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=85",
        capZh: "下班後的瑜伽、呼吸與海灣桑拿讓旅居節奏更長久",
        capEn: "After-work yoga, breathwork, and harbour saunas sustain long stays"
      }
    ],
    eyebrowZh: "FEATURE 04 / MEETUPS & WELLBEING",
    eyebrowEn: "FEATURE 04 / MEETUPS & WELLBEING",
    titleZh: "工作聚會、數位遊牧社群與身心靈課程",
    titleEn: "MEETUPS & WELLBEING",
    essayZh: [
      "紐西蘭領先亞洲 4 至 5 小時的時區，為遠端工作者創造了極具吸引力的日常節奏：清晨可以在湖畔慢跑、參加瑜伽或衝浪，上午專心處理深度工作，午後再從容銜接跨國視訊會議。透過加入在地共享辦公空間（如奧克蘭 GridAKL、威靈頓 BizDojo、基督城 Saltworks 與皇后鎮 Mountain Club），能迅速結識同樣在南半球旅居的創業者與工程師。",
      "除了工作交流，紐西蘭各大城鎮與拉格蘭（Raglan）、瓦納卡等小鎮皆擁有成熟的身心靈社群——從傍晚的陰瑜伽、聲音療癒（Sound Bath）、呼吸冥想工作坊，到海灣木造桑拿與每週六上午八點免費舉行的 5 公里 Parkrun 晨跑，讓工作與身心恢復自然融為一體。"
    ],
    essayEn: [
      "Sitting 4 to 5 hours ahead of East Asia, New Zealand's time zone invites a restorative cadence: morning trails or yoga before deep focus, followed by afternoon overseas calls. Coworking hubs like GridAKL, BizDojo, Saltworks, and Mountain Club anchor weekly meetups and founder socials.",
      "Beyond the desk, cities and coastal towns like Raglan and Wānaka host evening yin yoga, breathwork, wood-fired harbour saunas, and free Saturday 8 AM Parkrun 5 km runs — weaving wellbeing effortlessly into everyday life."
    ],
    sideNotes: [
      {
        labelZh: "融入在地社群的起點",
        labelEn: "Easy Entry Points",
        textZh: "多數共享空間提供單日與週卡體驗；週六早晨 Parkrun 與社區海泳無須費用，是認識當地朋友最自然的方式。",
        textEn: "Most coworking spaces offer flexible day or week passes; Saturday Parkrun and local ocean swims are free and welcoming."
      }
    ],
    cards: [
      {
        tagZh: "共享聚會・奧克蘭",
        tagEn: "Coworking · Auckland",
        titleZh: "GridAKL Wynyard Quarter",
        titleEn: "GridAKL Wynyard Quarter", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/GridAKL%20Wynyard%20Quarter.jpg",
        descZh: "海港創新聚落與週五交流活動，隔音電話亭齊全。",
        descEn: "Harbourfront innovation hub with call booths and Friday socials.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=GridAKL+Auckland"
      },
      {
        tagZh: "共享社群・皇后鎮",
        tagEn: "Coworking · Queenstown",
        titleZh: "Mountain Club Queenstown",
        titleEn: "Mountain Club Queenstown",
        descZh: "匯聚跨國遠端工作者與創業者，下班即相約山徑健行。",
        descEn: "Remote founders' club pairing focused desks with after-work trails.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Mountain+Club+Queenstown"
      },
      {
        tagZh: "瑜伽與靜心・奧克蘭",
        tagEn: "Yoga · Auckland",
        titleZh: "Eastwest Yoga Ponsonby",
        titleEn: "Eastwest Yoga Ponsonby",
        descZh: "溫潤木質空間的傍晚陰瑜伽與呼吸課，釋放久坐肩頸。",
        descEn: "Warm timber studio for evening yin yoga and breathwork.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Eastwest+Yoga+Auckland"
      },
      {
        tagZh: "身心靈靜修・拉格蘭",
        tagEn: "Mindfulness · Raglan",
        titleZh: "Solscape Yoga & 海岸靜心",
        titleEn: "Solscape Yoga Raglan",
        descZh: "面海原生林裡的瑜伽與聲音療癒，適合週末徹底關機。",
        descEn: "Coastal yoga and sound baths tucked into native Raglan bush.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Solscape+Raglan+New+Zealand"
      },
      {
        tagZh: "體能與皮拉提斯・威靈頓",
        tagEn: "Fitness · Wellington",
        titleZh: "Habit Health & 器械皮拉提斯",
        titleEn: "Habit Health Wellington", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/WELLINGTON.jpg",
        descZh: "市中心高質感健身與核心皮拉提斯，晨間開工前最提神。",
        descEn: "Refined central gym and reformer Pilates before the workday.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Habit+Health+Wellington"
      },
      {
        tagZh: "冷熱舒壓・瓦納卡",
        tagEn: "Sauna · Wānaka",
        titleZh: "Lakeside Wood-Fired Sauna",
        titleEn: "Wānaka Lakeside Sauna",
        descZh: "湖畔木造桑拿搭配冰涼湖水冷熱交替，瞬間清空工作雜訊。",
        descEn: "Wood-fired lakeside sauna and cold-plunge reset after screens.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Wanaka+Sauna+New+Zealand"
      },
      {
        tagZh: "地熱湯泉・基督城",
        tagEn: "Recovery · Christchurch",
        titleZh: "He Puna Taimoana 海濱溫泉",
        titleEn: "He Puna Taimoana Hot Pools",
        descZh: "面向南太平洋的海濱鹽水熱池與桑拿，夕陽時分最療癒。",
        descEn: "Oceanfront hot pools and sauna overlooking New Brighton beach.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=He+Puna+Taimoana+Christchurch"
      },
      {
        tagZh: "週末晨跑・全紐西蘭",
        tagEn: "Community Run · Nationwide",
        titleZh: "Saturday Parkrun 5km 社群",
        titleEn: "Saturday Parkrun 5km",
        descZh: "每週六上午八點免費開跑，是認識在地朋友最自然的聚會。",
        descEn: "Free Saturday 8 AM 5 km runs across 40+ NZ parks.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Parkrun+New+Zealand"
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
  img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Remote%20Stay/INSTANT%20ESIM%20%26%20CONNECTIVITY.jpg",
  titleEn: "INSTANT ESIM & CONNECTIVITY",
  titleZh: "落地即用行動網路",
  leadZh:
    "出發前掃碼安裝、降落開啟漫遊即可連線，同時保留原門號接收銀行驗證簡訊。高山隘口請搭配離線地圖，大檔傳輸仍以住處光纖為主。",
  leadEn:
    "Install before flying and connect the moment you land while keeping your home SIM for 2FA. Pair with offline maps in alpine passes and fibre for heavy uploads.",
  /* -------------------------------------------------------------------------
     各家 eSIM 平台跳轉連結欄位（僅供開發維護，前台不顯示任何技術字詞）：
     - urlZh / urlEn 可直接替換為 Travelpayouts / Airalo / Trip.com / Klook 追蹤網址
     ------------------------------------------------------------------------- */
  providers: [
    {
      brand: "Airalo",
      tagZh: "長住與跨島首選",
      tagEn: "Best for Extended Stays",
      descZh: "紐西蘭本地電信網路合作，App 一鍵安裝並可線上隨時加購流量。",
      descEn: "Local NZ network coverage with one-tap app setup and easy top-ups.",
      ctaZh: "查看 Airalo 方案",
      ctaEn: "Explore Airalo Plans",
      urlZh: "https://www.airalo.com/zh-TW/new-zealand-esim?subid=nsnz_remote_airalo_zh",
      urlEn: "https://www.airalo.com/new-zealand-esim?subid=nsnz_remote_airalo_en"
    },
    {
      brand: "Trip.com eSIM",
      tagZh: "天數流量彈性",
      tagEn: "Flexible Daily Plans",
      descZh: "繁中介面清楚，依每日流量或總量挑選，與機票飯店一站管理。",
      descEn: "Clear daily and total data tiers managed alongside flights and stays.",
      ctaZh: "查看 Trip.com 方案",
      ctaEn: "Explore Trip.com eSIM",
      urlZh: "https://tw.trip.com/things-to-do/search?keyword=%E7%B4%90%E8%A5%BF%E8%98%AD%20eSIM&subid=nsnz_remote_trip_esim_zh",
      urlEn: "https://www.trip.com/things-to-do/search?keyword=New%20Zealand%20eSIM&subid=nsnz_remote_trip_esim_en"
    },
    {
      brand: "Klook eSIM",
      tagZh: "紐澳跨國即買即用",
      tagEn: "Instant NZ & AU Plans",
      descZh: "即買即發 QR Code 掃碼開通，支援紐西蘭單國或紐澳跨國方案。",
      descEn: "Instant QR activation with both New Zealand and NZ-Australia options.",
      ctaZh: "查看 Klook 方案",
      ctaEn: "Explore Klook eSIM",
      urlZh: "https://www.klook.com/zh-TW/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%AD%20eSIM",
      urlEn: "https://www.klook.com/search/result/?query=New%20Zealand%20eSIM"
    }
  ]
};
