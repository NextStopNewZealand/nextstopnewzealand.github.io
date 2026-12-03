/**
 * NEXT STOP: NEW ZEALAND — Full-Days Vertical Timeline & Per-Night Stays Matrix
 * 4 大旅伴分群（親子／情侶／獨旅／不自駕）× 3 種天數（7 天／10 天／14 天）
 * 每天對應當晚落腳城鎮（townKey），自動依旅伴類型配對 1～2 家專屬住宿推薦。
 */

window.ITINERARIES_MATRIX = {
  groups: [
    { id: "family", zh: "親子家庭 Family", en: "Family", stayToneZh: "親子友善住宿", stayToneEn: "Family-Friendly", charterZh: "當日包車服務", charterEn: "Private Day Charter" },
    { id: "couple", zh: "情侶雙人 Couple", en: "Couple", stayToneZh: "高級景觀飯店", stayToneEn: "Luxury Scenic Stay", charterZh: "當日包車服務", charterEn: "Private Day Charter" },
    { id: "solo", zh: "獨旅探索 Solo", en: "Solo", stayToneZh: "平價首選住宿", stayToneEn: "Top Value Stay", charterZh: "當日包車服務", charterEn: "Private Day Charter" },
    { id: "carfree", zh: "不自駕慢旅 Car-Free", en: "Car-Free", stayToneZh: "鎮中心步行旅宿", stayToneEn: "Walkable Central Stay", charterZh: "當日接駁服務", charterEn: "Day Shuttle Transfer" }
  ],
  durations: [
    { days: 7, zh: "7 天南島精華", en: "7 Days ・ South Highlights" },
    { days: 10, zh: "10 天南島經典環線", en: "10 Days ・ Classic South Loop" },
    { days: 14, zh: "14 天南北雙島完整路線", en: "14 Days ・ Both Islands" }
  ],

  // Day 1 Arrival Mobility Service Banners (auto-matched by traveler group)
  mobilityBanners: {
    transfer: {
      img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80",
      badgeZh: "首日移動提案 ・ 專車與包車",
      badgeEn: "DAY 1 MOBILITY ・ TRANSFER & CHARTER",
      titleZh: "機場專車接送與包車移動提案",
      titleEn: "Airport Private Transfer & Day Charter",
      descZh: "帶著孩子與大件行李落地後，免去轉乘搬運，由專車直接從機場接送至首日下榻旅宿或包車展開行程。",
      descEn: "Step off your flight without juggling luggage or connections—travel directly from the terminal to your first stay by private vehicle.",
      ctaZh: "查看接送與包車方案",
      ctaEn: "View Transfers & Charters",
      urlZh: "#partner-transfer-zh",
      urlEn: "#partner-transfer-en"
    },
    rental: {
      img: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80",
      badgeZh: "首日移動提案 ・ 公路租車",
      badgeEn: "DAY 1 MOBILITY ・ SELF-DRIVE RENTAL",
      titleZh: "紐西蘭公路租車自駕提案",
      titleEn: "New Zealand Self-Drive Car Rental",
      descZh: "落地取車節奏、依山路與行李空間挑選車款與完整保險，從第一天就掌握自己的公路步調。",
      descEn: "Match your vehicle to alpine roads and luggage space with full windscreen coverage—set your own pace from Day 1.",
      ctaZh: "查看租車與保險方案",
      ctaEn: "View Car Rentals",
      urlZh: "#partner-rental-zh",
      urlEn: "#partner-rental-en"
    }
  },

  // Town-specific stays indexed by townKey -> groupId (1–2 curated stays per town & traveler type)
  staysByTown: {
    chc: {
      family: [
        { nameZh: "基督城植物園家庭公寓", nameEn: "Hagley Park Family Suites", locZh: "基督城 ・ 植物園旁", locEn: "Christchurch ・ Hagley Park", noteZh: "雙臥室附完整廚房與平面車位，落地第一晚採買休整最輕鬆。", noteEn: "Two-bedroom suites with full kitchen and level parking for easy arrival.", url: "#stay-chc-fam" }
      ],
      couple: [
        { nameZh: "雅芳河畔精品設計酒店", nameEn: "The Observatory Hotel", locZh: "基督城 ・ 藝術中心區", locEn: "Christchurch ・ Arts Centre", noteZh: "哥德復興歷史建築改建，步行即達美術館與河岸餐廳。", noteEn: "Boutique heritage hotel steps from galleries and riverside dining.", url: "#stay-chc-cpl" }
      ],
      solo: [
        { nameZh: "基督城河岸設計旅店", nameEn: "Lylo Christchurch", locZh: "基督城 ・ 機場與市區線", locEn: "Christchurch ・ Transit Hub", noteZh: "獨立艙房設計安靜乾淨，交誼廚房寬敞且價格平實。", noteEn: "Clean private pods with a spacious communal kitchen at great value.", url: "#stay-chc-solo" }
      ],
      carfree: [
        { nameZh: "市中心廣場步行旅店", nameEn: "Sudima Christchurch City", locZh: "基督城 ・ 市中心步行區", locEn: "Christchurch ・ Central Walkable", noteZh: "步行五分鐘即達 InterCity 巴士站與河岸市場。", noteEn: "Five-minute walk to InterCity coach stops and Riverside Market.", url: "#stay-chc-cf" }
      ]
    },
    tekapo: {
      family: [
        { nameZh: "蒂卡波湖畔家庭木屋", nameEn: "Peppers Bluewater Villas", locZh: "蒂卡波湖 ・ 湖岸區", locEn: "Lake Tekapo ・ Lakefront", noteZh: "寬敞客廳與草地視野，孩子可在戶外活動、夜晚就近觀星。", noteEn: "Spacious lakeside villas with open lawns and easy stargazing.", url: "#stay-tek-fam" }
      ],
      couple: [
        { nameZh: "蒂卡波暗空景觀木屋", nameEn: "Ranginui Retreat Tekapo", locZh: "蒂卡波湖 ・ 低光害高地", locEn: "Lake Tekapo ・ Dark Sky Ridge", noteZh: "遠離主街喧囂，大片落地窗面向牛奶藍湖水與南十字星。", noteEn: "Secluded ridge retreat overlooking turquoise water and dark skies.", url: "#stay-tek-cpl" }
      ],
      solo: [
        { nameZh: "蒂卡波湖景青年旅舍", nameEn: "Haka House Lake Tekapo", locZh: "蒂卡波湖 ・ 湖畔第一排", locEn: "Lake Tekapo ・ Waterfront", noteZh: "公共廚房坐擁無敵湖景，提供安靜單人房與乾淨床位。", noteEn: "Waterfront communal kitchen with quiet private rooms and bunks.", url: "#stay-tek-solo" }
      ],
      carfree: [
        { nameZh: "蒂卡波中心湖景旅店", nameEn: "Lakeshore Village Inn", locZh: "蒂卡波湖 ・ 鎮中心", locEn: "Lake Tekapo ・ Village Centre", noteZh: "緊鄰城際巴士下車點與觀星報到處，拖行李步行三分鐘。", noteEn: "Steps from the InterCity stop, supermarket, and stargazing check-in.", url: "#stay-tek-cf" }
      ]
    },
    mtcook: {
      family: [
        { nameZh: "庫克山谷家庭小屋", nameEn: "Aoraki Court Family Motel", locZh: "庫克山國家公園村", locEn: "Aoraki / Mt Cook Village", noteZh: "房內附簡易廚房與地暖，步行即可銜接胡克谷步道起點。", noteEn: "Heated motel units with kitchenettes right near Hooker Valley.", url: "#stay-mtc-fam" }
      ],
      couple: [
        { nameZh: "隱士飯店山景套房", nameEn: "The Hermitage Alpine Wing", locZh: "庫克山 ・ 正對主峰", locEn: "Aoraki / Mt Cook ・ Peak View", noteZh: "高樓層陽台直面庫克山日照金山，館內餐廳水準穩定。", noteEn: "Upper-floor balconies facing Aoraki sunrise with alpine dining.", url: "#stay-mtc-cpl" }
      ],
      solo: [
        { nameZh: "庫克山脈登山者旅舍", nameEn: "Haka House Aoraki Mt Cook", locZh: "庫克山國家公園村", locEn: "Aoraki / Mt Cook Village", noteZh: "國家公園內最親民的選擇，步行可達遊客中心與所有步道。", noteEn: "Best-value base inside the park within walking distance of trailheads.", url: "#stay-mtc-solo" }
      ],
      carfree: [
        { nameZh: "山谷中心景觀旅店", nameEn: "Mt Cook Lodge & Motels", locZh: "庫克山 ・ 接駁站旁", locEn: "Aoraki / Mt Cook ・ Shuttle Hub", noteZh: "景觀巴士停靠點就在門前，無車也能輕鬆進出步道。", noteEn: "Scenic coaches stop right outside, making car-free hiking effortless.", url: "#stay-mtc-cf" }
      ]
    },
    wanaka: {
      family: [
        { nameZh: "瓦納卡湖岸家庭度假村", nameEn: "Edgewater Lake Wānaka", locZh: "瓦納卡 ・ 湖畔草地", locEn: "Wānaka ・ Lakefront Lawn", noteZh: "直通湖岸碎石灘與單車道，家庭套房空間寬敞舒適。", noteEn: "Direct lakefront lawn access with roomy family suites.", url: "#stay-wnk-fam" }
      ],
      couple: [
        { nameZh: "瓦納卡山谷設計莊園", nameEn: "Release Wānaka Lodge", locZh: "瓦納卡 ・ 靜謐山谷", locEn: "Wānaka ・ Quiet Valley", noteZh: "以當地石材與原木打造，享有高隱私度與群山環繞視野。", noteEn: "Private architectural stone-and-timber lodge with mountain views.", url: "#stay-wnk-cpl" }
      ],
      solo: [
        { nameZh: "瓦納卡鎮中心簡約旅舍", nameEn: "Haka House Wānaka", locZh: "瓦納卡 ・ 鎮中心", locEn: "Wānaka ・ Town Centre", noteZh: "步行至湖畔與超市僅五分鐘，氛圍輕鬆友善。", noteEn: "Five-minute stroll to the lakefront and grocery stores.", url: "#stay-wnk-solo" }
      ],
      carfree: [
        { nameZh: "瓦納卡湖濱步行旅店", nameEn: "Lakeside Apartments Wānaka", locZh: "瓦納卡 ・ 巴士站旁", locEn: "Wānaka ・ Central Walkable", noteZh: "出門即達湖畔咖啡館與城際巴士站，生活採買極便利。", noteEn: "Right beside lakefront cafés and InterCity coach pickups.", url: "#stay-wnk-cf" }
      ]
    },
    queenstown: {
      family: [
        { nameZh: "法蘭克頓湖景家庭公寓", nameEn: "Ramada Remarkables Family Suite", locZh: "皇后鎮 ・ 法蘭克頓", locEn: "Queenstown ・ Frankton", noteZh: "近大型超市與機場，附免費停車與洗衣機，避開市區塞車。", noteEn: "Near supermarkets and airport with free parking and laundry.", url: "#stay-qt-fam" }
      ],
      couple: [
        { nameZh: "瓦卡蒂普高地湖景酒店", nameEn: "Eichardt's / Kamana Lakehouse", locZh: "皇后鎮 ・ 高地湖岸", locEn: "Queenstown ・ Elevated Lakefront", noteZh: "俯瞰瓦卡蒂普湖與卓越山脈，適合雙人靜享黃昏山色。", noteEn: "Panoramic lake and Remarkables views away from downtown noise.", url: "#stay-qt-cpl" }
      ],
      solo: [
        { nameZh: "皇后鎮設計膠囊旅舍", nameEn: "Lylo Queenstown", locZh: "皇后鎮 ・ 市中心", locEn: "Queenstown ・ Central", noteZh: "獨立拉簾設計保障隱私，步行三分鐘可達碼頭與公車站。", noteEn: "Private-curtain pods three minutes from the pier and bus hub.", url: "#stay-qt-solo" }
      ],
      carfree: [
        { nameZh: "皇后鎮碼頭步行酒店", nameEn: "Novotel Queenstown Lakeside", locZh: "皇后鎮 ・ 碼頭正對面", locEn: "Queenstown ・ Pier Front", noteZh: "蒸汽船碼頭、峽灣巴士集合點與超市皆在步行三分鐘內。", noteEn: "Steps from the steamer pier, Milford coach stops, and dining.", url: "#stay-qt-cf" }
      ]
    },
    teanau: {
      family: [
        { nameZh: "蒂阿瑙湖畔家庭木屋", nameEn: "Te Anau Lakeview Holiday Park", locZh: "蒂阿瑙 ・ 湖岸", locEn: "Te Anau ・ Lakefront", noteZh: "設有兒童遊戲場與寬敞廚房，隔天早起進米佛峽灣最省時。", noteEn: "Playground and spacious cabins right by the Milford Road gateway.", url: "#stay-tan-fam" }
      ],
      couple: [
        { nameZh: "峽灣湖岸精品旅宿", nameEn: "Fiordland Lodge", locZh: "蒂阿瑙 ・ 高地湖景", locEn: "Te Anau ・ Elevated Ridge", noteZh: "原木大廳挑高開闊，面向蒂阿瑙湖與峽灣山脈。", noteEn: "Timber luxury lodge overlooking Lake Te Anau and Fiordland peaks.", url: "#stay-tan-cpl" }
      ],
      solo: [
        { nameZh: "蒂阿瑙步道旅人客棧", nameEn: "Te Anau Lakefront Backpackers", locZh: "蒂阿瑙 ・ 鎮中心", locEn: "Te Anau ・ Town Centre", noteZh: "聚集各國 Great Walks 健行者，乾淨實惠且近超市。", noteEn: "Friendly hiker hub close to DOC office and supermarkets.", url: "#stay-tan-solo" }
      ],
      carfree: [
        { nameZh: "蒂阿瑙中心步行旅店", nameEn: "Distinction Luxmore Hotel", locZh: "蒂阿瑙 ・ 巴士站旁", locEn: "Te Anau ・ Central", noteZh: "米佛峽灣早班接駁車直接於門口接送，餐飲選擇多。", noteEn: "Milford Sound coaches pick up at the door; cafés right outside.", url: "#stay-tan-cf" }
      ]
    },
    westcoast: {
      family: [
        { nameZh: "法蘭茲約瑟夫雨林家庭屋", nameEn: "Rainforest Retreat Family Cabin", locZh: "法蘭茲約瑟夫小鎮", locEn: "Franz Josef Village", noteZh: "被原生溫帶雨林包圍的獨棟木屋，附設停車位與小廚房。", noteEn: "Standalone family cabins tucked inside lush native rainforest.", url: "#stay-wc-fam" }
      ],
      couple: [
        { nameZh: "冰川山谷精品渡假莊園", nameEn: "Te Waonui Forest Retreat", locZh: "法蘭茲約瑟夫 ・ 雨林區", locEn: "Franz Josef ・ Forest Sanctuary", noteZh: "五顆星雨林靜謐套房，飛行結束後可於林間泡澡休整。", noteEn: "Secluded rainforest suites ideal for unwinding after glacier flights.", url: "#stay-wc-cpl" }
      ],
      solo: [
        { nameZh: "冰川小鎮旅人旅舍", nameEn: "Glow Worm Accommodation", locZh: "法蘭茲約瑟夫鎮中心", locEn: "Franz Josef Central", noteZh: "步行可達直升機報到處與超市，價格親民。", noteEn: "Budget-friendly base within walking distance of heli check-in.", url: "#stay-wc-solo" }
      ],
      carfree: [
        { nameZh: "冰川中心接駁旅店", nameEn: "Scenic Hotel Franz Josef", locZh: "法蘭茲約瑟夫 ・ 鎮中心", locEn: "Franz Josef ・ Village Centre", noteZh: "西岸巴士與冰川團報到處皆在步行兩分鐘範圍內。", noteEn: "Two minutes on foot to West Coast coaches and glacier desks.", url: "#stay-wc-cf" }
      ]
    },
    auckland: {
      family: [
        { nameZh: "奧克蘭港灣家庭套房", nameEn: "Adina Apartment Hotel Britomart", locZh: "奧克蘭 ・ 港灣區", locEn: "Auckland ・ Britomart", noteZh: "寬敞公寓附廚房與洗衣機，步行可達渡輪碼頭。", noteEn: "Spacious apartments with kitchen and laundry near the ferry terminal.", url: "#stay-akl-fam" }
      ],
      couple: [
        { nameZh: "奧克蘭海濱精品酒店", nameEn: "Park Hyatt / Hotel Britomart", locZh: "奧克蘭 ・ 碼頭區", locEn: "Auckland ・ Waterfront", noteZh: "設計質感細膩，黃昏沿著港灣散步用餐極為愜意。", noteEn: "Refined waterfront design hotel steps from top dining.", url: "#stay-akl-cpl" }
      ],
      solo: [
        { nameZh: "奧克蘭市中心設計青旅", nameEn: "Lylo Auckland", locZh: "奧克蘭 ・ 市中心", locEn: "Auckland ・ CBD", noteZh: "機場巴士直達附近，空間新穎且單人入住安全便利。", noteEn: "Modern pods near airport SkyDrive stops with great security.", url: "#stay-akl-solo" }
      ],
      carfree: [
        { nameZh: "布里托瑪特車站步行酒店", nameEn: "M Social Auckland", locZh: "奧克蘭 ・ 碼頭正對面", locEn: "Auckland ・ Quay Street", noteZh: "火車站、機場巴士與懷赫科島渡輪全部步行五分鐘內。", noteEn: "Train station, airport bus, and Waiheke ferries within five minutes.", url: "#stay-akl-cf" }
      ]
    },
    rotorua: {
      family: [
        { nameZh: "羅托魯瓦湖畔家庭公寓", nameEn: "Regent / Lakefront Family Motel", locZh: "羅托魯瓦 ・ 湖岸區", locEn: "Rotorua ・ Lakefront", noteZh: "附地熱溫泉池與寬敞家庭房，孩子玩完農場回來能直接泡湯。", noteEn: "Mineral pools and roomy family units close to geothermal parks.", url: "#stay-rot-fam" }
      ],
      couple: [
        { nameZh: "羅托魯瓦森林溫泉莊園", nameEn: "Solitaire / On The Point Lodge", locZh: "羅托魯瓦 ・ 靜謐半島", locEn: "Rotorua ・ Lakeside Peninsula", noteZh: "面向平靜湖面與地熱晨霧，享有高隱私度與餐酒體驗。", noteEn: "Intimate lakeside lodge with misty geothermal mornings.", url: "#stay-rot-cpl" }
      ],
      solo: [
        { nameZh: "羅托魯瓦中心旅人客棧", nameEn: "Rock Solid Backpackers", locZh: "羅托魯瓦 ・ 鎮中心", locEn: "Rotorua ・ Central", noteZh: "乾淨平價且鄰近夜市與當地小團接駁點。", noteEn: "Clean, affordable stay right by Eat Streat and tour pickups.", url: "#stay-rot-solo" }
      ],
      carfree: [
        { nameZh: "羅托魯瓦湖岸步行酒店", nameEn: "Novotel Rotorua Lakeside", locZh: "羅托魯瓦 ・ 湖畔中心", locEn: "Rotorua ・ Lakefront Central", noteZh: "緊鄰城際巴士站與湖濱步道，地熱團皆於大廳接送。", noteEn: "Next to coach stops with hotel lobby pickups for geothermal tours.", url: "#stay-rot-cf" }
      ]
    }
  },

  // Curated dining, bakeries & cafés per town with Google Maps search queries
  diningByTown: {
    chc: [
      { nameZh: "Riverside Market 河岸市集", nameEn: "Riverside Market", typeZh: "在地食集", typeEn: "Local Food Hall", noteZh: "聚集南島起司、現烤麵包與精釀啤酒，落地首日最容易解決餐食。", noteEn: "South Island cheeses, artisan bakeries, and casual stalls in one lively hall.", mapQuery: "Riverside Market Christchurch New Zealand" },
      { nameZh: "C1 Espresso", nameEn: "C1 Espresso", typeZh: "精品咖啡", typeEn: "Specialty Café", noteZh: "舊郵局改建的基督城經典烘焙咖啡館，早午餐與 Flat White 水準穩定。", noteEn: "Iconic Christchurch roastery inside a heritage post office.", mapQuery: "C1 Espresso Christchurch New Zealand" }
    ],
    tekapo: [
      { nameZh: "Fairlie Bakehouse（順路停靠）", nameEn: "Fairlie Bakehouse", typeZh: "在地肉派", typeEn: "Iconic Pie Bakery", noteZh: "進蒂卡波前必停的公路烘焙坊，豬五花蘋果醬與鮭魚培根鹹派極受歡迎。", noteEn: "Essential SH8 bakery stop famous for pork belly and salmon pies.", mapQuery: "Fairlie Bakehouse Fairlie New Zealand" },
      { nameZh: "Kohan Restaurant 湖畔餐廳", nameEn: "Kohan Restaurant", typeZh: "在地海鮮", typeEn: "Alpine Salmon Dining", noteZh: "窗外正對牛奶藍湖面，能品嘗產自麥肯奇冰川運河的新鮮高山鮭魚。", noteEn: "Lakefront dining serving fresh glacier-fed Mackenzie alpine salmon.", mapQuery: "Kohan Restaurant Lake Tekapo New Zealand" }
    ],
    mtcook: [
      { nameZh: "The Old Mountaineers' Café", nameEn: "The Old Mountaineers' Café", typeZh: "山谷咖啡館", typeEn: "Alpine Café", noteZh: "面向庫克山主峰的木屋餐酒館，走完胡克谷步道後來碗熱湯最舒服。", noteEn: "Timber mountain café facing Aoraki—ideal for hot soup after Hooker Valley.", mapQuery: "The Old Mountaineers Cafe Mount Cook New Zealand" }
    ],
    wanaka: [
      { nameZh: "Kika", nameEn: "Kika", typeZh: "指標餐廳", typeEn: "Acclaimed Dining", noteZh: "瓦納卡最具代表性的當代分享式餐酒館，慢烤羊肩與在地旬味值得預約。", noteEn: "Wānaka's celebrated sharing-plate restaurant—book ahead for slow-roasted lamb.", mapQuery: "Kika Wanaka New Zealand" },
      { nameZh: "Pembroke Patisserie", nameEn: "Pembroke Patisserie", typeZh: "法式烘焙", typeEn: "Artisan Bakery", noteZh: "位於阿爾伯特鎮的在地人氣烘焙坊，清晨出爐的可頌與咖啡常大排長龍。", noteEn: "Beloved Albert Town patisserie turning out crisp croissants and espresso.", mapQuery: "Pembroke Patisserie Albert Town Wanaka New Zealand" }
    ],
    queenstown: [
      { nameZh: "Amisfield Bistro", nameEn: "Amisfield Bistro", typeZh: "米其林指標餐桌", typeEn: "Fine Dining Terroir", noteZh: "坐落海斯湖畔的石造酒莊餐廳，以中奧塔哥當季野生食材打造品鑑菜單。", noteEn: "Stone vineyard bistro beside Lake Hayes showcasing Central Otago seasonal terroir.", mapQuery: "Amisfield Bistro Queenstown New Zealand" },
      { nameZh: "Fergbaker 與 Vudu Café", nameEn: "Fergbaker & Vudu Café", typeZh: "在地肉派・咖啡", typeEn: "Bakery & Café", noteZh: "清晨避開排隊人潮買顆熱鹿肉派，或坐進湖畔 Vudu 享用精品濃縮。", noteEn: "Grab a morning venison pie at Fergbaker or lakefront espresso at Vudu.", mapQuery: "Fergbaker Queenstown New Zealand" }
    ],
    teanau: [
      { nameZh: "Miles Better Pies", nameEn: "Miles Better Pies", typeZh: "在地肉派", typeEn: "Local Pie Shop", noteZh: "進入米佛公路前最實用的清晨補給點，鹿肉派與牛肉起司派份量紮實。", noteEn: "Essential early-morning stop for venison pies before driving Milford Road.", mapQuery: "Miles Better Pies Te Anau New Zealand" },
      { nameZh: "Sandfly Café", nameEn: "Sandfly Café", typeZh: "小鎮咖啡", typeEn: "Town Café", noteZh: "蒂阿瑙在地人常去的溫馨早午餐咖啡館，峽灣回程歇腳好去處。", noteEn: "Warm local brunch spot perfect for recharging after Milford Sound.", mapQuery: "Sandfly Cafe Te Anau New Zealand" }
    ],
    westcoast: [
      { nameZh: "Matheson Café", nameEn: "Matheson Café", typeZh: "景觀咖啡", typeEn: "Glacier View Café", noteZh: "位於馬瑟森湖步道口，走完清晨倒影環湖後在露台喝熱咖啡看雪峰。", noteEn: "Right at the Lake Matheson trailhead with alpine views from the deck.", mapQuery: "Matheson Cafe Fox Glacier New Zealand" },
      { nameZh: "SnakeBite Brewery", nameEn: "SnakeBite Brewery", typeZh: "精釀餐館", typeEn: "Craft Brewery", noteZh: "法蘭茲約瑟夫小鎮上的亞洲風味精釀餐館，雨天夜晚氣氛熱絡。", noteEn: "Lively Franz Josef craft brewery serving warming Southeast Asian dishes.", mapQuery: "SnakeBite Brewery Franz Josef New Zealand" }
    ],
    auckland: [
      { nameZh: "Ahi.", nameEn: "Ahi.", typeZh: "指標餐廳", typeEn: "Acclaimed Dining", noteZh: "俯瞰奧克蘭港灣的當代紐西蘭料理，以原生植物與有機小農食材聞名。", noteEn: "Harbour-view contemporary NZ dining built around local growers and native flora.", mapQuery: "Ahi Restaurant Auckland New Zealand" },
      { nameZh: "Amano Bakery", nameEn: "Amano Bakery", typeZh: "烘焙咖啡", typeEn: "Artisan Bakery", noteZh: "布里托瑪特車站旁的清晨烘焙坊，現烤可頌與手工義大利麵皆具水準。", noteEn: "Britomart staple for morning pastries, coffee, and handmade pasta.", mapQuery: "Amano Auckland New Zealand" }
    ],
    rotorua: [
      { nameZh: "Atticus Finch", nameEn: "Atticus Finch", typeZh: "小鎮餐酒", typeEn: "Contemporary Bistro", noteZh: "位於 Eat Streat 的人氣分享式餐館，結合北島海鮮與當季蔬果。", noteEn: "Lively Eat Streat bistro highlighting North Island seafood and produce.", mapQuery: "Atticus Finch Rotorua New Zealand" },
      { nameZh: "Capers Café + Store", nameEn: "Capers Café", typeZh: "早午餐咖啡", typeEn: "All-Day Café", noteZh: "羅托魯瓦在地口碑極佳的早午餐與甜點櫃，出遊地熱公園前可先來一杯。", noteEn: "Local favourite for hearty breakfasts, cabinet treats, and flat whites.", mapQuery: "Capers Cafe Rotorua New Zealand" }
    ]
  },

  // Route Templates: 7 Days (South), 10 Days (South Loop), 14 Days (North + South)
  routeTemplates: {
    7: [
      { town: "chc", titleZh: "基督城落地與補給休整", titleEn: "Christchurch Arrival & Resupply", descZh: "抵達南島門戶後不急著趕路，先在市區植物園與河岸市場調整時差，並在大型超市備妥公路飲水與簡易乾糧。", descEn: "Ease into the South Island without rushing—stroll the Botanic Gardens and stock up on road essentials in Christchurch.", spots: [{ id: 31, zh: "阿卡羅阿港灣巡航", en: "Akaroa Harbour Cruise" }, { id: 35, zh: "TranzAlpine 高山火車", en: "TranzAlpine Train" }] },
      { town: "tekapo", titleZh: "基督城至蒂卡波湖・暗空星河", titleEn: "Christchurch to Lake Tekapo", descZh: "沿 8 號公路開約 3.5 小時抵達麥肯奇盆地。午後在牛奶藍湖岸散步，晴朗夜晚前往約翰山觀星；若多雲則改泡湖畔溫泉池。", descEn: "A 3.5-hour drive along SH8 into the Mackenzie Basin. Stargaze at Mt John on clear nights, or soak at Tekapo Springs if overcast.", spots: [{ id: 3, zh: "約翰山天文台觀星", en: "Mt John Stargazing" }, { id: 4, zh: "蒂卡波湖畔溫泉池", en: "Tekapo Springs" }, { id: 7, zh: "高山鮭魚農場", en: "Alpine Salmon Farm" }] },
      { town: "mtcook", titleZh: "普卡基湖至庫克山谷・冰川步道", titleEn: "Lake Pukaki to Aoraki / Mt Cook", descZh: "沿普卡基湖開 1.5 小時進入庫克山國家公園。上午走平緩的胡克谷吊橋步道，午後視山谷氣流安排冰川湖橡皮艇或直升機。", descEn: "Follow turquoise Lake Pukaki 1.5 hours into Mt Cook Village for Hooker Valley Track and afternoon glacier excursions.", spots: [{ id: 1, zh: "塔斯曼冰川直升機", en: "Tasman Heli-Hike" }, { id: 2, zh: "塔斯曼冰川湖橡皮艇", en: "Tasman Glacier Boat" }, { id: 6, zh: "胡克谷步道健行", en: "Hooker Valley Track" }] },
      { town: "wanaka", titleZh: "翻越林迪斯隘口至瓦納卡湖畔", titleEn: "Lindis Pass to Lake Wānaka", descZh: "車程約 3 小時穿越高地草原與隘口，午後抵達步調靜謐的瓦納卡。傍晚沿湖岸碎石道散步看日落，避開過多趕行程。", descEn: "Cross sweeping tussock passes (3 hrs) to relaxed Wānaka for an unhurried lakeside sunset stroll.", spots: [{ id: 17, zh: "瓦納卡空中飛行", en: "Wānaka Scenic Flight" }, { id: 18, zh: "羅伊峰日出步道", en: "Roy's Peak Hike" }] },
      { town: "queenstown", titleZh: "箭鎮與皇后鎮瓦卡蒂普湖岸", titleEn: "Arrowtown & Queenstown", descZh: "經皇冠山脈或 6 號公路 1.5 小時抵達皇后鎮（雨雪天建議走 6 號公路）。午後搭百年蒸汽船或前往吉布斯頓酒莊。", descEn: "A 1.5-hour drive via Crown Range or SH6 (safer in wet weather) into Queenstown for lakefront cruises or valley wineries.", spots: [{ id: 11, zh: "TSS 百年蒸汽船", en: "TSS Earnslaw Steamship" }, { id: 12, zh: "昂森山谷湯屋", en: "Onsen Hot Pools" }, { id: 15, zh: "吉布斯頓酒莊", en: "Gibbston Wine Tour" }] },
      { town: "queenstown", titleZh: "米佛峽灣全日自然巡航", titleEn: "Milford Sound Full-Day Excursion", descZh: "深入峽灣國家公園仰望教冠峰與瀑布峭壁。峽灣降雨反而會出現數百道飛瀑；若想省去長途車程可選單程觀光小飛機。", descEn: "Journey into Fiordland beneath Mitre Peak—rainy days bring dramatic waterfalls, or fly one way to save road time.", spots: [{ id: 19, zh: "米佛峽灣自然巡航", en: "Milford Nature Cruise" }, { id: 20, zh: "米佛峽灣獨木舟", en: "Milford Sea Kayaking" }, { id: 27, zh: "米佛峽灣空中往返", en: "Milford Fly-Cruise-Fly" }] },
      { town: "queenstown", titleZh: "皇后鎮晨間收心與返程搭機", titleEn: "Queenstown Morning & Departure", descZh: "清晨在湖岸喝杯咖啡、補買伴手禮，預留兩小時前往皇后鎮機場還車並銜接航班，為七天南島精華畫下從容句點。", descEn: "Enjoy a final lakeside coffee and allow two hours for car return and boarding at Queenstown Airport.", spots: [{ id: 16, zh: "鮑伯峰纜車滑車", en: "Skyline Gondola & Luge" }, { id: 10, zh: "沙特歐瓦噴射船", en: "Shotover Jet Boat" }] }
    ],
    10: [
      { town: "chc", titleZh: "基督城落地與市區休整", titleEn: "Christchurch Arrival", descZh: "落地後於市區調整時差並於大型超市完成基本採買，檢查租車保險與離線地圖。", descEn: "Recover from your flight, stock up on groceries, and verify offline maps before heading south.", spots: [{ id: 31, zh: "阿卡羅阿港灣巡航", en: "Akaroa Cruise" }, { id: 35, zh: "TranzAlpine 高山火車", en: "TranzAlpine Train" }] },
      { town: "tekapo", titleZh: "基督城至蒂卡波湖暗空區", titleEn: "Christchurch to Lake Tekapo", descZh: "沿 8 號公路 3.5 小時抵達蒂卡波，午後湖畔慢走，晚間視雲量參加約翰山觀星或泡溫泉。", descEn: "Drive 3.5 hours along SH8 to Lake Tekapo for lakeside walks and dark-sky stargazing.", spots: [{ id: 3, zh: "約翰山天文台觀星", en: "Mt John Stargazing" }, { id: 4, zh: "蒂卡波湖畔溫泉池", en: "Tekapo Springs" }] },
      { town: "mtcook", titleZh: "庫克山谷第一晚・胡克谷步道", titleEn: "Aoraki / Mt Cook (Night 1)", descZh: "沿牛奶藍普卡基湖進入山谷，走完三座吊橋的胡克谷步道，感受冰河終端湖面冷風。", descEn: "Drive along Lake Pukaki into Mt Cook Village to walk Hooker Valley Track.", spots: [{ id: 6, zh: "胡克谷步道健行", en: "Hooker Valley Track" }, { id: 2, zh: "塔斯曼冰川湖橡皮艇", en: "Tasman Glacier Boat" }] },
      { town: "mtcook", titleZh: "庫克山谷第二晚・冰川飛行彈性日", titleEn: "Aoraki / Mt Cook (Night 2)", descZh: "多留一晚把晴天留給塔斯曼冰川直升機或高地單車道，大幅降低山區天候翻臉的遺憾。", descEn: "A second night protects your Tasman Glacier heli-hike against fast-changing alpine weather.", spots: [{ id: 1, zh: "塔斯曼冰川直升機", en: "Tasman Heli-Hike" }, { id: 5, zh: "南阿爾卑斯雪地降落", en: "Alps Snow Landing" }] },
      { town: "teanau", titleZh: "南下蒂阿瑙與螢火蟲洞", titleEn: "South to Te Anau & Glowworms", descZh: "車程約 4 小時抵達峽灣門戶蒂阿瑙，傍晚搭船進入石灰岩地下河洞穴靜賞藍光螢火蟲。", descEn: "Drive 4 hours to Te Anau and cross the lake at dusk into limestone glowworm caves.", spots: [{ id: 22, zh: "蒂阿瑙螢火蟲洞", en: "Te Anau Glowworm Caves" }, { id: 21, zh: "神奇峽灣過夜船", en: "Doubtful Sound Cruise" }] },
      { town: "queenstown", titleZh: "米佛峽灣早班船後往皇后鎮", titleEn: "Early Milford Cruise to Queenstown", descZh: "清晨七點半出發搭九點前早班船避開大型遊覽車，午後沿 6 號公路開往皇后鎮。", descEn: "Depart Te Anau early for a quiet morning Milford cruise, then drive north to Queenstown.", spots: [{ id: 19, zh: "米佛峽灣自然巡航", en: "Milford Nature Cruise" }, { id: 20, zh: "米佛峽灣獨木舟", en: "Milford Sea Kayaking" }] },
      { town: "queenstown", titleZh: "皇后鎮格萊諾基與昂森湯屋", titleEn: "Glenorchy & Onsen Evening", descZh: "上午沿絕美湖岸公路開往格萊諾基，傍晚回到沙特歐瓦河谷泡木桶湯屋看暮色。", descEn: "Drive the scenic lake road to Glenorchy, returning for sunset at Onsen Hot Pools.", spots: [{ id: 14, zh: "格萊諾基達特河探險", en: "Dart River Wilderness" }, { id: 12, zh: "昂森山谷湯屋", en: "Onsen Hot Pools" }, { id: 11, zh: "TSS 百年蒸汽船", en: "TSS Earnslaw" }] },
      { town: "wanaka", titleZh: "箭鎮秋色與瓦納卡湖岸", titleEn: "Arrowtown & Wānaka", descZh: "離開皇后鎮順遊箭鎮與吉布斯頓酒莊，午後抵達瓦納卡湖畔放慢腳步。", descEn: "Pause in Arrowtown and Gibbston Valley wineries before settling into Wānaka.", spots: [{ id: 15, zh: "吉布斯頓酒莊", en: "Gibbston Wine Tour" }, { id: 18, zh: "羅伊峰日出步道", en: "Roy's Peak Hike" }] },
      { town: "westcoast", titleZh: "哈斯特隘口至西岸雙冰川", titleEn: "Haast Pass to West Coast Glaciers", descZh: "沿 6 號公路穿越瀑布與溫帶雨林，抵達法蘭茲約瑟夫或福斯冰川小鎮，隔早把握晴空飛行。", descEn: "Follow SH6 over Haast Pass through rainforests to Fox and Franz Josef Glacier villages.", spots: [{ id: 23, zh: "法蘭茲約瑟夫冰川", en: "Franz Josef Heli-Hike" }, { id: 24, zh: "福斯冰川冰原漫步", en: "Fox Glacier Heli-Hike" }] },
      { town: "chc", titleZh: "霍基蒂卡峽谷、阿瑟隘口返基督城", titleEn: "Hokitika Gorge & Arthur's Pass", descZh: "途經乳藍色霍基蒂卡峽谷，翻越阿瑟隘口返回基督城還車，完成南島十天完整環線。", descEn: "Stop at milky-blue Hokitika Gorge and cross Arthur's Pass back to Christchurch.", spots: [{ id: 25, zh: "霍基蒂卡峽谷玉石", en: "Hokitika Gorge" }, { id: 28, zh: "西岸雨林樹冠步道", en: "West Coast Treetop" }] }
    ],
    14: [
      { town: "auckland", titleZh: "奧克蘭落地與港灣散步", titleEn: "Auckland Arrival & Harbour", descZh: "抵達北島門戶奧克蘭，傍晚在港灣碼頭散步用餐並調整時差。", descEn: "Arrive in Auckland and unwind with an easy waterfront stroll.", spots: [{ id: 43, zh: "懷赫科島酒莊海岸", en: "Waiheke Island Tour" }, { id: 44, zh: "島嶼灣石中洞巡航", en: "Bay of Islands Cruise" }] },
      { town: "auckland", titleZh: "懷赫科島渡輪與酒莊海岸線", titleEn: "Waiheke Island Ferry & Vineyards", descZh: "搭四十分鐘渡輪前往激流島，結合海灣步道與山坡酒莊午餐，節奏輕鬆。", descEn: "Take the 40-minute ferry to Waiheke Island for coastal trails and hilltop wineries.", spots: [{ id: 43, zh: "懷赫科島酒莊海岸", en: "Waiheke Island Tour" }] },
      { town: "rotorua", titleZh: "哈比屯電影村與懷托摩藍光蟲洞", titleEn: "Hobbiton & Waitomo Caves", descZh: "南下瑪塔瑪塔走進袋底洞牧場，午後轉往懷托摩搭船靜觀地下河藍光螢火蟲。", descEn: "Head south to Hobbiton Movie Set and drift beneath Waitomo's glowing caves.", spots: [{ id: 38, zh: "哈比屯電影村", en: "Hobbiton Movie Set" }, { id: 36, zh: "懷托摩藍光蟲洞", en: "Waitomo Glowworms" }, { id: 37, zh: "懷托摩黑水漂流", en: "Black Water Rafting" }] },
      { town: "rotorua", titleZh: "羅托魯瓦地熱谷與紅木夜燈", titleEn: "Rotorua Geothermal & Redwoods", descZh: "上午走訪懷奧塔普香檳池與蒂普亞毛利文化，夜晚漫步百年紅木樹頂吊橋。", descEn: "Explore Wai-O-Tapu and Te Puia by day, then walk the lit Redwoods bridges at night.", spots: [{ id: 39, zh: "懷奧塔普地熱公園", en: "Wai-O-Tapu Thermal" }, { id: 40, zh: "蒂普亞毛利文化", en: "Te Puia Culture" }, { id: 41, zh: "紅木森林樹頂吊橋", en: "Redwoods Treewalk" }] },
      { town: "chc", titleZh: "北島飛往基督城・銜接南島公路", titleEn: "Fly North to Christchurch", descZh: "搭國內線直飛基督城省去長途拉車與渡輪變數，午後取車採買準備南下。", descEn: "Take a quick domestic flight to Christchurch to maximize your South Island days.", spots: [{ id: 31, zh: "阿卡羅阿港灣巡航", en: "Akaroa Harbour Cruise" }] },
      { town: "tekapo", titleZh: "基督城至蒂卡波湖暗空觀星", titleEn: "Christchurch to Lake Tekapo", descZh: "進入南島高地草原，傍晚守候好牧羊人教堂暮色與約翰山銀河。", descEn: "Drive into the Mackenzie Basin for twilight at Lake Tekapo and Mt John stars.", spots: [{ id: 3, zh: "約翰山天文台觀星", en: "Mt John Stargazing" }, { id: 4, zh: "蒂卡波湖畔溫泉池", en: "Tekapo Springs" }] },
      { town: "mtcook", titleZh: "庫克山谷與胡克谷步道", titleEn: "Aoraki / Mt Cook Valley", descZh: "沿普卡基湖進入國家公園，走進冰河吊橋步道並預留隔早冰川飛行彈性。", descEn: "Walk Hooker Valley Track beneath New Zealand's highest peak.", spots: [{ id: 6, zh: "胡克谷步道健行", en: "Hooker Valley Track" }, { id: 1, zh: "塔斯曼冰川直升機", en: "Tasman Heli-Hike" }] },
      { town: "teanau", titleZh: "南下蒂阿瑙與螢火蟲洞", titleEn: "South to Te Anau", descZh: "穿過內陸山谷抵達蒂阿瑙湖，傍晚探訪石灰岩地下河螢火蟲洞。", descEn: "Journey south to Te Anau for an evening boat trip into the glowworm caves.", spots: [{ id: 22, zh: "蒂阿瑙螢火蟲洞", en: "Te Anau Glowworm Caves" }] },
      { town: "queenstown", titleZh: "米佛峽灣早班船後往皇后鎮", titleEn: "Milford Sound to Queenstown", descZh: "早班船避開人潮深入峽灣峭壁，午後抵達瓦卡蒂普湖畔皇后鎮。", descEn: "Enjoy an early Milford Sound cruise before heading up to Queenstown.", spots: [{ id: 19, zh: "米佛峽灣自然巡航", en: "Milford Nature Cruise" }, { id: 20, zh: "米佛峽灣獨木舟", en: "Milford Sea Kayaking" }] },
      { town: "queenstown", titleZh: "皇后鎮湖岸與戶外體驗日", titleEn: "Queenstown Lakes & Outdoors", descZh: "依旅伴節奏自由安排 TSS 蒸汽船、卡瓦勞彈跳、酒莊或昂森湯屋。", descEn: "Tailor your Queenstown day with TSS Earnslaw, Onsen pools, or canyon adventures.", spots: [{ id: 11, zh: "TSS 百年蒸汽船", en: "TSS Earnslaw" }, { id: 12, zh: "昂森山谷湯屋", en: "Onsen Hot Pools" }, { id: 9, zh: "卡瓦勞大橋彈跳", en: "Kawarau Bungy" }] },
      { town: "wanaka", titleZh: "箭鎮與瓦納卡湖畔慢旅", titleEn: "Arrowtown & Wānaka", descZh: "離開熱鬧的皇后鎮，停靠箭鎮喝杯咖啡後入住安靜的瓦納卡湖畔。", descEn: "Pause in historic Arrowtown before relaxing beside Lake Wānaka.", spots: [{ id: 15, zh: "吉布斯頓酒莊", en: "Gibbston Wine Tour" }, { id: 18, zh: "羅伊峰日出步道", en: "Roy's Peak Hike" }] },
      { town: "westcoast", titleZh: "哈斯特隘口至西岸冰川小鎮", titleEn: "Haast Pass to Glacier Country", descZh: "穿越雨林瀑布公路抵達西岸，留足天候彈性給隔日冰川健行。", descEn: "Drive Haast Pass to the West Coast rainforest and glacier villages.", spots: [{ id: 23, zh: "法蘭茲約瑟夫冰川", en: "Franz Josef Heli-Hike" }, { id: 24, zh: "福斯冰川冰原漫步", en: "Fox Glacier Heli-Hike" }] },
      { town: "westcoast", titleZh: "馬瑟森湖晨霧與霍基蒂卡", titleEn: "Lake Matheson & Hokitika", descZh: "清晨看雪山倒影，午後往北拜訪霍基蒂卡峽谷與玉石工坊。", descEn: "Catch dawn reflections at Lake Matheson, then visit Hokitika Gorge.", spots: [{ id: 25, zh: "霍基蒂卡峽谷玉石", en: "Hokitika Gorge" }, { id: 28, zh: "西岸雨林樹冠步道", en: "West Coast Treetop" }] },
      { town: "chc", titleZh: "阿瑟隘口返回基督城離境", titleEn: "Arthur's Pass to Christchurch", descZh: "穿越阿瑟隘口高山公路返回基督城還車搭機，完成十四天南北雙島完整紀錄。", descEn: "Cross Arthur's Pass back to Christchurch to complete your 14-day journey.", spots: [{ id: 35, zh: "TranzAlpine 高山火車", en: "TranzAlpine Train" }] }
    ]
  }
};
