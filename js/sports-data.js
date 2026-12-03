/**
 * NEXT STOP: NEW ZEALAND — Sports & Active Travel Editorial Data
 * 高爾夫、自行車道與運動賽事深度紀錄，支援類別與強度即時篩選與雙語切換。
 */

window.SPORTS_FILTERS = {
  categories: [
    { id: "all", zh: "全部項目", en: "All Disciplines" },
    { id: "golf", zh: "高爾夫 Golf", en: "Golf" },
    { id: "cycling", zh: "自行車與單車道 Cycling", en: "Cycling & Trails" },
    { id: "events", zh: "運動賽事 Events & Races", en: "Events & Races" }
  ],
  efforts: [
    { id: "all", zh: "全部強度", en: "All Effort Levels" },
    { id: "easy", zh: "輕鬆休閒", en: "Relaxed" },
    { id: "moderate", zh: "中等體能", en: "Moderate" },
    { id: "challenging", zh: "進階挑戰", en: "Challenging" }
  ]
};

const SPIMG = {
  golfCliff: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=80",
  golfAlpine: "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=1400&q=80",
  cycleLake: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1400&q=80",
  cycleForest: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
  eventRun: "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=1400&q=80",
  eventGeo: "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=1400&q=80"
};

window.SPORTS_ITEMS = [
  // --- GOLF ---
  {
    id: "g1", cat: "golf", effort: "moderate", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Sports/Cape%20Kidnappers%20%26%20Kauri%20Cliffs.jpg",
    regionZh: "霍克灣與島嶼灣", regionEn: "Hawke's Bay & Bay of Islands",
    seasonZh: "11 至 4 月", seasonEn: "Nov–Apr",
    terrainZh: "海岸懸崖 ・ 午後海風顯著", terrainEn: "Clifftop ・ Afternoon Sea Breeze",
    titleZh: "拐子角與考里懸崖海岸球場", titleEn: "Cape Kidnappers & Kauri Cliffs",
    descZh: "球道沿太平洋斷崖與深谷脊線延伸，午後海風常讓同一洞的選桿完全改觀。建議預約上午開球，下午順遊霍克灣酒莊或留在懸崖莊園泡湯休整；跨島多段飛行時，現場租借最新款球具往往比拖運球袋更從容。",
    descEn: "Fairways trace Pacific clifftops where afternoon breezes reshape club selection. Book morning tee times, pair afternoons with Hawke's Bay wineries, and rent current-model clubs on site.",
    pairingZh: "上午開球＋午後酒莊餐酒＋懸崖莊園連住兩晚", pairingEn: "Morning tee time + winery lunch + 2-night cliff stay",
    officialUrl: "https://www.robertsonlodges.com/the-lodges/cape-kidnappers/golf",
    linkTextZh: "查看北島海岸莊園住宿", linkTextEn: "View Coastal Sanctuary Stays", linkHref: "./stays.html"
  },
  {
    id: "g2", cat: "golf", effort: "easy", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Millbrook%20Resort.jpg",
    regionZh: "皇后鎮與箭鎮", regionEn: "Queenstown & Arrowtown",
    seasonZh: "10 至 5 月", seasonEn: "Oct–May",
    terrainZh: "高山湖畔 ・ 緩坡谷地", terrainEn: "Alpine Lakefront ・ Rolling Valley",
    titleZh: "傑克角與米爾布魯克山谷球場", titleEn: "Jack's Point & Millbrook Resort",
    descZh: "傑克角緊貼卓越山脈與瓦卡蒂普湖岸，原生地貌幾乎未經人工雕琢；米爾布魯克則坐落箭鎮靜謐山谷。打完十八洞後直接轉往昂森木桶湯屋或吉布斯頓酒莊，是南島最平衡的揮桿休假節奏。",
    descEn: "Jack's Point hugs the Remarkables above Lake Wakatipu, while Millbrook's sheltered Arrowtown valley pairs effortlessly with Onsen Hot Pools and Gibbston vineyards.",
    pairingZh: "18 洞揮桿＋昂森山谷湯屋＋箭鎮晚餐", pairingEn: "18 holes + Onsen Hot Pools + Arrowtown dining",
    officialUrl: "https://www.jackspoint.com/golf",
    linkTextZh: "查看皇后鎮體驗與接駁", linkTextEn: "Explore Queenstown Experiences", linkHref: "./expeditions.html#exp-12"
  },

  // --- CYCLING ---
  {
    id: "c1", cat: "cycling", effort: "moderate", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Sports/Alps%202%20Ocean%20Cycle%20Trail.jpg",
    regionZh: "庫克山至奧瑪魯", regionEn: "Mt Cook to Oamaru",
    seasonZh: "11 至 4 月", seasonEn: "Nov–Apr",
    terrainZh: "緩下坡碎石道 ・ 湖谷側風", terrainEn: "Gentle Descent ・ Valley Winds",
    titleZh: "阿爾卑斯山至海洋單車道（Alps 2 Ocean）", titleEn: "Alps 2 Ocean Cycle Trail",
    descZh: "從南阿爾卑斯山麓沿普卡基湖牛奶藍湖岸一路騎向東岸，每日分段約 35 至 55 公里。建議預約行李托運與電輔車（E-Bike）租借，遇上湖谷逆風時依然能維持穩定節奏，傍晚輕鬆入住湖畔旅宿。",
    descEn: "Ride 35–55 km daily from the Southern Alps foothills along turquoise Lake Pukaki toward the Pacific. Luggage transfers and e-bikes keep valley headwinds effortless.",
    pairingZh: "電輔車＋行李托運＋蒂卡波／庫克山湖畔住宿", pairingEn: "E-bike + luggage transfer + alpine lake stays",
    officialUrl: "https://www.alps2ocean.com/",
    linkTextZh: "查看阿爾卑斯山單車體驗", linkTextEn: "View Alps 2 Ocean Experience", linkHref: "./expeditions.html#exp-8"
  },
  {
    id: "c2", cat: "cycling", effort: "challenging", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Sports/Whakarewarewa%20Redwoods%20Mountain%20Biking.jpg",
    regionZh: "羅托魯瓦", regionEn: "Rotorua",
    seasonZh: "全年皆宜", seasonEn: "Year-Round",
    terrainZh: "火山灰林道 ・ Grade 2 至 6", terrainEn: "Volcanic Loam ・ Grades 2–6",
    titleZh: "羅托魯瓦紅木森林山地單車路網", titleEn: "Whakarewarewa Redwoods Mountain Biking",
    descZh: "火山灰土壤讓林道雨後依然具備極佳抓地力。可搭乘林道接駁車直上高點，依自身技術選擇流暢林徑，騎完直接泡進羅托魯瓦地熱溫泉舒緩腿部疲勞。",
    descEn: "Fast-draining volcanic soil delivers year-round traction. Ride shuttles to upper trailheads, then soak in Rotorua's geothermal mineral pools afterward.",
    pairingZh: "林道接駁車＋午後地熱溫泉恢復", pairingEn: "Trail shuttle + afternoon geothermal soak",
    officialUrl: "https://www.whakarewarewaforest.nz/",
    linkTextZh: "查看羅托魯瓦地熱與林道", linkTextEn: "Explore Rotorua Experiences", linkHref: "./expeditions.html#exp-41"
  },

  // --- EVENTS & RACES ---
  {
    id: "e1", cat: "events", effort: "moderate", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Sports/Queenstown%20International%20Marathon.jpg",
    regionZh: "皇后鎮與箭鎮", regionEn: "Queenstown & Arrowtown",
    seasonZh: "每年 11 月", seasonEn: "Every November",
    terrainZh: "湖岸平緩碎石徑 ・ 春末涼爽", terrainEn: "Flat Gravel Trails ・ Crisp Spring",
    titleZh: "皇后鎮馬拉松與半馬（Queenstown Marathon）", titleEn: "Queenstown International Marathon",
    descZh: "賽道串聯箭鎮、海斯湖與瓦卡蒂普湖岸。賽事週末房源極度緊俏，建議提早半年確認報名與住宿，賽後預留兩天泡湯與慢遊格萊諾基，把完賽喜悅延伸成完整假期。",
    descEn: "Flat gravel trails link Arrowtown, Lake Hayes, and Lake Wakatipu. Book rooms six months ahead and keep two post-race recovery days.",
    pairingZh: "提早半年訂房＋賽後兩天泡湯與湖岸慢旅", pairingEn: "Book 6 months ahead + 2 recovery days",
    officialUrl: "https://queenstown-marathon.co.nz/",
    linkTextZh: "規劃賽後南島慢旅路線", linkTextEn: "Plan Post-Race Itinerary", linkHref: "./itineraries.html"
  },
  {
    id: "e2", cat: "events", effort: "challenging", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Sports/Hilton%20Lake%20Taupo.jpg",
    regionZh: "陶波湖", regionEn: "Lake Taupō",
    seasonZh: "每年 11 月底", seasonEn: "Late November",
    terrainZh: "160 km 環湖公路 ・ 丘陵起伏", terrainEn: "160 km Rolling Volcanic Loop",
    titleZh: "陶波湖環湖單車賽（Lake Taupō Cycle Challenge）", titleEn: "Lake Taupō Cycle Challenge",
    descZh: "紐西蘭歷史最悠久的環湖公路單車盛事，沿途經過火山湖岸與鄉間丘陵。海外車友可於奧克蘭或陶波預訂公路車租借，賽後順遊羅托魯瓦地熱谷與胡卡瀑布。",
    descEn: "New Zealand's premier 160 km volcanic lake ride. Reserve road bike rentals early in Auckland or Taupō and recover in Rotorua's hot springs.",
    pairingZh: "當地租公路車＋賽後順遊羅托魯瓦地熱", pairingEn: "Local road-bike hire + Rotorua recovery",
    officialUrl: "https://www.cyclechallenge.com/",
    linkTextZh: "查看北島公路自駕筆記", linkTextEn: "Read Highway Road Notes", linkHref: "./self-drive.html"
  }
];

window.SPORTS_LOGISTICS = {
  flights: {
    eyebrowZh: "01 / GLOBAL LONG-HAUL & PREMIUM CABINS",
    eyebrowEn: "01 / GLOBAL LONG-HAUL & PREMIUM CABINS",
    titleZh: "亞洲與歐美往返紐西蘭長程航空選擇",
    titleEn: "Premium Asia, North America & Europe Flights",
    descZh: "長程飛行後若要立刻展開揮桿或騎行，艙等休息品質與行李額度至關重要。亞洲出發可選紐西蘭航空（台北直飛奧克蘭）、新加坡航空與國泰航空；歐美出發則以聯合航空（United）、加拿大航空（Air Canada）、澳洲航空（Qantas）與阿聯酋航空（Emirates）經洛杉磯、舊金山、溫哥華或杜拜銜接奧克蘭與基督城最為順暢。實際運動器材額度均以各航空與票價方案為準。",
    descEn: "Arriving rested matters when tee times or race days follow your flight. From Asia, Air New Zealand, Singapore Airlines, and Cathay Pacific lead; from North America and Europe, United, Air Canada, Qantas, and Emirates offer smooth premium-cabin hubs via LAX, SFO, YVR, or Dubai into Auckland and Christchurch.",
    ctaZh: "前往 Trip 航班查詢與預訂",
    ctaEn: "Search Global Flights",
    urlZh: "https://tw.trip.com/flights/?subid=nsnz_sports_flights_zh",
    urlEn: "https://www.trip.com/flights/?subid=nsnz_sports_flights_en"
  },
  gear: {
    eyebrowZh: "02 / OVERSIZED SPORTS BAGGAGE",
    eyebrowEn: "02 / OVERSIZED SPORTS BAGGAGE",
    titleZh: "高爾夫球具與自行車托運規範",
    titleEn: "Golf Bag & Bicycle Carriage Notes",
    golfTitleZh: "高爾夫球具托運與當地包車",
    golfTitleEn: "Golf Equipment & Club Transfers",
    golfDescZh: "多數國際航線允許將一套球桿與球鞋裝入硬殼或加厚航空旅行袋（單件上限多為 23 公斤），建議於球頭處加裝支撐桿緩衝。",
    golfDescEn: "Most long-haul fares accept one golf bag plus shoes inside a padded or hard travel cover (typically up to 23 kg). Use a stiff-arm protector around driver heads.",
    golfLinkZh: "查看球場專車接駁與球具租借",
    golfLinkEn: "View Golf Transfers & Club Hire",
    golfGygUrl: "",
    golfViatorUrl: "",
    golfFallbackUrl: "https://www.getyourguide.com/s/?q=New+Zealand+private+transfer+golf",
    bikeTitleZh: "自行車裝箱與單車道接駁",
    bikeTitleEn: "Bicycle Transport & Trail Shuttles",
    bikeDescZh: "須裝入硬殼單車箱或專用攜車袋，龍頭轉正、拆踏板並適度洩壓；CO2 氣瓶與電子變速鋰電池須遵守航空規範，起飛前請向航空公司確認機型貨艙限制。",
    bikeDescEn: "Pack in a hard bike box or padded bag with handlebars turned, pedals removed, and tyres deflated. Verify CO2 cartridge, e-shifting battery, and aircraft hold limits beforehand.",
    bikeLinkZh: "查看電輔車租借與單車行李托運",
    bikeLinkEn: "View E-Bike Hire & Luggage Shuttles",
    bikeGygUrl: "",
    bikeViatorUrl: "",
    bikeFallbackUrl: "https://www.getyourguide.com/s/?q=New+Zealand+e-bike+hire+shuttle"
  },
  transfer: {
    img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1600&q=80",
    eyebrowZh: "03 / OVERSIZED AIRPORT TRANSFER",
    eyebrowEn: "03 / OVERSIZED AIRPORT TRANSFER",
    titleZh: "落地後：機場大件包車直送飯店",
    titleEn: "Arrival: Private Oversized Gear Transfer",
    descZh: "硬殼單車箱與高爾夫球袋免搬運，出關直達飯店與度假村。",
    descEn: "Skip taxi limits—private spacious vans deliver your bike boxes and golf bags straight to your lodge.",
    ctaZh: "預約機場包車直送飯店",
    ctaEn: "Reserve Private Gear Transfer",
    urlZh: "https://tw.trip.com/airport-transfers/?subid=nsnz_sports_transfer_zh",
    urlEn: "https://www.trip.com/airport-transfers/?subid=nsnz_sports_transfer_en"
  }
};

/* =========================================================================
   ATHLETE & GOLFER SANCTUARIES (運動旅人專屬飯店推薦)
   -------------------------------------------------------------------------
   Travelpayouts 雙平台跳轉連結設定說明（僅供開發與維運參考，不顯示於前台）：
   - tpTripUrl    : 填入於 Travelpayouts 後台產生的 Trip.com 追蹤網址
                    （可加上 &subid=nsnz_sports_<hotel_id>_trip 以便區分成效）
   - tpBookingUrl : 填入於 Travelpayouts 後台產生的 Booking.com 追蹤網址
                    （可加上 &subid=nsnz_sports_<hotel_id>_booking 以便區分成效）
   ========================================================================= */
window.SPORTS_HOTEL_FILTERS = [
  { id: "all", zh: "全部住宿", en: "All Sanctuaries" },
  { id: "golf", zh: "高爾夫球場旁", en: "Course-Side Golf" },
  { id: "cycling", zh: "自行車友善旅宿", en: "Cycle-Friendly Stays" },
  { id: "events", zh: "賽事與賽後恢復", en: "Race & Recovery" }
];

window.SPORTS_HOTELS = [
  {
    id: "millbrook-resort",
    cat: "golf",
    regionZh: "皇后鎮・箭鎮",
    regionEn: "Queenstown · Arrowtown",
    nameZh: "米爾布魯克度假村",
    nameEn: "Millbrook Resort",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Millbrook%20Resort.jpg",
    noteZh: "坐落於卓越山脈腳下的 36 洞錦標賽莊園，房型寬敞且動線平緩，清晨推開門即可看見球道晨霧，是紐西蘭公開賽選手與球友長期偏好的主場基地。",
    noteEn: "Set beneath the Remarkables with 36 championship holes, offering generous suite layouts and calm morning fairway views favored by New Zealand Open regulars.",
    gearZh: "專屬球袋寄放與球車接駁動線，套房入口寬敞便於放置硬殼球袋箱",
    gearEn: "Dedicated bag storage, buggy access, and wide suite entries for hard travel cases",
    distanceZh: "步行 3 分鐘即達會館、練習果嶺與第一洞開球台",
    distanceEn: "3-minute walk to the clubhouse, practice greens, and first tee",
    recoveryZh: "附設戶外恆溫泳池、日式湯泉區、水療中心與清早開球早餐服務",
    recoveryEn: "Heated outdoor pool, Japanese hot pools, spa, and early tee-time breakfast",
    // Travelpayouts Trip.com 追蹤網址（請替換為實際 deep link 並附帶 subid）
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_millbrook_trip",
    // Travelpayouts Booking.com 追蹤網址（請替換為實際 deep link 並附帶 subid）
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Millbrook+Resort+Arrowtown&subid=nsnz_sports_millbrook_booking"
  },
  {
    id: "cape-kidnappers",
    cat: "golf",
    regionZh: "霍克灣・北島東岸",
    regionEn: "Hawke's Bay · North Island",
    nameZh: "拐子角莊園旅宿",
    nameEn: "Rosewood Cape Kidnappers",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Rosewood%20Cape%20Kidnappers.jpg",
    noteZh: "座落於太平洋海崖牧場之上，將世界百大懸崖球場與莊園級餐飲收進同一座園區，免去每日往返市區的舟車勞頓，適合專注揮桿與海風放空。",
    noteEn: "Perched above dramatic Pacific cliffs, pairing a world-top-100 course with estate dining so players stay steps from the fairways without daily transfers.",
    gearZh: "會館專人清潔並保管球具，提供每日開球前球車裝載服務",
    gearEn: "Clubhouse club-cleaning, overnight storage, and pre-round cart loading",
    distanceZh: "園區內接駁車 4 分鐘直達 Tom Doak 設計懸崖球場會館",
    distanceEn: "4-minute estate shuttle directly to the Tom Doak clifftop clubhouse",
    recoveryZh: "崖景無邊際恆溫池、深層運動按摩芳療與當地酒莊晚間餐桌",
    recoveryEn: "Clifftop infinity pool, deep-tissue sports massage, and Hawke's Bay estate dining",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_kidnappers_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Cape+Kidnappers+Hawkes+Bay&subid=nsnz_sports_kidnappers_booking"
  },
  {
    id: "kinloch-manor",
    cat: "golf",
    regionZh: "陶波湖・北島中部",
    regionEn: "Lake Taupō · Central North Island",
    nameZh: "金洛克莊園別墅",
    nameEn: "The Kinloch Manor & Villas",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Sports/Rosewood%20Cape%20Kidnappers.jpg",
    noteZh: "俯瞰 Jack Nicklaus 設計的內陸林克斯球場與陶波湖面，現代石造別墅保有極高隱私度，適合四位球友同行包棟並共享客廳壁爐。",
    noteEn: "Overlooking Jack Nicklaus's inland links and Lake Taupō, with stone villas ideal for four-ball groups seeking privacy and shared hearth spaces.",
    gearZh: "別墅獨立車庫與前廊空間，可同時收納四組球袋與大件行李",
    gearEn: "Private villa garages and foyers easily accommodating four golf bags and luggage",
    distanceZh: "緊鄰 Kinloch Club 球道，步行即可抵達練習區與會館",
    distanceEn: "Bordering The Kinloch Club fairways, within walking distance of the clubhouse",
    recoveryZh: "房內深浸浴缸、莊園有機餐飲與高蛋白賽前早餐客製",
    recoveryEn: "Deep soaking tubs, estate-to-plate dining, and tailored early golfer breakfasts",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_kinloch_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=The+Kinloch+Manor+Taupo&subid=nsnz_sports_kinloch_booking"
  },
  {
    id: "olivers-clyde",
    cat: "cycling",
    regionZh: "克萊德・中奧塔哥",
    regionEn: "Clyde · Central Otago",
    nameZh: "奧利佛歷史旅宿",
    nameEn: "Olivers Central Otago",
    img: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1400&q=85",
    noteZh: "由 1860 年代石砌馬廄與麵包坊改建而成，位於中奧塔哥鐵路單車道起點核心，對多日長途騎乘者而言，是出發前整裝與完賽後慶功的理想據點。",
    noteEn: "Restored 1860s stone stables at the gateway of the Otago Central Rail Trail, prized by multi-day riders for effortless staging and post-ride hospitality.",
    gearZh: "備有上鎖室內單車室、電輔車充電座與庭院簡易沖洗水線",
    gearEn: "Locked indoor bike room, e-bike charging points, and courtyard wash-down hose",
    distanceZh: "出門騎行 2 分鐘即接上中奧塔哥鐵路單車道與鄧斯坦湖單車道",
    distanceEn: "2-minute pedal to both the Otago Central Rail Trail and Lake Dunstan Trail",
    recoveryZh: "附設手工烘焙早午餐、精釀啤酒餐館與自助洗衣烘衣設備",
    recoveryEn: "Artisan bakery breakfasts, craft brewery dining, and rider laundry facilities",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_olivers_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Olivers+Central+Otago+Clyde&subid=nsnz_sports_olivers_booking"
  },
  {
    id: "sudima-rotorua",
    cat: "cycling",
    regionZh: "羅托魯瓦・北島中部",
    regionEn: "Rotorua · Central North Island",
    nameZh: "羅托魯瓦蘇迪瑪湖畔飯店",
    nameEn: "Sudima Lake Rotorua",
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=85",
    noteZh: "緊鄰羅托魯瓦湖與紅木森林林道圈，對攜帶登山車或租借電輔車的旅人極為友善，騎完泥濘林道後能直接回到飯店泡湯舒緩雙腿。",
    noteEn: "Positioned beside Lake Rotorua with swift access to Whakarewarewa Redwood trails, offering practical bike care and geothermal recovery under one roof.",
    gearZh: "提供上鎖單車停放區、簡易打氣與一樓無階梯進出動線",
    gearEn: "Secure locked bike storage, floor pumps, and step-free ground-floor access",
    distanceZh: "車程 8 分鐘可達紅木森林登山車公園起點與租車中心",
    distanceEn: "8-minute drive to Whakarewarewa Forest MTB trailheads and rental hubs",
    recoveryZh: "館內設有地熱恆溫泳池、私人溫泉泡池與自助洗衣間",
    recoveryEn: "On-site geothermal heated pool, private spa pools, and guest laundry",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_sudima_rotorua_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Sudima+Lake+Rotorua&subid=nsnz_sports_sudima_rotorua_booking"
  },
  {
    id: "the-rees-queenstown",
    cat: "events",
    regionZh: "皇后鎮・瓦卡蒂普湖",
    regionEn: "Queenstown · Lake Wakatipu",
    nameZh: "皇后鎮里斯湖畔飯店",
    nameEn: "The Rees Hotel Queenstown",
    img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1400&q=85",
    noteZh: "位於瓦卡蒂普湖岸靜謐路段，既避開鎮中心夜間喧鬧，又方便於皇后鎮馬拉松與越野賽清晨搭車前往起點，湖景公寓房型特別適合長住備賽。",
    noteEn: "Quietly positioned along Lake Wakatipu away from downtown noise, with lake-view apartments well suited to Queenstown Marathon and alpine trail runners.",
    gearZh: "地下停車場與電梯直達公寓樓層，方便搬運單車箱與賽事裝備袋",
    gearEn: "Underground parking with direct lift access for bike boxes and race gear bags",
    distanceZh: "鄰近湖濱跑道，車程 5 分鐘可達皇后鎮市區賽事接駁點",
    distanceEn: "Steps from the lakeside running track and 5 minutes from marathon shuttle hubs",
    recoveryZh: "公寓房附全套廚房與洗烘衣機，另設健身房與賽前早鳥早餐盒",
    recoveryEn: "In-room kitchens and washer-dryers, fitness room, and early race-morning breakfast",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_therees_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=The+Rees+Hotel+Queenstown&subid=nsnz_sports_therees_booking"
  },
  {
    id: "hilton-taupo",
    cat: "events",
    regionZh: "陶波・北島中部",
    regionEn: "Taupō · Central North Island",
    nameZh: "陶波希爾頓溫泉飯店",
    nameEn: "Hilton Lake Taupo",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Hilton%20Lake%20Taupo.jpg",
    noteZh: "長期為 IRONMAN New Zealand 與陶波環湖單車賽選手的熱門下榻點，寬敞園區便於組裝三鐵車，賽後直接浸入天然地熱泳池恢復體能。",
    noteEn: "A longstanding base for IRONMAN New Zealand and Lake Taupō Cycle Challenge athletes, combining spacious bike-assembly rooms with geothermal recovery.",
    gearZh: "套房空間寬敞可於室內組裝三鐵車，並提供賽事期間專屬裝備寄放",
    gearEn: "Generous suites for indoor tri-bike assembly plus race-week gear storage",
    distanceZh: "車程 7 分鐘直達陶波湖畔轉換區與起終點會場",
    distanceEn: "7-minute drive to Lake Taupō transition zones and race start/finish",
    recoveryZh: "戶外天然地熱恆溫泳池、桑拿烤箱、網球場與高碳水賽前餐食",
    recoveryEn: "Geothermal heated outdoor pool, sauna, tennis courts, and pre-race dining",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_sports_hilton_taupo_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Hilton+Lake+Taupo&subid=nsnz_sports_hilton_taupo_booking"
  }
];
