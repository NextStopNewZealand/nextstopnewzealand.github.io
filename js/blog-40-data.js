/**
 * NEXT STOP: NEW ZEALAND — Bilingual Editorial Field Articles
 * 全站雙語深度旅誌資料：每篇含 GEO 事實句導言、結構化正文、FAQ、
 * 3 間對應餐廳／咖啡館與 3 間精選旅宿（Trip.com 優先＋Booking.com）。
 */

window.BLOG_CATEGORIES = [
  { id: "all", zh: "全部文章", en: "All Articles" },
  { id: "flights", zh: "航班與入境", en: "Flights & Entry" },
  { id: "routes", zh: "路線與四季", en: "Routes & Seasons" },
  { id: "driving", zh: "公路與渡輪", en: "Self-Drive & Ferries" },
  { id: "campervan", zh: "露營車與營地", en: "Campervans & Camps" },
  { id: "remote", zh: "遠端旅居", en: "Remote Living" },
  { id: "locals", zh: "在地角落", en: "Locals' Corners" },
  { id: "dining", zh: "餐桌與酒莊", en: "Dining & Wine" },
  { id: "self-drive", zh: "自駕攻略", en: "Self-Drive Guides" },
  { id: "sports", zh: "戶外與健行", en: "Outdoor & Hiking" }
];

const B_IMGS = {
  flights: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=85",
  routes: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
  driving: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1400&q=85",
  campervan: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1400&q=85",
  remote: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
  locals: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85",
  dining: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85",
  fiord: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85",
  stars: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",
  forest: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85"
};

const DINING_POOLS = {
  north: [
    {
      nameEn: "Amano",
      nameZh: "奧克蘭布里托馬特烘焙與餐酒",
      area: "Auckland",
      img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
      noteZh: "現烤酸種可頌與紐西蘭當季海產手工義大利麵，從清晨營業至深夜。",
      noteEn: "House-milled sourdough pastries by morning and seasonal NZ seafood pasta by night."
    },
    {
      nameEn: "Havana Coffee Works",
      nameZh: "威靈頓經典獨立烘焙館",
      area: "Wellington",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
      noteZh: "威靈頓最具代表性的烘焙廠咖啡館，推薦點一杯絲滑 Flat White。",
      noteEn: "Iconic Wellington roastery serving velvety Flat Whites in a bright industrial hall."
    },
    {
      nameEn: "Depot Eatery",
      nameZh: "奧克蘭生蠔與炭烤小館",
      area: "Auckland",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
      noteZh: "現開紐西蘭生蠔、炭烤鯛魚滑堡與輕鬆自在的吧台餐酒氛圍。",
      noteEn: "Freshly shucked NZ oysters, charcoal-grilled snapper sliders, and lively counter dining."
    }
  ],
  south: [
    {
      nameEn: "Fergbaker",
      nameZh: "皇后鎮清晨肉派與烘焙坊",
      area: "Queenstown",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
      noteZh: "清晨六點半出爐的鹿肉派與酸種麵包，出發自駕前的最佳補給。",
      noteEn: "Early-morning venison pies and crusty sourdough loaves right before hitting the highway."
    },
    {
      nameEn: "Kika",
      nameZh: "瓦納卡當季共享餐桌",
      area: "Wānaka",
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85",
      noteZh: "以中奧塔哥當季農產與慢燉羊肉打造的精緻小盤共享料理。",
      noteEn: "Refined sharing plates built around Central Otago produce and slow-cooked lamb."
    },
    {
      nameEn: "C1 Espresso",
      nameZh: "基督城市中心歷史郵局咖啡館",
      area: "Christchurch",
      img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=85",
      noteZh: "由舊郵局改造的挑高烘焙空間，適合南島起終點停留喝杯長黑咖啡。",
      noteEn: "High-ceilinged former post office café ideal for a calm morning long black in Christchurch."
    }
  ],
  highway: [
    {
      nameEn: "Fairlie Bakehouse",
      nameZh: "費爾利公路人氣肉派坊",
      area: "Fairlie",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
      noteZh: "基督城往蒂卡波必停的豬五花蘋果派與鮭魚培根派，酥皮層次分明。",
      noteEn: "Beloved SH79 highway stop famed for pork belly & apple and salmon pies."
    },
    {
      nameEn: "The Astro Cafe",
      nameZh: "約翰山暗空觀景咖啡館",
      area: "Lake Tekapo",
      img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",
      noteZh: "俯瞰蒂卡波湖與南阿爾卑斯山的 360 度玻璃窗景咖啡席。",
      noteEn: "360-degree glass-walled hilltop café overlooking turquoise Lake Tekapo."
    },
    {
      nameEn: "Miles Better Pies",
      nameZh: "蒂阿瑙峽灣口手工肉派",
      area: "Te Anau",
      img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
      noteZh: "進入米佛公路前必買的熱騰騰鹿肉派，全線無餐廳時的最佳行動糧。",
      noteEn: "Classic Te Anau venison pie stop before driving the signal-free Milford Road."
    }
  ],
  wine: [
    {
      nameEn: "Amisfield Bistro",
      nameZh: "皇后鎮湖畔石屋酒莊餐廳",
      area: "Queenstown",
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85",
      noteZh: "俯瞰海斯湖的石砌酒莊餐桌，以中奧塔哥黑皮諾搭配當季野味。",
      noteEn: "Stone-walled cellar door overlooking Lake Hayes pairing Central Otago Pinot Noir with wild produce."
    },
    {
      nameEn: "Craggy Range Restaurant",
      nameZh: "霍克灣蒂馬塔峰酒莊餐廳",
      area: "Hawke's Bay",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
      noteZh: "背倚蒂馬塔峰石灰岩山壁的北島旗艦酒莊，以木火料理與希哈紅酒聞名。",
      noteEn: "Flagship Hawke's Bay estate beneath Te Mata Peak famed for wood-fired cooking and Syrah."
    },
    {
      nameEn: "Cloudy Bay Shed",
      nameZh: "馬爾堡白蘇維濃品酒室",
      area: "Marlborough",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
      noteZh: "葡萄園草坪間的開闊品酒空間，感受紐西蘭最具代表性的清爽白蘇維濃。",
      noteEn: "Airy vineyard tasting room showcasing Marlborough's crisp benchmark Sauvignon Blanc."
    }
  ]
};

const STAY_POOLS = {
  north: [
    { nameZh: "奧克蘭布里托馬特設計飯店", nameEn: "The Hotel Britomart", regionZh: "奧克蘭", regionEn: "Auckland" },
    { nameZh: "威靈頓海港橡樹套房公寓", nameEn: "Oaks Wellington Hotel", regionZh: "威靈頓", regionEn: "Wellington" },
    { nameZh: "奧克蘭海港服務式公寓", nameEn: "Quest on Queen Serviced Apartments", regionZh: "奧克蘭", regionEn: "Auckland" }
  ],
  south: [
    { nameZh: "皇后鎮里斯湖景飯店", nameEn: "The Rees Hotel Queenstown", regionZh: "皇后鎮", regionEn: "Queenstown" },
    { nameZh: "瓦納卡水岸靜謐公寓", nameEn: "Edgewater Lake Wānaka", regionZh: "瓦納卡", regionEn: "Wānaka" },
    { nameZh: "庫克山隱士景觀飯店", nameEn: "The Hermitage Hotel Aoraki Mount Cook", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" }
  ],
  budget: [
    { nameZh: "基督城卡舍爾簡約旅居飯店", nameEn: "BreakFree on Cashel", regionZh: "基督城", regionEn: "Christchurch" },
    { nameZh: "基督城大教堂廣場服務式公寓", nameEn: "Quest Cathedral Junction", regionZh: "基督城", regionEn: "Christchurch" },
    { nameZh: "皇后鎮松林靜謐長住公寓", nameEn: "Pinewood Lodge & Apartments", regionZh: "皇后鎮", regionEn: "Queenstown" }
  ],
  scenic: [
    { nameZh: "蒂卡波湖畔景觀套房", nameEn: "Peppers Bluewater Resort Lake Tekapo", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
    { nameZh: "米爾福德峽灣雨林原木旅宿", nameEn: "Milford Sound Lodge", regionZh: "峽灣國家公園", regionEn: "Fiordland" },
    { nameZh: "米爾布魯克山谷度假村", nameEn: "Millbrook Resort Arrowtown", regionZh: "箭鎮", regionEn: "Arrowtown" }
  ]
};

const RAW_40 = [
  // A. 跨區航班、轉機與入境實務（6 篇）
  ["flights-compare", "flights", "2026-04-01", B_IMGS.flights, "north", "north",
    "亞洲與歐美出發飛往紐西蘭航線比較", "Comparing Asia, North America & Europe Flights to New Zealand",
    "整理直飛、經澳洲／新加坡／香港或跨洋中轉的飛行時數、票價結構與時差調適重點。",
    "Flight durations, transit trade-offs via Australia, Singapore, Hong Kong, or US hubs, and jet-lag pacing.",
    "由亞洲直飛奧克蘭約 10.5 至 11.5 小時，歐美跨洋航線多為 13 至 24 小時；落地首日建議安排輕量市區步行而非立即長途自駕。",
    "Direct flights from East Asia to Auckland take 10.5–11.5 hours, while US and European routes span 13–24 hours; avoid long rural drives on arrival day."],
  ["akl-chc-transfer", "flights", "2026-04-03", B_IMGS.routes, "north", "north",
    "奧克蘭與基督城國際轉國內航廈實錄", "Auckland & Christchurch International-to-Domestic Transfers",
    "實地記錄下機入境、行李領取與重掛、步行或接駁時間，以及國內線銜接緩衝建議。",
    "Arrival immigration, baggage re-check, terminal walking times, and safe domestic connection buffers.",
    "抵達奧克蘭國際航廈後須先完成入境與海關生物安全查驗並領取行李，再步行約 10 分鐘或搭免費接駁車前往國內航廈，建議預留至少 3 小時緩衝。",
    "All international arrivals clear immigration and biosecurity with bags before walking 10 minutes or riding the free bus to Auckland Domestic; allow at least 3 hours."],
  ["nzeta-ivl-nztd", "flights", "2026-04-05", B_IMGS.fiord, "north", "north",
    "紐西蘭 NZeTA、IVL 保育稅與旅客聲明（NZTD）核對筆記", "NZeTA, IVL Conservation Levy & NZTD Arrival Declaration Notes",
    "出發前申請時機、數位申報流程與常見容易漏填的欄位提醒。",
    "Application timing, digital arrival declaration steps, and commonly missed fields before departure.",
    "免簽國旅客出發前須透過官方 App 申請 NZeTA 並繳納 IVL 保育稅，並於起飛前 24 小時內完成紐西蘭電子旅客聲明（NZTD）。",
    "Visa-waiver travellers must hold an approved NZeTA with IVL levy before boarding and submit the New Zealand Traveller Declaration (NZTD) within 24 hours of flight."],
  ["biosecurity-customs", "flights", "2026-04-07", B_IMGS.driving, "north", "south",
    "紐西蘭海關與生物安全檢查實務", "New Zealand Customs & Biosecurity Inspection Notes",
    "登山鞋、露營裝備、蜂蜜、堅果與藥品等攜帶邊界，以及主動申報的重要性。",
    "Practical boundaries for hiking boots, camping gear, food, and medication — and why declaring saves time.",
    "紐西蘭對土壤、種子與蜂產品採取零容忍生物安全查驗；登山鞋底與帳篷務必刷洗乾淨並主動申報，未申報將面臨即時罰款。",
    "New Zealand enforces strict biosecurity on soil, seeds, and bee products; clean all hiking boots and tents thoroughly and always declare when uncertain."],
  ["longhaul-lounge-rest", "flights", "2026-04-09", B_IMGS.flights, "north", "north",
    "長途飛往南半球機上休息與貴賓室觀察", "Long-Haul Overnight Rest & Transit Lounge Observations",
    "跨夜飛行睡眠安排、機艙保濕與長程轉機機場貴賓室的休息節奏。",
    "Overnight sleep pacing, cabin hydration, and making the most of long-haul transit lounges.",
    "飛往紐西蘭多為跨夜航班，上機後立即將手錶調為紐西蘭時間、減少酒精攝取並於轉機淋浴，能顯著縮短落地後的疲勞期。",
    "Most flights into New Zealand run overnight; switching to NZ time on boarding, staying hydrated, and showering during transit sharply reduces arrival fatigue."],
  ["cashless-supermarkets", "flights", "2026-04-11", B_IMGS.dining, "south", "budget",
    "紐西蘭無現金支付、超市採買與日常開銷", "Cashless Payments, Supermarkets & Daily Living Costs in NZ",
    "信用卡與行動支付普及度，以及 Pak'nSAVE、Woolworths、New World 的定位與採買策略。",
    "Contactless payment norms and how Pak'nSAVE, Woolworths, and New World compare for road-trip groceries.",
    "紐西蘭日常消費高度無現金化，刷卡或 Apple Pay 幾乎全境通行；長途自駕於大城鎮 Pak'nSAVE 一次採買糧食飲水最具預算效益。",
    "New Zealand is overwhelmingly cashless with contactless cards accepted almost everywhere; stocking up at Pak'nSAVE in major towns keeps grocery costs steady."],

  // B. 路線規劃、天數取捨與四季節奏（6 篇）
  ["south-7-10-14-days", "routes", "2026-04-13", B_IMGS.routes, "highway", "south",
    "南島 7 天、10 天與 14 天路線取捨", "South Island 7, 10 & 14-Day Route Trade-Offs",
    "不同天數下哪些路段值得慢留、哪些點位建議果斷割捨，避免每天都在趕車。",
    "What to keep and what to skip across 7, 10, and 14 days so your trip never turns into a rush.",
    "南島 7 天建議專注皇后鎮、瓦納卡與庫克山三角；10 天可延伸西岸冰川或米佛峽灣；14 天方適合完整納入南端海岸或北島。",
    "With 7 days, focus on Queenstown, Wānaka, and Aoraki; 10 days adds glaciers or Milford Sound; 14 days allows a complete southern loop or North Island pairing."],
  ["north-vs-south-island", "routes", "2026-04-15", B_IMGS.fiord, "north", "scenic",
    "南島與北島怎麼選？", "Choosing Between New Zealand's North & South Islands",
    "從火山地熱、毛利文化、海岸步道與高山冰川峽灣出發，幫首訪與重訪旅人做決策。",
    "Weighing geothermal valleys and Māori heritage against alpine glaciers and fiords for first-time or return trips.",
    "北島以火山地熱、毛利文化與城市咖啡海灣見長；南島以冰川湖泊、高山隘口與峽灣地貌為主，天數未滿 10 天建議專注單島。",
    "The North Island shines for geothermal landscapes, Māori culture, and coastal cities; the South Island delivers glaciers and fiords — stick to one island under 10 days."],
  ["four-seasons-rhythm", "routes", "2026-04-17", B_IMGS.stars, "highway", "scenic",
    "紐西蘭四季旅行節奏", "Seasonal Rhythms Across Aotearoa New Zealand",
    "春季融雪與海灣、夏季長日照與湖泊、秋季金黃白楊與林道、冬季高山雪況與保暖準備。",
    "Spring snowmelt, long summer evenings, golden autumn poplars, and winter alpine snow conditions.",
    "紐西蘭 3 至 4 月秋色穩定且日夜溫差宜人，11 月春季魯冰花綻放，12 至 2 月日照長達晚間 9 點，6 至 8 月則為南阿爾卑斯雪季。",
    "March–April brings golden autumn stability, November blooms with lupins, December–February offers 9 PM sunsets, and June–August opens alpine ski season."],
  ["no-car-new-zealand", "routes", "2026-04-19", B_IMGS.routes, "south", "budget",
    "不開車也能玩紐西蘭", "Exploring New Zealand Without Driving",
    "觀光火車、城際巴士、市區步行與在地小團如何串聯皇后鎮、庫克山或北島重點城鎮。",
    "Linking scenic trains, InterCity coaches, walkable towns, and local day tours without renting a car.",
    "透過 TranzAlpine 高山火車、InterCity 城際巴士搭配皇后鎮與蒂卡波在地一日小團，無須自駕即可安全走訪南島核心山海。",
    "Combining the TranzAlpine train, InterCity coaches, and small-group tours from Queenstown or Christchurch lets non-drivers experience core alpine highlights."],
  ["family-slow-itinerary", "routes", "2026-04-21", B_IMGS.locals, "south", "south",
    "親子家庭紐西蘭慢旅路線", "Family Slow-Travel Routes in New Zealand",
    "控制單日車程時數、安排動物互動與平坦湖畔步道，兼顧大人節奏與孩子體力。",
    "Keeping daily drives short with flat lakeside walks, wildlife encounters, and two-night town bases.",
    "親子同遊紐西蘭建議將單日車程控制在 2.5 至 3 小時內，並以兩晚連住減少收行李頻率，優先選擇平坦的胡克谷與瓦納卡湖濱步道。",
    "Family road trips work best under 2.5–3 hours of driving per day, using two-night stays and flat trails like Lake Wānaka and Hooker Valley."],
  ["budget-breakdown-nz", "routes", "2026-04-23", B_IMGS.routes, "south", "budget",
    "紐西蘭自由行預算結構拆解", "Breaking Down an Independent New Zealand Travel Budget",
    "機票、租車與保險、住宿、餐飲與高單價戶外活動的預算分配比例與旺淡季差異。",
    "How flights, car hire, insurance, stays, groceries, and alpine activities split across peak and shoulder seasons.",
    "紐西蘭旅行支出以住宿與租車保險佔比最高；選擇春秋淡季出發、搭配超市自煮與提早預訂冰川直升機，可有效平衡整體預算。",
    "Accommodation and insured car hire form the largest share of NZ travel costs; shoulder-season dates and partial self-catering significantly balance total spend."],

  // C. 公路自駕、山路天氣與渡輪實戰（6 篇）
  ["rhd-bridges-roundabouts", "driving", "2026-04-25", B_IMGS.driving, "highway", "south",
    "紐西蘭右駕、單線橋優先權與圓環禮讓", "Right-Hand Drive, One-Lane Bridges & Roundabout Rules",
    "靠左行駛適應、單線橋紅白箭頭判斷、圓環讓右與速限實務提醒。",
    "Adapting to left-side driving, reading one-lane bridge priority signs, and yielding right at roundabouts.",
    "紐西蘭全境靠左行駛，進圓環一律禮讓右側環內來車；遇單線橋時白色大箭頭方向擁有優先權，紅色小箭頭則須於白線前停讓。",
    "Keep left nationwide, yield to all traffic from the right at roundabouts, and on one-lane bridges obey the large white arrow (priority) vs. small red arrow (give way)."],
  ["map-vs-real-time", "driving", "2026-04-27", B_IMGS.driving, "highway", "scenic",
    "地圖時間不等於實際車程", "Why Map Times Never Equal Real Driving Times in NZ",
    "解釋雙向單線、連續彎道、無超車道與拍照停靠對車程的影響，以及日落前抵達原則。",
    "How two-lane mountain curves, slow vehicles, and scenic stops add 20% to every estimate — and why dusk arrival matters.",
    "紐西蘭多數國道為雙向單線無路燈山路，實際車程普遍比地圖預估多出 20%，規劃每日動線時應確保在日落前抵達當晚城鎮。",
    "Most NZ state highways are unlit two-lane winding roads; real driving times typically exceed map estimates by 20%, making pre-dusk arrival essential."],
  ["rental-insurance-vehicles", "driving", "2026-04-29", B_IMGS.driving, "south", "budget",
    "紐西蘭租車保險與車款挑選", "Choosing Rental Vehicles & Full Insurance in New Zealand",
    "一般轎車、AWD SUV 與零自負額全險差異，以及擋風玻璃、輪胎與碎石路風險留意。",
    "Comparing sedans, AWD SUVs, and zero-excess cover for windscreen chips, tyres, and gravel roads.",
    "南島碎石路與山區飛石頻繁，取車前務必確認保單涵蓋擋風玻璃、輪胎與底盤，並評估零自負額方案以降低現場理賠風險。",
    "Gravel spray and stone chips are common in the South Island; verify windscreen, tyre, and underbody cover before collecting your keys."],
  ["milford-sh94-alpine", "driving", "2026-05-01", B_IMGS.fiord, "highway", "scenic",
    "米佛公路（SH94）與高山隘口自駕筆記", "Driving Milford Road (SH94) & Alpine Passes",
    "山區天氣突變、側風、動物出沒與冬季雪鏈攜帶與檢查重點。",
    "Sudden alpine weather shifts, valley crosswinds, Homer Tunnel signals, and winter snow-chain rules.",
    "米佛公路（SH94）自蒂阿瑙出發後全線無加油站且多數路段無手機訊號，冬季須依法隨車攜帶雪鏈並於出發前確認 NZTA 路況。",
    "SH94 from Te Anau to Milford Sound has no fuel stations and minimal mobile signal; carry winter chains when required and check NZTA before departing."],
  ["cook-strait-ferries", "driving", "2026-05-03", B_IMGS.locals, "north", "north",
    "庫克海峽渡輪（Interislander 與 Bluebridge）實錄", "Crossing Cook Strait on Interislander & Bluebridge Ferries",
    "車輛長度申報、報到時間、海峽航行風景與海象不穩時的暈船準備。",
    "Vehicle length declarations, check-in cutoffs, Marlborough Sounds scenery, and swell preparation.",
    "連結威靈頓與皮克頓的庫克海峽渡輪航程約 3.5 小時，駕車登船須提早 60 至 90 分鐘報到並確認租車公司是否允許原車過海。",
    "Cook Strait ferries between Wellington and Picton take ~3.5 hours; vehicle passengers must check in 60–90 minutes early and confirm rental-car crossing rules."],
  ["fog-wind-road-closures", "driving", "2026-05-05", B_IMGS.driving, "highway", "scenic",
    "遇上濃霧、強風與封路那天", "Handling Fog, High Winds & Highway Closures in NZ",
    "當高山隘口或公路出現警報時，如何查看官方路況並調整隔天動線與住宿。",
    "How to read NZTA and MetService alerts and pivot your route safely when passes close.",
    "遇上強風或暴雪封路時，應以 Waka Kotahi NZTA 與 MetService 官方警報為唯一依據，切勿嘗試繞行未鋪裝小路。",
    "When alpine passes close due to snow or wind, rely strictly on Waka Kotahi NZTA and MetService updates rather than detouring onto unsealed backroads."],

  // D. 露營車生活與營地規範（5 篇）
  ["green-warrant-rules", "campervan", "2026-05-07", B_IMGS.campervan, "highway", "scenic",
    "紐西蘭露營車綠色認證卡與固定式廁所規範", "Green Warrant Self-Contained Campervan Rules in NZ",
    "說明自我容納（Self-Contained）固定式廁所規定與合法過夜地點差異。",
    "Fixed-toilet Green Warrant requirements and where certified vs. non-certified campervans can legally park overnight.",
    "紐西蘭已全面施行固定式馬桶「綠色認證卡（Green Warrant）」規範，未持有效綠卡之露營車禁止於自由露營區過夜。",
    "New Zealand requires a fixed-toilet Green Warrant certification for legal freedom camping; non-certified vehicles must stay at DOC toilet sites or Holiday Parks."],
  ["2berth-vs-4berth", "campervan", "2026-05-09", B_IMGS.campervan, "highway", "south",
    "雙人露營車 vs. 四人車款", "2-Berth vs. 4-Berth Campervans on New Zealand Roads",
    "比較車身大小、床鋪與廚房動線、山路開起來的手感與停車便利度。",
    "Comparing vehicle footprint, bed setup, kitchen space, mountain handling, and town parking.",
    "雙人加高車頂露營車在山路彎道與城鎮停車較為靈活；四人車款車身長逾 7 公尺，具備獨立床鋪但側風影響與渡輪費用較高。",
    "2-berth high-top vans handle alpine bends and town parking easily, while 4-berth motorhomes over 7 m offer fixed beds with higher ferry fees and wind sensitivity."],
  ["doc-vs-holiday-parks", "campervan", "2026-05-11", B_IMGS.campervan, "highway", "scenic",
    "DOC 保育部營地與假日公園（Holiday Parks）比較", "DOC Campsites vs. Holiday Parks in New Zealand",
    "自然營地與有水電、淋浴、洗衣設施的假日公園在價格與體驗上的取捨。",
    "Balancing raw national-park scenery at DOC camps against powered sites, hot showers, and laundries at Holiday Parks.",
    "DOC 營地緊鄰國家公園絕景但多無供電與熱水；建議每 1 至 2 晚交錯入住 Holiday Park 插電營位以補充電力與熱水淋浴。",
    "DOC campsites sit inside stunning landscapes with basic facilities; alternating with powered Holiday Parks every 1–2 nights keeps batteries charged and showers hot."],
  ["dump-station-water-power", "campervan", "2026-05-13", B_IMGS.campervan, "highway", "budget",
    "露營車水電補給與排污站（Dump Station）流程", "Campervan Water, Power & Dump Station Workflow",
    "加水、充電、灰水與黑水排放規範，以及垃圾與環保帶走原則。",
    "Freshwater refills, powered hookups, grey/black water disposal, and Leave No Trace habits.",
    "紐西蘭各城鎮與假日公園皆設有免費公共排污站（Dump Station），嚴禁將灰水或廚餘排入自然水溝，所有垃圾皆須帶至合法回收點。",
    "Free public dump stations operate across NZ towns and Holiday Parks; never drain grey water into roadside gutters and always pack out all rubbish."],
  ["winter-campervan-south", "campervan", "2026-05-15", B_IMGS.stars, "highway", "scenic",
    "秋冬與冬季開露營車玩南島", "Autumn & Winter Campervan Travel in the South Island",
    "車內保暖、駐車暖氣耗電、水管防凍與清晨窗戶除霧的實際做法。",
    "Overnight heating, battery draw, preventing frozen pipes, and clearing morning condensation.",
    "冬季南島夜間氣溫常降至零度以下，開露營車建議每晚入住插電營位以穩定供應暖氣，並於睡前微開通氣窗減少車內結露。",
    "Sub-zero South Island winter nights make powered Holiday Park sites essential for reliable cabin heating, with a cracked roof vent reducing condensation."],

  // E. 數位遊牧與遠端旅居（5 篇）
  ["remote-work-visa-reality", "remote", "2026-05-17", B_IMGS.remote, "north", "budget",
    "紐西蘭遠端工作旅居實錄", "Working Remotely in New Zealand: Visa Boundaries & Reality",
    "在紐西蘭停留期間為海外雇主或客戶遠端工作的簽證界線、停留天數與生活成本。",
    "Legal boundaries for working remotely for overseas employers, stay limits, and realistic monthly budgets.",
    "持訪客簽證或 NZeTA 停留期間可替紐西蘭境外雇主遠端工作，但不得受僱於本地企業或以勞務換宿，並須留意 90/183 天稅務天數。",
    "Visitors on an NZeTA or Visitor Visa may work remotely for overseas employers, never for NZ businesses or labour exchange, while tracking 90/183-day tax thresholds."],
  ["four-cities-remote-compare", "remote", "2026-05-19", B_IMGS.remote, "north", "budget",
    "奧克蘭、威靈頓、基督城與皇后鎮旅居比較", "Auckland, Wellington, Christchurch & Queenstown for Remote Stays",
    "四座城市的咖啡館節奏、城市機能、自然距離與住宿成本差異。",
    "Comparing café culture, urban convenience, outdoor access, and rental costs across NZ's four hubs.",
    "奧克蘭航班最便、威靈頓步行與咖啡最密集、基督城新屋保暖且租金平實、皇后鎮與瓦納卡則坐擁湖山日常但旺季房源緊俏。",
    "Auckland leads on flights, Wellington on walkable cafés, Christchurch on warm affordable homes, and Queenstown/Wānaka on alpine access with tighter peak supply."],
  ["longstay-housing-checklist", "remote", "2026-05-21", B_IMGS.remote, "south", "budget",
    "紐西蘭中長期住宿與租房管道", "Mid-to-Long-Stay Housing & Rental Channels in NZ",
    "短中租公寓、共享居住空間與長住方案，以及確認網路、暖氣與帳單的檢查清單。",
    "Serviced apartments, Trade Me flatshares, and essential checks for fibre, heat pumps, and utilities.",
    "紐西蘭租屋多以週租計價，簽約或預訂長住公寓前務必確認 UFB 光纖寬頻、雙層玻璃、冷暖變頻空調（Heat Pump）與水電帳單歸屬。",
    "NZ rentals are priced weekly; always confirm UFB fibre speed, double glazing, heat pumps, and whether power/internet bills are included before booking."],
  ["timezone-remote-routine", "remote", "2026-05-23", B_IMGS.remote, "north", "budget",
    "跨時區遠端工作者的紐西蘭作息", "Cross-Timezone Routines for Remote Workers in New Zealand",
    "如何在紐西蘭時間安排亞洲或歐美線上會議，並把白天留給步道與海邊。",
    "Structuring async mornings and Asia/US/Europe calls while keeping daylight hours free for trails.",
    "紐西蘭比東亞快 4 至 5 小時，上午適合深度專注或晨間步道，下午銜接亞洲團隊會議，善用夏令長日照下班後仍能漫步海灣。",
    "Running 4–5 hours ahead of East Asia lets remote workers enjoy quiet focused mornings, sync with Asian teams in the afternoon, and still catch evening coastal walks."],
  ["remote-esim-wifi-backup", "remote", "2026-05-25", B_IMGS.remote, "south", "budget",
    "紐西蘭旅居者的行動網路與 eSIM 備援", "Mobile Connectivity, eSIM & Offline Map Backups in NZ",
    "出發前安裝 eSIM、落地啟用、咖啡店／住宿 Wi-Fi 備援與偏遠路段離線地圖搭配。",
    "Pre-departure eSIM setup, arrival roaming activation, UFB Wi-Fi backups, and offline highway maps.",
    "紐西蘭主要城鎮覆蓋高速 UFB 光纖與 4G/5G，出發前安裝 eSIM 並於偏遠峽灣與高山隘口搭配離線地圖，即可確保工作與導航不斷線。",
    "Pairing a pre-installed NZ eSIM with town UFB fibre and offline Google Maps keeps both remote work calls and rural highway navigation uninterrupted."],

  // F. 當地人私房角落與自然禮儀（5 篇）
  ["catlins-southern-coast", "locals", "2026-05-27", B_IMGS.locals, "highway", "scenic",
    "卡特林斯海岸（The Catlins）與南端公路", "The Catlins & Southern Scenic Route Field Notes",
    "少人走的南端海岸線、海獅觀察距離、森林小徑與慢旅節奏。",
    "Quiet southern beaches, sea-lion viewing distances, rainforest waterfalls, and unhurried coastal pacing.",
    "卡特林斯海岸位於南島最南端，沿途人煙稀少且手機訊號微弱；遇見野生海獅或黃眼企鵝時務必保持至少 10 至 20 公尺安靜距離。",
    "The Catlins stretches along the South Island's quiet southern tip; keep a calm 10–20 metre distance from wild sea lions and yellow-eyed penguins."],
  ["golden-bay-tasman", "locals", "2026-05-29", B_IMGS.locals, "south", "scenic",
    "黃金灣（Golden Bay）與塔斯曼西北角", "Golden Bay & the Quiet Tasman Northwest",
    "小鎮生活氣息、清泉與自然環境保護禮儀，感受不趕路的西北角。",
    "Artisan village pace, sacred freshwater springs, and gentle conservation etiquette in the northwest.",
    "翻越塔卡卡山進入黃金灣後節奏瞬間放慢，造訪普普清泉（Te Waikoropupū Springs）時嚴禁觸碰泉水以尊重毛利文化與生態。",
    "Crossing Takaka Hill into Golden Bay slows everything down; never touch the sacred waters of Te Waikoropupū Springs out of cultural and ecological respect."],
  ["coromandel-peninsulas", "locals", "2026-05-31", B_IMGS.locals, "north", "scenic",
    "科羅曼德半島與奧塔哥／班克斯半島", "Coromandel, Banks & Otago Peninsulas Off the Main Loop",
    "少人走的海岸灣澳、午後海風與海獅／海鳥觀察時的安靜距離。",
    "Quiet coastal coves, afternoon sea breezes, and respectful wildlife observation along NZ peninsulas.",
    "半島支線道路多為狹窄山彎，建議預留半天至一整天慢行，於退潮時段探訪海灣並將所有垃圾帶離自然保護區。",
    "Peninsula roads wind tightly above sheltered bays; allow a full unhurried day, time visits for low tide, and pack out everything you bring."],
  ["islands-dark-sky-corners", "locals", "2026-06-02", B_IMGS.stars, "highway", "scenic",
    "離島與低光害星空角落", "Quiet Offshore Islands & Low-Light Dark Sky Corners",
    "搭船前往安靜島嶼或暗空保護區周邊，體驗原生鳥類生態與夜晚星空。",
    "Predator-free native bird sanctuaries by ferry and crystal-clear southern constellations after dusk.",
    "紐西蘭多個無外來掠食者離島登島前須檢查鞋底與背包拉鍊；夜間於暗空保護區觀星請切換紅光手電筒以保護夜視與生態。",
    "Predator-free islands require strict bag and boot checks before boarding; in dark-sky reserves, use red-light torches only to preserve night vision."],
  ["weekend-markets-community", "locals", "2026-06-04", B_IMGS.dining, "north", "south",
    "紐西蘭週末市集與社區日常", "New Zealand Weekend Farmers' Markets & Community Rhythms",
    "逛在地農夫市集、社區運動與文化聖地尊重禮儀，走進當地人的週末生活。",
    "Morning growers' markets, harbourside coffee rituals, and respectful local etiquette.",
    "週六清晨的奧塔哥農夫市集、基督城里卡頓叢林市集與威靈頓海港市集，是認識紐西蘭當季果農與烘焙師最直接的日常窗口。",
    "Saturday morning markets in Dunedin, Christchurch, and Wellington offer the most direct window into seasonal growers, bakers, and neighbourhood life."],

  // G. 餐廳、咖啡館、酒莊與公路餐桌（7 篇）
  ["seasonal-dining-context", "dining", "2026-06-06", B_IMGS.dining, "wine", "south",
    "紐西蘭餐飲指標與當季食材", "New Zealand Seasonal Produce & Contemporary Dining",
    "認識紐西蘭當季海鮮、草飼羊肉與預約制餐桌的飲食脈絡。",
    "Understanding NZ's seasonal seafood, pasture-raised lamb, and reservation-led bistro culture.",
    "紐西蘭當代餐桌重視產地直送與季節性，包含布拉夫生蠔、綠唇貽貝與高地草飼羊肉，熱門主廚餐廳建議提前兩至四週預約。",
    "Contemporary NZ kitchens spotlight Bluff oysters, green-lipped mussels, and high-country lamb; book sought-after bistros 2–4 weeks ahead."],
  ["akl-wlg-food-coffee", "dining", "2026-06-08", B_IMGS.dining, "north", "north",
    "奧克蘭與威靈頓餐飲與咖啡地圖", "Auckland & Wellington Dining and Coffee Notes",
    "海港餐酒館、街區烘焙與適合平日離峰工作的咖啡館觀察。",
    "Harbourside bistros, neighbourhood bakeries, and off-peak coffee spots in NZ's two northern hubs.",
    "奧克蘭餐飲以布里托馬特與龐森比最集中，威靈頓則在古巴街與海港周邊聚集高密度獨立烘焙館與精緻小酒館。",
    "Auckland's dining clusters around Britomart and Ponsonby, while Wellington packs independent roasteries and wine bars along Cuba Street and the waterfront."],
  ["qt-arrowtown-wanaka-food", "dining", "2026-06-10", B_IMGS.dining, "south", "south",
    "皇后鎮、箭鎮與瓦納卡美食紀錄", "Queenstown, Arrowtown & Wānaka Culinary Notes",
    "湖畔與山谷餐廳、酒莊餐酒搭配與小鎮烘焙坊的停留推薦。",
    "Lakeside dining, Gibbston vineyard lunches, and morning bakeries across the Southern Lakes.",
    "南湖區除了知名漢堡與肉派外，箭鎮的精緻小館與瓦納卡湖畔當季共享餐桌更能感受中奧塔哥的風土滋味。",
    "Beyond famous burgers and pies, Arrowtown's intimate bistros and Wānaka's seasonal sharing tables capture Central Otago's culinary depth."],
  ["chc-mid-south-dining", "dining", "2026-06-12", B_IMGS.dining, "highway", "budget",
    "基督城與南島中區餐飲筆記", "Christchurch & Mid-South Island Dining Notes",
    "市集美食、咖啡館與長途自駕路上的正餐與補給站選擇。",
    "Riverside Market staples, city cafés, and reliable highway stops between Christchurch and Tekapo.",
    "基督城河畔市集（Riverside Market）匯聚多元在地攤位，自駕南下途中於費爾利（Fairlie）或傑拉爾丁停留補給最順路。",
    "Christchurch's Riverside Market gathers local producers under one roof, while Geraldine and Fairlie provide the best hot stops heading south."],
  ["pies-fishchips-hokeypokey", "dining", "2026-06-14", B_IMGS.dining, "highway", "south",
    "紐西蘭經典國民小吃與公路點心", "Classic NZ Road-Trip Bites: Meat Pies, Fish & Chips & Hokey Pokey",
    "肉派（Meat Pie）、炸魚薯條與 Hokey Pokey 冰淇淋的在地吃法與挑選心得。",
    "How locals order bakery meat pies, coastal fish and chips, and Hokey Pokey ice cream on the road.",
    "紐西蘭鄉間小鎮烘焙坊清晨出爐的鹿肉或燉牛肉派，搭配海邊現炸藍鱈魚（Blue Cod）與焦糖蜂巢冰淇淋，是公路旅行最道地的味道。",
    "Freshly baked venison or steak-and-cheese pies, coastal Blue Cod fish and chips, and Hokey Pokey ice cream define everyday NZ road-trip dining."],
  ["wine-regions-nz", "dining", "2026-06-16", B_IMGS.dining, "wine", "scenic",
    "馬爾堡、中奧塔哥與霍克斯灣酒莊巡禮", "Marlborough, Central Otago & Hawke's Bay Wine Regions",
    "白蘇維濃、黑皮諾等產區特色與品酒室預約／自駕飲酒提醒。",
    "Sauvignon Blanc, Pinot Noir, and Syrah cellar doors — plus booking tips and strict drink-driving limits.",
    "馬爾堡以白蘇維濃聞名、中奧塔哥盛產冷涼氣候黑皮諾、霍克斯灣則擅長希哈與波爾多混釀；自駕造訪酒莊務必安排指定駕駛或包車。",
    "Marlborough leads on Sauvignon Blanc, Central Otago on Pinot Noir, and Hawke's Bay on Syrah; always arrange a designated driver or winery shuttle."],
  ["coffee-culture-etiquette", "dining", "2026-06-18", B_IMGS.dining, "north", "budget",
    "紐西蘭咖啡文化與旅居咖啡館精選", "New Zealand Coffee Culture & Café Etiquette for Travellers",
    "Flat White 與手沖風味特色，以及在咖啡館久坐、開會與點餐的在地禮儀。",
    "Understanding the NZ Flat White, early closing hours, and polite laptop etiquette in local cafés.",
    "紐西蘭咖啡館多於清晨 7 點開門、下午 3 點打烊，點一杯微奶泡的 Flat White 是日常起點；若需使用筆電工作請避開午餐尖峰並先禮貌詢問。",
    "Most NZ cafés open around 7 AM and close by 3 PM; order a velvety Flat White, avoid laptop use during peak lunch, and check Wi-Fi norms politely."]
];

window.BLOG_LOUNGE_CONFIG = {
  loungeUrlZh: "https://trip.tpk.lu/V5hcHgPF",
  loungeUrlEn: "https://trip.tpk.lu/V5hcHgPF",
  fallbackZh: "https://trip.tpk.lu/5lJiJcRC",
  fallbackEn: "https://trip.tpk.lu/5lJiJcRC"
};

const PERSPECTIVE_MAP = {
  "flights-compare": "airport",
  "akl-chc-transfer": "airport",
  "nzeta-ivl-nztd": "airport",
  "biosecurity-customs": "airport",
  "longhaul-lounge-rest": "airport",
  "cashless-supermarkets": "airport",
  "family-slow-itinerary": "family",
  "south-7-10-14-days": "family",
  "rental-insurance-vehicles": "family",
  "2berth-vs-4berth": "family",
  "doc-vs-holiday-parks": "family",
  "cook-strait-ferries": "family",
  "pies-fishchips-hokeypokey": "family",
  "remote-work-visa-reality": "nomad",
  "four-cities-remote-compare": "nomad",
  "longstay-housing-checklist": "nomad",
  "timezone-remote-routine": "nomad",
  "remote-esim-wifi-backup": "nomad",
  "no-car-new-zealand": "nomad",
  "coffee-culture-etiquette": "nomad"
};

const PERSPECTIVE_LABELS = {
  airport: { zh: "機場轉機與貴賓室實務", en: "Airport & Lounge Notes" },
  family: { zh: "家庭自駕視角", en: "Family Self-Drive" },
  nomad: { zh: "數位遊牧・獨旅視角", en: "Nomad & Solo" },
  field: { zh: "現場記者實錄", en: "Field Dispatch" }
};

function buildReporterSections(perspective, cat, geoFactZh, geoFactEn) {
  if (perspective === "airport") {
    return [
      {
        headingZh: "現場第一手判斷：別低估長途轉機的體力消耗",
        headingEn: "First-Hand Reality: Long-Haul Transit Fatigue",
        bodyZh: `${geoFactZh} 實際跑過幾趟奧克蘭與基督城進出後，最大的體會是「時間表看起來接得上，不等於人扛得住」。國際段抵達後要先排入境、過生物安全 X 光機再提領托運行李，只要前班機晚到 25 分鐘，緊湊的國內線就會直接告急。`,
        bodyEn: `${geoFactEn} After multiple Auckland and Christchurch arrivals, the biggest lesson is that legal minimum connection times rarely match real human energy. Clearing biosecurity with checked bags takes time—one 25-minute delay easily breaks a tight domestic transfer.`
      },
      {
        headingZh: "機場淋浴、小睡區與貴賓室使用實況",
        headingEn: "Showers, Nap Zones & Lounge Access",
        bodyZh: `跨夜飛十小時以上，中轉或抵達時能沖個熱水澡差距非常大。新加坡樟宜、香港與奧克蘭國際航廈貴賓室皆設有獨立淋浴間（尖峰時段建議一進門就先向櫃檯登記排隊），並提供現煮熱食、充電座與安靜休息躺椅；若沒有航空高卡，可事先透過信用卡合作方案或線上預訂單次貴賓室使用權。`,
        bodyEn: `After a 10+ hour overnight leg, a hot shower transforms your arrival day. Lounges in Singapore, Hong Kong, and Auckland International offer private showers (register at reception immediately during peak waves), hot meals, and quiet recliners—accessible via airline status, credit cards, or pre-booked passes.`
      },
      {
        headingZh: "航廈餐飲與候機時間分配",
        headingEn: "Terminal Dining & Layover Pacing",
        bodyZh: `若中轉時間超過 3 小時，建議先處理洗澡與補充水分，再找安靜區域小睡 40 分鐘，最後一小時再吃清淡熱食。奧克蘭國際航廈管制區內外皆有咖啡館與輕食，但清晨五點半首批班機落地時排隊較長，自備空水壺過安檢後裝水最省事。`,
        bodyEn: `On layovers over 3 hours, shower and hydrate first, take a 40-minute nap in a quiet zone, then eat a light hot meal in the final hour. Auckland International cafés queue up during the 5:30 AM arrival wave—carry an empty bottle for airside refills.`
      },
      {
        headingZh: "落地首日的務實取捨",
        headingEn: "Practical Arrival-Day Trade-Off",
        bodyZh: `不論從亞洲或歐美飛抵，都不建議下機直接開超過兩小時的鄉間山路。把第一晚留在奧克蘭或基督城市區，先去超市補齊飲水零食、測試手機 eSIM 訊號並早點入睡，隔天早上九點精神飽滿再上路，整趟旅程的節奏會穩得多。`,
        bodyEn: `Whether arriving from Asia, Europe, or North America, avoid driving more than two hours on rural roads straight off a long-haul flight. Spend night one in Auckland or Christchurch, stock groceries, test your eSIM, and start fresh at 9 AM.`
      }
    ];
  }
  if (perspective === "family") {
    return [
      {
        headingZh: "家庭自駕的核心規則：單日車程壓在三小時內",
        headingEn: "Family Self-Drive Rule: Cap Driving Under 3 Hours",
        bodyZh: `${geoFactZh} 帶孩子或長輩自駕紐西蘭，最容易出狀況的就是把大人獨旅的路線直接套用。南島山路彎道多，後座容易暈車，建議每開 90 分鐘就安排一次有乾淨洗手間與草地的小鎮停留，讓孩子下車跑十分鐘再出發。`,
        bodyEn: `${geoFactEn} Copying a solo itinerary for a family trip quickly leads to carsickness on winding South Island highways. Plan a 10-minute town stop with clean restrooms and open grass every 90 minutes.`
      },
      {
        headingZh: "車廂空間、安全座椅與行李實測",
        headingEn: "Trunk Space, Child Seats & Luggage Reality",
        bodyZh: `紐西蘭依法規定 7 歲以下兒童須使用合格安全座椅。兩大兩小若帶三件 28 吋行李箱加推車，一般中型轎車後廂幾乎塞不下，建議直接選中型以上 SUV 或七人座休旅車，並於訂車時同步確認 ISOFIX 介面與座椅租金。`,
        bodyEn: `New Zealand law requires approved child restraints under age 7. Two adults and two kids with three large suitcases plus a stroller will overwhelm a standard sedan—book a mid-to-large SUV or 7-seater and confirm ISOFIX fittings upfront.`
      },
      {
        headingZh: "超市採買、廚房與洗衣節奏",
        headingEn: "Supermarkets, Kitchens & Laundry Rhythm",
        bodyZh: `全家出門每餐外食開銷可觀，加上紐西蘭許多小鎮餐廳晚上八點就打烊。選擇附完整廚房與洗烘衣機的公寓式旅宿並連住兩晚，下午四點先在 Pak'nSAVE 或 Woolworths 買好牛排、水果與早餐牛奶，大人輕鬆、孩子也吃得習慣。`,
        bodyEn: `Dining out every meal adds up fast, and small-town kitchens often close by 8 PM. Book two-night apartment stays with full kitchens and in-unit laundry, stopping at Pak'nSAVE or Woolworths by 4 PM.`
      },
      {
        headingZh: "行程緩衝與雨天備案",
        headingEn: "Weather Buffers & Rainy-Day Backups",
        bodyZh: `山區天氣說變就變，帶家人出門不要把冰川健行或峽灣遊船排在「唯一一天」。留半天空白在皇后鎮或瓦納卡湖邊餵鴨子、逛室內溫室或泡地熱池，反而常是孩子回國後念念不忘的片段。`,
        bodyEn: `Never schedule a once-in-a-trip glacier walk or fiord cruise on your only day in town. Keeping a half-day buffer for geothermal pools or lakeside walks saves stress when mountain rain rolls in.`
      }
    ];
  }
  if (perspective === "nomad") {
    return [
      {
        headingZh: "邊走邊工作的現場現實：訊號與空間先於風景",
        headingEn: "Working on the Road: Signal & Desk Before Views",
        bodyZh: `${geoFactZh} 獨旅或數位遊牧在紐西蘭最實際的取捨，是「絕美偏遠木屋」通常意味著行動訊號微弱或只有星鏈／慢速網路。凡是有重要視訊簡報的日子，務必把住宿訂在具備 UFB 光纖寬頻的大城鎮市區。`,
        bodyEn: `${geoFactEn} For solo travellers and remote workers, remote scenic cabins often come with weak signal. Schedule critical video calls in main towns wired with UFB fibre broadband.`
      },
      {
        headingZh: "時差切割與每日工作節奏",
        headingEn: "Timezone Split & Daily Work Cadence",
        bodyZh: `紐西蘭比東亞快 4 至 5 小時，對亞洲遠端工作者其實很友善：早上 7 點到 11 點沒有人敲訊息，適合專心寫作或先走一條兩小時步道；下午 1 點到 6 點集中開跨國會議，節奏分明不內耗。`,
        bodyEn: `Running 4–5 hours ahead of East Asia gives remote workers uninterrupted mornings from 7 to 11 AM for deep work or a trail, leaving 1 to 6 PM for live team meetings.`
      },
      {
        headingZh: "獨旅安全與單人移動成本控制",
        headingEn: "Solo Safety & Cost Pacing",
        bodyZh: `紐西蘭治安整體良好，但獨自上山或開長途無訊號路段仍須謹慎：出發前把當日路線傳給親友、手機存好離線地圖，並堅持天黑前抵達住處。單人分攤住宿成本較高，善用週租公寓折扣、青旅獨立單人房或長住服務式公寓最划算。`,
        bodyEn: `New Zealand is safe, yet solo hikers and drivers must respect unlit roads and no-signal valleys: share your daily route, cache offline maps, and arrive before dark. Weekly serviced-apartment rates or private hostel rooms keep solo costs sensible.`
      },
      {
        headingZh: "咖啡館、圖書館與長住彈性",
        headingEn: "Cafés, Libraries & Flexible Stays",
        bodyZh: `紐西蘭咖啡館多在下午三點打烊，不適合久坐開長會；真正好用的免費工作據點是各大城市的市立圖書館（如基督城 Tūranga），高速 Wi-Fi、插座充足且安靜無壓力。`,
        bodyEn: `Most NZ cafés close by 3 PM and are better for quick emails than long calls. Municipal libraries—like Christchurch's Tūranga—offer fast free Wi-Fi, power outlets, and quiet desks.`
      }
    ];
  }
  return [
    {
      headingZh: "現場實況：地圖上看不出來的變數",
      headingEn: "On the Ground: Variables Maps Don't Show",
      bodyZh: `${geoFactZh} 實地走過這段路線後，最常讓旅人措手不及的不是路程長短，而是側風、午後雲層與城鎮間超過百公里的無加油站空窗。出發前把這三個變數算進去，現場就不會手忙腳亂。`,
      bodyEn: `${geoFactEn} On this stretch, what catches travellers off guard is rarely distance—it is sudden crosswinds, afternoon cloud build-up, and 100 km gaps between fuel pumps.`
    },
    {
      headingZh: "時間取捨：該留多久、什麼時候出發",
      headingEn: "Time Trade-Offs: When to Start & How Long to Stay",
      bodyZh: `南島熱門點位（如庫克山胡克谷、米佛峽灣與箭鎮）在上午 10 點半後遊覽車會陸續湧入。寧願清晨 7 點半出門、中午回小鎮吃熱派休息，也不要在正午頂著強風人潮排隊。`,
      bodyEn: `Tour buses reach Hooker Valley, Milford Sound, and Arrowtown after 10:30 AM. Starting at 7:30 AM and resting at midday beats fighting midday crowds and wind.`
    },
    {
      headingZh: "出發前 5 分鐘核對清單",
      headingEn: "5-Minute Pre-Departure Check",
      bodyZh: `每天上路前固定做三件事：開 Waka Kotahi NZTA 看公路封閉警報、開 MetService 看山區陣風與降雨量、確認油箱在半桶以上且 Google Maps 離線地圖已更新。這五分鐘能幫你避開九成以上的突發狀況。`,
      bodyEn: `Every morning before turning the key: check Waka Kotahi NZTA for closures, MetService for alpine gusts, and ensure your tank is over half full with offline Google Maps cached.`
    },
    {
      headingZh: "現場禮儀與環境細節",
      headingEn: "Field Etiquette & Practical Details",
      bodyZh: `在紐西蘭自然區，保持 10 公尺以上野生動物距離、不餵食啄羊鸚鵡（Kea）、過單線橋看清白紅箭頭並禮讓後方快車，這些具體的小習慣會讓整趟自駕與健行體驗順暢許多。`,
      bodyEn: `Keep 10+ metres from wildlife, never feed kea parrots, read one-lane bridge arrows early, and pull over safely for faster local traffic—small habits that make every NZ road day smoother.`
    }
  ];
}

const GALLERY_POOL = [
  { url: B_IMGS.routes, capZh: "南阿爾卑斯山脈清晨光線與冰川谷地", capEn: "Morning light across the Southern Alps glacial valley" },
  { url: B_IMGS.fiord, capZh: "米爾福德峽灣岩壁與靜謐水面", capEn: "Sheer granite walls and still waters of Milford Sound" },
  { url: B_IMGS.driving, capZh: "紐西蘭南島雙向單線開闊山谷公路", capEn: "Open two-lane valley highway in the South Island" },
  { url: B_IMGS.stars, capZh: "麥肯齊盆地雪峰與低光害夜空", capEn: "Snow peaks beneath the Mackenzie dark-sky reserve" },
  { url: B_IMGS.locals, capZh: "少人走的紐西蘭海岸沙灣與海風", capEn: "Quiet coastal bay along New Zealand's shoreline" },
  { url: B_IMGS.campervan, capZh: "湖畔自然營地與清晨露營車節奏", capEn: "Unhurried campervan morning beside a quiet lake" },
  { url: B_IMGS.forest, capZh: "紐西蘭千年原生林與蕨類步道", capEn: "Ancient native podocarp forest and fern-lined track" },
  { url: B_IMGS.dining, capZh: "小鎮烘焙坊清晨咖啡與在地餐桌", capEn: "Morning Flat White and local table in a NZ town" },
  { url: B_IMGS.flights, capZh: "海港晨霧與跨島行旅起點", capEn: "Harbour mist at the start of an Aotearoa journey" },
  { url: B_IMGS.remote, capZh: "安靜採光空間與遠端旅居日常", capEn: "Sunlit workspace for slow remote living in NZ" }
];

// ---------------------------------------------------------------------------
// 第 1–5 篇精選重寫實錄（含 5 張大版面照片 editorialPhotos、專屬 3 餐廳與 3 飯店）
// 之後可自行替換此處 5 張大版面實景照網址
// ---------------------------------------------------------------------------
const FEATURED_5_OVERRIDES = [
  {
    slug: "family-south-10-days",
    cat: "routes",
    perspective: "family",
    perspectiveZh: "家庭自駕視角",
    perspectiveEn: "Family Self-Drive",
    date: "2026-06-20",
    titleZh: "南島 10 天親子慢旅：為什麼我們每天只開 2.5 小時，還決定不繞去但尼丁？",
    titleEn: "10-Day South Island Family Drive: Why We Capped Driving at 2.5 Hours and Skipped Dunedin",
    summaryZh: "帶孩子在南島自駕 10 天，把路線收斂在基督城、蒂卡波湖、庫克山與瓦納卡，把多出來的兩天留給湖畔散步與休息。",
    summaryEn: "Focusing 10 days on Christchurch, Tekapo, Aoraki, and Wānaka preserves family energy far better than rushing out to Dunedin.",
    geoFactZh: "帶學齡前或國小低年級孩子在紐西蘭南島自駕 10 天，單日純車程控制在 2.5 至 3 小時內最剛好。這趟路線聚焦在基督城、蒂卡波湖、庫克山與瓦納卡這條核心環線，選用後車廂能平放兩咖 28 吋行李箱與折疊推車的中大型 SUV，把多出來的兩天留給湖畔散步與休息，會比硬繞東海岸但尼丁從容許多。",
    geoFactEn: "For a 10-day South Island family drive with young kids, cap daily driving at 2.5–3 hours across Christchurch, Lake Tekapo, Aoraki / Mount Cook, and Wānaka, using a mid-to-large SUV that fits two 28-inch suitcases plus a stroller flat—saving two days for lakeside play instead of detouring to Dunedin.",
    sections: [
      {
        headingZh: "路線取捨：為什麼地圖上很順的但尼丁，帶孩子走起來會太趕？",
        headingEn: "Route Trade-Off: Why Dunedin Stretches a 10-Day Family Trip Too Thin",
        bodyZh: "很多第一次排南島的家庭，看著地圖很容易排出一個「完美大 O 型」：從基督城出發，經過蒂卡波湖、庫克山，順路往東南開去但尼丁看企鵝與古堡，再橫切進皇后鎮。這條路線在大人自己旅行時確實成立，但車上只要坐著一位 6 歲以下的孩子，整趟節奏就會完全不同。<br><br>南島多數是雙向單線道山路與湖畔彎道，很少有連續超車道。地圖顯示 3.5 小時的路程，只要加上中途找洗手間、孩子想下車透氣，或是前方遇到大型露營車隊，實際移動往往拉長到 5 小時。這趟我們把但尼丁與南部海岸線留給下一次，省下來的兩天直接分給蒂卡波湖多住一晚，以及瓦納卡湖畔放空，讓整趟旅行變成真正能陪孩子在湖邊撿石頭、看雪山光影的假期。",
        bodyEn: "Looping down to Dunedin before crossing to Queenstown looks neat on a map, but on winding two-lane South Island roads a 3.5-hour estimate quickly stretches to 5 hours with restroom stops, breaks, and slow campervans. Saving Dunedin for another trip gave us two extra nights at Lake Tekapo and Wānaka—turning a rushed drive into an unhurried lakeside holiday."
      },
      {
        headingZh: "租車與行李配置：後車廂空間與安全座椅比馬力更重要",
        headingEn: "Vehicle & Luggage Setup: Boot Space & Child Seats Matter Most",
        bodyZh: "兩大一小出門，通常會有兩咖 28 吋硬殼行李箱、一個登機箱、一台折疊推車，再加上沿途在超市買的飲用水、水果與保暖外套。建議至少選擇中大型 AWD 休旅車（如 RAV4、Outlander 或同級車款），讓所有大件行李都能平放進後廂、不擋住後擋風玻璃視線。<br><br>依紐西蘭交通局（NZTA）規定，7 歲以下孩童乘車必須使用符合標準的兒童安全座椅或增高墊；取車時務必現場測試卡榫與椅背傾斜度，並確認保單涵蓋零自負額、前擋風玻璃與輪胎保障。參考 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">紐西蘭中大型家庭休旅車租車</a>。",
        bodyEn: "Two 28-inch suitcases, a carry-on, a stroller, and supermarket groceries quickly overwhelm a sedan. Choose a mid-to-large AWD SUV (RAV4, Outlander, or similar) so bags lie flat below the rear window, book an NZTA-compliant child seat for kids under 7, and verify windscreen and gravel cover via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">New Zealand Family SUV Rentals</a>."
      },
      {
        headingZh: "10 天 9 夜南島親子路線節奏（每 2 晚才換一次住處）",
        headingEn: "10-Day, 9-Night Pacing: Two Nights at Every Base",
        bodyZh: "<strong>Day 1–2｜基督城落地適應</strong>：取車進市區約 20 分鐘，先在植物園草地跑跳調時差、熟悉右駕與超市補貨。<br><br><strong>Day 3–4｜基督城至蒂卡波湖</strong>：純車程約 3 小時，中途停靠費爾利（Fairlie）吃鹹派拆成兩段 1.5 小時；連住兩晚，白天走平緩步道，晚上視雲量與精神安排 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">蒂卡波湖觀星與湖畔溫泉</a>。<br><br><strong>Day 5–6｜蒂卡波湖至庫克山村</strong>：沿普卡基湖開約 1 小時 15 分鐘，走平緩的塔斯曼冰川河谷短步道並搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">庫克山冰川湖體驗</a>。<br><br><strong>Day 7–8｜庫克山經林迪斯隘口至瓦納卡</strong>：純車程約 2.5 小時，連住兩晚附廚房與洗烘衣機的 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">瓦納卡家庭湖景公寓</a>，把換洗衣物一次洗烘完。<br><br><strong>Day 9–10｜瓦納卡經箭鎮至皇后鎮返程</strong>：走 SH6 河谷公路避開陡峭的皇冠山脈公路（對易暈車孩子更友善），純車程 1.5 小時，最後兩晚安排 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">皇后鎮天際纜車與湖畔體驗</a>，直接由皇后鎮機場還車返程。",
        bodyEn: "<strong>Days 1–2 · Christchurch</strong>: Settle in gently with Botanic Gardens lawns and your first supermarket run.<br><br><strong>Days 3–4 · Lake Tekapo</strong>: Split the 3-hour drive with a Fairlie pie stop; stay two nights for easy walks and <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Tekapo stargazing &amp; hot pools</a>.<br><br><strong>Days 5–6 · Aoraki / Mount Cook</strong>: Just 75 minutes along Lake Pukaki for flat glacier-valley walks and <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Tasman Glacier lake trips</a>.<br><br><strong>Days 7–8 · Wānaka</strong>: 2.5 hours over Lindis Pass into a <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Wānaka lakefront family apartment</a> with kitchen and laundry.<br><br><strong>Days 9–10 · Queenstown</strong>: Take the gentler SH6 Cromwell route via Arrowtown (1.5 hrs), enjoy <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Queenstown Skyline &amp; lake cruises</a>, and fly home from ZQN."
      },
      {
        headingZh: "沿途生活與行車小記",
        headingEn: "Daily Road & Small-Town Habits",
        bodyZh: "蒂卡波湖與庫克山周邊不少餐館晚上 7 點半後就停止點餐，養成下午 4 點前在順路超市買好隔天早晚餐食材的習慣最省心。此外，紐西蘭山區彎道建議時速常降至 45 至 65 km/h，規劃時請把地圖預估時間多抓四分之一緩衝並在日落前抵達住處；遇到低雲或陣雨就改走庫克山埃德蒙希拉里高山中心或小鎮烘焙店，孩子一樣覺得新鮮。",
        bodyEn: "Many small-town kitchens stop taking orders by 7:30 PM—stock groceries by 4 PM each day. Add 25% buffer to map drive times on winding mountain roads, arrive before dusk (rural highways lack streetlights), and pivot to alpine visitor centres or village bakeries when rain rolls in."
      }
    ],
    faqs: [
      {
        qZh: "基督城進、皇后鎮出（異地還車）會貴很多嗎？",
        qEn: "Is a one-way Christchurch-to-Queenstown car rental worth the fee?",
        aZh: "異地還車通常會有一筆單程調度費，但能省下從皇后鎮開回基督城整整 6 小時（約 480 公里）的回頭車程與一晚住宿油資，對親子家庭來說在體力與時間上非常值得。",
        aEn: "While one-way rentals carry a relocation fee, skipping the 6-hour (480 km) return drive back to Christchurch saves a full travel day, fuel, and a night's lodging—well worth it for families."
      },
      {
        qZh: "帶小孩南島自駕租哪種車最合適？",
        qEn: "Which rental car works best for a South Island family road trip?",
        aZh: "建議至少選擇後車廂能平放兩咖 28 吋大行李箱加折疊推車的中大型 SUV，確保行李不會堆到後座或遮擋後擋風玻璃視線，並提前預約兒童安全座椅。",
        aEn: "Choose at least a mid-to-large SUV that fits two 28-inch suitcases plus a stroller flat in the boot without blocking rear visibility, and pre-book approved child seats."
      }
    ],
    dining: [
      { nameEn: "Astro Cafe", nameZh: "蒂卡波約翰山景觀咖啡館", area: "Lake Tekapo", img: B_IMGS.stars, noteZh: "高海拔景觀咖啡館，早點上山看湖景與喝咖啡，風大時注意保暖。", noteEn: "Hilltop lake-view café—go early and pack a windbreaker." },
      { nameEn: "The Greedy Cow Cafe", nameZh: "蒂卡波湖畔早午餐", area: "Lake Tekapo", img: B_IMGS.dining, noteZh: "適合家庭用餐與早午餐，留意尖峰時段候位。", noteEn: "Family-friendly lakeside brunch spot; expect queues at peak hours." },
      { nameEn: "Old Mountaineers Cafe", nameZh: "庫克山村步道餐館", area: "Aoraki / Mt Cook", img: B_IMGS.routes, noteZh: "走完步道後補充熱食與咖啡的實務落腳點。", noteEn: "Warm meals and coffee right after finishing Hooker Valley." }
    ],
    stays: [
      { nameEn: "Pukaki Lodge", nameZh: "麥肯奇湖景旅宿", regionZh: "普卡基湖", regionEn: "Lake Pukaki" },
      { nameEn: "Peppers Bluewater Resort Lake Tekapo", nameZh: "蒂卡波湖藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Mt Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" }
    ]
  },
  {
    slug: "wellington-auckland-remote-2weeks",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "獨旅與數位遊牧視角",
    perspectiveEn: "Nomad & Solo",
    date: "2026-06-18",
    titleZh: "威靈頓與奧克蘭兩週遠端旅居：哪些咖啡館適合帶筆電，哪些只適合喝杯咖啡？",
    titleEn: "Two Weeks Working Remotely in Wellington & Auckland: Real Work Cafés vs. Coffee Stops",
    summaryZh: "比較威靈頓與奧克蘭無車族旅居動線，把早晨烘豆店、光纖服務式公寓與行動 eSIM 分工清楚。",
    summaryEn: "Comparing car-free remote living in Wellington and Auckland, pairing morning cafés with fibre-equipped apartments and eSIM backup.",
    geoFactZh: "在紐西蘭進行兩週以上的遠端工作旅居時，威靈頓（Wellington）市中心 Cuba Street 與 Te Aro 一帶咖啡館密度高且步行可達，比奧克蘭（Auckland）更適合不租車的獨旅者；但多數獨立咖啡館在平日中午 12 點至 2 點與週末會限制筆電使用或缺乏插座，長時段線上會議仍應安排在具獨立書桌的住宿或共同工作空間。",
    geoFactEn: "For 2+ week remote stays, Wellington's Cuba Street and Te Aro beat Auckland for walkable café density, yet many independent cafés restrict laptops at lunch or lack outlets—anchor video calls in desk-equipped apartments or coworking spaces.",
    sections: [
      {
        headingZh: "城市節奏與交通取捨",
        headingEn: "City Rhythm & Car-Free Mobility",
        bodyZh: "威靈頓的核心生活圈集中在海濱與市中心街區，天氣雖然風大、雲層變化快，但步行就能串聯咖啡館、海邊步道與餐館，對一個人移動、不想每天算停車費與油資的旅人非常友善。奧克蘭腹地廣大、跨區移動時間長，若住在市中心卻沒有固定工作桌，每天出門找位子反而會耗掉不少專注力。<br><br>獨旅或遠端旅居挑選落腳點時，與其住進只有床邊小圓桌的旅店，不如選擇具備完整書桌與光纖的 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">紐西蘭市中心服務式公寓</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">長住友善設計旅店</a>。",
        bodyEn: "Wellington's compact waterfront lets car-free solo travelers walk everywhere, whereas Auckland's sprawl rewards staying in a <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">central serviced apartment</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">long-stay design hotel</a> with a proper desk and fibre."
      },
      {
        headingZh: "咖啡館與工作時段的真實分工",
        headingEn: "Splitting Café Mornings & Live Calls",
        bodyZh: "在紐西蘭喝咖啡與工作，最容易遇到的情況是「店裡氣氛很好、咖啡也很棒，但桌子很小、沒有插座，或者尖峰時段不方便久坐開會」。比較順手的做法是把工作拆成兩段：早上 8 點左右先去烘豆店或街角咖啡館買杯 Flat White，趁人少安靜處理文字草稿與非同步訊息；10 點前回到住處或日租共享工作空間接視訊會議。下午結束工作後再去海邊散步或參加 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">威靈頓與奧克蘭城市小團探索</a>。",
        bodyEn: "Grab an 8 AM Flat White for quiet drafting and async replies, then return to your desk before 10 AM for live calls—saving afternoons for waterfront walks or <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">local city walks</a>."
      },
      {
        headingZh: "威靈頓（Wellington）工作、充電與咖啡據點",
        headingEn: "Wellington Laptop, Power & Coffee Spots",
        bodyZh: "威靈頓市中心與 Te Aro、Cuba Street 一帶步行距離友善，適合無車族串聯日常工作與散步：<br><br>· <strong>Raglan Roast Coffee</strong>（Abel Smith Street／Oriental Bay 一帶 · <a href=\"https://www.google.com/maps/search/?api=1&query=Raglan+Roast+Coffee+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：在地常客與遠端工作者常提到的工作友善選擇之一，部分門市設有電源插座與 Wi-Fi，適合邊喝咖啡邊處理文字或輕量工作，實際插座位置以現場為準。<br>· <strong>Te Awe Library</strong>（29 Brandon Street，市中心 · <a href=\"https://www.google.com/maps/search/?api=1&query=Te+Awe+Library+29+Brandon+Street+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：需要穩定桌面、電源與安靜專注環境時的理想備援據點，咖啡館客滿時可交替使用。<br>· <strong>Mojo Coffee</strong>（Willis Street／Customhouse Quay 據點 · <a href=\"https://www.google.com/maps/search/?api=1&query=Mojo+Coffee+Willis+Street+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：空間明亮、餐飲與咖啡品項完整，適合平日白天補杯咖啡或吃簡餐，但需留意各門市週末營業時間。<br>· <strong>Coffee Supreme</strong>（Te Aro 市中心據點 · <a href=\"https://www.google.com/maps/search/?api=1&query=Coffee+Supreme+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：紐西蘭代表性咖啡烘焙品牌，偏重咖啡風味與店鋪氛圍；若需長時段視訊會議，仍建議回到有獨立書桌的 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 設計旅店</a> 或 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 服務式公寓</a>。",
        bodyEn: "Central Wellington (Te Aro and Cuba Street) is compact and walkable for car-free remote days:<br><br>· <strong>Raglan Roast Coffee</strong> (Abel Smith St / Oriental Bay · <a href=\"https://www.google.com/maps/search/?api=1&query=Raglan+Roast+Coffee+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Laptop-friendly local staple with Wi-Fi and select power outlets for light drafting.<br>· <strong>Te Awe Library</strong> (29 Brandon St · <a href=\"https://www.google.com/maps/search/?api=1&query=Te+Awe+Library+29+Brandon+Street+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Quiet desks and reliable power whenever cafes fill up.<br>· <strong>Mojo Coffee</strong> (Willis St / Customhouse Quay · <a href=\"https://www.google.com/maps/search/?api=1&query=Mojo+Coffee+Willis+Street+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Bright weekday coffee and lunch stops—check weekend hours.<br>· <strong>Coffee Supreme</strong> (Te Aro · <a href=\"https://www.google.com/maps/search/?api=1&query=Coffee+Supreme+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Iconic roaster best enjoyed for espresso, saving long video calls for a desk-equipped <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com hotel</a> or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com apartment</a>."
      },
      {
        headingZh: "奧克蘭（Auckland）工作、充電與咖啡據點",
        headingEn: "Auckland Laptop, Power & Coffee Spots",
        bodyZh: "奧克蘭街區分布較廣，從 CBD、Britomart 到 Grey Lynn、Parnell 各有節奏，挑店時需留意座位型態與尖峰時段：<br><br>· <strong>The Shelf</strong>（CBD, Lorne Street · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Shelf+Lorne+Street+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：市中心常見的筆電友善咖啡館，空間明亮、座位相對寬裕且設有電源插座，適合半日工作時段（建議避開午餐尖峰）。<br>· <strong>The Dainty Cafe</strong>（Freyberg Place · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Dainty+Cafe+Freyberg+Place+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：提供 Wi-Fi 且靠後側牆面設有電源插座，適合在市中心安靜充電處理事務。<br>· <strong>Postal Service Café</strong>（Grey Lynn · <a href=\"https://www.google.com/maps/search/?api=1&query=Postal+Service+Cafe+Grey+Lynn+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）：由舊郵局改造、社區感濃厚且空間寬敞，可結合西區散步路線；長時段視訊會議仍以住宿定點寬頻最穩妥。<br>· <strong>只適合喝杯咖啡或聊天的店家</strong>：無插座小桌或高翻桌率早午餐店以風味與聚會為主，不建議期待久坐開會。外出查地圖與臨時熱點可備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 紐西蘭 eSIM。",
        bodyEn: "Auckland spans CBD, Britomart, Grey Lynn, and Parnell—match the venue to your task:<br><br>· <strong>The Shelf</strong> (Lorne St, CBD · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Shelf+Lorne+Street+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Bright, laptop-friendly CBD staple with outlets—avoid peak lunch.<br>· <strong>The Dainty Cafe</strong> (Freyberg Place · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Dainty+Cafe+Freyberg+Place+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Wi-Fi plus back-wall power outlets for focused central stops.<br>· <strong>Postal Service Café</strong> (Grey Lynn · <a href=\"https://www.google.com/maps/search/?api=1&query=Postal+Service+Cafe+Grey+Lynn+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>): Spacious converted post office with neighbourhood charm.<br>· <strong>Coffee-only spots</strong>: High-turnover brunch venues are built for conversation rather than laptops—keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM ready on the move."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遠端工作，只靠手機熱點夠嗎？",
        qEn: "Is a mobile hotspot alone enough for remote work in New Zealand?",
        aZh: "在市區或一般城鎮多數時候可以應付日常傳訊與查資料，但進行視訊會議、上傳大型檔案或前往山區、海岸時，仍建議以定點寬頻為主，並提前下載離線地圖與必要檔案作為備援。",
        aEn: "Mobile data handles messaging in towns, but for video calls, large uploads, or coastal/alpine side trips, rely on fixed fibre and keep offline maps and files cached."
      }
    ],
    dining: [
      { nameEn: "Prefab Eatery", nameZh: "威靈頓 Te Aro 寬敞餐館", area: "Wellington", img: B_IMGS.dining, noteZh: "空間寬敞、餐飲與咖啡水準穩健，適合非尖峰時段用餐。", noteEn: "Spacious Te Aro staple with reliable coffee and seasonal plates off-peak." },
      { nameEn: "Fidel's Cafe", nameZh: "威靈頓 Cuba Street 老派咖啡館", area: "Wellington", img: B_IMGS.remote, noteZh: "老派在地氣氛濃厚的咖啡館，感受威靈頓街區節奏。", noteEn: "Classic Cuba Street neighbourhood institution." },
      { nameEn: "Remedy Coffee", nameZh: "奧克蘭市中心街角咖啡", area: "Auckland", img: B_IMGS.flights, noteZh: "適合市區移動時快速補杯咖啡與輕食。", noteEn: "Quick central stop for quality espresso and light bites." }
    ],
    stays: [
      { nameEn: "QT Wellington", nameZh: "威靈頓 QT 設計旅店", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "The Hotel Britomart", nameZh: "奧克蘭布里托馬特設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭海港服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" }
    ]
  },
  {
    slug: "queenstown-wanaka-honeymoon-8days",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "蜜月與雙人慢旅視角",
    perspectiveEn: "Honeymoon & Slow Travel",
    date: "2026-06-16",
    titleZh: "皇后鎮與瓦納卡 8 天慢旅：把預算留給冰川直升機與湖畔湯屋，省掉哪些花費？",
    titleEn: "8-Day Queenstown & Wānaka Slow Travel: Putting Budget into Glacier Flights & Lakefront Pools",
    summaryZh: "把雙人慢旅重心放在皇后鎮、格林諾奇與瓦納卡，集中預算給冰川直升機、峽谷私人湯屋與連住高品質湖景旅宿。",
    summaryEn: "Anchor an 8-day South Island couples trip in Queenstown, Glenorchy, and Wānaka—focusing budget on glacier flights, private hot pools, and longer stays.",
    geoFactZh: "規劃 8 天紐西蘭南島雙人或蜜月慢旅時，將重心放在皇后鎮（Queenstown）、格林諾奇（Glenorchy）與瓦納卡（Wānaka）一帶，並把主要預算集中在冰川直升機體驗、湖景私人湯屋與連住高品質旅宿，能減少頻繁打包與趕路的疲勞，讓兩人有更多時間停留在風景裡。",
    geoFactEn: "For an 8-day South Island couples or honeymoon itinerary, focusing on Queenstown, Glenorchy, and Wānaka—and concentrating budget on a glacier flight, private hot pools, and multi-night stays—eliminates constant repacking fatigue.",
    sections: [
      {
        headingZh: "少換幾間飯店，把時間留給光影與相處",
        headingEn: "Fewer Hotel Hops, More Time in the Landscape",
        bodyZh: "雙人旅行或蜜月最容易消耗默契的，往往不是景點本身，而是每天早上 9 點退房、收拾行李上車，下午 4 點又急著找路、辦理入住。皇后鎮與瓦納卡周邊本身就有湖岸、山谷、酒莊與小鎮散步路線，如果每兩晚就換一次住處，很多美好其實都花在路上。<br><br>在皇后鎮住宿時，若不想被碼頭周邊的人潮與晚間噪音干擾，可以往湖畔稍安靜的灣區或半山腰挑選 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">皇后鎮與瓦納卡湖景旅宿</a> 或透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Trip.com 精選湖畔飯店</a> 連住兩三晚；早上醒來看到瓦卡蒂普湖與遠山的光影變化，比匆匆趕去好幾個拍照點更有記憶點。",
        bodyEn: "Nothing drains a couples trip faster than 9 AM check-outs every other day. Choose a quiet <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">lakeview stay in Queenstown or Wānaka</a> via Booking.com or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Trip.com</a> for 3–4 nights and wake up to shifting light over Lake Wakatipu."
      },
      {
        headingZh: "體驗時段與天氣彈性的安排邏輯",
        headingEn: "Timing Hot Pools & Weather-Sensitive Flights",
        bodyZh: "像 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">皇后鎮峽谷私人溫泉與湖畔體驗</a> 這類熱門行程，傍晚時段雖然最受歡迎，但實際上「下午 3 點半左右」的場次光線照進山谷往往更透亮，拍照與看景都舒服，也比較容易避開最熱門時段的擁擠感。<br><br>至於 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">直升機冰川或高山飛行體驗</a>，極度仰賴當日雲層高度、能見度與風速。建議把這類天氣敏感的行程排在行程前幾天，一旦遇到低雲或起風停飛，後面還有天數可以彈性調整或改走備案，不會因為卡在最後一天而留下遺憾。",
        bodyEn: "For <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">canyon private hot pools</a>, the 3:30 PM slot brings cleaner light into the gorge than sunset. Schedule weather-dependent <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">glacier helicopter flights</a> early in the trip so you still have backup days if low clouds roll in."
      },
      {
        headingZh: "把錢花在真正有感的細節上",
        headingEn: "Spending Where It Actually Counts",
        bodyZh: "旅途中有些花費看似不大，加起來卻很可觀，例如每天在景點旁買重複性高的紀念品、為了趕點而臨時加訂昂貴的單程接駁，或是住進地點不順、每天得多花時間找停車與吃飯的旅店。把預算集中在「連住兩三晚的景觀房」、「一趟難得的冰川或飛行體驗」以及「一頓氣氛對味的晚餐」，整趟旅程的質感會扎實許多；跨城移動提前確認 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">南島自駕租車</a> 也能讓兩人節奏更自在。",
        bodyEn: "Skip repetitive souvenirs and last-minute transfers; concentrate your budget on a multi-night lakefront room, one standout alpine flight, and a memorable dinner—with a pre-booked <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">South Island rental car</a> for unhurried scenic drives."
      }
    ],
    faqs: [
      {
        qZh: "皇后鎮到瓦納卡之間怎麼走比較順？",
        qEn: "What is the smoothest drive between Queenstown and Wānaka?",
        aZh: "兩地之間可走經克倫威爾（Cromwell）的 6 號國道（SH6），路況開闊、沿途有果園與河谷景觀；若走皇冠山脈公路（Crown Range Road），海拔較高且彎道密集，遇到起霧、結冰或起風時務必放慢車速並留意路況。",
        aEn: "SH6 via Cromwell is wider and gentler with orchard and river views. The Crown Range Road is higher with tight switchbacks—slow down and check conditions in fog, wind, or frost."
      }
    ],
    dining: [
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.dining, noteZh: "視野與早午餐節奏悠閒，適合雙人慢食。", noteEn: "Elevated brunch spot with relaxed pacing for two." },
      { nameEn: "The Stoaker Room", nameZh: "皇后鎮橡木桶燻烤餐酒", area: "Queenstown", img: B_IMGS.locals, noteZh: "適合安排一頓節奏沉穩的晚餐。", noteEn: "Unhurried evening dining with barrel-smoked plates and Pinot Noir." },
      { nameEn: "Kai Whakapai", nameZh: "瓦納卡湖畔咖啡小館", area: "Wānaka", img: B_IMGS.routes, noteZh: "瓦納卡湖邊喝咖啡、吃輕食與看湖景的自在據點。", noteEn: "Easygoing lakefront spot for coffee, light plates, and water views." }
    ],
    stays: [
      { nameEn: "Edgewater Hotel Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "The Rees Hotel, Luxury Apartments & Lakeside Residences", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" }
    ]
  },
  {
    slug: "transit-showers-lounges-sin-hkg-akl",
    cat: "flights",
    perspective: "airport",
    perspectiveZh: "長程航班與機場實務",
    perspectiveEn: "Long-Haul & Airport Notes",
    date: "2026-06-14",
    titleZh: "飛往紐西蘭轉機筆記：新加坡樟宜、香港與奧克蘭機場的淋浴、休息與轉乘動線",
    titleEn: "Long-Haul Transit Notes: Showers, Rest Zones & Transfers at SIN, HKG & Auckland",
    summaryZh: "整理飛往紐西蘭長程轉機的淋浴、休息節奏，以及奧克蘭國際轉國內航廈預留 3 小時清關與重掛行李實務。",
    summaryEn: "Practical shower, lounge, and transfer timing for Singapore, Hong Kong, and Auckland—plus why 3 hours is vital for domestic connections.",
    geoFactZh: "從亞洲或歐美飛往紐西蘭奧克蘭（AKL）通常歷時 11 至 24 小時以上，善用新加坡樟宜機場（SIN）或香港國際機場（HKG）中轉時的淋浴設施、休息區與貴賓室，並在奧克蘭國際航廈轉國內航廈預留至少 3 小時完成入境、生物安全檢查與行李重掛，是降低長途飛行疲勞的關鍵。",
    geoFactEn: "Long-haul flights to Auckland (AKL) take 11–24+ hours; using showers and lounges in Singapore (SIN) or Hong Kong (HKG) and allowing at least 3 hours for Auckland's international-to-domestic transfer keeps arrival fatigue low.",
    sections: [
      {
        headingZh: "中轉時的洗澡、補眠與用餐節奏",
        headingEn: "Mid-Transit Showers, Rest & Light Meals",
        bodyZh: "飛往南半球的長程航線，最讓人覺得疲憊的往往不是機上的幾個小時，而是轉機空檔全身黏膩、睡不好，接著又要銜接下一段跨夜飛行。若經由新加坡樟宜或香港中轉，出發前可先透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">紐西蘭聯程航班與機場貴賓室</a> 預訂付費休息空間，優先安排沖個熱水澡、換上乾淨衣物，再找安靜的座位或休息區閉目養神，而不是只在免稅店裡逛到腿痠。<br><br>用餐方面，長途飛行前後飲食盡量清淡、多補充水分，並留意各機場餐飲與貴賓室的營業時間。清晨或深夜轉機時，部分店家可能尚未營業或只提供輕食，提前確認動線與位置能省下不少來回走的時間。",
        bodyEn: "Between overnight legs in Singapore or Hong Kong, pre-booking <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">flights and airport lounge access</a> for a hot shower and fresh clothes beats wandering duty-free shops. Keep meals light, hydrate, and check overnight opening hours."
      },
      {
        headingZh: "落地奧克蘭後的入境、生物安全與轉機時間",
        headingEn: "Auckland Arrival, Biosecurity & 3-Hour Buffer",
        bodyZh: "抵達奧克蘭國際機場後，所有旅客都必須經過入境查驗、領取托運行李，以及紐西蘭相當嚴格的生物安全檢查（包含行李 X 光掃描與人工檢查）。如果隨身或托運行李中有登山鞋、露營裝備、蜂蜜、堅果、種子或藥品，務必誠實申報，避免因未申報而延誤通關或受罰。<br><br>如果是國際線銜接紐西蘭國內線前往基督城、皇后鎮、威靈頓等地，即使透過 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 紐西蘭機票</a> 開在同一張票號下，也常需要在國際航廈完成清關並前往國內航廈重新托運行李。預留 3 小時左右會從容許多；出發前也可先備好 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a> 或 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo 紐西蘭 eSIM</a>，落地就能即時查詢登機門與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">奧克蘭機場周邊過境飯店</a>。",
        bodyEn: "Every international arrival at Auckland clears immigration, baggage claim, and strict biosecurity X-ray—always declare hiking boots, outdoor gear, food, or medicine. Even on one ticket via <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, allow 3 hours to re-check for domestic flights, and activate <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, or <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo eSIM</a> before landing to check gates or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">airport hotels</a>."
      },
      {
        headingZh: "落地第一天不要立刻長途自駕：機場過夜與時差緩衝取捨",
        headingEn: "Skip Long Drives on Arrival Day: Airport Overnight vs. City Rest",
        bodyZh: "許多旅人搭完 11 至 15 小時跨夜航班落地奧克蘭或基督城，就急著去領車直接開 3 小時進山區或湖區，其實是整趟紐西蘭自駕最容易疲勞分心的時段。若抵達時間已近傍晚，或同行有孩童與長輩，建議第一晚先住在機場周邊或市中心靜養一晚，隔天睡飽、神智清醒再取車上路，右駕靠左與圓環判斷都會穩妥許多。",
        bodyEn: "Picking up a rental car and driving 3 hours immediately after an overnight long-haul flight is the highest-fatigue moment of any New Zealand trip. If you land late afternoon or travel with kids, spend the first night near the airport or city centre and start driving fresh the next morning."
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "TRANSIT HUBS · CAFÉS, LOUNGES & HOTELS",
      titleZh: "新加坡（SIN）、香港（HKG）與奧克蘭（AKL）機場精選",
      titleEn: "SIN, HKG & AKL: Cafés, Lounges & Transit Hotels",
      introZh: "長途轉機挑對咖啡館、貴賓室淋浴與直連過境飯店，落地紐西蘭就能保有清爽體力。",
      introEn: "The best transit cafés, shower lounges, and terminal-connected hotels across Singapore, Hong Kong, and Auckland.",
      items: [
        { nameEn: "Singapore Changi Airport", regionZh: "SINGAPORE (SIN)", regionEn: "SINGAPORE (SIN)", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Long-Haul Transit Notes/Changi.jpg"), descZh: "咖啡推薦 T3/T4 BACHA Coffee 與亞坤；淋浴選 Ambassador / Plaza Premium 貴賓室；過境住 T1 Aerotel 或 T3 Crowne Plaza。", descEn: "BACHA Coffee & Ya Kun (T3); Ambassador & Plaza Premium shower lounges; airside Aerotel (T1) or Crowne Plaza (T3).", mapQuery: "Singapore Changi Airport Terminal 3", expUrl: "https://trip.tpk.lu/V5hcHgPF" },
        { nameEn: "Hong Kong International Airport", regionZh: "HONG KONG (HKG)", regionEn: "HONG KONG (HKG)", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Long-Haul Transit Notes/Hong Kong Airport Transit Dining.jpg"), descZh: "咖啡推薦 T1 離境層 % Arabica；淋浴選 1/35/60 號閘口 Plaza Premium 貴賓室；過境住步行直連的富豪機場酒店。", descEn: "% Arabica in T1 Departures; Plaza Premium Lounge (Gates 1/35/60) for hot showers; walkway-linked Regal Airport Hotel.", mapQuery: "Hong Kong International Airport Terminal 1", expUrl: "https://trip.tpk.lu/V5hcHgPF" },
        { nameEn: "Auckland International Airport", regionZh: "AUCKLAND (AKL)", regionEn: "AUCKLAND (AKL)", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Long-Haul Transit Notes/Novotel Auckland Airport.jpg"), descZh: "咖啡推薦 Best Ugly Bagels 與 Mojo Coffee；淋浴選 Strata Lounge；過境住步行 1 分鐘直達的 Novotel 與 Pullman。", descEn: "Best Ugly Bagels & Mojo Coffee; Strata Lounge showers; Novotel & Pullman steps from International Arrivals.", mapQuery: "Novotel Auckland Airport New Zealand", expUrl: "https://trip.tpk.lu/V5hcHgPF" }
      ]
    },
    faqs: [
      {
        qZh: "奧克蘭國際航廈到國內航廈怎麼走？",
        qEn: "How do I get from Auckland International to the Domestic Terminal?",
        aZh: "兩座航廈之間有清楚的地面標示與步行通道，步行約需 10 至 12 分鐘；若推著大型行李或同行有長輩、小孩，也可搭乘航廈間的免費接駁巴士，較省力。",
        aEn: "Follow the painted green walkway for a 10–12 minute walk, or take the free inter-terminal shuttle bus if you have heavy luggage, seniors, or young children."
      },
      {
        qZh: "出發前需要線上填寫紐西蘭旅客聲明（NZTD）嗎？",
        qEn: "Should I complete the New Zealand Traveller Declaration (NZTD) before flying?",
        aZh: "建議於起飛前 24 小時內完成線上填寫並截圖留存，抵達奧克蘭或基督城機場時能更順暢地通過海關與生物安全查驗。",
        aEn: "Yes—submit your digital NZTD within 24 hours before departure and save a screenshot for smoother customs and biosecurity clearance."
      }
    ],
    dining: [
      { nameEn: "Singapore Changi Transit Dining", nameZh: "新加坡樟宜機場轉機區餐飲與咖啡據點", area: "Singapore (SIN)", img: B_IMGS.flights, noteZh: "適合中轉空檔補充熱食與飲水，留意部分店鋪營業時間。", noteEn: "Warm meals and hydration between legs; check overnight hours." },
      { nameEn: "Hong Kong Airport Transit Dining", nameZh: "香港國際機場轉機區餐飲與咖啡據點", area: "Hong Kong (HKG)", img: B_IMGS.remote, noteZh: "適合長程銜接前喝杯咖啡與簡單用餐。", noteEn: "Coffee and a light bite before boarding the overnight leg." },
      { nameEn: "Auckland Airport Terminal Cafes", nameZh: "奧克蘭機場航廈周邊咖啡與輕食點", area: "Auckland (AKL)", img: B_IMGS.dining, noteZh: "落地通關後快速補杯咖啡、調整節奏。", noteEn: "Quick Flat White and breakfast right after customs." }
    ],
    stays: [
      { nameEn: "Sudima Hotel Christchurch Airport", nameZh: "基督城機場蘇迪瑪飯店", regionZh: "基督城機場", regionEn: "Christchurch Airport" },
      { nameEn: "The Hotel Britomart", nameZh: "奧克蘭布里托馬特設計飯店", regionZh: "奧克蘭市中心", regionEn: "Auckland Central" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計旅店", regionZh: "奧克蘭海港", regionEn: "Auckland Viaduct" }
    ]
  },
  {
    slug: "hooker-valley-track-alternatives",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "歐美戶外健行視角",
    perspectiveEn: "Alpine Hiking & Field Notes",
    date: "2026-06-12",
    titleZh: "庫克山胡克谷步道（Hooker Valley Track）與替代路線：橋梁維護與山區起風時怎麼走？",
    titleEn: "Hooker Valley Track & Backup Trails at Aoraki: Bridge Maintenance & Alpine Winds",
    summaryZh: "出發庫克山前先查 DOC 吊橋維護與風速公告，掌握早晨起登節奏與塔斯曼冰川湖備案路線。",
    summaryEn: "Check DOC bridge and wind alerts before entering Aoraki, start early, and keep Tasman Glacier View ready as your backup.",
    geoFactZh: "庫克山國家公園（Aoraki / Mount Cook National Park）的胡克谷步道（Hooker Valley Track）整體坡度平緩、無需技術攀登，但山區強風、融雪與設施維護常使部分路段或吊橋出現階段性調整；出發前應先確認紐西蘭保育部（DOC）最新公告，並將塔斯曼冰川湖（Tasman Glacier View）等路線列為備案。",
    geoFactEn: "Hooker Valley Track in Aoraki / Mount Cook National Park is gentle and non-technical, yet alpine winds, snowmelt, and maintenance periodically affect bridges—check DOC updates first and keep Tasman Glacier View as a backup.",
    sections: [
      {
        headingZh: "用歐美健行經驗看紐西蘭步道的真實差異",
        headingEn: "How Aoraki Differs from Alpine & Rockies Trails",
        bodyZh: "不少來自歐美、習慣在阿爾卑斯山或落磯山脈健行的旅人，看到地圖上的公里數與爬升數字，會直覺認為「這段路很輕鬆、兩小時就能來回」。但在庫克山一帶，真正影響走法與時間的，常常不是坡度，而是山谷風速、雲霧高度與路面狀況。<br><br>胡克谷步道沿途會經過多座吊橋與開闊河谷，天氣晴朗時能一路望向庫克山雪峰與冰川湖；但一旦遇到強側風、低雲壓境，或吊橋與步道正在進行維護工程，實際能走到的終點與所需時間都可能與原本預期不同。先到保育部（DOC）遊客中心確認當日開放狀況與氣象提醒，並安排入住 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">庫克山村與普卡基湖周邊住宿</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">蒂卡波湖景旅宿</a>，才不會因長途拉車而錯過最佳天氣窗口。",
        bodyEn: "Hikers used to the Alps or Rockies often judge Hooker Valley by distance alone, yet valley wind gusts, cloud ceilings, and bridge maintenance dictate the day. Check the DOC Visitor Centre first, and base yourself at <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Aoraki Village or Lake Pukaki stays</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium\">Lake Tekapo hotels</a> to catch clear morning windows."
      },
      {
        headingZh: "出發時間與山區天氣突變的備案",
        headingEn: "Morning Timing & Tasman Glacier Backup",
        bodyZh: "在庫克山走步道，早上出發通常比中午更有機會看到較清楚的山峰線條，也能避開日間人潮最集中的時段。山區氣溫即使在夏季也可能因為起風或雲遮而迅速下降，背包裡帶齊防風防水外套、保暖層、毛帽、飲水與防曬用品，比只穿一件薄外套上路安心得多。<br><br>如果遇到胡克谷步道局部管制或風勢過大，可以轉往附近的塔斯曼冰川步道（Tasman Glacier View Track），爬升一段階梯就能俯瞰冰川湖與冰河景致，或搭配預約 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">塔斯曼冰川船與庫克山直升機健行體驗</a>，依舊能感受到高海拔冰川地貌的壯闊。",
        bodyEn: "Morning starts bring clearer peaks and fewer tour buses; always carry a windproof shell, warm layer, beanie, water, and sunscreen. If Hooker Valley is partially closed, pivot to Tasman Glacier View Track or a <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tasman Glacier boat or heli-hike</a>."
      },
      {
        headingZh: "庫克山村補給、離線地圖與留宿兩晚的取捨",
        headingEn: "Aoraki Village Supplies, Offline Maps & Staying Two Nights",
        bodyZh: "庫克山村內沒有大型連鎖超市，僅有少數餐館與基本補給，進山前務必在蒂卡波湖或特威澤爾（Twizel）加滿油並備齊飲水與隔天早餐。山谷內部分路段行動訊號較弱，建議出發前備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a> 與 <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a> 並下載離線地圖；若行程允許，在庫克山或普卡基湖周邊連住兩晚，遇到第一天雲霧遮山時，隔天清晨還有機會等到放晴窗口。",
        bodyEn: "Aoraki Village has no full-scale supermarket—fuel up and buy groceries in Tekapo or Twizel before turning onto SH80. Keep <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a> and <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a> plus offline maps ready, and stay two nights if possible so a cloudy first day still leaves a clear next-morning window."
      }
    ],
    faqs: [
      {
        qZh: "走庫克山步道需要穿重裝登山鞋嗎？",
        qEn: "Do I need heavy mountaineering boots for Aoraki trails?",
        aZh: "一般健行路線穿著抓地力良好、鞋底不易打滑的健行鞋或運動鞋即可，但若計畫走坡度較陡或碎石較多的路線，中筒健行鞋對腳踝支撐會更好，也記得留意腳下濕滑與碎石。",
        aEn: "Grippy hiking shoes or trail sneakers are fine for flat valley tracks; choose mid-cut boots for ankle support on steeper, loose-gravel climbs."
      },
      {
        qZh: "如果胡克谷步道遇到吊橋維護或封閉，還有哪些替代步道？",
        qEn: "What backup trails work if Hooker Valley bridges are closed for maintenance?",
        aZh: "可改走塔斯曼冰川觀景步道（Tasman Glacier View Track）、藍湖（Blue Lakes）短程階梯，或凱亞角步道（Kea Point Track），同樣能近距離欣賞冰川河谷與雪峰地貌。",
        aEn: "Switch to Tasman Glacier View Track, Blue Lakes, or Kea Point Track—all offer dramatic glacier valley and alpine peak views without needing the closed bridge sections."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村老登山家咖啡餐館", area: "Aoraki / Mt Cook", img: B_IMGS.routes, noteZh: "走完步道後補充熱食、湯品與咖啡的實務落腳點。", noteEn: "Hearty soups, hot meals, and coffee right after the trail." },
      { nameEn: "The Greedy Cow Cafe", nameZh: "蒂卡波湖畔人氣咖啡餐館", area: "Lake Tekapo", img: B_IMGS.dining, noteZh: "往返庫克山途中適合用餐與休息的補給點。", noteEn: "Reliable brunch and coffee stop on the drive to or from Aoraki." },
      { nameEn: "Astro Cafe", nameZh: "蒂卡波約翰山天文台咖啡館", area: "Mt John / Tekapo", img: B_IMGS.stars, noteZh: "高海拔景觀咖啡館，天氣晴朗時視野開闊。", noteEn: "Summit café with sweeping views over Lake Tekapo on clear days." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "Peppers Bluewater Resort Lake Tekapo", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "Lakestone Lodge", nameZh: "普卡基／麥肯奇湖景旅宿", regionZh: "普卡基湖", regionEn: "Lake Pukaki" }
    ]
  },
  {
    slug: "green-warrant-campervan-2026",
    cat: "campervan",
    perspective: "family",
    perspectiveZh: "露營車與家庭／情侶同行",
    perspectiveEn: "Campervan & Couples/Family",
    date: "2026-06-10",
    titleZh: "紐西蘭露營車自給自足規範與車款取捨：車身特性、交車細節與到底好不好睡？",
    titleEn: "New Zealand Self-Contained Campervans: 2026 Green Warrant, Handover Checks & Sleep Comfort",
    summaryZh: "2026 年 6 月 7 日起全面改以綠標與固定式馬桶為準，拆解車型取捨、交車檢查、軟包行李與固定床／暖氣好睡關鍵。",
    summaryEn: "From 7 June 2026, Green Warrants with fixed toilets govern freedom camping—covering van trade-offs, depot checks, and sleep comfort.",
    geoFactZh: "在紐西蘭規劃露營車旅行時，自給自足（Self-Contained）規範決定了你能合法停靠哪些過夜點，而車款結構、隔音保溫與床鋪配置則直接決定每天能不能睡好、收行李順不順手。自 2026 年 6 月 7 日起，紐西蘭全面改以新版綠色認證卡（Green Warrant）與固定式馬桶作為自給自足認定標準，舊藍卡已不再有效。",
    geoFactEn: "From 7 June 2026, New Zealand requires the Green Warrant with a fixed toilet for self-contained freedom camping—legacy blue cards are invalid—while bed layout, heating, ventilation, and level parking decide how well you sleep.",
    sections: [
      {
        headingZh: "2026 自給自足新制與車款取捨：先搞懂法規，再挑車型",
        headingEn: "2026 Green Warrant Rules & Matching the Van to Your Route",
        bodyZh: "自 2026 年 6 月 7 日起，舊款藍卡全面退場，只有持有綠色認證卡（Green Warrant）且符合固定式馬桶、淨水、灰水與密封垃圾容量等 3 天自給自足標準的車輛，才符合自給自足規範。違規在限制區域露營或未依規展示證件，都可能面臨罰款，且租車合約通常會將相關罰單追討至承租人；不過「有綠標」不等於「哪裡都能隨便停」，仍需以地方議會與保育部（DOC）當日公告為準。<br><br>· <strong>固定式廁所與綠標認證車款</strong>：適合想保有較高過夜彈性的旅人；取車時務必核對擋風玻璃證件上的核定人數是否與同行人數一致。<br>· <strong>輕型／非自給自足車款</strong>：小巧好開好停，更適合每晚入住假日公園（Holiday Parks）或付費營地、善用公用衛浴與廚房的行程。<br>· <strong>車身大小與山路操控</strong>：大車走道與儲物寬敞，但南島山路彎道、單線橋與觀景台車位有限，出發前可透過 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 露營車比價</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 交通預訂</a> 先核對車長與車寬。",
        bodyEn: "Since 7 June 2026, legacy blue cards have retired; only Green Warrant vans with a fixed toilet and 3-day water/waste capacity qualify as self-contained—and local council or DOC signs still govern where you can park.<br><br>· <strong>Green Warrant vans</strong>: Check the windscreen card's certified headcount matches your group.<br>· <strong>Nimble non-certified vans</strong>: Easier on mountain roads and ideal if staying nightly at Holiday Parks.<br>· <strong>Size vs. handling</strong>: Compare dimensions on <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> before booking."
      },
      {
        headingZh: "租露營車最容易忽略的現場細節：交車檢查、行李與水電",
        headingEn: "Depot Handover, Soft Luggage & Water/Dump Rhythm",
        bodyZh: "· <strong>交車當下把設備看一遍</strong>：除了檢查車身外觀、玻璃、輪胎與備胎工具，也要親自確認淨水加注口、灰水與黑水排放閥門、瓦斯開關、暖氣與電瓶電量顯示，避免到了第一座營地才手忙腳亂。<br>· <strong>行李箱選軟包比硬殼更順手</strong>：露營車置物櫃與床底形狀各異，兩咖大型硬殼箱往往難以塞進狹窄艙門，改帶軟式旅行袋或折疊收納袋，每天拿取衣物會順手許多。<br>· <strong>水電補給與排污不要拖到最後一刻</strong>：看到順路的補給站或合法排污站（Dump Station）就先處理，並備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 隨時查詢沿途站點。",
        bodyEn: "· <strong>Walk through systems at pickup</strong>: Inspect freshwater inlets, grey/black valves, gas taps, heater controls, and battery monitors before driving off.<br>· <strong>Pack soft duffels over hard suitcases</strong>: Soft bags tuck cleanly into narrow under-bed lockers without blocking the aisle.<br>· <strong>Service tanks early</strong>: Top up water and empty waste whenever you pass a Dump Station, using <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs to check locations."
      },
      {
        headingZh: "露營車到底好不好睡？床型、保溫、通風與停車位置是關鍵",
        headingEn: "How Well Do Campervans Sleep? Beds, Warmth, Airflow & Level Ground",
        bodyZh: "· <strong>固定床 vs. 拼裝床</strong>：固定床（車尾橫床／縱床或車頂升降床）不用每天拆組餐桌椅與收棉被，睡感最穩定；拼裝床白天座位多，但每天拆組較花時間且接縫平整度因車而異。<br>· <strong>床墊與尺寸</strong>：訂車前先看清床鋪長寬與泡棉／記憶棉配置，身高較高者才不會睡得拘束。<br>· <strong>保暖、暖氣與通風</strong>：山區早晚溫差大，善用洋蔥式睡衣與保暖襪，搭配暖氣與通風口微調，能降低濕氣與窗戶起霧。<br>· <strong>車身水平與避風位置</strong>：停車盡量找平坦、有樹林或地形稍微擋風的位置，能減少車身傾斜、晃動與風切聲；連續多日車宿後也可穿插入住 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 湖區旅宿</a> 徹底放鬆。",
        bodyEn: "· <strong>Fixed vs. convertible beds</strong>: Fixed rear or drop-down beds skip nightly dinette assembly and feel more consistent.<br>· <strong>Dimensions & mattresses</strong>: Check exact bed length before booking if you are tall.<br>· <strong>Warmth & airflow</strong>: Pair merino sleepwear with moderate heating and a cracked vent to prevent condensation.<br>· <strong>Level, sheltered parking</strong>: Flat, wind-sheltered spots stop rolling and wind shake—and mixing in a <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lakefront hotel night</a> keeps energy high."
      },
      {
        headingZh: "跟著照片過一天：把露營車開成移動的南島餐桌與起居室",
        headingEn: "A Day in Pictures: Turning Your Campervan into a Moving Alpine Home",
        bodyZh: "<p class=\"mb-4\">真正讓人愛上紐西蘭露營車的，從來不是「省下多少飯店錢」，而是每一張照片背後那種把家搬到風景第一排的自由感：</p><p class=\"mb-4\">清晨七點在 <strong>Holiday Park</strong> 醒來，拔掉 240V 外接電源線、拉開側門就是清冽山風；把 <strong>Active Pop Top</strong> 的升降車頂收妥，順路開到 <strong>Lakefront Bakery & Cafe</strong> 買兩杯熱騰騰的 Flat White 與剛出爐的酸種可頌，直接把湖岸當作晨間餐桌。</p><p>午後沿著普卡基湖開往雪峰，在 <strong>Mt Cook Alpine Salmon Shop</strong> 帶走一盒冰川冷水養殖的鮮甜帝王鮭生魚片，轉個彎停在合法觀景台拉開車尾門，眼前就是冰川與南阿爾卑斯山稜線——不需要趕著 Check-in，也不怕餐廳提早打烊，這才是露營車在紐西蘭最真實的日常節奏。</p>",
        bodyEn: "<p class=\"mb-4\">What makes campervanning in New Zealand unforgettable isn't saving hotel money—it's waking up with the landscape right outside your sliding door:</p><p class=\"mb-4\">Unplug your 240V lead at a crisp morning <strong>Holiday Park</strong>, lower the <strong>Active Pop Top</strong> roof, and roll down to <strong>Lakefront Bakery & Cafe</strong> for Flat Whites and warm sourdough pastries by the water.</p><p>By afternoon, follow turquoise Lake Pukaki to <strong>Mt Cook Alpine Salmon Shop</strong> for glacier-fed King Salmon sashimi, then pull into a legal alpine lookout and open the rear doors to snow-dusted peaks—no rush for hotel check-in, no worrying about early rural kitchen closures.</p>"
      }
    ],
    editorialShowcase: {
      cols: 4,
      eyebrow: "ON THE ROAD · PHOTO STORY STOPS",
      titleZh: "露營車實景故事線：從車款起居到公路餐桌",
      titleEn: "Campervan Field Story: Cabin Flow & Road-Side Stops",
      introZh: "結合本文實景照片，呈現紐西蘭露營車從車內空間、假日公園水電營位到湖畔烘焙與冰川鮭魚的真實日常。",
      introEn: "Four real scenes from our campervan photo roll—from pop-top cabin space and powered Holiday Parks to lakeside bakeries and glacial salmon.",
      items: [
        { nameEn: "Active Pop Top Select", regionZh: "車款起居", regionEn: "Campervan", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/New Zealand Self-Contained Campervan/Active Pop Top Select 2026-12-04 上午10.23.52.jpg"), descZh: "兼顧山路靈活度與車內站立高度的升降頂配置，雙人或小家庭進出城鎮與單線橋最輕鬆。", descEn: "Nimble pop-top layout balancing standing headroom with effortless handling on winding alpine roads.", mapQuery: "Christchurch Airport Campervan Rental New Zealand", expUrl: "https://expedia.tpk.lu/wUUxd1BI" },
        { nameEn: "Holiday Park Powered Site", regionZh: "水電營位", regionEn: "Holiday Park", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/New Zealand Self-Contained Campervan/Holiday Park.jpg"), descZh: "接上 240V 岸電讓暖氣與冰箱穩定運作，同時享有熱水淋浴、共用大廚房與洗烘衣機能。", descEn: "Plug into 240V shore power for steady heating and refrigeration, plus hot showers, kitchens, and laundry.", mapQuery: "TOP 10 Holiday Park New Zealand", expUrl: "https://booking.tpk.lu/lxERA9sG" },
        { nameEn: "Mt Cook Alpine Salmon Shop", regionZh: "普卡基湖畔", regionEn: "Lake Pukaki", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/New Zealand Self-Contained Campervan/Mt Cook Alpine Salmon Shop.jpg"), descZh: "露營車必停的冰川冷水帝王鮭直營小木屋，現買生魚片配湖山景致就是最奢華的公路午餐。", descEn: "Must-stop glacial King Salmon shop facing Lake Pukaki—fresh sashimi right out of your campervan.", mapQuery: "Mt Cook Alpine Salmon Shop Lake Pukaki New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Mount%20Cook%20Tasman%20Glacier%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_van" },
        { nameEn: "Lakefront Bakery & Cafe", regionZh: "清晨烘焙", regionEn: "Wānaka", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/New Zealand Self-Contained Campervan/Lakefront Bakery & Cafe.jpg"), descZh: "清晨離開營地後的第一站，買杯 Flat White 與現烤麵包，把湖畔草地變成最從容的早餐桌。", descEn: "First stop after leaving camp—grab Flat Whites and fresh pastries for an unhurried lakeside breakfast.", mapQuery: "Lakefront Bakery Cafe Wanaka New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_van" }
      ]
    },
    faqs: [
      {
        qZh: "第一次開露營車，什麼時候最適合搭配住一般飯店或 Holiday Park？",
        qEn: "When is it best to mix in a hotel or Holiday Park on a first campervan trip?",
        aZh: "當連續趕路幾天、遇到低溫寒流、需要好好洗熱水澡與洗烘衣物，或是想讓身體徹底放鬆睡一覺時，穿插入住假日公園（Holiday Parks）或飯店、旅館，能讓整趟露營車旅程更有餘裕。",
        aEn: "Mix in a Holiday Park or hotel every few nights—especially during cold snaps, after long drives, or whenever you want hot showers, laundry, and a wide hotel bed."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早晨買麵包與熱咖啡當作露營車早餐很方便。", noteEn: "Easy morning sourdough and coffee for campervan breakfasts." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.driving, noteZh: "公路自駕中途喝咖啡、吃點心與休息的順路站點。", noteEn: "Central Otago road-trip stop for coffee, snacks, and a break." },
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.routes, noteZh: "往返麥肯奇湖區與公路沿線很具代表性的烘焙停靠點。", noteEn: "Iconic highway bakery stop en route to Mackenzie lakes." }
    ],
    stays: [
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" }
    ]
  },
  {
    slug: "milford-sound-te-anau-overnight",
    cat: "campervan",
    perspective: "field",
    perspectiveZh: "單車與雙人慢旅視角",
    perspectiveEn: "Two-Berth & Slow Travel",
    date: "2026-06-08",
    titleZh: "雙人露營車與大型車款怎麼選？山路轉彎、暖氣與車內動線觀察",
    titleEn: "Two-Berth vs. Large Campervans in New Zealand: Mountain Bends, Heating & Interior Flow",
    summaryZh: "比較緊湊型雙人露營車與四至六人大型車款在山路轉彎、側風、固定床動線、駐車暖氣與渡輪成本的真實取捨。",
    summaryEn: "Comparing agile two-berth vans against large motorhomes across mountain bends, crosswinds, fixed beds, parking heaters, and ferry costs.",
    geoFactZh: "在紐西蘭規劃露營車公路旅行時，兩人同行選擇緊湊型雙人露營車（Two-Berth Campervan）在南島蜿蜒山路、單線橋會車與小鎮停車場具備明顯的操控與停車彈性；若選擇四至六人座大型車款，則能換取免每天拆組床鋪的固定床位、較獨立的衛浴空間與更寬敞的室內動線，但需權衡車高風阻、停車限制與較高的油耗及渡輪費用。",
    geoFactEn: "For couples in New Zealand, a compact two-berth campervan excels on winding mountain passes, one-lane bridges, and town parking, whereas a 4–6 berth motorhome adds fixed beds and roomy living space at the cost of higher crosswind exposure, parking limits, fuel, and Cook Strait ferry fares.",
    sections: [
      {
        headingZh: "山路轉彎、單線橋與側風：開起來到底差多少？",
        headingEn: "Mountain Passes, One-Lane Bridges & Crosswinds",
        bodyZh: "真正開上南島的 Lindis Pass、Crown Range Road 或西海岸蜿蜒公路後，車身尺碼帶來的駕駛壓力會立刻放大：<br><br>· <strong>轉彎半徑與單線橋會車</strong>：雙人高頂廂型車（車長約 5.5 至 6 公尺）體感接近大型休旅車、視線死角少；7 公尺以上大型車款在髮夾彎需更早減速並留意內輪差，遇窄橋或觀景台車位滿時常得停較遠再步行。<br>· <strong>山谷與海岸強側風</strong>：普卡基湖、瓦納卡湖與海岸公路側風強，大型高頂車受風面積大，方向盤修正頻率高、較易疲勞。<br>· <strong>庫克海峽渡輪與停車限高</strong>：Interislander／Bluebridge 渡輪依車長計價，大型車票價跳級且進城採買前須先確認露天車位。訂車前可先於 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> 或 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a> 核對車長規格。",
        bodyEn: "Driving Lindis Pass, Crown Range Road, or West Coast bends makes vehicle size immediately noticeable:<br><br>· <strong>Turning & bridges</strong>: 5.5–6m two-berths handle like large SUVs, while 7m+ motorhomes demand wider turns and extra care at tight lookouts.<br>· <strong>Crosswinds</strong>: Taller sidewalls catch gusty lake and coastal winds.<br>· <strong>Ferries & height bars</strong>: Cook Strait ferries price by length, and city centres have height-restricted garages—check specs on <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a> first."
      },
      {
        headingZh: "車內動線與日常作息：收床、煮飯與收納的真實節奏",
        headingEn: "Interior Flow: Fixed Beds, Cooking & Soft Bags",
        bodyZh: "· <strong>固定床 vs. 餐桌拼裝床</strong>：許多雙人車晚上須降下餐桌、重鋪床單，隔天早上再全收一遍，連開七到十天容易覺得煩瑣；加長雙人車或四人大型車配有獨立固定床，累了隨時可躺下休息。<br>· <strong>走道寬度與廚房流理台</strong>：雙人車走道多僅容一人側身，一人煮飯時另一人較難開冰箱；大型車在雨天或低溫傍晚待在車內煮食與閱讀更有餘裕。<br>· <strong>行李箱存放位置</strong>：不論選哪種車款，改帶軟式旅行袋搭配分裝壓縮袋，比大型硬殼行李箱更易塞進頂櫃或床底夾層。",
        bodyEn: "· <strong>Fixed vs. dinette beds</strong>: Converting tables into beds every night grows tiring over 7–10 days; fixed beds let you rest anytime.<br>· <strong>Aisle & galley</strong>: Narrow two-berth aisles fit one person at a time, whereas larger vans give couples breathing room on rainy evenings.<br>· <strong>Luggage</strong>: Soft duffels and packing cubes fit shallow lockers far better than hard-shell suitcases."
      },
      {
        headingZh: "暖氣系統、通風與夜晚保溫：低溫季節睡得好嗎？",
        headingEn: "Parking Heaters, Ventilation & Cold-Night Comfort",
        bodyZh: "· <strong>駐車暖氣與電源依賴度</strong>：訂車前務必確認是「柴油／瓦斯駐車暖氣（不插電可獨立運作）」還是「僅限 240V 外接電源（Powered Site）啟動的電暖器」，避免停無供電營地時半夜失溫。<br>· <strong>空間大小與加熱效率</strong>：雙人車十幾分鐘即暖；大型車空間大、窗戶多，睡前拉上全車保溫遮光簾可減少冷空氣傳導。<br>· <strong>通風與防起霧</strong>：睡前將車頂換氣扇或側窗微開一指縫保持對流，搭配分層睡衣與毛襪更乾爽。行程中可穿插入住 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">湖區備援旅宿</a>，白天再搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">戶外與湖上體驗</a>。",
        bodyEn: "· <strong>Heater power source</strong>: Confirm diesel/gas parking heating (off-grid) vs. 240V-only electric heaters (powered sites only).<br>· <strong>Warm-up speed</strong>: Compact vans heat fast; close thermal blinds in large motorhomes.<br>· <strong>Airflow</strong>: Crack a roof vent slightly overnight to prevent condensation, and mix in <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lakefront stays</a> and <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lake excursions</a>."
      }
    ],
    faqs: [
      {
        qZh: "兩個人去紐西蘭開露營車，到底該選緊湊型雙人車還是直接租四人車款？",
        qEn: "Should a couple rent a compact two-berth van or step up to a four-berth motorhome?",
        aZh: "若行程包含大量高山隘口、窄路海岸或希望在城鎮停車與油耗上更省心，且多數晚上入住有衛浴廚房的假日公園（Holiday Parks），雙人露營車會輕鬆許多；若對睡眠品質要求高、不想每天早晚拆組床鋪，或遇到秋冬低溫季節需要較寬敞的室內生活空間，兩人租用四人固定床車款會舒服很多。",
        aEn: "Choose a two-berth for easier mountain driving, parking, and fuel economy if staying mostly at Holiday Parks; step up to a four-berth with a fixed bed if you value nightly sleep comfort or winter indoor space."
      }
    ],
    dining: [
      { nameEn: "Kai Whakapai", nameZh: "瓦納卡湖畔咖啡小館", area: "Wānaka", img: B_IMGS.routes, noteZh: "面對瓦納卡湖的輕鬆咖啡館與輕食據點，適合露營車停妥後散步喝杯咖啡。", noteEn: "Relaxed lakefront spot for coffee and light meals after parking the van." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.dining, noteZh: "視野開闊、餐點清爽，適合在移動日安排一頓不趕時間的早午餐。", noteEn: "Bright hillside brunch stop on an unhurried Queenstown driving day." },
      { nameEn: "The Greedy Cow Cafe", nameZh: "蒂卡波湖畔人氣咖啡餐館", area: "Lake Tekapo", img: B_IMGS.locals, noteZh: "湖區停留時補充早午餐與熱飲的順路選擇，尖峰時段建議提早抵達。", noteEn: "Reliable Lake Tekapo brunch and espresso stop—arrive early at peak times." }
    ],
    stays: [
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Hilton Queenstown Resort & Spa", nameZh: "皇后鎮希爾頓度假飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" }
    ]
  },
  {
    slug: "otago-central-rail-trail-ebike",
    cat: "campervan",
    perspective: "field",
    perspectiveZh: "戶外露營與慢旅視角",
    perspectiveEn: "Camping & Slow Travel",
    date: "2026-06-06",
    titleZh: "DOC 營地與假日公園怎麼搭？水電補給、排污與日常作息",
    titleEn: "Pairing DOC Campsites & Holiday Parks: Power, Water, Dump Stations & Daily Rhythm",
    summaryZh: "依行程天數與自炊需求交叉搭配 DOC 自然營地與假日公園，掌握水電補給與合法排污節奏。",
    summaryEn: "Alternate scenic DOC campsites with full-service Holiday Parks so power, laundry, fresh water, and dump stations stay effortless.",
    geoFactZh: "在紐西蘭安排露營或露營車行程時，保育部（DOC）營地與假日公園（Holiday Parks）在設施完整度、環境氛圍與預約方式上各有特色，依行程天數與自炊需求交叉搭配最為實用。",
    geoFactEn: "Department of Conservation (DOC) campsites deliver raw scenery near trailheads, while Holiday Parks add hot showers, kitchens, laundry, and power—alternating both keeps road trips comfortable.",
    sections: [
      {
        headingZh: "第一次租露營車怎麼上手：取車 30 分鐘與第一天節奏",
        headingEn: "First-Time Campervan Pickup: 30-Minute Briefing & Day-One Rhythm",
        bodyZh: "· <strong>交車別只點頭，親自摸過一遍開關</strong>：取車時工作人員講解很快，建議直接用手機錄影，並親自確認五件事：淨水加注孔與水泵開關、灰水／黑水排放拉桿或閥門、瓦斯開關與爐具點火、暖氣與控制面板（電池電壓與水箱百分比），以及車頂換氣扇與遮光簾操作。<br>· <strong>第一天別排長途，先挑設施完整的營地當練習場</strong>：建議先在取車城市周邊（約 1.5 至 2.5 小時車程內）住進水電與衛浴齊全的假日公園（Holiday Park），熟悉車身寬度、倒車顯影、240V 外接電源與排污流程後，第二天再往山區或湖畔推進。<br>· <strong>車上動線與行李收納</strong>：露營車櫃子與床底不規則，兩咖大型硬殼箱易卡住走道，把衣物按白天活動、保暖層與睡衣裝進軟包或收納籃，每天拿取更順手。出發前可先透過 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 露營車比價</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 交通預訂</a> 核對車款規格。",
        bodyEn: "· <strong>Film the handover walkthrough</strong>: Test five controls yourself—freshwater inlet and pump, grey/black waste valves, gas stove ignition, heater/battery monitor panel, and roof vents.<br>· <strong>Keep Day 1 short</strong>: Drive 1.5–2.5 hours to a full-service Holiday Park to practice 240V hookups and reversing before heading into alpine passes.<br>· <strong>Soft bags beat hard cases</strong>: Pack clothes into soft duffels and cubes; compare van layouts on <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> ahead."
      },
      {
        headingZh: "怎麼處理糞便與廢水？黑水、灰水與排污站會不會很臭？",
        headingEn: "Grey Water, Black Water & Dump Stations: Does It Smell?",
        bodyZh: "· <strong>黑水、灰水與排污站（Dump Station）怎麼運作</strong>：黑水為馬桶廢水（Black Water），灰水為洗手台、淋浴與流理台廢水（Grey Water）。紐西蘭各城鎮、服務區與營地皆設有合法排污站，依車款抽出可攜式黑水箱傾倒或拉開閥門排入地面排污槽。<br>· <strong>到底會不會很臭？</strong>關鍵在「分解劑／酵素、通風與及時清理」：只要按規定加入廁所分解劑或環保分解錠、每次沖水水量足夠並保持通風，正常使用並不會飄進客廳；異味多半來自水箱滿太久未清或排污後沒沖洗乾淨。<br>· <strong>環保底線</strong>：灰水與黑水絕不可排在路邊、草地、水溝或溪流旁，必須在合法 Dump Station 處理，用完沖洗地面並洗手；途中可用 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 即時查詢順路站點。",
        bodyEn: "· <strong>Two waste tanks</strong>: Black water (toilet) and grey water (sink/shower) must always be emptied at designated public Dump Stations.<br>· <strong>Odour control</strong>: Using toilet chemical sachets, adequate flush water, and emptying every 2–3 days keeps the cabin odour-free.<br>· <strong>Leave it clean</strong>: Rinse hoses and concrete pads afterward, and locate nearby stations on <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs."
      },
      {
        headingZh: "洗澡可以洗多久？水箱多大？熱水夠熱嗎？",
        headingEn: "Showers, Tank Capacity (60–120L) & Hot Water Limits",
        bodyZh: "· <strong>水箱容量</strong>：常見露營車淨水箱（Fresh Water Tank）約 60 至 120 公升，灰水箱容量相近或略小；一旦洗頭、洗碗加煮水，水位下降其實很快。<br>· <strong>水溫與淋浴時間</strong>：車載瓦斯或雙模熱水器水溫可達約 50 至 60°C（須混冷水避免燙傷），水夠熱但儲水量有限。在無外接水源時建議採「濕身關水抹皂、再開水沖洗」的省水洗法，每人控制在約 3 至 5 分鐘內最保險。<br>· <strong>想痛快洗熱水澡</strong>：穿插入住假日公園使用公用淋浴間，或偶爾改住 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 營地周邊旅宿</a>，白天再搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">自然景觀與導覽體驗</a>，能大幅省下水箱消耗。",
        bodyEn: "· <strong>Tank size</strong>: Most vans hold 60–120L of fresh water, which drops fast once you cook, wash dishes, and shower.<br>· <strong>Water heat & timing</strong>: Gas/electric heaters reach 50–60°C, but off-grid showers work best in 3–5 minute navy-style rinses (wet, turn off to lather, rinse).<br>· <strong>Full comfort</strong>: Alternate DOC sites with Holiday Park showers or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">nearby hotels</a>, pairing trail days with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">guided nature tours</a>."
      },
      {
        headingZh: "用電量怎麼算？12V 生活電瓶與 240V 外接電源的真實差別",
        headingEn: "Power Math: 12V Leisure Battery vs. 240V Powered Sites",
        bodyZh: "· <strong>電力來源</strong>：行駛中由引擎發電機回充，停靠時則靠車載 12V 生活電瓶（Leisure Battery）或營地 240V 外接電源（Powered Site）。<br>· <strong>哪些設備最吃電</strong>：電熱水壺、吹風機、微波爐與電暖器屬高耗電設備，多數 12V 電瓶帶不動，必須接上營地 240V 電源才能使用（且同時開吹風機與電暖器易跳電）；日常持續耗電則為冰箱、LED 燈、水泵、手機充電與冬季駐車暖氣。<br>· <strong>充電節奏建議</strong>：白天行車順便幫手機與行動電源充電、吹風機留到營地洗手間使用；若連續兩晚停無供電 DOC 營地又開暖氣，第三晚安排進 Powered Site（有電營位）充飽電最安心。",
        bodyEn: "· <strong>Two power systems</strong>: The 12V leisure battery runs the fridge, lights, water pump, and USB ports while off-grid; 240V Powered Sites are required for hairdryers, kettles, microwaves, and electric heaters.<br>· <strong>Smart rhythm</strong>: Charge phones while driving, use Holiday Park bathrooms for hairdryers, and book a Powered Site every third night—especially in winter."
      }
    ],
    faqs: [
      {
        qZh: "露營車的廢水可以隨意排放嗎？",
        qEn: "Can campervan grey or black water be emptied anywhere?",
        aZh: "不可以，灰水與黑水都必須在指定的合法排污站（Dump Station）排放，並保持周邊環境清潔。",
        aEn: "No—both grey water and black water must be emptied strictly at designated public Dump Stations."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村老登山家咖啡餐館", area: "Aoraki / Mt Cook", img: B_IMGS.routes, noteZh: "山區走完步道後補充熱食與飲品的落腳點。", noteEn: "Warm meals and coffee right after mountain trails." },
      { nameEn: "Astro Cafe", nameZh: "蒂卡波約翰山天文台咖啡館", area: "Mt John / Tekapo", img: B_IMGS.stars, noteZh: "高海拔景觀咖啡館，天氣晴朗時視野開闊。", noteEn: "High-altitude café with panoramic views over Lake Tekapo." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.driving, noteZh: "公路往返途中適合稍作歇息的咖啡與點心站。", noteEn: "Handy highway coffee and pastry break in Cromwell." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Observatory Hotel Christchurch", nameZh: "基督城天文台設計飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  {
    slug: "winter-driving-snow-chains-nz",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "冬季與跨季慢旅視角",
    perspectiveEn: "Winter & Shoulder-Season Travel",
    date: "2026-06-04",
    titleZh: "秋冬與冬季開露營車或自駕遊南島：保暖分層、防滑與日照節奏",
    titleEn: "Autumn & Winter Road Trips in the South Island: Layering, Traction & Daylight Pacing",
    summaryZh: "冬季南島日照短、高山易結冰起霧，縮短單日車程、提早入住並做好洋蔥式保暖分層最踏實。",
    summaryEn: "With shorter winter daylight and frosty alpine passes, trim daily mileage, arrive before dusk, and dress in warm layers.",
    geoFactZh: "秋冬與冬季前往紐西蘭南島自駕或開露營車，白天日照較短、氣溫偏低，高山路段可能出現結冰、起霧或雪況；行程應縮短單日車程、提早抵達住處，並備妥防風防水與保暖分層衣物。",
    geoFactEn: "In autumn and winter, South Island daylight is short and alpine passes can ice over—keep daily drives shorter, arrive before dark, and pack windproof, waterproof thermal layers.",
    sections: [
      {
        headingZh: "遇到黑冰、背陰結冰與濃霧時的開車技巧",
        headingEn: "Handling Black Ice, Shaded Frost & Alpine Fog",
        bodyZh: "· <strong>黑冰與清晨背陰路面</strong>：冬季南島清晨與背陰山谷、橋面最容易出現幾乎透明的黑冰（Black Ice）。進彎前先在直線段平順降速，切忌在彎中急踩煞車或猛打方向盤，並將與前車的安全車距拉長至平常的兩倍以上。<br>· <strong>起霧時正確用燈</strong>：遇到湖畔或隘口濃霧時，務必開啟近光燈、尾燈與霧燈，切勿開啟遠光燈（遠光燈會在水氣中反光造成白牆效應、反而更看不清路況）。<br>· <strong>低能見度安全停靠</strong>：若能見度驟降，與其硬撐往前開，不如駛入合法安全處稍作停留，透過 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 查看即時氣象與路況，等霧氣稍散再上路。",
        bodyEn: "· <strong>Black ice & shaded bends</strong>: Shaded alpine curves and bridges freeze overnight—brake gently in straight lines, steer smoothly, and double your following distance.<br>· <strong>Fog lighting</strong>: Use low beams, taillights, and fog lamps; never use high beams, which reflect back off mist.<br>· <strong>Wait it out safely</strong>: Pull into a legal bay and check live alerts via <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs until visibility clears."
      },
      {
        headingZh: "雪地停車與公路攝影安全規範",
        headingEn: "Snow Parking & Safe Highway Photography",
        bodyZh: "· <strong>合法安全停車原則</strong>：冬季公路路面濕滑、後方車輛煞車距離變長，絕對不可在行車道、彎道盲區、單線橋前後或禁停／禁露營標誌處臨停；必須將整台車完全停入合法觀景台、停車灣（Layby）或指定停車場內。<br>· <strong>公路延伸感拍攝技巧</strong>：嚴禁站在車道中央或跨越護欄拍照。在安全觀景台或人行步道側邊，改用中長焦鏡頭（如 70–200mm）壓縮公路與雪山距離，一樣能拍出壯闊延伸感；雪地反光強，記得適度增加曝光補償（+0.3 至 +0.7 EV）避免白雪偏灰。",
        bodyEn: "· <strong>Legal bays only</strong>: Never stop on live lanes, blind bends, or near one-lane bridges—park completely inside marked lookouts or laybys.<br>· <strong>Safe highway framing</strong>: Never stand in the road or cross barriers; use a telephoto lens (70–200mm) from a safe pull-out to compress snow peaks and highway curves, adding +0.3 to +0.7 EV so snow stays crisp white."
      },
      {
        headingZh: "積雪路面、雪鏈與露營車下坡控制經驗",
        headingEn: "Snow Chains, Camper Weight & Steep Descents",
        bodyZh: "· <strong>雪鏈安裝與即時拆下</strong>：取車時先確認雪鏈尺寸符合輪胎並實際試扣一次；掛上雪鏈後時速維持在安全速限內（通常不超過 20–30 km/h），一旦下山回到無雪柏油路面務必立刻拆下，以免損壞輪胎與路面。<br>· <strong>露營車重心與下坡控制</strong>：露營車車身較重且重心偏高，長下坡路段善用低速檔引擎煞車，避免長時間連踩煞車導致煞車過熱。<br>· <strong>平坦停車與低溫防凍</strong>：夜間盡量停在平坦合法營地，並依車款說明做好水箱與管線防凍留意；出發前可透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 冬季航班與租車</a> 或 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 車款比價</a> 確認防滑配備。",
        bodyEn: "· <strong>Chains on & off</strong>: Test-fit chains at pickup, keep speeds low while fitted, and remove them immediately on clear tarmac.<br>· <strong>Campervan descents</strong>: Use lower gears for engine braking on steep alpine passes rather than riding the brake pedal.<br>· <strong>Frost-safe parking</strong>: Park on level legal sites and follow frost-drain rules; compare winter-ready vehicles via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>."
      },
      {
        headingZh: "冬季日照節奏、洋蔥式保暖與景觀溫泉備援",
        headingEn: "Short Winter Daylight, Layering & Alpine Hot Pools",
        bodyZh: "冬天走南島，五點多天色就暗了且鄉間公路沒有路燈，務必縮短單日車程、日落前抵達住處。保暖不只靠一件厚外套，而是透氣底層、保暖中層、防風防水外殼、毛帽與保暖襪的洋蔥式搭配，睡前把隔天衣物放在車內或室內較溫暖處，早晨起床會舒服許多。冬季也特別適合穿插 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">冬季南島景觀與溫泉周邊旅宿</a> 與 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">冰川、高山與溫泉體驗</a>，讓冷天旅程更有質感。",
        bodyEn: "With sunset around 5 PM on unlit highways, trim daily mileage and arrive before dusk. Layer merino, fleece, and a windproof shell, and pair <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">scenic winter stays</a> with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">glacier and hot-pool experiences</a>."
      }
    ],
    faqs: [
      {
        qZh: "冬季在紐西蘭自駕或開露營車需要特別留意什麼？",
        qEn: "What matters most when driving or campervanning in New Zealand in winter?",
        aZh: "出發前務必查看最新氣象與道路通報，留意清晨與夜間的路面結冰或霜凍，放慢車速並保持安全車距。",
        aEn: "Check live weather and NZTA road alerts daily, watch for morning and evening black ice or frost, slow down, and leave extra braking distance."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村老登山家咖啡餐館", area: "Aoraki / Mt Cook", img: B_IMGS.stars, noteZh: "低溫天氣裡喝碗熱湯與咖啡很合適。", noteEn: "Hot soup and coffee tailor-made for crisp alpine days." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.dining, noteZh: "適合在冷天裡坐下來吃份暖心早午餐。", noteEn: "Cozy, nourishing brunch above Queenstown in cold weather." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.driving, noteZh: "早晨買份熱咖啡與烘焙點心展開一天。", noteEn: "Warm pastries and espresso to start a frosty Wānaka morning." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Edgewater Lake Wānaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  {
    slug: "kaikoura-whale-watching-seals-family",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "獨旅與數位遊牧視角",
    perspectiveEn: "Nomad & Solo",
    date: "2026-06-02",
    titleZh: "紐西蘭遠端工作旅居：簽證停留規則、網路連線與生活成本觀察",
    titleEn: "Remote Working in New Zealand: Visa Rules, Connectivity & Living Cost Notes",
    summaryZh: "行前核對簽證遠端工作條件，把穩定網路、獨立書桌與超市自炊納入預算，讓旅居與工作平衡落實。",
    summaryEn: "Verify visitor visa conditions for remote work, budget for fibre-ready stays and groceries, and pick a walkable town.",
    geoFactZh: "在紐西蘭進行遠端工作旅居前，應先確認所持簽證對遠端工作的允許範圍與停留天數限制，並將穩定網路、獨立工作空間與日常餐飲採買成本納入預算，才能讓工作與旅行節奏取得平衡。",
    geoFactEn: "Before working remotely from New Zealand, confirm your visa's remote-work conditions and stay limits, and budget realistically for fibre-equipped accommodation, workspace, and daily groceries.",
    sections: [
      {
        headingZh: "飲食物價與自炊成本對照：超市自炊 vs. 餐廳外食",
        headingEn: "Daily Food Costs: Supermarket Cooking vs. Dining Out",
        bodyZh: "在紐西蘭長住幾週，外食與咖啡費會迅速放大，善用 Pak'nSAVE、Woolworths 或 New World 自炊能省下近一半餐費：<br><br><div class=\"overflow-x-auto my-3 border border-[#E2E4E3] rounded-none\"><table class=\"w-full text-left text-xs border-collapse\"><thead class=\"bg-[#F5F6F5] text-[#141514]\"><tr><th class=\"p-2.5 border-b border-[#E2E4E3]\">日常項目</th><th class=\"p-2.5 border-b border-[#E2E4E3]\">超市自炊／自備（約 NZD）</th><th class=\"p-2.5 border-b border-[#E2E4E3]\">咖啡館／餐廳外食（約 NZD）</th></tr></thead><tbody class=\"divide-y divide-[#E2E4E3]\"><tr><td class=\"p-2.5 font-medium\">單人一日三餐</td><td class=\"p-2.5\">$18–$28（麵包、蛋、蔬果＋主菜）</td><td class=\"p-2.5\">$55–$90（早午餐＋正餐＋飲品）</td></tr><tr><td class=\"p-2.5 font-medium\">鮭魚／牛排主菜</td><td class=\"p-2.5\">$10–$18／份（超市生鮮現煎）</td><td class=\"p-2.5\">$32–$48／份（餐廳主餐）</td></tr><tr><td class=\"p-2.5 font-medium\">早午餐</td><td class=\"p-2.5\">$5–$8（酸種麵包、酪梨、雞蛋）</td><td class=\"p-2.5\">$22–$30（咖啡館早午餐盤）</td></tr><tr><td class=\"p-2.5 font-medium\">每日咖啡／茶飲</td><td class=\"p-2.5\">$1–$2（掛耳包或大瓶裝咖啡／茶）</td><td class=\"p-2.5\">$5.5–$7／杯（Flat White）</td></tr></tbody></table></div>平日靠超市自炊與大瓶裝咖啡控管開銷，週末再挑一兩間特色咖啡館或餐酒館犒賞自己，長住預算會踏實許多。",
        bodyEn: "Over multi-week stays, daily dining out adds up fast—cooking from Pak'nSAVE, Woolworths, or New World cuts food costs roughly in half:<br><br><div class=\"overflow-x-auto my-3 border border-[#E2E4E3] rounded-none\"><table class=\"w-full text-left text-xs border-collapse\"><thead class=\"bg-[#F5F6F5] text-[#141514]\"><tr><th class=\"p-2.5 border-b border-[#E2E4E3]\">Category</th><th class=\"p-2.5 border-b border-[#E2E4E3]\">Self-Catered (approx. NZD)</th><th class=\"p-2.5 border-b border-[#E2E4E3]\">Café / Restaurant (approx. NZD)</th></tr></thead><tbody class=\"divide-y divide-[#E2E4E3]\"><tr><td class=\"p-2.5 font-medium\">Daily Meals (Solo)</td><td class=\"p-2.5\">$18–$28</td><td class=\"p-2.5\">$55–$90</td></tr><tr><td class=\"p-2.5 font-medium\">Salmon / Steak Main</td><td class=\"p-2.5\">$10–$18</td><td class=\"p-2.5\">$32–$48</td></tr><tr><td class=\"p-2.5 font-medium\">Brunch</td><td class=\"p-2.5\">$5–$8</td><td class=\"p-2.5\">$22–$30</td></tr><tr><td class=\"p-2.5 font-medium\">Daily Coffee</td><td class=\"p-2.5\">$1–$2 (drip bags / chilled bottle)</td><td class=\"p-2.5\">$5.5–$7 (Flat White)</td></tr></tbody></table></div>Cook on weekdays and save cafés for weekends to keep long-stay budgets steady."
      },
      {
        headingZh: "簽證規則、年齡限制與停留時間界線",
        headingEn: "Visas, Age Limits & Remote-Work Boundaries",
        bodyZh: "· <strong>訪客簽證／NZeTA 遠端工作界線</strong>：依紐西蘭移民局規範，持訪客簽證為境外雇主或海外客戶進行遠端工作時，不得替紐西蘭本地雇主工作或以勞務換宿，亦須留意停留期限與長期停留可能涉及的稅務居住天數認定。<br>· <strong>打工度假簽證（WHV）年齡與期間</strong>：多數國家／地區申請年齡為 18 至 30 歲，少數特定協議國家／地區（如部分歐洲或英加協議）放寬至 18 至 35 歲；停留期間一般最長 12 個月，少數特定協議（如英國、加拿大）最長可達更長年限，實際配額與資格以各國協議及紐西蘭移民局官方最新公告為準。<br>· <strong>長期工作簽證</strong>：若計畫長期居留或受僱於當地企業，所有資格與申請流程一律以紐西蘭移民局官網最新資訊為準。",
        bodyEn: "· <strong>Visitor Visa / NZeTA</strong>: Remote work for overseas employers or clients is subject to Immigration NZ rules—never work for local employers or trade labour for lodging, and track stay and tax-residency thresholds.<br>· <strong>Working Holiday Visa (WHV)</strong>: Typically ages 18–30 (18–35 for select bilateral schemes) and up to 12 months (longer for UK/Canada schemes), always subject to current Immigration NZ quotas.<br>· <strong>Long-Term Work Visas</strong>: Always confirm official requirements directly with Immigration New Zealand."
      },
      {
        headingZh: "遠距辦公咖啡館實戰清單：有插座、咖啡好喝、餐點強與高顏值空間",
        headingEn: "Best Remote-Work Cafés in New Zealand: Power, Coffee, Food & Design",
        bodyZh: "· <strong>有插座好充電（筆電友善）</strong>：奧克蘭市中心的 <strong>The Shelf</strong>（Lorne St · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Shelf+Lorne+Street+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）桌面寬裕、採光明亮且有插座；<strong>The Dainty Cafe</strong>（Freyberg Place · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Dainty+Cafe+Freyberg+Place+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）靠牆座位可充電；威靈頓的 <strong>Raglan Roast Coffee</strong>（Abel Smith St · <a href=\"https://www.google.com/maps/search/?api=1&query=Raglan+Roast+Coffee+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）則是平價好喝的在地工作據點。<br>· <strong>咖啡極好喝（烘豆實力派）</strong>：<strong>Coffee Supreme</strong>（威靈頓／奧克蘭 · <a href=\"https://www.google.com/maps/search/?api=1&query=Coffee+Supreme+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）Flat White 奶泡細緻；奧克蘭 <strong>Atomic Coffee Roasters</strong>（Kingsland · <a href=\"https://www.google.com/maps/search/?api=1&query=Atomic+Coffee+Roasters+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）老字號自家烘焙水準極穩。<br>· <strong>餐點超好吃（早午餐強店）</strong>：威靈頓 <strong>Prefab Eatery</strong>（Te Aro · <a href=\"https://www.google.com/maps/search/?api=1&query=Prefab+Eatery+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）自家麵包與熱食水準高；皇后鎮 <strong>Bespoke Kitchen</strong>（<a href=\"https://www.google.com/maps/search/?api=1&query=Bespoke+Kitchen+Queenstown\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）早午餐盤清爽又有山景。<br>· <strong>裝潢好看、採光美（拍照與工作心情都變好）</strong>：奧克蘭 <strong>Chuffed Coffee</strong>（High St · <a href=\"https://www.google.com/maps/search/?api=1&query=Chuffed+Coffee+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）隱藏版天井玻璃中庭安靜好拍；<strong>Postal Service Café</strong>（Grey Lynn · <a href=\"https://www.google.com/maps/search/?api=1&query=Postal+Service+Cafe+Grey+Lynn+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）舊郵局改建木質空間溫潤；基督城 <strong>C1 Espresso</strong>（<a href=\"https://www.google.com/maps/search/?api=1&query=C1+Espresso+Christchurch\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）高挑復古建築氛圍滿分。外出跑店搭配 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM，週末再安排 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">短程在地體驗</a>。",
        bodyEn: "· <strong>Power outlets & laptop-friendly</strong>: <strong>The Shelf</strong> (Lorne St, Auckland · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Shelf+Lorne+Street+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>), <strong>The Dainty Cafe</strong> (Freyberg Place · <a href=\"https://www.google.com/maps/search/?api=1&query=The+Dainty+Cafe+Freyberg+Place+Auckland\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>), and <strong>Raglan Roast Coffee</strong> (Wellington · <a href=\"https://www.google.com/maps/search/?api=1&query=Raglan+Roast+Coffee+Wellington\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>).<br>· <strong>Standout coffee</strong>: <strong>Coffee Supreme</strong> (Wellington/Auckland) and <strong>Atomic Coffee Roasters</strong> (Kingsland, Auckland).<br>· <strong>Best brunch & food</strong>: <strong>Prefab Eatery</strong> (Wellington) and <strong>Bespoke Kitchen</strong> (Queenstown).<br>· <strong>Design & light that lift your mood</strong>: <strong>Chuffed Coffee</strong> (skylit courtyard, Auckland), <strong>Postal Service Café</strong> (converted post office, Grey Lynn), and <strong>C1 Espresso</strong> (Christchurch)—paired with <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs and weekend <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">local tours</a>."
      }
    ],
    faqs: [
      {
        qZh: "持訪客簽證在紐西蘭期間可以遠端工作嗎？",
        qEn: "Can I work remotely while visiting New Zealand on a Visitor Visa?",
        aZh: "應以紐西蘭移民局官方最新公告與簽證條件為準，確認工作對象、停留期間與相關規定後再行安排。",
        aEn: "Always verify the latest Immigration New Zealand guidance and your specific visa conditions regarding overseas employers and stay limits before travelling."
      }
    ],
    dining: [
      { nameEn: "Fidel's Cafe", nameZh: "威靈頓 Cuba Street 老派咖啡館", area: "Wellington", img: B_IMGS.locals, noteZh: "感受街區日常與喝杯咖啡的經典據點。", noteEn: "Classic Cuba Street spot for neighbourhood rhythm and espresso." },
      { nameEn: "Prefab Eatery", nameZh: "威靈頓 Te Aro 寬敞餐館", area: "Wellington", img: B_IMGS.dining, noteZh: "空間寬敞，適合離峰時段用餐與休息。", noteEn: "Spacious Te Aro eatery ideal for off-peak meals." },
      { nameEn: "Remedy Coffee", nameZh: "奧克蘭市中心街角咖啡", area: "Auckland", img: B_IMGS.flights, noteZh: "市區移動空檔快速買杯咖啡與輕食。", noteEn: "Quick central Auckland stop for coffee and light bites." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭海港服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "The Hotel Britomart", nameZh: "奧克蘭布里托馬特設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計旅店", regionZh: "奧克蘭", regionEn: "Auckland" }
    ]
  }
];

// ---------------------------------------------------------------------------
// 第 16–20 篇精選重寫實錄（索引 15–19，含 5 張大版面照片 editorialPhotos、專屬 3 餐廳與 3 飯店）
// ---------------------------------------------------------------------------
const FEATURED_16_20_MAP = {
  15: {
    slug: "cook-strait-ferry-pacing",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "南北島串聯與航線節奏",
    perspectiveEn: "Inter-Island Ferry Pacing",
    date: "2026-05-20",
    titleZh: "搭渡輪橫跨庫克海峽（Cook Strait）：威靈頓到皮克頓怎麼排才不會趕船又浪費半天？",
    titleEn: "Crossing Cook Strait by Ferry: Pacing Wellington to Picton Without Rushing",
    summaryZh: "把庫克海峽渡輪日視為「半日移動＋半日短程停留」，預留 60–90 分鐘報到，下船先在皮克頓與馬爾堡收斂節奏。",
    summaryEn: "Treat Cook Strait crossing day as a half-day transit plus a calm Marlborough afternoon—never rush straight into night mountain drives.",
    geoFactZh: "搭乘 Interislander 或 Bluebridge 渡輪橫跨庫克海峽航程約 3 至 3.5 小時，自駕或露營車旅客通常需提前 60 至 90 分鐘抵達碼頭辦理報到與上船，建議將跨島日視為「半日移動＋半日短程停留」，避免同日安排長途山路趕夜路。",
    geoFactEn: "Interislander and Bluebridge Cook Strait ferries take 3–3.5 hours with 60–90 minute vehicle check-in cutoffs; treat crossing day as half-day transit plus a short local stop rather than a long evening drive.",
    sections: [
      {
        headingZh: "航程時長、報到時間與「半日移動＋半日短程停留」的真實邏輯",
        headingEn: "Crossing Time, Check-In Buffers & Half-Day Pacing",
        bodyZh: "搭乘 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Interislander</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Bluebridge</a> 渡輪橫跨庫克海峽，單趟航程約 3 至 3.5 小時；若是開車或開露營車上船，通常需要提前 60 至 90 分鐘抵達碼頭辦理報到、排隊與上船，旺季、連假或車型較大時更建議提早確認當日指示。很多第一次安排南北雙島的旅人，會把早上還在市區逛街、中午趕去搭船、下船後還要一口氣開兩三個小時到很遠的小鎮排在同一天；但海峽風浪變化大、碼頭裝卸車輛需要時間，加上下船後還要適應南島或北島的公路節奏，一旦船班延誤或市區塞車，整晚的住宿與用餐都會被打亂。把跨島日當成「半日移動＋半日短程停留」，留出餘裕反而走得更順。",
        bodyEn: "Crossing Cook Strait with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Interislander</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Bluebridge</a> takes around 3 to 3.5 hours, and drivers or campervan travellers typically need to arrive at the terminal 60 to 90 minutes before departure for check-in and vehicle loading. Packing city sightseeing, a midday sailing, and a three-hour post-arrival mountain drive into one day leaves zero margin for sea swells or unloading queues. Treating crossing day as half-day transit plus a calm, short local stop keeps your whole itinerary relaxed."
      },
      {
        headingZh: "兩家渡輪（Interislander 與 Bluebridge）與跨島搭乘細節",
        headingEn: "Interislander vs. Bluebridge: Vehicle Specs, Daypacks & Swell Tips",
        bodyZh: "預訂 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Interislander</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Bluebridge</a> 渡輪時，若是駕駛露營車或大型休旅車，務必核對實際車長、車高與乘客人數，並確認租車公司是否允許原車登船或須於碼頭換車；旺季與連假船艙車位極易額滿，建議提早數週至數月預訂。航行期間車輛甲板會封閉，無法臨時回車上拿東西，上船前請把保暖外套、暈船藥、相機、充電線、飲水與護照等必需品收進隨身小包帶上客艙。庫克海峽開闊海域風勢較強、偶有浪湧，容易暈船者建議提早服藥並選擇船身中段座位；後段駛入馬爾堡峽灣（Marlborough Sounds）時水面平靜、群山環抱，非常適合上甲板吹風看風景。",
        bodyEn: "When booking with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Interislander</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Bluebridge</a>—especially in peak season or with a campervan—book weeks to months ahead, double-check exact vehicle length, height, and passenger counts, and confirm whether your rental crosses intact or swaps at the terminal. Because vehicle decks are locked during sailing, pack a daypack with a warm jacket, seasickness medication, camera, cables, water, and passports before heading upstairs. Open strait waters can be breezy and choppy (sit mid-ship if sensitive to motion), while the sheltered Marlborough Sounds approach is ideal for stepping out on deck."
      },
      {
        headingZh: "下船後怎麼接續南島與北島路線",
        headingEn: "Onward Routes from Picton & Wellington Terminals",
        bodyZh: "北島南下在皮克頓（Picton）下船後，最從容的做法是先在海港邊喝杯咖啡、喘口氣，再以中短程車程前往馬爾堡（Marlborough）布倫海姆、尼爾森（Nelson）或東岸首站住宿點，隔天精神飽滿再拉長山路里程。南島北上抵達威靈頓（Wellington）時，碼頭離市區很近，適合直接入住海港周邊旅宿、補給食材與散步休息，避免剛下船就在天黑後急著開長途北上。跨島交通與住宿可先透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 交通與住宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 沿線旅宿</a> 預先銜接，並搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">馬爾堡峽灣與在地體驗</a>；出發前備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 行動上網，在碼頭即時接收船班動態與下船導航更從容。",
        bodyEn: "Disembarking southbound in Picton, pause by the harbour for coffee before a short-to-medium first leg into Marlborough, Blenheim, or Nelson, saving longer South Island mountain drives for the next morning. Arriving northbound in Wellington, the terminal sits right beside the compact waterfront—check into a city stay, rest, and resupply instead of pushing north after dark. Line up onward transport and stays via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, pair your arrival afternoon with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Marlborough Sounds experiences</a>, and keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data active for live sailing alerts and navigation."
      }
    ],
    faqs: [
      {
        qZh: "自駕或開露營車搭庫克海峽渡輪，為什麼建議提前 60 至 90 分鐘到碼頭？",
        qEn: "Why should drivers and campervans arrive 60 to 90 minutes early for the Cook Strait ferry?",
        aZh: "車輛登船須經過報到核對車型與車長、排隊候船並依工作人員指引分批駛入車艙，作業時間比純步行乘客長；提早抵達可避免錯過報到截止時間，也能從容整理要帶上客艙的隨身小包。",
        aEn: "Vehicle boarding involves length/booking verification, marshalling queues, and staged deck loading. Arriving 60–90 minutes early protects against strict check-in cutoffs and gives you time to pack your cabin daypack."
      },
      {
        qZh: "跨島當天可以安排下船後直接開很遠的山路或趕夜路嗎？",
        qEn: "Should I plan a long mountain drive or night drive right after getting off the ferry?",
        aZh: "不建議。加上碼頭報到、3 至 3.5 小時航程與下船裝卸，整段跨海已消耗大半天體力，若遇風浪延誤或天黑後才開陌生彎道容易疲勞；把跨島日視為半日移動加半日短程停留，先在皮克頓、馬爾堡或威靈頓周邊過夜最穩妥。",
        aEn: "It is best avoided. Between check-in, the 3–3.5 hour crossing, and disembarkation, half the day is already spent; staying nearby in Picton, Marlborough, or Wellington avoids fatigued night driving on unfamiliar winding roads."
      }
    ],
    dining: [
      { nameEn: "Le Cafe Picton", nameZh: "皮克頓海港邊咖啡館", area: "Picton", img: B_IMGS.dining, noteZh: "下船後喝杯咖啡、吃份輕食喘口氣的順路點。", noteEn: "Easy harbourfront coffee and light lunch right off the ferry." },
      { nameEn: "The Store at Kekerengu", nameZh: "東岸海岸公路景觀餐館", area: "Kekerengu", img: B_IMGS.locals, noteZh: "沿著東岸往南開時很適合停下來看海與吃點心。", noteEn: "Oceanfront stop along SH1 heading south toward Kaikōura." },
      { nameEn: "Havelock Mussel Pot", nameZh: "哈夫洛克綠唇貽貝餐館", area: "Havelock", img: B_IMGS.fiord, noteZh: "想吃在地海鮮、放慢腳步時可以順路安排。", noteEn: "Local green-lipped mussels on the road toward Nelson." }
    ],
    stays: [
      { nameEn: "Picton Yacht Club Hotel", nameZh: "皮克頓遊艇俱樂部飯店", regionZh: "皮克頓", regionEn: "Picton" },
      { nameEn: "Chateau Marlborough", nameZh: "馬爾堡莊園飯店", regionZh: "布倫海姆", regionEn: "Blenheim" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" }
    ]
  },
  16: {
    slug: "west-coast-glaciers-fox-franz-josef",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "公路自駕與路況",
    perspectiveEn: "Right-Hand Drive & Road Craft",
    date: "2026-05-18",
    titleZh: "紐西蘭右駕、單線橋與山路彎道：上路前最該留意的真實節奏",
    titleEn: "Right-Hand Drive, One-Lane Bridges & Mountain Bends: Reading New Zealand Highways",
    summaryZh: "確認靠左行駛、單線橋優先權與山路實際巡航速度，把地圖時間當底線、天黑前抵達住宿最踏實。",
    summaryEn: "Master left-hand driving, one-lane bridge priority signs, and realistic winding-road pacing so you arrive before dusk.",
    geoFactZh: "紐西蘭採右側駕駛（靠道路左側行駛），多數公路為雙向單線道，並分布著單線橋（One-Lane Bridge）與彎道；上路前先確認禮讓規則與速限標誌，並為山路與車流留出充裕時間，比追求趕路更重要。",
    geoFactEn: "New Zealand drives on the left with right-hand-drive cars, frequent one-lane bridges, and winding two-lane highways—check priority signs and build generous time buffers rather than rushing.",
    sections: [
      {
        headingZh: "右駕與靠左行駛：為什麼剛上路最容易在轉彎與圓環出錯？",
        headingEn: "Right-Hand Drive & Keeping Left: Turns, Roundabouts & Stalks",
        bodyZh: "紐西蘭採用靠左行駛（Left-Hand Traffic），駕駛座位於車輛右側。剛從左駕國家出發的旅人，最常在兩個時刻下意識回到舊習慣：一是剛離開機場或市區、路口轉彎時，二是清晨或傍晚精神比較鬆懈、遇到沒有車流參考的道路時。左轉屬於內側轉彎，若彎道半徑沒抓準容易貼得太近或切入路肩；右轉則須穿越對向車道，務必先確認對向直行車距離與速度再平穩通過。進入圓環（Roundabout）前先看清行駛方向與車道標線，讓已在圓環內或來自右側的車輛先行（依紐西蘭圓環讓右規則與現場標誌判讀），打方向燈進出時切勿突然變換車道。部分車款的方向燈與雨刷撥桿位置與平時習慣相反，取車後先在安全處熟悉一次，避免在路口轉彎時誤觸雨刷而分心。",
        bodyEn: "New Zealand drives on the left with right-hand-drive vehicles. Travellers coming from left-hand-drive countries most often slip back into old habits right after leaving the airport or on quiet early-morning roads without traffic cues. Left turns hug the inside lane (watch your kerb clearance), while right turns cross oncoming lanes and require a calm check of approaching speed. At roundabouts, read lane markings early, give way to vehicles already inside or approaching from the right, and signal cleanly without abrupt lane changes. Indicator and wiper stalks may also be reversed—test them in the car park before hitting the road."
      },
      {
        headingZh: "單線橋（One-Lane Bridge）：怎麼看標誌？誰該先過？",
        headingEn: "One-Lane Bridges: Reading Priority Signs & Giving Way",
        bodyZh: "南島與北島的鄉間公路、海岸線、河谷與山區路線，都保留了不少單線橋（One-Lane Bridge）。橋面狹窄、雙向車輛無法同時並排行駛，因此橋頭的優先通行權判斷非常重要。靠近單線橋前請提前放慢車速，不要等到了橋口才急煞；看清楚橋頭標誌與讓路指示，若對方擁有優先權或對向已經有車接近，應在橋前的讓路空間停等讓行；即便自己方向有優先標誌，也要確認對向車輛是否已經上橋或減速，避免硬搶造成會車僵持。遇到露營車、卡車或拖車接近單線橋時，更要多留一點耐心與安全距離，大型車需要更長的煞車與轉向空間。",
        bodyEn: "One-lane bridges are common across rural valleys, coastlines, and mountain routes on both islands. Slow down well before the span rather than braking at the bridge lip. Read the priority sign: if you must give way or oncoming traffic is already approaching, wait in the bay before the bridge. Even when your side has priority, confirm oncoming drivers are slowing and have not entered the span—and give campervans, trucks, and trailers extra patience and space."
      },
      {
        headingZh: "山路彎道與公路性格：為什麼不能只看地圖預估時間？",
        headingEn: "Mountain Bends & Highway Character: Map Time vs. Real Time",
        bodyZh: "紐西蘭許多國道雖然最高速限標示為 100 km/h，但實際走進山區隘口、湖畔彎道或海岸公路後，連續彎道、起伏坡道、限速調整區與慢車跟車都會拉低平均速度。導航軟體算出的多半是理想狀態下的行車時間，不包含拍照停靠、上洗手間、喝咖啡休息、等單向管制，或遇上起霧、陣雨與慢車的時間。建議把單日移動距離抓得比想像中保守一點，並把「日落前抵達當晚住處」當作重要原則——南島與北島不少鄉間公路沒有路燈，天黑後再開陌生山路與單線橋，精神壓力會高出許多。",
        bodyEn: "Even on open highways signed at 100 km/h, mountain passes, lakeside curves, elevation changes, and slower vehicles lower your real average speed. Navigation estimates assume non-stop ideal flow and omit photo stops, coffee breaks, roadworks, rain, or fog. Keep daily distances conservative and aim to reach your overnight stay before sunset, as many rural highways and one-lane bridges are unlit after dark."
      },
      {
        headingZh: "給自駕旅人的日常上路節奏建議",
        headingEn: "Daily Driving Rhythm, Pull-Outs & Practical Trip Links",
        bodyZh: "剛下飛機、調時差又換邊開車，第一天別把里程排太硬，建議先控制在短至中程，讓身體適應右駕視角、車身寬度與煞車手感，再慢慢拉長單日移動距離。如果在山區或湖畔公路遇到後方有車流跟上，而自己想慢慢看景或拍照，找安全寬敞的合法停車灣或觀景台靠邊停妥，既能讓後方車輛順暢通過，自己也能安心賞景。公路自駕與沿線住宿安排可參考 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 租車與旅宿</a>、<a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 沿線住宿</a>、<a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 與 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 戶外體驗</a>，並搭配 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 與 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 維持導航與即時路況連線。",
        bodyEn: "Keep day one short to medium while adjusting to jet lag and right-hand drive. When faster traffic builds behind you on scenic roads, pull cleanly into a wide legal lay-by or lookout so others can pass safely while you enjoy the view. Plan vehicles, stays, and activities via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, and stay connected for live road updates with <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遇到單線橋該怎麼判斷誰先過？",
        qEn: "How do I know who has right of way on a one-lane bridge in New Zealand?",
        aZh: "留意橋前告示牌與路權標誌，確認哪一側擁有優先通行權；若無優先權或對向已有車輛接近，應提前在橋前等候讓行。",
        aEn: "Read the priority sign before the bridge; if you must give way or oncoming traffic is already approaching, wait safely before the span."
      },
      {
        qZh: "為什麼紐西蘭實際開車時間常比地圖預估久？",
        qEn: "Why do New Zealand drives often take longer than map estimates?",
        aZh: "紐西蘭多為雙向單線道，加上連續山路彎道、單線橋、天候變化與沿途停靠休息，實際平均車速往往低於速限，建議預留充裕緩衝並在日落前抵達住處。",
        aEn: "Two-lane winding highways, one-lane bridges, weather shifts, and scenic stops all reduce average speeds—build extra buffer time and aim to arrive before dusk."
      }
    ],
    dining: [
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.dining, noteZh: "南島公路沿線最受歡迎的手工鹹派與咖啡補給站。", noteEn: "Beloved highway bakery for hot pies and coffee." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.driving, noteZh: "中奧塔哥自駕中途喝杯咖啡與伸展休息的順路站。", noteEn: "Convenient Central Otago coffee and snack break." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心經典咖啡館", area: "Christchurch", img: B_IMGS.remote, noteZh: "出發自駕前在基督城喝杯咖啡、吃份早餐的活力據點。", noteEn: "Classic central Christchurch espresso and breakfast stop." }
    ],
    stays: [
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  17: {
    slug: "tekapo-mt-cook-stargazing-stay",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "公路自駕與天氣",
    perspectiveEn: "Self-Drive & Alpine Weather",
    date: "2026-05-16",
    titleZh: "在紐西蘭開車遇上起霧、強風與低溫那天：怎麼調整行程？",
    titleEn: "Driving in Fog, Strong Winds & Frost in New Zealand: How to Pivot Safely",
    summaryZh: "山區與湖畔天氣瞬息萬變，遇能見度低或強側風時以安全為先，改走城鎮咖啡館與室內備案。",
    summaryEn: "When fog, crosswinds, or frost hit alpine passes, prioritize safety—pause, check live alerts, and pivot to low-altitude or indoor backups.",
    geoFactZh: "紐西蘭高山隘口、湖畔與海岸公路常出現起霧、強側風、陣雨或低溫路面狀況；遇到能見度下降或風勢轉強時，應以行車安全為優先，適度延後出發、調整路線或改走低海拔與室內備案。",
    geoFactEn: "Alpine passes, lakeshores, and coastal highways in New Zealand can shift rapidly into fog, crosswinds, rain, or frost—delay departure or switch to lower-elevation and indoor backups whenever visibility drops.",
    sections: [
      {
        headingZh: "遇到濃霧（Fog）與強側風（Strong Crosswinds）那天：行程怎麼改？",
        headingEn: "Driving in Dense Fog & Strong Crosswinds: When to Pause or Pivot",
        bodyZh: "南島與北島山區、湖谷或海岸公路常突然起霧，能見度可能在幾十公尺內急降。遇到濃霧時，先收起趕路與超車念頭，開啟近光燈與尾燈（依規定使用霧燈，避免只開遠光燈讓水氣反光刺眼），放慢車速並拉長跟車距離；如果霧濃到連路邊反光標記與車道線都難以辨識，就找安全寬敞的合法停車灣或休息點停靠等一陣子，不硬撐過隘口。遇到強側風時，車身較高或受風面積大的休旅車與露營車更容易被陣風推晃，務必雙手穩握方向盤、降低巡航速度，避免在側風強的路段貿然超車；原本排了高處觀景台、吊橋或開闊湖岸長程移動，建議改為海拔較低、有樹林或建築遮蔽的城鎮散步、咖啡館或室內展館。",
        bodyEn: "Alpine valleys, lakeshores, and coastal highways can drop into dense fog within minutes. Switch on dipped headlights and fog lights (avoid high beams that reflect off mist), slow down, and extend your following distance; if roadside markers disappear, pull into a safe legal bay and wait rather than pushing over a pass. In strong crosswinds—especially in taller SUVs or campervans—keep both hands firmly on the wheel, reduce speed, avoid risky overtakes, and swap exposed lookouts or open lakeshore drives for sheltered town cafes or indoor stops."
      },
      {
        headingZh: "遇到低溫特報、結冰路面與暴風雪：怎麼保持安全？",
        headingEn: "Frost Alerts, Black Ice & Snowstorms: Chains, Pacing & Closures",
        bodyZh: "高山隘口與清晨背陰處氣溫降到零度上下時，路面最難防的是看起來像潮濕柏油的黑冰（Black Ice），肉眼不容易看出來，但抓地力極低。開車時保持動作平順，不急煞、不猛打方向盤、不急加速，彎道與下坡前就在直線段把車速降下來，過彎維持穩定低速並拉大安全車距。紐西蘭多數租車行冬季仍以四季胎為主，遇到降雪、結冰或強制掛鏈標誌時，必須依規安裝雪鏈並嚴格控制車速（掛雪鏈行駛切勿開快，回到無雪路面後盡快拆下）。若氣象或官方道路通報出現暴風雪、能見度極差或路段封閉風險，直接取消或延後當日高山穿越，改留在目前城鎮或往路況穩定的低海拔方向調整，寧可晚一天推進，也不要硬闖封閉或積雪深厚的隘口。",
        bodyEn: "When shaded passes drop near freezing, black ice looks like wet asphalt yet offers almost no grip. Drive smoothly—no abrupt braking, sudden steering, or hard acceleration—slowing on straight stretches before corners and descents. Most rental fleets run all-season tyres, so carry snow chains in winter, fit them whenever signed, keep speeds low, and remove them once back on clear tarmac. If forecasts warn of blizzards or pass closures, delay crossing and stay at lower elevation rather than forcing an alpine route."
      },
      {
        headingZh: "車壞了或受困在很低溫的車內：怎麼撐過等待救援的時間？",
        headingEn: "Breakdowns or Cold-Weather Delays: Staying Safe While Waiting for Help",
        bodyZh: "若在行駛中發現車況異常、警示燈亮起或故障，先打方向燈靠邊停妥、拉起手煞車並開啟危險警示燈；若停在彎道、狹窄路段或能見度差的位置，乘客應在確認後方無來車且安全的前提下，移往護欄外或遠離車道的安全處，切勿站在車道中央或車尾盲區。如果因車輛故障、道路受阻或等待救援而須留在低溫車內，保暖順序是「保核心體溫、穿分層衣物、隔絕下方寒氣」——把隨身備用的保暖衣、刷毛或羽絨層、毛帽、手套與厚襪穿戴好，腳不要直接踩在冰冷地板上，可用背包或衣物墊隔；若需短暫發動引擎開暖氣，務必確認排氣管周圍沒有積雪或雜物堵塞並保持適當空氣流通。平時車上固定放一組低溫與應急包：足量飲用水、高熱量堅果餅乾、行動電源與充電線、手電筒或頭燈、保暖備用衣物，以及租車公司 24 小時道路救援電話與離線地圖，遇山區收訊不佳時保持冷靜再往訊號較穩處通報。",
        bodyEn: "If your vehicle develops a fault, indicate early, pull well off the lane, engage the handbrake, and turn on hazard lights. On narrow bends or in poor visibility, move passengers safely behind barriers away from traffic—never stand in the lane or behind the vehicle. If waiting inside during freezing weather, layer up (thermal base, fleece or down, beanie, gloves, thick socks) and insulate your feet off the cold floor with packs or spare clothes; before briefly idling the heater, verify the exhaust pipe is completely clear of snow and keep a window slightly cracked. Always carry water, high-energy snacks, a power bank, torch, spare warm layers, offline maps, and your rental company's 24-hour roadside assistance number."
      },
      {
        headingZh: "一日行程調整公式與延伸備案",
        headingEn: "One-Day Weather Pivot Formula & Flexible Backups",
        bodyZh: "把原本「非去不可的景點清單」拆成「天候許可才去的戶外點」與「任何天氣都能去的室內／城鎮備案」。當高山步道或湖區長途移動遇上起霧、強風、低溫或暴風雪時，就改成小鎮烘焙店、高山中心、博物館、溫泉或提早入住旅宿休息，並提早採買晚餐與隔天早餐，避免天黑後找不到供餐處。彈性調整旅宿可參考 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 或 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a>，室內與區域備案可搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 體驗</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>，同時備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網，隨時掌握即時氣象與道路通報。",
        bodyEn: "Split every day's plan into weather-dependent outdoor stops and all-weather town backups (bakeries, alpine centres, museums, hot pools, or an early check-in), and buy dinner and breakfast groceries before dark. Adjust stays flexibly via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, browse indoor options on <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a> and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and keep live alerts accessible with <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>."
      }
    ],
    faqs: [
      {
        qZh: "出發前可以在哪裡查看紐西蘭公路與天氣最新狀況？",
        qEn: "Where should I check live road and weather conditions before driving in New Zealand?",
        aZh: "建議出發前與行車途中持續留意紐西蘭交通局與當地氣象官方資訊，遇惡劣天候時配合現場管制與安全建議。",
        aEn: "Monitor official NZ Transport Agency (NZTA) road alerts and MetService forecasts before and during your drive, and follow all local closures."
      },
      {
        qZh: "低溫或車輛故障等待救援時，車內保暖最重要的是什麼？",
        qEn: "What matters most for staying warm in a car during a cold-weather breakdown?",
        aZh: "先確保人車停在安全位置並開啟警示燈，再以分層衣物保住核心體溫、隔絕車底寒氣；若短暫發動引擎開暖氣，務必確認排氣管未被積雪堵塞並維持空氣流通。",
        aEn: "Park safely with hazards on, wear layered warm clothing and insulate feet off the cold floor, and if briefly idling the heater, always check the exhaust pipe is clear of snow and ventilate slightly."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村老登山家咖啡餐館", area: "Aoraki / Mt Cook", img: B_IMGS.routes, noteZh: "山區起霧降溫時喝碗熱湯與咖啡的溫暖去處。", noteEn: "Warm alpine refuge for hot soup and coffee when weather turns." },
      { nameEn: "The Greedy Cow Cafe", nameZh: "蒂卡波湖畔人氣咖啡餐館", area: "Lake Tekapo", img: B_IMGS.dining, noteZh: "等待湖區放晴時吃早午餐與喝熱飲的好據點。", noteEn: "Cozy Lake Tekapo stop while waiting for skies to clear." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.stars, noteZh: "雨霧天改走小鎮慢步調時的清爽早午餐選擇。", noteEn: "Relaxed Queenstown brunch spot on slow wet-weather mornings." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Hilton Queenstown Resort & Spa", nameZh: "皇后鎮希爾頓度假飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  18: {
    slug: "milford-sound-fatigue-check",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "公路自駕與保險",
    perspectiveEn: "Car Hire Insurance & Fuel",
    date: "2026-05-14",
    titleZh: "紐西蘭租車保險、車況檢查與加油補給：取車與上路前要看什麼？",
    titleEn: "New Zealand Car Hire Insurance, Inspection & Fuel: What to Check Before Driving Off",
    summaryZh: "取車前先確認自負額與玻璃輪胎條款、錄影檢查車況，並在大城鎮適時補油避免偏遠路段油量吃緊。",
    summaryEn: "Verify excess, glass, and tyre cover, film the car at pickup, and refuel in major towns before remote highway stretches.",
    geoFactZh: "在紐西蘭租車時，應先確認保險涵蓋範圍與自負額條件、取車當下完整錄影檢查車身與玻璃輪胎現況，並留意沿途城鎮的加油站分布與油料類型，避免在偏遠路段油量吃緊。",
    geoFactEn: "Before driving off in New Zealand, confirm your insurance excess and glass/tyre cover, record a full walk-around video at pickup, and refuel at major towns ahead of remote roads.",
    sections: [
      {
        headingZh: "保險自負額與碎石路、玻璃、輪胎保障提醒",
        headingEn: "Insurance Excess, Gravel Roads, Windscreen & Tyre Cover",
        bodyZh: "在紐西蘭租車時，基本方案通常帶有較高的自負額（Excess），且前擋風玻璃、輪胎、車底或未鋪裝碎石路（Gravel Road）往往有額外限制條款。南島許多觀景台支線、湖畔岔路與營地入口屬於碎石路面，對向來車揚起小石頭擊中玻璃或割傷胎壁的情況並不少見。出發前可先透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 租車與交通</a> 或 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 租車方案</a> 比對不同保單的自負額與玻璃輪胎保障，取車現場再確認是否涵蓋道路救援與單一車輛事故條款，開起來才踏實。",
        bodyEn: "Standard New Zealand rental policies often carry a high excess and exclude windscreens, tyres, underbody damage, or unsealed gravel roads. Because many South Island lookouts and campground turnoffs are gravel, stone chips and punctures are common. Compare excess reduction and glass/tyre cover ahead via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and verify roadside assistance terms at the counter."
      },
      {
        headingZh: "加油補給與上路節奏：油品辨識、自助流程與日落前抵達",
        headingEn: "Fuel Strategy, Self-Serve Pumps & Highway Pacing",
        bodyZh: "紐西蘭偏遠山區與海岸公路的加油站間距較大，經過主要城鎮且油表低於一半時就應適時補油，避免等到油燈亮起才急著找站點。加油前務必核對油箱蓋內側標示，區分 91／95／98 無鉛汽油（Petrol）與柴油（Diesel，部分車款或露營車使用柴油，切勿加錯油品）；自助加油機通常先插卡選擇預授權金額或直接加油後至櫃檯結帳。剛上路請先適應右駕靠左行駛與單線橋優先權，並以日落前抵達當晚 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 沿線住宿</a> 為原則；途中可搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 區域體驗</a>，並備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網查詢加油站與即時路況。",
        bodyEn: "Stations can be far apart on remote highways, so top up in major towns once below half a tank. Always check the fuel flap label to avoid mixing 91/95/98 petrol with diesel, and follow on-screen prompts at self-serve pumps. Ease into left-hand driving and one-lane bridges, aim to reach your <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com stay</a> before dusk, pair driving days with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide experiences</a>, and keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> data ready for live maps."
      },
      {
        headingZh: "路上的黑冰（Black Ice）辨識與應對原則",
        headingEn: "Spotting & Handling Black Ice on Alpine Roads",
        bodyZh: "秋冬與早春行經高山隘口、背陰山谷、清晨橋面或湖畔低溫路段時，最需提防的是外觀看起來像潮濕柏油的黑冰（Black Ice）。黑冰在視覺上極難辨認，但輪胎抓地力幾乎為零。行經低溫路段請落實四項原則：全程不急煞、不猛打方向盤、不急加速，進彎與下坡前先在直線段平穩降速，並拉長與前車的安全距離；若感到方向盤變輕或車身微滑，鬆開油門保持車頭平穩、切勿猛踩煞車。",
        bodyEn: "In shaded valleys, on bridges, and across alpine passes during cold mornings, black ice looks like damp tarmac yet offers virtually no grip. Keep every input smooth—no sudden braking, sharp steering, or hard acceleration—slow down on straight sections before bends, and leave generous following distance. If the steering feels light, ease off the accelerator gently rather than slamming the brakes."
      },
      {
        headingZh: "自我檢查與道路救援分界表",
        headingEn: "Self-Check vs. Roadside Assistance Boundary",
        bodyZh: "上路途中遇到小狀況時，先釐清哪些項目可自行確認、哪些必須立刻聯繫租車公司與道路救援：<div class=\"mt-4 overflow-x-auto border border-[#E5E7E6] rounded-none\"><table class=\"w-full text-left border-collapse text-sm\"><thead><tr class=\"bg-[#F5F6F5] text-[#141514] border-b border-[#E5E7E6]\"><th class=\"py-3 px-4 font-medium\">狀況類型</th><th class=\"py-3 px-4 font-medium\">可自行檢查確認</th><th class=\"py-3 px-4 font-medium\">應立即聯絡租車公司與道路救援</th></tr></thead><tbody class=\"divide-y divide-[#E5E7E6] bg-[#FFFFFF]\"><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">儀表與燈號</td><td class=\"py-3 px-4\">確認車門、油箱蓋是否關緊、手煞車是否完全放下</td><td class=\"py-3 px-4\">引擎故障燈、機油壓力燈、水溫過高或煞車系統警示燈亮起</td></tr><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">輪胎與胎壓</td><td class=\"py-3 px-4\">目視胎紋、氣嘴與加油站補氣確認胎壓</td><td class=\"py-3 px-4\">輪胎漏氣變扁、胎壁割傷鼓包、爆胎或輪圈受損</td></tr><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">油料與電瓶</td><td class=\"py-3 px-4\">核對油品標示、關閉車內閱讀燈與忘關的大燈</td><td class=\"py-3 px-4\">誤加錯誤油品（切勿發動引擎）、電瓶沒電無法啟動</td></tr><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">車身與玻璃</td><td class=\"py-3 px-4\">雨刷清潔、補充雨刷水與調整後視鏡角度</td><td class=\"py-3 px-4\">前擋風玻璃破裂影響視線、車窗無法關閉或發生碰撞事故</td></tr></tbody></table></div>",
        bodyEn: "Know what you can verify yourself and when to call roadside assistance immediately:<div class=\"mt-4 overflow-x-auto border border-[#E5E7E6] rounded-none\"><table class=\"w-full text-left border-collapse text-sm\"><thead><tr class=\"bg-[#F5F6F5] text-[#141514] border-b border-[#E5E7E6]\"><th class=\"py-3 px-4 font-medium\">Category</th><th class=\"py-3 px-4 font-medium\">Safe to Self-Check</th><th class=\"py-3 px-4 font-medium\">Call Rental Company / Roadside Assistance</th></tr></thead><tbody class=\"divide-y divide-[#E5E7E6] bg-[#FFFFFF]\"><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">Dash & Warnings</td><td class=\"py-3 px-4\">Doors/boot latched, fuel cap closed, handbrake released</td><td class=\"py-3 px-4\">Check-engine, oil pressure, overheating, or brake warning lights</td></tr><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">Tyres</td><td class=\"py-3 px-4\">Visual tread check and routine air top-up at service stations</td><td class=\"py-3 px-4\">Flat tyre, sidewall cut/bulge, blowout, or rim damage</td></tr><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">Fuel & Battery</td><td class=\"py-3 px-4\">Verify fuel type label; switch off cabin lights when parked</td><td class=\"py-3 px-4\">Wrong fuel put in tank (do not start engine), dead battery</td></tr><tr><td class=\"py-3 px-4 font-medium text-[#141514]\">Glass & Body</td><td class=\"py-3 px-4\">Clean windscreen, top up washer fluid, adjust mirrors</td><td class=\"py-3 px-4\">Cracked windscreen impairing view, broken window, or collision</td></tr></tbody></table></div>"
      },
      {
        headingZh: "輪胎或玻璃破掉的處理步驟",
        headingEn: "Step-by-Step: What to Do If a Tyre or Windscreen Is Damaged",
        bodyZh: "行駛中若遇石擊造成前擋風玻璃裂痕，或察覺輪胎漏氣、異音與偏擺，請依序處理：第一，打方向燈平穩減速，將車輛停在平坦寬敞的合法停車灣或路肩，拉起手煞車並開啟危險警示燈；第二，在確認後方無來車且安全的前提下，讓乘客移往護欄外或遠離車道的安全位置等候；第三，先以手機清楚拍下車損近照、全景與現場環境，並翻出租車合約與保單確認玻璃與輪胎保障條款；第四，直接聯繫租車公司 24 小時道路救援專線，依指示安排換胎、拖吊或指定修配廠處理，切勿在未告知前自行找不明店家維修，並妥善保留所有溝通紀錄與單據。",
        bodyEn: "If a stone cracks your windscreen or a tyre loses pressure: first, signal and slow smoothly into a flat, wide legal bay or shoulder, apply the handbrake, and turn on hazard lights; second, move passengers safely behind barriers away from traffic; third, photograph the damage up close and in context and check your rental agreement's glass/tyre clause; fourth, call your rental company's 24/7 roadside assistance line for approved tyre replacement or glass repair, and keep all receipts and reference numbers."
      },
      {
        headingZh: "取車與上路前必備檢查清單",
        headingEn: "Pickup & Pre-Departure Inspection Checklist",
        bodyZh: "取車交車前花五到十分鐘逐項確認，能省去後續許多麻煩：證件面確認正本駕照、有效國際駕照（IDP）或官方認可英文譯本、護照與主駕駛信用卡；車況面繞車錄影一圈，逐一檢查車身既有刮痕、前擋風玻璃細小石擊、胎紋深度、頭尾燈與方向燈、雨刷與雨刷水、冷暖氣、備胎或補胎組與三角警示牌，並核對油量與還車油量規範；隨車備品面固定準備足量飲水、堅果餅乾、離線地圖、車充與行動電源、防風保暖外套以及防曬乳與太陽眼鏡，就能從容展開紐西蘭公路旅程。",
        bodyEn: "Spend five to ten minutes at pickup checking three essentials: documents (original licence, valid IDP or approved English translation, passport, main driver's credit card); vehicle condition (360-degree walk-around video covering scratches, windscreen chips, tyre tread, lights, wipers, heater, spare tyre/kit, warning triangle, and fuel level); and cabin essentials (water, snacks, offline maps, car charger/power bank, warm windproof layers, sunscreen, and sunglasses)."
      }
    ],
    faqs: [
      {
        qZh: "取車時有哪些細節建議當場確認？",
        qEn: "What details should I confirm at the rental counter before leaving?",
        aZh: "建議當場確認合約保險條款、自負額與玻璃輪胎保障、車身既有刮痕或玻璃細裂、油品種類與還車油量要求，以及 24 小時道路救援聯絡方式。",
        aEn: "Confirm insurance coverage, excess and glass/tyre terms, existing scratches or windscreen chips, fuel type and return policy, and 24/7 roadside assistance numbers."
      },
      {
        qZh: "在紐西蘭自駕遇到輪胎破掉或擋風玻璃被石頭打裂怎麼辦？",
        qEn: "What should I do if a tyre blows or a stone cracks the windscreen in New Zealand?",
        aZh: "先安全靠邊停妥並開啟警示燈、讓乘客移至遠離車道處，拍照留存並立即聯繫租車公司 24 小時道路救援專線，依指示送修並保留單據。",
        aEn: "Pull over safely with hazards on, move passengers away from traffic, take photos, and call your rental company's 24/7 roadside assistance for approved repair while keeping all receipts."
      }
    ],
    dining: [
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.driving, noteZh: "中奧塔哥加油補給後順路喝杯咖啡的好站點。", noteEn: "Handy Cromwell coffee stop right beside highway fuel stops." },
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.dining, noteZh: "進出麥肯奇盆地前的經典鹹派補給點。", noteEn: "Classic South Island pie stop before heading into Mackenzie Country." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.fiord, noteZh: "早晨出發前買麵包與咖啡最方便。", noteEn: "Easy morning bread and Flat White before hitting the road." }
    ],
    stays: [
      { nameEn: "Sudima Christchurch Airport", nameZh: "基督城機場蘇迪瑪飯店", regionZh: "基督城機場", regionEn: "Christchurch Airport" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" }
    ]
  },
  19: {
    slug: "rotorua-geothermal-redwoods-culture",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "公路自駕與米佛公路",
    perspectiveEn: "Milford Road (SH94) & Fiordland",
    date: "2026-05-12",
    titleZh: "米佛公路（SH94）與峽灣路段：沿途停靠、高山路況與行程緩衝",
    titleEn: "Milford Road (SH94) & Fiordland Drive: Scenic Stops, Alpine Conditions & Time Buffers",
    summaryZh: "SH94 穿越高山與森林峽谷，出發前確認最新道路通報，以蒂阿瑙作為中繼過夜點最能從容走完峽灣公路。",
    summaryEn: "SH94 winds through alpine valleys and Homer Tunnel—check live road alerts and use Te Anau as your overnight base.",
    geoFactZh: "前往米佛峽灣（Milford Sound）的 94 號國道（SH94）穿越高山與森林峽谷，單程自皇后鎮約 280 至 290 公里、自蒂阿瑙約 120 公里，高山段與荷馬隧道（Homer Tunnel）前後易有雪況、結冰、落石、起霧或單向放行管制；建議將蒂阿瑙（Te Anau）作為中繼過夜點，並為沿途停靠與天氣變化預留充足緩衝時間，避免同日趕長途山路與摸黑行車。",
    geoFactEn: "State Highway 94 (SH94) to Milford Sound runs roughly 280–290 km one way from Queenstown or 120 km from Te Anau through alpine valleys and Homer Tunnel, where snow, ice, rockfall, fog, or one-way controls occur; base yourself in Te Anau and build generous buffers rather than driving long mountain roads after dark.",
    sections: [
      {
        headingZh: "為什麼建議住蒂阿瑙（Te Anau）而不是皇后鎮當日硬拚？",
        headingEn: "Why Staying in Te Anau Beats a Queenstown Day Trip",
        bodyZh: "從皇后鎮直接當天來回米佛峽灣，光是來回車程就將近 8 至 9 小時（含彎道、限速與停靠），整天幾乎都在車上。尤其是回程時，若遇上船班延誤、慢車或傍晚起霧、降溫，山路彎道多且部分路段沒有路燈，駕駛的專注力會非常吃緊。比較穩妥的做法，是前一天下午先開到蒂阿瑙湖畔住一晚，透過 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 蒂阿瑙與南境旅宿</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與交通</a> 先安頓好住宿，把油箱加滿、下載離線地圖並備妥飲水與點心；隔天從蒂阿瑙出發往峽灣移動，單程距離大幅縮短，搭完峽灣遊船後也能從容回到蒂阿瑙或往南接續下一段行程。",
        bodyEn: "A same-day return from Queenstown means 8 to 9 hours on winding highways, leaving drivers fatigued if mist, slow traffic, or dusk sets in on unlit mountain stretches. Driving to Te Anau the afternoon before—securing a lakeside stay via <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, filling the tank, and caching offline maps—turns Milford Sound day into a relaxed 120 km drive each way."
      },
      {
        headingZh: "沿途值得停靠的景觀與休息節奏",
        headingEn: "Scenic Pull-Outs, Homer Tunnel & Cruise Pacing",
        bodyZh: "走 94 號公路不是一路比誰開得快，而是把看風景、上洗手間、伸展筋骨與看路況串成有呼吸感的節奏。出發前先在蒂阿瑙湖畔散步確認當日氣象與 SH94 道路通報；沿途遇到有清楚標示的合法觀景台或停車灣時再靠邊停妥，欣賞山壁、溫帶雨林與溪谷瀑布，切勿在彎道盲區、單線橋附近或狹窄路肩隨意停車。接近高山段與荷馬隧道（Homer Tunnel）前後，提前減速並留意單向放行指示與排隊車流，隧道內外光線與溫度變化明顯，務必保持安全車距。安排 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 峽灣遊船與南境體驗</a> 時，無論早班或午班，甲板風勢通常比陸地涼，隨身備好防風防水外套與鏡頭擦拭布，雨天山壁湧現的臨時瀑布反而別有氣勢。",
        bodyEn: "Milford Road rewards an unhurried rhythm. Check weather and SH94 alerts in Te Anau, pause only at marked legal lookouts and lay-bys for beech forests and waterfalls (never on blind bends or near one-lane bridges), and slow early for one-way traffic controls at Homer Tunnel where light and temperature shift sharply. When booking <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Milford Sound cruises and Fiordland experiences</a>, pack a windproof rain jacket and lens cloth—rainy days fill the sheer cliffs with hundreds of temporary waterfalls."
      },
      {
        headingZh: "SH94 沿途 8 大實景停靠點：從蒂阿瑙湖開進米佛峽灣",
        headingEn: "8 Photo-Matched Stops Along SH94: From Lake Te Anau to Milford Sound",
        bodyZh: "<p class=\"mb-4\">照著由南往北的順路順序，把這 8 個與本文實景對應的停靠點串起來，整條米佛公路就是一場流動的國家公園展演：</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · 蒂阿瑙湖與太陽系步道（Lake Te Anau & Solar System Walk）</p><p class=\"text-[#2B2F2D] mb-2\">沿蒂阿瑙湖岸設置太陽系行星比例雕塑（如地球 Papatūānuku、土星 Pareārau），前晚入住或清晨出發前散步看湖山倒影極為療癒。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Solar+System+Walk+Lake+Te+Anau+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Te%20Anau%20Glowworm%20Caves%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_sh94\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">蒂阿瑙螢火蟲洞（Te Anau Glowworm Caves）</a></p><p class=\"text-[#2B2F2D] mb-2\">由蒂阿瑙碼頭搭船橫越湖面進入石灰岩洞穴，在無光地下水道搭小船仰望成片藍光螢火蟲，非常適合排在抵達蒂阿瑙當天下午或傍晚。</p><a href=\"https://www.google.com/maps/search/?api=1&query=RealNZ+Te+Anau+Glowworm+Caves+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · 艾格林頓山谷（Eglinton Valley）</p><p class=\"text-[#2B2F2D] mb-2\">SH94 上最開闊的冰川 U 形谷地，金色草坡兩側直聳陡峭雪峰與山毛櫸森林，是進入峽灣國家公園的第一個震撼大景。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Eglinton+Valley+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">04 · 鏡湖（Mirror Lakes）</p><p class=\"text-[#2B2F2D] mb-2\">僅需 5 分鐘平緩木棧道即可抵達，無風清晨能拍出伯爵山脈完整倒影與湖面中倒寫的「Mirror Lakes」標牌，親子與長輩皆輕鬆好走。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Mirror+Lakes+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">05 · 荷馬隧道（Homer Tunnel）</p><p class=\"text-[#2B2F2D] mb-2\">鑿穿花崗岩山脈的 1.2 公里單向管制高山隧道，等候放行時常能遇見好奇的高山鸚鵡 Kea（切勿餵食或讓牠啃咬車身膠條）。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Homer+Tunnel+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">06 · 1855 觀景台（1855 Lookout）</p><p class=\"text-[#2B2F2D] mb-2\">穿過荷馬隧道沿山谷下行的重要觀景點，停妥車即可仰望萬年冰川雕鑿出的高聳花崗岩山壁與雲霧流動。</p><a href=\"https://www.google.com/maps/search/?api=1&query=1855+Lookout+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">07 · 百瀑山壁（Hundred Falls）</p><p class=\"text-[#2B2F2D] mb-2\">雨天 SH94 最具氣勢的限定奇景——充沛雨水沿垂直山壁同時瀉下數十道銀白水簾，讓陰雨天前往米佛峽灣反而更令人屏息。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Hundred+Falls+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">08 · 圖托科河橋（Tūtoko River Bridge）</p><p class=\"text-[#2B2F2D] mb-2\">跨越清澈冰川溪流的經典單線橋，遠望峽灣最高峰 Mt Tūtoko（2,723 公尺），橋畔短程雨林步道滿布苔蘚與蕨類。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Tutoko+River+Bridge+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div></div>",
        bodyEn: "<p class=\"mb-4\">Follow these eight south-to-north stops matching the field photography in this article to turn SH94 into an unhurried national-park journey:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Lake Te Anau & Solar System Walk</p><p class=\"text-[#2B2F2D] mb-2\">Scale planet sculptures (Earth / Papatūānuku, Saturn / Pareārau) along the flat Te Anau lakefront—ideal for an arrival-evening or sunrise stroll.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Solar+System+Walk+Lake+Te+Anau+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Te%20Anau%20Glowworm%20Caves%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_sh94\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Te Anau Glowworm Caves</a></p><p class=\"text-[#2B2F2D] mb-2\">Cruise across Lake Te Anau into limestone caverns and drift silently beneath thousands of blue glowworms—perfect for your Te Anau arrival afternoon.</p><a href=\"https://www.google.com/maps/search/?api=1&query=RealNZ+Te+Anau+Glowworm+Caves+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Eglinton Valley</p><p class=\"text-[#2B2F2D] mb-2\">Wide glacial U-shaped valley of golden tussock framed by steep beech-clad peaks—your first dramatic Fiordland vista.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Eglinton+Valley+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">04 · Mirror Lakes</p><p class=\"text-[#2B2F2D] mb-2\">An easy 5-minute boardwalk reflecting the Earl Mountains on still mornings—accessible and rewarding for all ages.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Mirror+Lakes+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">05 · Homer Tunnel</p><p class=\"text-[#2B2F2D] mb-2\">1.2 km one-way alpine granite tunnel; watch for curious Kea parrots while queuing and never feed them.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Homer+Tunnel+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">06 · 1855 Lookout</p><p class=\"text-[#2B2F2D] mb-2\">Legal roadside pull-out descending the Cleddau Valley after Homer Tunnel with towering granite walls overhead.</p><a href=\"https://www.google.com/maps/search/?api=1&query=1855+Lookout+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">07 · Hundred Falls</p><p class=\"text-[#2B2F2D] mb-2\">Rainy-day magic on SH94—dozens of temporary waterfalls cascade down vertical granite cliffs simultaneously.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Hundred+Falls+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">08 · Tūtoko River Bridge</p><p class=\"text-[#2B2F2D] mb-2\">Historic one-lane bridge over glacial waters framing Mt Tūtoko (2,723 m), bordered by lush mossy rainforest.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Tutoko+River+Bridge+Milford+Road+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div></div>"
      },
      {
        headingZh: "高山路況、訊號死角與行程緩衝怎麼抓？",
        headingEn: "Alpine Conditions, Signal Dead Zones & Time Buffers",
        bodyZh: "94 號公路高山段受氣溫、降雨、雪況、落石與雪崩管制影響大，夏季也可能遇到陣雨或低雲，秋冬與低溫時段更要留意結冰、積雪與雪鏈規定；出發前與行車途中持續關注官方路況通報，遇到管制或惡劣天候時配合現場指示、絕不硬闖。進入峽灣國家公園段後，加油站與行動網路訊號都相對有限，務必在蒂阿瑙就加滿油，並提前透過 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網把離線地圖、船票與住宿資訊下載到手機。規劃時永遠把地圖純開車時間加上停靠、隧道排隊與天氣緩衝，留出餘裕才不會一路趕路。",
        bodyEn: "SH94's alpine stretch is sensitive to rain, low cloud, rockfall, snow, ice, and avalanche controls; always follow official closures and winter chain requirements. Beyond Te Anau, fuel stations and mobile coverage drop away—refuel in town and download offline maps, cruise tickets, and booking details beforehand using <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>. Always add generous margin to raw map times for scenic stops and Homer Tunnel queues."
      }
    ],
    faqs: [
      {
        qZh: "前往米佛峽灣（Milford Sound）是當天往返好，還是住蒂阿瑙（Te Anau）一晚比較好？",
        qEn: "Is it better to do Milford Sound as a day trip from Queenstown or stay overnight in Te Anau?",
        aZh: "若天數與行程允許，住蒂阿瑙一晚通常比較從容，能大幅縮短單程與回程的連續開車時間，避免同日趕長途山路與摸黑開山路。",
        aEn: "Staying at least one night in Te Anau is much calmer—it cuts continuous driving hours dramatically and helps you avoid fatigued night driving on mountain bends."
      },
      {
        qZh: "走 94 號公路（SH94 / Milford Road）前最需要先確認什麼？",
        qEn: "What should I check first before driving Milford Road (SH94)?",
        aZh: "出發前應確認最新道路與天氣通報、高山段是否有雪況或雪鏈與管制提醒，並在蒂阿瑙先加滿油、備妥飲水與離線地圖，同時預留停靠與行車緩衝時間。",
        aEn: "Check live road and weather alerts, winter snow-chain or tunnel controls, refuel in Te Anau, cache offline maps, and build extra time buffers."
      },
      {
        qZh: "米佛峽灣下雨天還值得搭船嗎？",
        qEn: "Is a Milford Sound cruise still worth doing on a rainy day?",
        aZh: "值得，峽灣雨量豐沛，雨天時陡峭山壁常會出現許多臨時瀑布，雲霧與水氣交織出另一種峽灣氛圍；只要穿著防風防水外套、注意腳下防滑即可。",
        aEn: "Yes—heavy rain transforms the sheer cliffs with hundreds of temporary waterfalls and misty drama. Just wear a windproof waterproof jacket and non-slip shoes."
      },
      {
        qZh: "沿途想停下來看景或休息，有哪些基本安全原則？",
        qEn: "What are the basic safety rules for stopping along Milford Road?",
        aZh: "務必停入合法的觀景台、停車灣或休息點，不占用行車車道或停在彎道盲區，並隨身帶走垃圾、遵守國家公園與道路安全規範。",
        aEn: "Use only marked legal lookouts, lay-bys, and rest areas—never stop in the lane or on blind bends—and pack out all rubbish under national park rules."
      }
    ],
    dining: [
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典手工鹹派店", area: "Te Anau", img: B_IMGS.dining, noteZh: "進入米佛公路前順路買份熱鹹派的經典小店。", noteEn: "Iconic Te Anau pie shop to visit before heading up SH94." },
      { nameEn: "The Fat Duck", nameZh: "蒂阿瑙在地人氣餐酒館", area: "Te Anau", img: B_IMGS.remote, noteZh: "結束峽灣行程回到小鎮吃頓踏實晚餐的據點。", noteEn: "Warm Southland gastropub for dinner after the fiord." },
      { nameEn: "Fiordland Lodge Dining", nameZh: "峽灣湖景莊園餐飲空間", area: "Te Anau", img: B_IMGS.routes, noteZh: "面向蒂阿瑙湖景的沉穩晚餐選擇。", noteEn: "Quiet lake-view dining overlooking Lake Te Anau." }
    ],
    stays: [
      { nameEn: "Fiordland Lodge", nameZh: "峽灣湖景原木莊園", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Distinction Te Anau Hotel & Villas", nameZh: "蒂阿瑙尊貴飯店與別墅", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Radisson Hotel Queenstown", nameZh: "皇后鎮麗笙飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  }
};

// 第 21 至第 25 篇：露營車營地實戰、排污站操作、遠端旅居、卡特林斯海岸與黃金灣日常
const FEATURED_21_25_MAP = {
  20: {
    slug: "doc-campsites-vs-holiday-parks",
    cat: "self-drive",
    perspective: "camper",
    perspectiveZh: "露營車與營地實戰",
    perspectiveEn: "Campervan & Campsite Notes",
    date: "2026-05-14",
    titleZh: "DOC 保育部營地 vs. 假日公園（Holiday Parks）：什麼時候省錢，什麼時候該花錢買方便？",
    titleEn: "DOC Campsites vs. Holiday Parks: When to Save and When to Pay for Comfort",
    summaryZh: "用「兩晚 DOC 自然營地＋一晚假日公園」的交替節奏，平衡湖畔星空體驗與充電、熱水澡、洗衣的日常體力。",
    summaryEn: "Alternate two wilderness DOC nights with one powered Holiday Park stay to balance budget, batteries, and hot showers.",
    geoFactZh: "紐西蘭保育部（DOC）營地多位於自然保護區、森林或湖畔周邊，收費親民且環境單純但設施精簡；商業假日公園（Holiday Parks，如 TOP 10 或獨立營地）提供供電營位、衛浴、廚房與洗衣設備，適合需要充電、洗熱水澡或補齊物資的晚間停留。建議將 DOC 營地與假日公園交叉搭配，並留意當地露營與自給自足規範（含現行 Green Warrant 認證要求與各營地公告），不要在禁止區域隨意過夜。",
    geoFactEn: "DOC campsites sit in conservation areas, forests, and lakeshores with modest fees and basic facilities; commercial Holiday Parks (such as TOP 10) provide powered sites, hot showers, kitchens, and laundry for recharge nights. Alternate both styles and always follow local freedom-camping rules, current Green Warrant certification requirements, and posted site notices.",
    sections: [
      {
        headingZh: "什麼時候省錢（選 DOC 保育部營地）？",
        headingEn: "When to Save: Choosing DOC Conservation Campsites",
        bodyZh: "想貼近自然、看星空或住在步道與湖岸起點旁時，DOC 營地往往就在森林、溪谷、湖泊或步道入口附近，夜晚光害少、環境安靜，特別適合早起走步道或享受安靜獨處的旅人。如果前一天已經充飽電、加滿淨水、排空廢水，當晚只想安靜睡一覺、隔天一早繼續推進，挑合適的 DOC 營地能有效控制預算。不過入住前要有真實心理準備：不少 DOC 營地沒有 240V 供電、沒有熱水淋浴甚至只有簡易廁所，且部分營地無手機訊號或對車長與自給自足規範有明確限制；天黑前抵達、自備足量飲水與照明、把垃圾依規定帶走，是住在 DOC 營地的基本功。",
        bodyEn: "Choose DOC campsites when you want dark skies, forest quiet, or trailhead access for a modest fee—especially after a powered night when your battery is full, fresh water is topped up, and grey water is emptied. Go in prepared: many DOC sites lack 240V power, hot showers, or mobile coverage, and some enforce length or self-containment limits. Arrive before dusk with drinking water and headlamps, and pack out all rubbish."
      },
      {
        headingZh: "什麼時候該花錢買方便（選 Holiday Parks 假日公園）？",
        headingEn: "When to Pay for Comfort: Holiday Parks & Recharge Nights",
        bodyZh: "露營車的冰箱、照明、水泵與低溫時的駐車暖氣都在持續耗電，連續兩到三晚沒插電、只靠行車回充時，電瓶很容易吃緊，進到假日公園插上 240V 外接電源會安心許多。長途自駕或帶著家人與旅伴同行時，穩定熱水淋浴、共用廚房、洗衣烘衣機與寬敞公共空間能省下大量耗在日常瑣事上的精力；遇到低溫寒流、連續雨天或趕路疲勞時，舒服的衛浴、暖氣與便利機能，往往比省下一點營地費更能讓整趟旅程維持好心情。",
        bodyEn: "After two or three unpowered nights, campervan fridges, water pumps, and overnight heaters drain house batteries—plugging into a 240V powered site restores peace of mind. Holiday Parks are also worth every dollar when you need hot showers, laundry dryers, a full kitchen, or extra space with family, and on cold, rainy, or fatigued evenings when comfort keeps the whole trip enjoyable."
      },
      {
        headingZh: "交叉搭配的實務節奏",
        headingEn: "Alternating Both Styles for a Sustainable Pace",
        bodyZh: "最舒服的節奏不是全程只住最便宜或最貴，而是依行程節奏交替搭配：連續住一到兩晚貼近自然的 DOC 或合法營地後，接著安排一晚住進假日公園充電、洗烘衣物、煮一頓熱食與整理裝備；若是帶孩子同行或旅程後段體力下滑，假日公園的比例也可以適度提高。出發前在有訊號的城鎮先查好營地預約規定，就不會在天黑後才匆忙找營位。",
        bodyEn: "Rather than going all-budget or all-powered, alternate one or two wilderness DOC nights with a Holiday Park night to recharge batteries, wash clothes, cook a proper meal, and reorganize gear—raising the Holiday Park ratio when travelling with children or later in a long trip."
      },
      {
        headingZh: "代表性 DOC 營地與假日公園方向（附地圖搜尋）",
        headingEn: "Representative DOC Campsites & Holiday Parks (with Maps)",
        bodyZh: "各營地開放季節、預約規定、收費與自給自足限制會隨管理單位調整，出發前務必以 DOC 官方與各營地最新公告為準。DOC 營地方向包含北島羅托魯瓦湖林氛圍的 <a href=\"https://www.google.com/maps/search/?api=1&query=Lake+Okareka+DOC+Campsite+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Lake Okareka DOC Campsite</a>、陶波湖畔步道動線旁的 <a href=\"https://www.google.com/maps/search/?api=1&query=Whakaipo+Bay+Campsite+Taupo+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Whakaipo Bay Campsite Taupo</a>，以及 <a href=\"https://www.google.com/maps/search/?api=1&query=DOC+Campsite+South+Island+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">南島沿線 DOC 營地</a>；假日公園方向則有適合旅程起點與收尾休整的 <a href=\"https://www.google.com/maps/search/?api=1&query=Tasman+Holiday+Parks+Christchurch+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tasman Holiday Parks Christchurch</a>、陶波湖區機能完整的 <a href=\"https://www.google.com/maps/search/?api=1&query=Taupo+TOP+10+Holiday+Park+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Taupō TOP 10 Holiday Park</a> 與 <a href=\"https://www.google.com/maps/search/?api=1&query=Holiday+Park+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">全紐西蘭假日公園</a>。若想穿插飯店或小屋休息，可透過 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 或 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 彈性銜接，搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 步道與自然體驗</a>，並備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網，出發前即時確認營位與路況。",
        bodyEn: "Always verify seasonal openings, fees, and self-containment rules with DOC or the park operator. Representative DOC options include <a href=\"https://www.google.com/maps/search/?api=1&query=Lake+Okareka+DOC+Campsite+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Lake Okareka DOC Campsite</a>, <a href=\"https://www.google.com/maps/search/?api=1&query=Whakaipo+Bay+Campsite+Taupo+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Whakaipo Bay Campsite Taupo</a>, and <a href=\"https://www.google.com/maps/search/?api=1&query=DOC+Campsite+South+Island+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">South Island DOC Campsites</a>; full-facility Holiday Parks include <a href=\"https://www.google.com/maps/search/?api=1&query=Tasman+Holiday+Parks+Christchurch+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tasman Holiday Parks Christchurch</a>, <a href=\"https://www.google.com/maps/search/?api=1&query=Taupo+TOP+10+Holiday+Park+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Taupō TOP 10 Holiday Park</a>, and <a href=\"https://www.google.com/maps/search/?api=1&query=Holiday+Park+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Holiday Parks nationwide</a>. Mix in hotel or cabin nights via <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, pair with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide nature experiences</a>, and keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data active."
      }
    ],
    faqs: [
      {
        qZh: "DOC 保育部營地和假日公園（Holiday Parks）最大的差別是什麼？",
        qEn: "What is the main difference between DOC campsites and Holiday Parks?",
        aZh: "DOC 營地多位於自然保護區、湖畔或步道旁，收費較低、自然氛圍濃厚但設施精簡（部分無供電或無熱水淋浴）；假日公園則提供供電營位、公用衛浴、廚房與洗衣設備，補給與生活便利度高很多。",
        aEn: "DOC sites sit in conservation areas with low fees and minimal facilities (often no power or hot showers), whereas Holiday Parks provide 240V powered sites, hot showers, shared kitchens, and laundry."
      },
      {
        qZh: "什麼時候選 DOC 營地省錢，什麼時候該選假日公園買方便？",
        qEn: "When should I save with a DOC site and when should I pay for a Holiday Park?",
        aZh: "當水電充足、想貼近自然或住在步道與湖岸旁且只停一晚時，選 DOC 營地較划算；當連續幾天沒插電、需要洗熱水澡與洗烘衣、遇到低溫或雨天、或帶小孩同行時，選假日公園會輕鬆許多。",
        aEn: "Pick DOC sites when your battery and water are full and you want a quiet night in nature; pick a Holiday Park after 2–3 unpowered nights, in cold or wet weather, or when you need laundry and hot showers."
      },
      {
        qZh: "DOC 營地可以隨時直接開進去過夜嗎？",
        qEn: "Can you walk in without booking at DOC campsites?",
        aZh: "不一定。部分營地旺季需提前線上預約，有些僅限符合自給自足規範的車輛或有車長限制，偏遠營地也可能沒有手機訊號，出發前應先確認營地規則與最新公告。",
        aEn: "Not always—many popular or peak-season DOC camps require advance online booking, some restrict vehicle length or require self-containment, and remote areas often lack cell signal."
      },
      {
        qZh: "露營車可以在一般公路旁或湖邊隨意露營嗎？",
        qEn: "Can campervans overnight freely beside highways or lakes in New Zealand?",
        aZh: "不行。紐西蘭對露營與過夜停車有嚴格規定，務必停在合法營地或符合規定的指定區域，並遵守當地議會與現行自給自足規範，避免違規受罰。",
        aEn: "No. New Zealand strictly regulates freedom camping—always stay in legal campgrounds or designated areas and follow local council rules and current self-containment requirements."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早晨買麵包與熱咖啡當作露營車早餐很方便。", noteEn: "Easy morning bread and Flat White for campervan breakfasts." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.routes, noteZh: "公路往返途中適合稍作歇息的咖啡與點心站。", noteEn: "Handy Central Otago coffee and snack break along the highway." },
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村老登山家咖啡餐館", area: "Aoraki / Mt Cook", img: B_IMGS.locals, noteZh: "山區走完步道後補充熱食與飲品的落腳點。", noteEn: "Warm alpine stop for hot food and drinks after mountain trails." }
    ],
    stays: [
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "Edgewater Lake Wānaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  21: {
    slug: "campervan-water-power-dump-station",
    cat: "campervan",
    perspective: "camper",
    perspectiveZh: "露營車與營地實戰",
    perspectiveEn: "Campervan & Camp Operations",
    date: "2026-05-16",
    titleZh: "露營車水電補給與排污站（Dump Station）操作流程：新手第一天必看流程",
    titleEn: "Campervan Water, Power & Dump Station Flow: Essential First-Day Routine",
    summaryZh: "上路前熟悉淨水加注、電力連接與灰水黑水排放步驟，僅於合法排污站排放並養成順路補給習慣。",
    summaryEn: "Learn freshwater refills, power hookups, and legal dump station etiquette on day one for calm campervan travel.",
    geoFactZh: "在紐西蘭駕駛露營車時，第一天應熟悉淨水加注、240V 電力連接與生活電瓶監控、水泵開關，以及灰水與黑水在合法排污站（Dump Station）的操作順序；所有廢水皆須排入指定合法設施，嚴禁隨意傾倒於路邊、草地或自然水域，並養成看到順路補給站就提前處理的節奏，避免水箱見底或廢水快滿時才手忙腳亂。",
    geoFactEn: "On day one in a New Zealand campervan, master freshwater filling, 240V shore-power hookups, house-battery monitoring, water-pump switches, and legal Dump Station routines for grey and black water—never empty waste roadside or near waterways, and top up or dump whenever passing convenient stations.",
    sections: [
      {
        headingZh: "步驟一：取車當下先做五件事確認",
        headingEn: "Step 1: Five Essentials to Verify Before Leaving the Depot",
        bodyZh: "交車時打開手機錄影，請工作人員或自己親自確認五個位置與開關，到了營地才不會盲猜：第一，淨水加注孔（Fresh Water）與飲用水管、轉接頭收納位置；第二，水泵開關（Water Pump）位置，水龍頭沒水時先確認水泵是否已開啟；第三，控制面板（Control Panel）如何讀取淨水箱百分比、灰水箱水位與生活電瓶電量；第四，240V 外接電源線（Power Lead）長度、接頭與車身插座位置；第五，灰水排放閥門或拉桿位置，以及黑水馬桶卡匣如何抽出與鎖回。出發前可先透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 露營車與交通</a> 或 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 挑選介面直覺的車款。",
        bodyEn: "Record a quick video at handover confirming five locations: the fresh-water inlet and drinking hose; the Water Pump switch (taps will not flow if it is off); the Control Panel for fresh/grey tank levels and house-battery voltage; the 240V shore-power lead and external socket; and the grey-water valve plus black-water cassette latch. Compare user-friendly campervan layouts beforehand via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>."
      },
      {
        headingZh: "步驟二：第一天怎麼加水？淨水補給的正確節奏",
        headingEn: "Step 2: Freshwater Refills & Drinking Water Habits",
        bodyZh: "將車停妥在靠近水源的合法位置並拉起手煞車，先用清水稍微沖洗水管接頭內側（尤其是剛取車或久未使用的水管），再將水管接上水源與車身淨水加注孔，打開水龍頭確認水流順暢，水位接近滿格時適時關水，避免溢流浪費。紐西蘭多數自來水品質良好，但部分偏遠營地或水箱若久放，飲用或煮水前可依現場標示判斷是否煮沸或自備瓶裝水；水箱不必每次都硬撐到滿載，剩約一半或經過順路補給點就補一些，車重與行程彈性都更好。",
        bodyEn: "Park beside a marked drinking-water tap with the handbrake on, flush the hose end briefly, connect to the fresh-water inlet, and shut off the tap as the tank nears full. While most town tap water is potable, follow local signs in remote camps or boil water if unsure; topping up around half-full keeps vehicle weight and travel rhythm balanced."
      },
      {
        headingZh: "步驟三：240V 外接電源、水泵與電瓶管理",
        headingEn: "Step 3: 240V Hookup Order & Off-Grid Battery Care",
        bodyZh: "插上營地 240V 電源時，先確認營位電源柱開關處於關閉狀態，把電源線先接上露營車車身插座並扣緊，再接上電源柱並開啟開關，最後進車內確認控制面板顯示已通電。拔除順序相反：先關閉電源柱開關並拔下電源柱端，再拔除車身插座並把電線捲好收妥，起步前務必繞車一圈確認電源線與水管都已收起。沒插電時，車載冰箱、照明、水泵與手機充電都在消耗生活電瓶，高瓦數吹風機或電熱水壺通常需接 240V 外接電才推得動，第一天先熟悉耗電節奏最穩妥。",
        bodyEn: "For 240V shore power, ensure the camp bollard switch is off, plug into the campervan first, then connect to the bollard and switch on; confirm power on the interior panel. Unplug in reverse—switch off and disconnect the bollard first, then the van—and always walk around the vehicle before driving off. Off-grid, fridges, lights, and pumps draw down the house battery, while high-wattage hairdryers and kettles generally require 240V power."
      },
      {
        headingZh: "步驟四：排污站（Dump Station）灰水與黑水操作順序",
        headingEn: "Step 4: Dump Station Etiquette for Black & Grey Water",
        bodyZh: "排污站（Dump Station）多設在城鎮公共設施區、服務區或營地內，操作時建議穿包鞋並備妥一次性手套與洗手用品。前方有車時耐心排隊，輪到自己時下車看清排污口位置再慢慢對準停妥。順序上先處理黑水（馬桶廢水）：依車款取出黑水箱或接妥排污管至黑水排放口，先開通氣閥平衡壓力再緩慢打開排放口避免噴濺，排空後用排污站專用沖洗水龍頭沖淨內部與管線（切記：此沖洗水龍頭嚴禁拿來加注淨水箱，必須嚴格分開），再加入適量分解除臭劑與少量清水。接著排放灰水（洗手台、淋浴與流理台廢水）：將灰水軟管對準地面灰水口，緩慢打開閥門排空後關閉收管。收尾時將排污口周圍地面沖淨並徹底洗手，所有廢水嚴禁排在路邊、草地、水溝或溪流旁。",
        bodyEn: "Wear closed shoes and disposable gloves at public or camp Dump Stations. Wait your turn, align carefully, and empty black water (toilet cassette) first: open the vent valve to prevent splashing, drain smoothly, rinse using the dedicated non-potable rinse tap (never use this tap for fresh drinking water), and add chemical plus a splash of water. Next, connect the grey-water hose to the ground drain, open the valve until empty, then close and stow. Rinse the concrete pad clean and wash your hands thoroughly—never dump waste roadside or near streams."
      },
      {
        headingZh: "步驟五：睡前 3 分鐘巡檢與沿線備援連結",
        headingEn: "Step 5: Three-Minute Bedtime Check & Onward Resources",
        bodyZh: "第一天結束前花三分鐘做最後巡檢：水泵開關與水龍頭是否關緊無滴漏；電源線、水管與排污管是否都已收妥未留在車外；窗戶、換氣扇、車門與遮光簾是否調好，垃圾是否封口收妥。若途中想安排營地周邊旅宿或備援住宿，可參考 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a>，步道與自然體驗可搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 體驗</a>，並備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網，隨時查詢沿途合法排污站與補給點。",
        bodyEn: "Before turning in on night one, do a quick three-minute check: water pump and taps off with no drips; power lead, water hose, and waste hose stowed; vents, locks, and blinds set, with rubbish sealed. For backup stays along your route check <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a> and <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, browse <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide outdoor experiences</a>, and keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data active to locate dump stations effortlessly."
      }
    ],
    faqs: [
      {
        qZh: "露營車第一天到營地，加水、接電與排污的先後順序有講究嗎？",
        qEn: "Does the order of dumping, filling water, and hooking up power matter on day one?",
        aZh: "通常建議先停妥車、確認水電與排污點位置；若到達時廢水箱已接近滿載或當天正好經過合法排污站（Dump Station），先完成排污與加水會最順暢，接著再依營位規則接上 240V 電源或使用車載電力。",
        aEn: "Yes—park safely and locate each service point first. If tanks need attention or you pass a legal Dump Station on arrival, dump waste and refill fresh water before parking up and connecting 240V power."
      },
      {
        qZh: "排污站（Dump Station）的水龍頭可以直接拿來幫露營車加飲用水嗎？",
        qEn: "Can I use the tap at a Dump Station to fill my campervan's drinking water tank?",
        aZh: "不行。排污站旁的水龍頭多半是用來沖洗黑水箱、排污管與排污口周圍環境的，切勿用來加注車內淨水箱，加水應使用標示清楚的飲用水與淨水補給點。",
        aEn: "No. Dump Station taps are strictly for rinsing toilet cassettes, hoses, and the concrete pad—always use a separate, clearly signed potable fresh-water tap."
      },
      {
        qZh: "露營車的灰水和黑水可以排在一般路邊、草地或溪流附近嗎？",
        qEn: "Can campervan grey or black water be emptied roadside or near streams?",
        aZh: "絕對不行。灰水與黑水都必須在合法指定的排污站或具備相應設施的營地排放，隨意傾倒不僅違反環保與地方規範，也可能面臨罰款並污染環境。",
        aEn: "Never. Both grey and black water must be emptied strictly at legal public Dump Stations or equipped campgrounds to protect waterways and avoid heavy fines."
      },
      {
        qZh: "什麼時候最適合去排污站（Dump Station）或加水？",
        qEn: "When is the best time to visit a Dump Station or refill water?",
        aZh: "建議把加水與排污排在看到順路站點、水箱剩約一半或廢水尚未滿載時順手處理，並盡量避開熱門營地早晨最集中的尖峰時段，能省去排隊與臨時找站的壓力。",
        aEn: "Top up and dump whenever you pass a convenient town station around half-tank rather than waiting until full, and avoid the busy morning checkout rush at popular campgrounds."
      }
    ],
    dining: [
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.dining, noteZh: "公路往返途中喝杯咖啡、吃點心與休息的順路站點。", noteEn: "Convenient highway stop for coffee, snacks, and a break." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.routes, noteZh: "早晨買麵包與熱咖啡當作露營車早餐很方便。", noteEn: "Easy morning sourdough and coffee for campervan breakfasts." },
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.remote, noteZh: "麥肯奇盆地往返時適合停靠歇腳的烘焙點。", noteEn: "Classic bakery stop entering or leaving Mackenzie Country." }
    ],
    stays: [
      { nameEn: "Tasman Holiday Parks - Christchurch", nameZh: "塔斯曼假日公園－基督城", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" }
    ]
  },
  22: {
    slug: "new-zealand-remote-work-long-stay",
    cat: "campervan",
    perspective: "camper",
    perspectiveZh: "露營車與營地實戰",
    perspectiveEn: "Winter Campervan Operations",
    date: "2026-05-18",
    titleZh: "秋冬與冬季開露營車玩南島：駐車暖氣、保暖分層與防結冰管理",
    titleEn: "Autumn & Winter Campervanning in the South Island: Heating, Layering & Frost Care",
    summaryZh: "冬季南島夜間氣溫低，留意駐車暖氣與電瓶瓦斯耗用、做好衣物分層，並縮短單日車程在天黑前停妥。",
    summaryEn: "Manage parking heaters, battery draw, and ventilation on frosty South Island nights while finishing drives before dark.",
    geoFactZh: "在秋冬與冬季駕駛露營車遊覽紐西蘭南島時，夜間與高山氣溫常降至低點甚至零度以下，應搭配分層保暖穿搭、適度通風除霧與合法水電管理，並留意高山隘口結冰、霜凍、積雪與雪鏈規定。切勿在密閉車廂內長時間不留通風或使用不當加熱設備，並盡量縮短單日車程、於日落前抵達合規停靠點，以確保夜間保暖、電力安全與行車穩定。",
    geoFactEn: "During autumn and winter in New Zealand's South Island, alpine and lakeside nights drop to freezing or below—pair layered clothing, proper ventilation, and battery/power planning with black-ice and snow-chain awareness, never run improper heaters in a sealed cabin, and finish driving before dusk.",
    sections: [
      {
        headingZh: "著車暖氣（引擎怠速暖氣）可以開多久？溫度怎麼設？",
        headingEn: "Engine-Idling Heat: Why Not Overnight & Ideal Daytime Setting",
        bodyZh: "在紐西蘭許多營地、城鎮住宅區或過夜點，長時間發動引擎怠速當暖氣不僅會製造噪音與廢氣，也可能違反營地安靜時段或地方環保與停車規範；同時低轉速長時間怠速會消耗燃油、增加引擎積碳負擔，若在積雪環境停車，排氣管周圍一旦被積雪或雜物擋住更有廢氣倒灌風險。白天剛上車暖車或短暫等候時，車載暖氣設在約 20°C 至 22°C 最舒服，避免溫差過大導致頭暈或車窗起霧；正確做法是行駛中靠引擎循環帶暖，抵達營地後改由露營車合規駐車暖氣或 240V 外接電源維持。",
        bodyEn: "Never rely on idling the engine overnight—it breaks campground quiet hours and local bylaws, wastes fuel, and risks exhaust build-up if snow blocks the tailpipe. Use cabin heating around 20°C–22°C while warming up or driving, then switch to your campervan's dedicated living-area heater or 240V shore power once parked."
      },
      {
        headingZh: "睡在路上與高山，夜間車內溫度建議設幾度？",
        headingEn: "Recommended Overnight Cabin Temperatures in Alpine Areas",
        bodyZh: "在露營車裡過夜，不一定調得像客廳一樣高溫才好睡。夜間車內溫度設定在約 14°C 至 18°C 之間，搭配足夠保暖度的寢具與分層睡衣，通常比開到 23°C 以上更不容易口乾舌燥、悶熱流汗後受涼，也能兼顧燃料與電瓶消耗。行經麥肯奇盆地、蒂卡波、庫克山、皇后鎮或瓦納卡等高山與湖區寒流夜，室外氣溫常降到 0°C 上下甚至更低，車內穩在 15°C 至 18°C 並拉好防風遮光簾保溫，被窩裡就會相當安穩；若車款未配獨立駐車暖氣，則更仰賴保暖睡袋、羽絨被、毛襪與分層保暖衣。",
        bodyEn: "Setting overnight cabin heat to roughly 14°C–18°C with warm bedding and layered sleepwear is far more comfortable than overheating past 23°C—it avoids dry air and saves fuel and battery. On frosty nights around Tekapo, Mount Cook, Queenstown, or Wānaka where outside temperatures dip near or below 0°C, keeping the cabin around 15°C–18°C with thermal blinds drawn keeps sleeping cosy."
      },
      {
        headingZh: "暖氣與用電量：開一整天或整晚會很耗電嗎？",
        headingEn: "Heating & Power Draw: Powered Sites vs. Off-Grid Nights",
        bodyZh: "露營車暖氣常見分為瓦斯或柴油駐車暖氣（靠燃料加熱，但循環風扇與控制面板仍消耗 12V 生活電瓶）與 240V 外接電暖器（須插上營地電柱才可用）。耗電關鍵在於風扇持續運轉加上低溫環境會降低電瓶可用效率與回充速度。若接上營地 240V 外接電源（Powered Site），電力穩定且暖氣無後顧之憂；若在無供電營地連續整晚甚至整天開暖氣、冰箱與燈光，生活電瓶電壓隔天清晨可能降至低水位而觸發保護停機。建議白天行車讓引擎協助回充，並每隔一兩晚安排進有供電的營地或穿插室內旅宿補電休整。",
        bodyEn: "Even gas or diesel parking heaters draw 12V house-battery power for their blowers and controls, and cold temperatures reduce battery efficiency. On a 240V Powered Site you have steady power all night; off-grid, running heat, fridge, and lights continuously can trigger low-voltage shutoffs by dawn, so alternate with powered campgrounds or hotel nights every one to two evenings."
      },
      {
        headingZh: "車內開暖氣睡覺要避免什麼？安全底線一次看清",
        headingEn: "Overnight Heating Safety: Five Rules Never to Break",
        bodyZh: "使用合規設備並維持通風，露營車在低溫夜裡可以安全過夜，但務必避開五項高風險行為：第一，絕對不要在車內使用瓦斯爐、卡式爐或明火煮食當暖氣，燃燒會消耗氧氣並產生一氧化碳與大量水氣；第二，不要把窗戶與換氣扇完全封死，依車款說明保留適度通風口可維持空氣流通並減少清晨結露起霧；第三，棉被、衣物、窗簾與行李不可遮擋暖氣出風口，避免局部過熱起火；第四，積雪較深時啟動引擎或暖氣機前先確認排氣口暢通；第五，上車第一天就確認一氧化碳警報器與菸霧偵測器有電且正常運作，切勿拆電池或遮蔽。",
        bodyEn: "Overnight heating is safe when you follow five strict rules: never use a cooking stove or open flame for heat (carbon monoxide and fire hazard); keep a roof vent or window slightly cracked for airflow and moisture control; never block heater outlets with bedding, clothes, or bags; check that exhaust vents are clear of snow before starting; and verify on day one that smoke and carbon-monoxide alarms are working."
      },
      {
        headingZh: "保暖分層、防結冰管理與南島冬季行車節奏",
        headingEn: "Layering, Frost Care & Short-Daylight Winter Pacing",
        bodyZh: "車內暖、車外冷，下車上洗手間或看星空溫差極大，建議採排汗透氣底層、刷毛或輕量羽絨中層、防風防水外層的洋蔥式穿搭，搭配毛帽、手套、厚襪與防滑鞋，睡前把隔天衣物放進車內較暖處。低溫夜晚路面易出現霜凍與黑冰（Black Ice），水箱與排水管線也須依車款說明做好防凍留意，隔天上路前徹底除霜除霧並清理車頂積雪。秋冬南島下午四五點後天色轉暗，縮短單日車程、天黑前停妥最安心；冬季高山體驗與沿線住宿可透過 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 冬季與山區體驗</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與交通</a>、<a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 沿線住宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 彈性搭配，並備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網即時查詢道路與氣象通報。",
        bodyEn: "Dress in three layers (breathable base, fleece/down mid-layer, windproof shell) plus beanie, gloves, wool socks, and grippy shoes for big cabin-to-outdoor temperature swings. Follow frost-care notes for water tanks and clear windscreen frost and roof snow before departing. With winter dusk arriving by 4:30–5:00 pm, keep driving days short; pair alpine stops and flexible warm stays via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, backed by <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data for live frost alerts."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭開露營車，著車暖氣（引擎怠速）通常可以開多久？溫度建議幾度？",
        qEn: "How long can I idle the campervan engine for heat, and what temperature works best?",
        aZh: "不建議長時間靠發動引擎怠速當作整晚暖氣，一方面可能違反營地安靜或環保規範、增加油耗與引擎負擔，另一方面在積雪環境下還需留意排氣安全；白天上車或短暫暖車時可設在約 20°C 至 22°C 左右，到營地後則應改由合規的露營車暖氣系統或外接電源維持。",
        aEn: "Never idle the engine overnight—it violates camp rules, wastes fuel, and poses exhaust risks in snow. Use 20°C–22°C for brief warm-ups or driving, then switch to your campervan's dedicated heater or 240V shore power."
      },
      {
        qZh: "秋冬或冬季睡在路上或高山露營車裡，車內溫度建議設幾度？",
        qEn: "What cabin temperature is best for sleeping in a campervan in winter?",
        aZh: "夜間睡眠建議將車內溫度設定在約 14°C 至 18°C 之間，搭配分層保暖睡衣、毛襪與足夠保暖度的寢具，通常比開到過高溫度更不容易口乾或悶熱，也能兼顧能源消耗。",
        aEn: "Aim for 14°C–18°C overnight with warm bedding and layered sleepwear—it prevents dry air and overheating while conserving fuel and battery power."
      },
      {
        qZh: "露營車暖氣開一整天或整晚會很耗電嗎？",
        qEn: "Does running the campervan heater all night drain the battery?",
        aZh: "即使暖氣以瓦斯或柴油加熱，循環風扇、控制面板、冰箱與照明仍會消耗 12V 生活電瓶電力，低溫下電瓶效率也會下降；若有接上營地 240V 外接電源會穩很多，若長時間沒插電又持續開暖氣，電瓶電量容易吃緊，建議適度搭配行車回充與有電營地補給。",
        aEn: "Even gas or diesel heaters use 12V battery power for fans and controls, and cold weather lowers battery capacity. On 240V powered sites it is effortless; off-grid, alternate with driving recharge and powered camp nights."
      },
      {
        qZh: "車內開暖氣晚上睡覺有危險嗎？要避免哪些事？",
        qEn: "Is sleeping with the campervan heater on safe, and what should I avoid?",
        aZh: "只要使用合規暖氣設備並維持適當通風，一般可安全過夜；但務必避免用瓦斯爐或明火取暖、避免完全封閉通風造成悶熱或結露、避免衣物與棉被遮擋出風口，並確保排氣管暢通與警報器正常運作。",
        aEn: "Yes, when using the built-in heater properly—never use cooking stoves for heat, keep a vent slightly open, keep bedding clear of heater vents, ensure exhausts are snow-free, and check smoke/CO alarms."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村老登山家咖啡餐館", area: "Aoraki / Mt Cook", img: B_IMGS.remote, noteZh: "低溫天氣裡喝碗熱湯與咖啡很合適。", noteEn: "Warm soups and coffee ideal on crisp alpine days." },
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔鮭魚日料", area: "Lake Tekapo", img: B_IMGS.dining, noteZh: "湖景與熱食兼具，適合冬日傍晚停留。", noteEn: "Lake views and warm salmon bowls for winter evenings." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.locals, noteZh: "冷天裡坐下來吃份暖心早午餐的選擇。", noteEn: "Cozy, nourishing brunch above Queenstown in cold weather." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  23: {
    slug: "catlins-coast-southern-scenic-route",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "數位遊牧與遠端旅居",
    perspectiveEn: "Remote Work & Visa Notes",
    date: "2026-05-20",
    titleZh: "紐西蘭遠端工作旅居實錄：簽證工作規範、停留天數與生活成本評估",
    titleEn: "Remote Work Living in New Zealand: Visa Rules, Stay Limits & Living Cost Reality",
    summaryZh: "行前核對簽證遠端工作條件與停留上限，將穩定網路、獨立工作空間與超市自炊納入長住預算。",
    summaryEn: "Verify visitor visa remote-work boundaries and budget realistically for desk-ready stays and groceries.",
    geoFactZh: "紐西蘭並未設立獨立的數位遊牧簽證，但依紐西蘭移民局現行訪客簽證（Visitor Visa）與 NZeTA 規範，允許符合條件的訪客在停留期間為紐西蘭境外雇主或海外客戶進行遠端工作，惟不得受僱於紐西蘭在地企業、面向本地市場提供勞務或以工作換宿；長期旅居時亦須留意停留天數上限、稅務居民天數門檻，以及遠高於東南亞與部分歐洲城市的住宿與外食成本，建議結合超市自炊、定點寬頻住宿與隨身 eSIM 維持穩定節奏。",
    geoFactEn: "New Zealand has no standalone digital-nomad visa, but under current Immigration New Zealand Visitor Visa and NZeTA rules, eligible visitors may work remotely for overseas employers or clients while prohibited from local employment, local client work, or work-for-accommodation exchanges; plan around stay limits, tax-residency thresholds, and higher living costs using kitchen-equipped stays and mobile eSIM backup.",
    sections: [
      {
        headingZh: "簽證工作規範與停留天數：哪些事可以做，哪些紅線不能踩？",
        headingEn: "Visa Rules, Stay Limits & Tax Thresholds",
        bodyZh: "<p class=\"mb-4\">在紐西蘭遠端工作前，最重要的是分清「把原本的海外遠端工作帶進紐西蘭」與「進入紐西蘭當地勞動市場」的界線。</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">訪客簽證與 NZeTA 遠端工作範圍：</strong>自 2025 年 1 月 27 日放寬條件後，符合規定之訪客簽證（Visitor Visa）與 NZeTA 持有人，可在停留期間替紐西蘭境外雇主或海外客戶處理遠端工作與線上會議；但不得替紐西蘭在地雇主工作、不得招攬本地客戶，也不得以勞務換取食宿。</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">停留天數上限與稅務門檻：</strong>免簽（NZeTA）短期停留多為 90 天內，一般訪客簽證亦有累計天數上限。若停留時間拉長，除簽證到期日外，亦須留意非居民遠端工作者的稅務天數界線（包含 2026 年 4 月起之相關規範調整）。</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">想在當地受僱或久住：</strong>符合年齡與協議國家／地區條件者可留意打工度假簽證（Working Holiday Visa），長期在地受僱則須申請對應之工作或居留簽證。</li></ul><p class=\"text-sm text-[#5C6260]\">所有簽證資格、財力證明與最新條文，出發前務必以紐西蘭移民局（Immigration New Zealand）與稅務局（Inland Revenue）官方公告為準。</p>",
        bodyEn: "<p class=\"mb-4\">Before working remotely from New Zealand, draw a clear line between bringing your existing overseas job with you and entering the local labour market.</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Visitor Visa & NZeTA Scope:</strong> Following the 27 January 2025 update, eligible Visitor Visa and NZeTA holders may work remotely for overseas employers or clients, but may never work for New Zealand employers, serve local clients, or trade labour for accommodation.</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Stay Caps & Tax Thresholds:</strong> Track single-visit and cumulative stay limits (typically up to 90 days on NZeTA) as well as non-resident tax-day rules (including April 2026 adjustments).</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Local Employment:</strong> Those planning to work for local businesses need a Working Holiday Visa (where eligible) or an accredited work visa.</li></ul><p class=\"text-sm text-[#5C6260]\">Always confirm the latest rules directly with Immigration New Zealand and Inland Revenue before departure.</p>"
      },
      {
        headingZh: "生活成本現實評估：在紐西蘭住一週到一個月要抓多少預算？",
        headingEn: "Living Cost Reality: Accommodation, Groceries, Transport & Connectivity",
        bodyZh: "<p class=\"mb-4\">紐西蘭屬於物價水準較高的國家。短玩一週或許仍在預期內，一旦住上三週、一個月甚至跨季，以下四項開銷會非常直接地反映在帳單上：</p><div class=\"space-y-3 mt-4\"><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">01 · 住宿與工作空間</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">奧克蘭、威靈頓市中心與皇后鎮、瓦納卡住宿成本明顯較高，基督城與部分中型城鎮相對平實。若每天需開視訊會議，挑選具獨立書桌、穩定寬頻、廚房與洗衣機的服務式公寓，比住無書桌旅店再到處找咖啡館更省心也更省錢。</p></div><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">02 · 飲食與自炊比例</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">外食一餐加上咖啡，單日開銷容易快速累積。在 Pak'nSAVE、Woolworths 或 New World 採買蛋奶、蔬果、吐司與肉排自炊，把餐廳預算留給真正想體驗的料理，每週伙食費就能維持在可控範圍。</p></div><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">03 · 交通與移動成本</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">不租車時選擇威靈頓或奧克蘭核心步行圈，可省下租車油資與市中心每日高昂停車費；想跑南島湖區或海岸線時，採「平日定點工作、週末短程租車」的節奏最划算。</p></div><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">04 · 通訊與行動數據</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">住宿光纖負責日常開會與大檔傳輸，外出移動與備援透過隨開即用 eSIM 維持導航、路況與雙重驗證，山區與峽灣路段提前下載離線地圖。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">Over three to four weeks, New Zealand's higher living costs show up clearly across four everyday categories:</p><div class=\"space-y-3 mt-4\"><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">01 · Stays & Workspaces</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">Central Auckland, Wellington, Queenstown, and Wānaka carry premium nightly rates, while Christchurch is more moderate. Serviced apartments with a dedicated desk, fibre Wi-Fi, kitchen, and laundry save both money and daily friction.</p></div><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">02 · Food & Self-Catering</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">Daily dining out adds up fast. Stocking up at Pak'nSAVE, Woolworths, or New World for weekday meals keeps budgets predictable while saving restaurant nights for memorable spots.</p></div><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">03 · Transport & Parking</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">Walking-friendly cores in Wellington or central Auckland eliminate daily parking fees; rent a car only for weekend road trips rather than paying for a parked vehicle all week.</p></div><div class=\"bg-[#F5F6F5] border border-[#E5E7E6] p-4 rounded-none\"><p class=\"text-sm font-semibold text-[#141514] mb-1.5\">04 · Connectivity & Backup</p><p class=\"text-sm leading-relaxed text-[#3A3F3D]\">Rely on apartment fibre for video calls and large uploads, backed by mobile eSIM data for transit, 2FA, and live road alerts, with offline maps cached for alpine valleys.</p></div></div>"
      },
      {
        headingZh: "城市選擇、時差作息與旅居資源銜接",
        headingEn: "Choosing Your City Base, Time Zones & Practical Links",
        bodyZh: "<p class=\"mb-4\">四座主要城市各有落腳性格，建議依工作型態與是否租車挑選基地：</p><ul class=\"space-y-2.5 my-4\"><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">威靈頓（Wellington）：</strong>市中心步行友善、街區與咖啡館文化濃郁，適合不租車的獨旅遠端工作者。</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">奧克蘭（Auckland）：</strong>國際航班、都會機能與共享空間最齊全，但選住處務必靠近大眾運輸節點。</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">基督城（Christchurch）：</strong>步調平緩、居住空間性價比不錯，適合作為南島中長期基地。</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">皇后鎮與瓦納卡（Queenstown & Wānaka）：</strong>湖山景觀與戶外活動極具吸引力，但住宿成本高，適合把工作與戶外時段明確切分。</li></ul><p class=\"mb-4\">面對跨時區的工作節奏，我很喜歡挑一間採光好、周邊就有景點或湖畔草地的民宿或飯店，一次多停留幾天——不用每天收行李換地方，上午或空檔就能帶孩子到附近公園、步道走走放電，情侶同行也能在餐桌或窗邊一起安靜工作、忙完就散步去喝杯咖啡看夕陽，把跨時差的生活過成真正舒服的日常。</p><p>長住公寓與市區旅宿可透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 公寓與飯店</a> 規劃，隨身網路備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>，週末短程探索再搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Each city suits a different remote-work rhythm:</p><ul class=\"space-y-2.5 my-4\"><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Wellington:</strong> Compact, walkable, and rich in cafe culture for car-free solo stays.</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Auckland:</strong> Widest flight links and coworking spaces when staying near main transit hubs.</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Christchurch:</strong> Calm pace with better space-for-money as a South Island base.</li><li class=\"pl-3 border-l-2 border-[#141514]\"><strong class=\"text-[#141514]\">Queenstown & Wānaka:</strong> Alpine scenery at higher rates, best when work hours and outdoor blocks are cleanly separated.</li></ul><p class=\"mb-4\">When balancing cross-time-zone schedules, settling into one sunlit guesthouse or hotel for several nights makes all the difference—with parks and trails right nearby for kids to play, and a calm table where couples can work side by side before stepping out for coffee or a sunset walk.</p><p>Book desk-ready stays via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data active, and save weekends for <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a> and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a> trips.</p>"
      }
    ],
    faqs: [
      {
        qZh: "持訪客簽證或 NZeTA 在紐西蘭停留期間，可以合法進行遠端工作嗎？",
        qEn: "Can I legally work remotely in New Zealand on a Visitor Visa or NZeTA?",
        aZh: "可以。依紐西蘭移民局現行規範，訪客簽證與 NZeTA 持有人可在停留期間為紐西蘭境外的雇主或海外客戶遠端工作，但不可替紐西蘭本地雇主工作、面向本地市場接案或以勞務換宿，並須遵守簽證停留天數上限。",
        aEn: "Yes—under current Immigration New Zealand rules, Visitor Visa and NZeTA holders may work remotely for overseas employers or clients, but must not work for NZ employers, serve local clients, or trade labour for accommodation."
      },
      {
        qZh: "紐西蘭有專門的「數位遊牧簽證」嗎？",
        qEn: "Does New Zealand have a dedicated digital nomad visa?",
        aZh: "紐西蘭並未設立獨立命名的數位遊牧簽證，而是透過放寬訪客簽證與 NZeTA 的遠端工作條件，讓符合資格的訪客在核准停留期間處理海外遠端工作。",
        aEn: "No standalone digital-nomad visa exists; instead, New Zealand expanded remote-work permissions within existing Visitor Visas and NZeTA stays."
      },
      {
        qZh: "在紐西蘭遠端工作旅居，哪座城市最適合不開車的獨旅者？",
        qEn: "Which New Zealand city is best for a car-free solo remote worker?",
        aZh: "威靈頓（Wellington）市中心與海濱生活圈集中、步行可達咖啡館與超市，對不開車的旅居者相當友善；奧克蘭若住在市中心與車站步行圈內也十分便利。",
        aEn: "Wellington is the easiest car-free base thanks to its compact walkable core and waterfront; central Auckland also works well if you stay near main transit hubs."
      },
      {
        qZh: "遠端旅居期間如何有效控制紐西蘭的生活成本？",
        qEn: "How can remote workers keep living costs manageable in New Zealand?",
        aZh: "建議選擇附廚房與穩定網路的公寓式住宿，提高大型超市自炊與自備咖啡比例、減少每日市中心停車費，並將跨城或山區自駕集中在週末或休假時段。",
        aEn: "Book kitchen-equipped apartments with fibre Wi-Fi, cook weekday meals from major supermarkets, avoid daily city parking fees, and reserve car rentals for weekend trips."
      }
    ],
    dining: [
      { nameEn: "Fidel's Cafe", nameZh: "威靈頓 Cuba Street 老派咖啡館", area: "Wellington", img: B_IMGS.dining, noteZh: "感受街區日常與喝杯咖啡的經典據點。", noteEn: "Classic Cuba Street spot for neighbourhood rhythm and coffee." },
      { nameEn: "Prefab Eatery", nameZh: "威靈頓 Te Aro 寬敞餐館", area: "Wellington", img: B_IMGS.locals, noteZh: "空間寬敞，適合離峰時段用餐與休息。", noteEn: "Spacious Te Aro eatery ideal for off-peak meals." },
      { nameEn: "Remedy Coffee", nameZh: "奧克蘭市中心街角咖啡", area: "Auckland", img: B_IMGS.routes, noteZh: "市區移動空檔快速買杯咖啡與輕食。", noteEn: "Quick central Auckland stop for espresso and light bites." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭海港服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "The Hotel Britomart", nameZh: "奧克蘭布里托馬特設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計旅店", regionZh: "奧克蘭", regionEn: "Auckland" }
    ]
  },
  24: {
    slug: "golden-bay-weekend-markets-local-etiquette",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "數位遊牧與遠端旅居",
    perspectiveEn: "City Bases Compared",
    date: "2026-05-22",
    titleZh: "奧克蘭、威靈頓、基督城與皇后鎮旅居比較：咖啡館氛圍、城市步調與居住成本",
    titleEn: "Auckland, Wellington, Christchurch & Queenstown Compared for Remote Stays",
    summaryZh: "比較四座城市的步行機能、咖啡館文化、自然距離與住宿成本，依工作型態與是否租車挑選旅居基地。",
    summaryEn: "Compare walkability, café culture, nature access, and living costs across New Zealand's four main remote-stay hubs.",
    geoFactZh: "奧克蘭、威靈頓、基督城與皇后鎮在城市尺度、步行便利度、自然景觀距離與住宿成本上各有差異；挑選旅居基地時，建議依工作型態、是否租車與預算上限做取捨，而非只看風景名氣。",
    geoFactEn: "Auckland, Wellington, Christchurch, and Queenstown differ sharply in scale, walkability, nature access, and lodging costs—choose your base by work style and transport rather than fame alone.",
    sections: [
      {
        headingZh: "為什麼帶孩子來體驗生活？看的是慢下來的日常",
        headingEn: "Bringing Children for a Slow Stay: Everyday Rhythm Over Checklists",
        bodyZh: "在紐西蘭住上幾週甚至一兩個月，最容易讓人重新思考的，不是哪裡最像明信片，而是這座城市能不能接住你每天醒來的生活節奏。很多人會問：紐西蘭物價不低、跨國移動也不算輕鬆，為什麼還要帶孩子來住一陣子、邊工作邊生活？真正住下來後會發現，帶孩子來體驗生活最大的收穫往往不在付費景點，而在於把日子拉開、讓孩子在自然與日常裡長出自己的節奏——公園草地上的奔跑、海邊或湖畔吹風看水鳥、走一段平緩步道，或跟著大人逛超市挑水果、在廚房一起備餐。早上大人處理工作或安靜喝杯咖啡、午後一起走進公園或湖邊、傍晚早早回住處吃飯休息，能讓孩子少一點趕路的焦躁，也讓大人重新用生活者的眼光看世界。",
        bodyEn: "Living in New Zealand for a few weeks shifts the question from which view looks most like a postcard to which city holds your daily rhythm. For families, the real value of a slow stay is rarely paid attractions—it is grass parks, lakeside walks, supermarket fruit runs, and cooking dinner together. Mornings for work or a quiet coffee, afternoons outdoors, and early home-cooked evenings give children space to settle and parents a calmer lens on travel."
      },
      {
        headingZh: "帶孩子旅居的費用與現實算盤",
        headingEn: "Family Remote-Stay Costs: Space, Kitchens & Shorter Drives",
        bodyZh: "帶孩子旅居時，「省小錢、買方便與安全感」會變成最重要的花費邏輯。住宿方面，家庭旅居通常需要至少一房一廳或附廚房與洗衣機的公寓與家庭房型，旺季或熱門湖區與市區價格會明顯高於單人房，但只要能自己開伙、洗烘衣物並讓孩子有獨立休息空間，往往比每天外食或住太擠的房間更省心也更划算。餐飲與採買方面，外食三餐加點心飲料很快會墊高預算，善用大型超市採買牛奶、優格、水果、吐司與肉品自炊，把餐廳留給偶爾換口味或下雨天，是控制家庭旅居餐費最穩健的做法。交通上在奧克蘭或威靈頓市中心靠步行與短程移動能省下不少停車費；往南島或郊區移動則須衡量租車油資與孩子耐受度，單日車程不宜拉太長。",
        bodyEn: "With children, spending smartly means paying for convenience and breathing room. A one-bedroom apartment with a kitchen and laundry costs more upfront than a standard hotel room, yet saves money and stress over multi-week stays. Cooking weekday meals from major supermarkets keeps food budgets steady, while walking in central Auckland or Wellington avoids daily parking fees; when driving in the South Island, keep daily legs short enough for everyone to stay rested."
      },
      {
        headingZh: "獨旅旅居的費用與自由取捨",
        headingEn: "Solo Remote-Stay Costs: Flexibility, Walkability & Quiet Desks",
        bodyZh: "相較於家庭旅居，獨旅旅居的優勢在於高度彈性與決策自由，可以完全依照自己的工作時段、體力與天氣心情調整每一天。住宿與工作成本上，一個人可挑選市中心單人套房、服務式公寓或合適旅宿，重點放在獨立書桌、安靜隔音、穩定網路與步行可達超市及咖啡館；在威靈頓或奧克蘭核心區不開車靠步行與短程交通，省下的租車與停車費可以轉移到更好的連線環境或幾頓想吃的餐館。獨旅吃飯彈性大，一碗熱湯、一份早午餐或超市自炊就能解決一餐，早上喝杯 Flat White 看街景、午後去海邊散步，挑對生活圈就能把獨處過成純粹的沉澱。",
        bodyEn: "Solo remote stays trade family logistics for complete freedom. Focus your lodging budget on a quiet studio or serviced apartment with a proper desk, reliable fibre, and walkable access to groceries and cafes. Going car-free in central Wellington or Auckland frees up budget for better workspaces or favourite meals, and choosing a lively neighbourhood turns solo time into restorative quiet."
      },
      {
        headingZh: "四座城市怎麼選？依工作型態與旅伴結構做取捨",
        headingEn: "Choosing Between Auckland, Wellington, Christchurch & Queenstown",
        bodyZh: "想步行逛街、喝咖啡、不開車，優先看威靈頓市中心與海濱生活圈，但留意風勢與多變天氣，長時段視訊會議仍以定點網路為主；重視國際航班、都會機能與多元社區看奧克蘭，挑住處務必靠近日常工作與採買動線以免塞車；喜歡平緩節奏、南島門戶與較平實的居住步調看基督城；熱愛湖山景觀與戶外活動且預算較充裕則看皇后鎮與周邊瓦納卡，建議把深度工作與戶外時段明確切分。四城與湖區旅宿可透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 比對房型，隨身行動網路備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>，週末短程體驗與交通再搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>。",
        bodyEn: "Pick Wellington for walkable cafe life without a car (keeping calls on home fibre when winds pick up), Auckland for global flight links and coworking density near transit, Christchurch for a flat, calmer South Island base, and Queenstown or Wānaka when alpine access justifies higher nightly rates. Compare apartments and hotels on <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, stay connected with <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>, and plan weekend trips via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a> and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>."
      }
    ],
    faqs: [
      {
        qZh: "奧克蘭、威靈頓、基督城與皇后鎮，哪一座城市最適合遠端工作旅居？",
        qEn: "Which of Auckland, Wellington, Christchurch, or Queenstown is best for remote stays?",
        aZh: "沒有單一標準答案，端看你的工作與生活偏好：威靈頓步行友善、咖啡館與街區感強；奧克蘭都會機能與航線齊全；基督城節奏相對平緩、是南島門戶；皇后鎮湖山與戶外氛圍突出但住宿成本較高。",
        aEn: "It depends on your routine: Wellington for car-free walkability and cafes, Auckland for flights and urban variety, Christchurch for a calm South Island base, and Queenstown for alpine scenery at higher lodging costs."
      },
      {
        qZh: "為什麼許多家庭會選擇帶孩子來紐西蘭體驗一陣子生活？",
        qEn: "Why do families choose New Zealand for a slow remote-living stay?",
        aZh: "因為紐西蘭擁有開闊的自然空間、公園與海湖環境，能讓孩子跳脫緊湊的趕點行程，在較慢的作息中接觸自然、超市自炊與日常生活，對親子共同節奏是一種很好的調整。",
        aEn: "Wide-open parks, beaches, and lakes let children trade rushed sightseeing for an unhurried daily rhythm of nature walks, supermarket runs, and home-cooked meals."
      },
      {
        qZh: "帶孩子旅居與一個人獨旅，在預算分配上最大的差別是什麼？",
        qEn: "How do family and solo remote-stay budgets differ most?",
        aZh: "帶孩子旅居更需要兼顧家庭房型、廚房與洗衣機能、較短的單日移動距離與超市採買備餐，重視安全與省心；獨旅則更強調單人工作桌、安靜睡眠環境、步行機能與行程彈性。",
        aEn: "Families prioritize multi-room apartments with kitchens, laundry, and shorter driving days, whereas solo travellers focus on a quiet desk, walkability, and flexible daily schedules."
      },
      {
        qZh: "遠端旅居期間在咖啡館工作需要注意什麼？",
        qEn: "What should remote workers keep in mind when working from cafes in New Zealand?",
        aZh: "部分獨立咖啡館在尖峰時段可能限制筆電使用或沒有插座，建議將重要線上會議安排在定點寬頻住處或共享工作空間，咖啡館則作為離峰處理輕量事務或休息的場所。",
        aEn: "Many specialty cafes limit laptop use during lunch rushes or lack power outlets—keep video calls at your fibre-connected stay or a coworking space, and use cafes off-peak for light tasks."
      }
    ],
    dining: [
      { nameEn: "Coffee Supreme", nameZh: "威靈頓與奧克蘭烘焙咖啡", area: "Wellington / Auckland", img: B_IMGS.locals, noteZh: "體驗在地咖啡烘焙文化的代表據點。", noteEn: "Signature New Zealand roaster anchoring local coffee culture." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心經典咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "適合平日離峰時段感受市區咖啡節奏。", noteEn: "Iconic central Christchurch cafe best visited off-peak." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.remote, noteZh: "適合在湖山城鎮安排一頓慢步調早午餐。", noteEn: "Relaxed Queenstown hillside brunch with mountain views." }
    ],
    stays: [
      { nameEn: "The Hotel Britomart", nameZh: "奧克蘭布里托馬特設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  }
};

// 第 26 至第 30 篇：跨時區遠端作息、科羅曼德半島、離島生態保護區、超市公路餐桌、馬爾堡與中奧塔哥酒莊
const FEATURED_26_30_MAP = {
  25: {
    slug: "timezone-remote-work-rhythm-new-zealand",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "數位遊牧與遠端旅居",
    perspectiveEn: "Remote Work & Time Zones",
    date: "2026-05-24",
    titleZh: "跨時區遠端工作與慢旅作息：怎麼兼顧線上會議、穩定網路與午後步道？",
    titleEn: "Cross-Time-Zone Remote Work in New Zealand: Balancing Calls, Fibre & Afternoon Trails",
    summaryZh: "把跨時區會議與深度工作留在光纖據點，將公路移動與海灣步道留給離峰時段，讓遠端旅居真正穩定。",
    summaryEn: "Anchor focus blocks and cross-time-zone calls in fibre-connected bases, saving off-peak hours for coastal walks.",
    geoFactZh: "紐西蘭標準時間（NZST，UTC+12）與夏令時間（NZDT，UTC+13）與亞洲及歐美時區存在時差，遠端旅居者安排線上會議或視訊協作時，建議以定點光纖或穩定寬頻作為主要連線並將外出移動留給離峰時段，偏遠山區與公路則提前下載離線地圖；若同時兼顧親子作息，可善用白天空檔或下班後走附近步道、一起吃午餐，再將需要專注或補齊的工作安排在較安靜的時段，維持工作與生活節奏。",
    geoFactEn: "New Zealand operates on NZST (UTC+12) and NZDT (UTC+13) across wide offsets with Asia, Europe, and North America; rely on fixed fibre for live calls, download offline maps before mountain drives, and when travelling with children, pair sunny morning walks or café outings with focused work during quiet nap or evening blocks.",
    sections: [
      {
        headingZh: "離開日常瑣事的繁雜：步調慢下來與空氣好，心境也跟著變了",
        headingEn: "Stepping Away from Daily Friction: Slower Pace, Cleaner Air & Clearer Perspective",
        bodyZh: "<p class=\"mb-4\">在台灣生活久了，或在原本熟悉的工作環境裡待太久，每天往往被各種瑣碎小事、趕進度與通勤節奏推著走，心裡很容易累積煩躁與疲憊。但真正來到紐西蘭展開一段遠端旅居工作後，看待事情的感受會變得非常不同。</p><p>這裡的生活步調慢了下來，空氣乾淨開闊，光是早晨推開門呼吸一口冷冽清新的空氣、看著雲層與光影慢慢移動，整個心情就會跟著鬆開。當日常那些繁雜的瑣碎小事少了，人的注意力反而能回到真正重要的事情上——不是一直盯著待辦清單焦慮，而是有餘裕感受自己的心情、整理思緒，也更專注在陪孩子度過的每一個時刻。</p>",
        bodyEn: "<p class=\"mb-4\">After years in a familiar commute-and-deadline routine, tiny daily errands quietly build up fatigue. Working remotely from New Zealand shifts that lens almost immediately.</p><p>The pace slows and the air feels crisp and wide. Stepping outside each morning to watch clouds drift across open skies clears mental clutter, letting your focus return to meaningful work and unhurried time with your children.</p>"
      },
      {
        headingZh: "孩子知道來放鬆與玩：願意寫功課、幫忙更多，也在日常裡長大",
        headingEn: "Growing Up on the Road: Relaxed Kids, More Initiative & Unexpected Snow Memories",
        bodyZh: "<p class=\"mb-4\">帶孩子出來旅居時，最讓人驚喜的轉變，是孩子心態上的鬆弛與成熟。因為他們知道這趟旅程不是趕著打卡、也不是單純被塞進補習與行程表，而是來體驗生活、放鬆與探索的，所以當大人安排寫功課、整理行李，或是請他們在生活上幫忙多一點時，孩子往往更願意配合、也更有參與感。</p><p>在這樣的生活節奏裡，你能很清楚地觀察到孩子慢慢地長大了：他們開始用自己的眼睛去好奇、去探索，願意試著觀察路邊的植物、海邊的浪花或小鎮裡的陌生角落。甚至連生活中看似麻煩的狀況——像是突然遇到下雪了、或是車子輪胎在雪地裡稍微卡住——在適當安全的前提下，也能變成一家人一起動手、一起笑出來的好玩記憶。</p>",
        bodyEn: "<p class=\"mb-4\">One of the best surprises of family remote living is how relaxed and cooperative children become. Because they know the trip is about living and exploring rather than rushing between checklists, they willingly handle homework, pack bags, and pitch in around the apartment.</p><p>You watch them grow in everyday moments—noticing roadside plants, ocean surf, and quiet village lanes. Even small hiccups like sudden snowfall or a tyre briefly stuck in snow, handled calmly and safely, turn into shared stories the whole family laughs about later.</p>"
      },
      {
        headingZh: "怎麼排作息？善用陽光、戶外咖啡區、午睡空檔與飯後探險",
        headingEn: "Structuring the Day: Morning Sun, Outdoor Cafés, Quiet Work Blocks & Evening Walks",
        bodyZh: "<p class=\"mb-4\">在跨時區遠端工作的時候，不用把自己綁死在「一定要整天關在房間裡等開會」的框架裡，只要把工作時段與生活空檔拆開，日子會順很多：</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">早晨有陽光時帶孩子在附近玩：</strong>清晨或上午陽光剛亮、空氣最清新的時候，帶孩子去住處附近的公園草地、海灣或短程步道走走；挑到有戶外座位區的咖啡館，孩子能安全活動，大人也能趁空檔喝杯熱飲、整理思緒。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">會議結束後一起用餐、喝杯咖啡與散步：</strong>當線上會議或一段專注工作結束後，一家人一起吃頓飯、去附近散步走走，讓眼睛離開螢幕、讓身體動一動。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">把專注工作留給午睡空檔或晚間補齊：</strong>需要高度專注或處理文字、回信的工作，排在孩子午睡或安靜休息的時段最有效率；白天留給陽光與彼此，晚上收尾後再放鬆。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">每天飯後在沒有便利商店與車水馬龍的地方探險：</strong>少了隨時被商業與車流包圍的喧囂，飯後和孩子在街上慢慢走、發現沒看過的小巷、樹影或晚霞，反而能靜下心來聽見自己的聲音，把思緒理清楚。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Splitting work blocks cleanly from daylight family time keeps cross-time-zone days calm:</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Morning Sunlight & Outdoor Cafés:</strong> Head to nearby parks, bays, or cafés with outdoor seating while the air is crisp so kids can roam safely while you enjoy a warm coffee.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Post-Call Lunches & Short Walks:</strong> Step away from the screen together right after meetings for a relaxed meal and fresh air.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Quiet Focus Windows:</strong> Reserve deep writing and inbox catch-up for afternoon nap hours or calm evening blocks.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">After-Dinner Neighbourhood Wanders:</strong> Without neon convenience stores or heavy traffic, evening walks through quiet lanes and sunset skies become the easiest way to unwind and clear your head.</li></ul>"
      },
      {
        headingZh: "時差、網路與公路移動的務實取捨",
        headingEn: "Time Zones, Fibre Stability, Snow Safety & Practical Links",
        bodyZh: "<p class=\"mb-4\">生活節奏慢下來，不代表工作與路況可以隨性忽略。紐西蘭夏令時間（NZDT）比台灣與新加坡快 5 小時（標準時間 NZST 快 4 小時），安排跨國線上會議或大型檔案傳輸時，仍要回到光纖或穩定寬頻、安靜有書桌的定點環境；外出移動或進入山區前，先下載離線地圖並備妥行動網路。若自駕遇到下雪、結冰與低溫路面，務必把安全放在第一位：不硬闖封閉或積雪過深的隘口，輪胎打滑或卡雪時先確保人車安全再冷靜處理。</p><p>旅居與家庭住宿可參考 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a>，隨身行動網路備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>，步道與湖畔體驗則可搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>。</p>",
        bodyEn: "<p class=\"mb-4\">New Zealand runs 4 to 5 hours ahead of Taipei and Singapore depending on daylight saving. Keep video calls and large uploads on fixed fibre at a quiet desk, cache offline maps before scenic drives, and always put safety first on icy or snowy roads.</p><p>Plan family-ready stays via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, stay online with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>, and add weekend outings via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a> and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遠端工作遇到山區或偏遠公路沒有網路怎麼辦？",
        qEn: "How should remote workers handle dead zones on mountain roads?",
        aZh: "出發前應先下載離線地圖與必要文件，並以定點寬頻作為主要工作連線，行動網路或 eSIM 則作為外出與臨時備援。",
        aEn: "Download offline maps and files in advance, treat fixed city fibre as your primary work connection, and use eSIM as mobile backup."
      },
      {
        qZh: "帶孩子一起遠端旅居，白天或下班後怎麼安排景點比較不累？",
        qEn: "How can parents balance remote work and outings with kids without burnout?",
        aZh: "可利用早晨有陽光或白天空檔走住處附近的公園草地、海灣或平緩短程步道，並一起吃頓輕鬆的午餐，也可挑有戶外區的咖啡館讓孩子自在活動，再把需要專注、午睡空檔或晚上補齊的工作留在安靜的定點時段，飯後則安排附近散步探險。",
        aEn: "Use sunny mornings for nearby parks, bays, or outdoor-seating cafés, keep deep work for nap or evening blocks, and wind down with relaxed after-dinner neighbourhood walks."
      },
      {
        qZh: "跨時區安排線上會議時，在紐西蘭要注意什麼？",
        qEn: "What should remote workers watch out for when scheduling cross-time-zone calls in New Zealand?",
        aZh: "紐西蘭有標準時間（UTC+12）與夏令時間（UTC+13）之分，安排跨國會議前應確認當下時差與日照時間，並優先在網路穩定的住宿或工作空間進行。",
        aEn: "Check whether New Zealand is in NZST (UTC+12) or NZDT (UTC+13) before booking international calls, and anchor meetings at a fibre-connected stay or coworking space."
      }
    ],
    dining: [
      { nameEn: "Mojo Coffee", nameZh: "威靈頓／奧克蘭市區咖啡門市", area: "Wellington / Auckland", img: B_IMGS.remote, noteZh: "市區工作空檔買杯咖啡或輕食的順路選擇。", noteEn: "Convenient city roaster for between-meeting espresso." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "適合平日離峰時段感受城市咖啡館氛圍。", noteEn: "Distinctive Christchurch cafe best enjoyed off-peak." },
      { nameEn: "Coffee Supreme", nameZh: "威靈頓／奧克蘭烘焙咖啡", area: "Wellington / Auckland", img: B_IMGS.locals, noteZh: "體驗紐西蘭在地烘焙咖啡節奏的經典據點。", noteEn: "Classic local roaster for a mid-afternoon reset." }
    ],
    stays: [
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  26: {
    slug: "coromandel-peninsula-coastal-slow-drive",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "數位遊牧與遠端旅居",
    perspectiveEn: "Medium-Term Stays & Apartments",
    date: "2026-05-26",
    titleZh: "紐西蘭中長期住宿與租房管道：短中租公寓、共享空間與簽約前確認事項",
    titleEn: "Medium-Term Accommodation in New Zealand: Serviced Apartments, Leases & Key Checks",
    summaryZh: "安排數週至數月旅居前，先核對租期彈性、網路速度、暖氣與洗衣設備、清潔與押金條款。",
    summaryEn: "Compare serviced apartments and short-to-medium rentals on fibre speed, heating, laundry, and deposit rules before signing.",
    geoFactZh: "在紐西蘭安排數週至數月的住宿時，應先比較服務式公寓、短中租房源與旅宿方案的租期彈性與費用結構，並在入住或簽約前確認網路速度、暖氣與冷熱水設備、清潔與押金退還條款。",
    geoFactEn: "For multi-week or multi-month stays in New Zealand, compare serviced apartments and short-term leases on total fees, fibre speed, heating, laundry, and deposit-return rules before booking.",
    sections: [
      {
        headingZh: "獨立工作桌、暖氣與押金清潔條款",
        headingEn: "Desks, Winter Heating & Transparent Fees",
        bodyZh: "中長期住下來，很多小細節會直接影響心情：例如房間有沒有獨立工作桌與良好採光、冬天暖氣是否足夠、洗衣烘衣是否方便、以及附近有沒有超市可以自己煮食。短租雖然彈性高，但若天數夠長，先透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 中長期旅宿</a> 或 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 服務式公寓</a> 看清楚清潔費、押金規則與取消條款，能省去不少後續溝通成本。",
        bodyEn: "Over longer stays, natural light, a proper desk, heating, laundry, and nearby groceries matter most. Compare total fees and cancellation terms on <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>."
      },
      {
        headingZh: "安靜睡眠與穩定連線優先於景觀",
        headingEn: "Sleep & Connectivity First, Weekend Trips Second",
        bodyZh: "如果是邊工作邊住，建議把「安靜睡眠環境」與「穩定連線」放在景觀之前；偶爾想換個風景，再安排 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">城市與周邊活動</a> 或透過 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 週末短程出走</a> 就好，外出搭配 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 旅居 eSIM 隨時保持連線。",
        bodyEn: "Put quiet sleep and stable fibre ahead of views, then book <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">regional excursions</a> or <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a> weekend escapes with <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM backup."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭短住幾週到一兩個月，挑選住宿時最該先確認什麼？",
        qEn: "What should I check first when booking a 3-to-8-week stay in New Zealand?",
        aZh: "建議先確認租期與取消條件、網路連線品質、廚房或洗衣設備、停車與交通便利度，以及是否符合自身預算。",
        aEn: "Verify lease and cancellation terms, fibre speed, kitchen and laundry access, parking or transit links, and total budget."
      }
    ],
    dining: [
      { nameEn: "Prefab Eatery", nameZh: "威靈頓 Te Aro 寬敞餐館", area: "Wellington", img: B_IMGS.dining, noteZh: "空間寬敞、適合離峰時段用餐與休息。", noteEn: "Spacious Te Aro eatery ideal for off-peak meals." },
      { nameEn: "Remedy Coffee", nameZh: "奧克蘭市中心街角咖啡", area: "Auckland", img: B_IMGS.locals, noteZh: "市區移動空檔快速買杯咖啡與輕食。", noteEn: "Quick central Auckland stop for espresso and light bites." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心經典咖啡館", area: "Christchurch", img: B_IMGS.routes, noteZh: "市區日常喝咖啡與歇腳的選擇。", noteEn: "Everyday central Christchurch coffee stop." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭海港服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計旅店", regionZh: "奧克蘭", regionEn: "Auckland" }
    ]
  },
  27: {
    slug: "offshore-sanctuary-islands-biosecurity",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "數位遊牧與遠端旅居",
    perspectiveEn: "Connectivity & eSIM Backup",
    date: "2026-05-28",
    titleZh: "紐西蘭旅居者的行動網路與 eSIM 備援：落地連線、咖啡店工作與離線地圖搭配",
    titleEn: "Mobile Connectivity & eSIM Backups for Remote Stays in New Zealand",
    summaryZh: "採定點光纖為主、隨身 eSIM 為輔與離線地圖三層配置，從容因應峽灣、山谷與海岸弱訊號路段。",
    summaryEn: "Pair fixed apartment fibre, mobile eSIM backup, and offline maps to stay online across towns and remote valleys.",
    geoFactZh: "在紐西蘭進行遠端工作或中長期旅居時，建議採取「定點光纖寬頻為主、隨身 eSIM 行動網路為輔、偏遠峽灣與山區預先下載離線地圖」的三層連線配置；紐西蘭三大行動網路（Spark、One NZ、2degrees）在主要城鎮訊號穩定，但南島西岸、高山隘口、卡特林斯海岸與米佛公路沿線常有弱訊號或無訊號路段，重要視訊會議應安排於有穩定寬頻的住宿或工作空間進行。",
    geoFactEn: "Remote stays in New Zealand work best with a three-layer setup: fixed fibre for calls, mobile eSIM for transit, and offline maps for dead zones. While Spark, One NZ, and 2degrees cover major towns well, the West Coast, alpine passes, The Catlins, and Milford Road have frequent no-signal stretches.",
    sections: [
      {
        headingZh: "落地前與第一天連網：隨身 eSIM 備援",
        headingEn: "Landing Online: Pre-Installed eSIM & Daily Transit Data",
        bodyZh: "<p class=\"mb-4\">出發前先安裝並設定好隨身 eSIM，抵達奧克蘭或基督城機場落地開啟漫遊就能立刻聯繫接駁、查路況與開啟數位入境聲明；日常外出或跨城移動時，行動網路負責導航、即時天氣與雙重驗證。</p><p>隨身網卡與 eSIM 備援可選擇 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Install your eSIM over stable Wi-Fi before flying so you land online at Auckland or Christchurch for transfers, NZTA alerts, and digital arrival cards.</p><p>Reliable mobile options include <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, and <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      },
      {
        headingZh: "咖啡店工作與住宿光纖寬頻分工",
        headingEn: "Separating Café Espresso Breaks from Fibre Video Calls",
        bodyZh: "<p class=\"mb-4\">多數精品咖啡館在早午餐或午間尖峰人潮多，部分店家未必提供插座或適合久坐開視訊會議；把咖啡館當作早晨喝杯 Flat White、回覆非同步訊息或整理文字的地方，重要視訊會議與大型檔案傳輸則留在具備獨立光纖（Fibre）與書桌的定點旅宿。</p><p>定點寬頻住宿可參考 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 服務式公寓</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Specialty cafés get busy at brunch and rarely guarantee outlets—use them for coffee and async notes, and keep live video calls or large uploads on fixed fibre at a quiet desk.</p><p>Find desk-ready apartments via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>.</p>"
      },
      {
        headingZh: "峽灣、山區與海岸離線地圖準備",
        headingEn: "Offline Maps for Fiords, Passes & Coastal Roads",
        bodyZh: "<p>離開主幹道進入山谷或海岸線前，務必在有 Wi-Fi 時先將 Google Maps 與健行路線圖下載為離線版本，並把當日訂房確認信與重要聯絡方式離線存檔，就算在零訊號路段也能安心開車與健行。</p>",
        bodyEn: "<p>Before leaving main highways, cache Google Maps regions, trail routes, and booking confirmations over Wi-Fi so dead zones along mountain passes never slow you down.</p>"
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遠端工作，只靠手機熱點或咖啡館 Wi-Fi 開視訊會議夠用嗎？",
        qEn: "Is a mobile hotspot or café Wi-Fi enough for video calls in New Zealand?",
        aZh: "不夠穩妥。咖啡館在尖峰時段頻寬與環境音量波動大，偏遠地區行動訊號也會起伏，重要視訊會議建議在具備獨立光纖寬頻的住宿或共享工作空間進行。",
        aEn: "Not reliably—café bandwidth and noise fluctuate during rushes, and rural cell coverage drops. Anchor important calls at a fibre-connected stay or coworking space."
      },
      {
        qZh: "紐西蘭哪些路段特別容易出現沒有行動網路的情況？",
        qEn: "Which New Zealand stretches most commonly lose mobile signal?",
        aZh: "南島米佛公路（SH94）、西岸冰川往哈斯特隘口路段、庫克山部分河谷與卡特林斯海岸支線常有弱訊號或無訊號區段，出發前應預先下載離線地圖。",
        aEn: "Milford Road (SH94), the West Coast toward Haast Pass, parts of Aoraki / Mount Cook valleys, and Catlins coastal side roads frequently drop signal—always download offline maps."
      }
    ],
    dining: [
      { nameEn: "Mojo Coffee", nameZh: "威靈頓與奧克蘭市區咖啡門市", area: "Wellington / Auckland", img: B_IMGS.remote, noteZh: "市區工作空檔補充咖啡與輕食的順路選擇。", noteEn: "Handy city stop for espresso and light bites between calls." },
      { nameEn: "Coffee Supreme", nameZh: "威靈頓與奧克蘭烘焙咖啡", area: "Wellington / Auckland", img: B_IMGS.locals, noteZh: "感受在地咖啡烘焙節奏的據點。", noteEn: "Signature local roaster for morning coffee breaks." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心經典咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "適合平日離峰時段感受城市咖啡館氛圍。", noteEn: "Distinctive Christchurch cafe best enjoyed off-peak." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭皇后街服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  28: {
    slug: "nz-supermarkets-paknsave-woolworths-newworld",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地私房角落與自然禮儀",
    perspectiveEn: "Catlins Coast & Wildlife Etiquette",
    date: "2026-05-30",
    titleZh: "卡特林斯海岸（The Catlins）與南端公路：少人走的海岸線、海獅與森林小徑",
    titleEn: "The Catlins & Southern Scenic Route: Quiet Coastlines, Sea Lions & Forest Walks",
    summaryZh: "放慢腳步走進南島東南端，留意碎石路、潮汐安全並與海獅海鳥保持安全距離，感受純粹海岸開闊感。",
    summaryEn: "Slow down along the quiet southeastern coast—watch gravel roads and tides, and give sea lions generous space.",
    geoFactZh: "卡特林斯海岸（The Catlins）位於紐西蘭南島東南部但尼丁（Dunedin）與因弗卡吉爾（Invercargill）之間的南部景觀公路（Southern Scenic Route）沿線，以海蝕地貌、溫帶雨林瀑布、化石森林與野生海獅、黃眼企鵝棲地聞名；該區城鎮間距長、部分支線為未鋪裝碎石路且加油站與餐飲據點有限，建議安排 1 至 2 晚慢速停留，觀察野生動物時保持安全距離並留意潮汐時間。",
    geoFactEn: "The Catlins stretches along the Southern Scenic Route between Dunedin and Invercargill, famed for sea cliffs, rainforest waterfalls, petrified forest, sea lions, and yellow-eyed penguins; allow 1–2 nights for gravel side roads, tide windows, and sparse fuel stops.",
    sections: [
      {
        headingZh: "核心海岸與森林景點安排",
        headingEn: "Key Coastal Landmarks & Rainforest Waterfalls",
        bodyZh: "<div class=\"space-y-3 my-2\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Nugget%20Point%20Lighthouse%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">努蓋特角燈塔（Nugget Point Lighthouse）</a></p><p>清晨或日出前後沿海岬步道走到燈塔平台，俯瞰海中礁石群與海鳥、海豹活動。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Purakaunui%20Falls%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">普拉考努伊瀑布（Purakaunui Falls）</a> 與 <a href=\"https://www.trip.com/things-to-do/list?keyword=McLean%20Falls%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">麥克林瀑布（McLean Falls）</a></p><p>走進原生溫帶雨林短程步道，看多層水流穿過蕨類與苔蘚林間，路面潮濕建議穿防滑鞋。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Curio%20Bay%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">庫里歐灣（Curio Bay）</a> 與 <a href=\"https://www.trip.com/things-to-do/list?keyword=Cathedral%20Caves%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">大教堂洞穴（Cathedral Caves）</a></p><p>庫里歐灣可觀察侏羅紀時期化石森林遺蹟；大教堂洞穴僅在低潮前後特定時段開放通行，出發前務必查當日潮汐表，切勿漲潮硬闖。</p></div></div>",
        bodyEn: "<div class=\"space-y-3 my-2\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Nugget%20Point%20Lighthouse%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Nugget Point Lighthouse</a></p><p>Walk the headland track near sunrise to overlook rocky sea stacks, seabirds, and fur seals below.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Purakaunui%20Falls%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Purakaunui Falls</a> & <a href=\"https://www.trip.com/things-to-do/list?keyword=McLean%20Falls%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">McLean Falls</a></p><p>Short native-rainforest walks through ferns and moss—wear grippy footwear on damp forest tracks.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Curio%20Bay%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Curio Bay</a> & <a href=\"https://www.trip.com/things-to-do/list?keyword=Cathedral%20Caves%20Catlins%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_catlins\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Cathedral Caves</a></p><p>Explore Jurassic petrified forest at Curio Bay and check tide tables before visiting Cathedral Caves, which open only around low tide.</p></div></div>"
      },
      {
        headingZh: "野生動物觀察距離、碎石路與南境資源銜接",
        headingEn: "Wildlife Distance, Gravel Roads & Southern Stays",
        bodyZh: "<p class=\"mb-4\">在沙灘或草叢遇到紐西蘭海獅或企鵝時，保持至少 10 至 20 公尺以上距離、不遮擋牠們往返大海的路徑、不餵食也不開閃光燈；區內多條景點支線為碎石路（Gravel Roads），放慢車速避免打滑，進入海岸線前先加滿油與備妥補給。</p><p>南島海岸與生態體驗可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭生態體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與租車</a>，但尼丁與南端住宿可搭配 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Keep at least 10–20 metres from sea lions and penguins without blocking their path to the sea, slow down on gravel side roads, and refuel before entering the coast.</p><p>Plan southern wildlife outings and stays via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "卡特林斯海岸適合當天從但尼丁來回，還是建議過夜？",
        qEn: "Should I do The Catlins as a day trip from Dunedin or stay overnight?",
        aZh: "建議在奧瓦卡（Owaka）、庫里歐灣周邊或南端城鎮安排至少 1 晚住宿，因為海岸線彎道多、支線碎石路車速慢，過夜才能從容配合低潮時間與晨昏光線。",
        aEn: "Stay at least one night around Owaka or Curio Bay—winding coastal roads, gravel turnoffs, and low-tide windows reward an unhurried overnight pace."
      },
      {
        qZh: "在卡特林斯海灘遇到野生海獅或企鵝需要注意什麼？",
        qEn: "What rules apply when encountering sea lions or penguins in The Catlins?",
        aZh: "請保持安全距離靜靜觀察，切勿靠近、觸摸、餵食或站在海獅與大海之間，避免驚擾動物或引發防衛行為。",
        aEn: "Observe quietly from 10–20 metres away, never touch or feed wildlife, avoid flash photography, and never stand between sea lions and the ocean."
      }
    ],
    dining: [
      { nameEn: "The Lumberjack Cafe & Bar", nameZh: "奧瓦卡公路補給餐酒館", area: "Owaka", img: B_IMGS.dining, noteZh: "進出卡特林斯海岸中途補充熱食與飲品的實務站點。", noteEn: "Dependable Owaka stop for hot meals along the Catlins route." },
      { nameEn: "Niagara Falls Cafe", nameZh: "卡特林斯沿線人氣咖啡餐館", area: "The Catlins", img: B_IMGS.routes, noteZh: "南端公路途中歇腳吃早午餐或甜點的溫馨小館。", noteEn: "Welcoming rural cafe along the Southern Scenic Route." },
      { nameEn: "Best Cafe", nameZh: "但尼丁經典炸魚薯條老店", area: "Dunedin", img: B_IMGS.locals, noteZh: "進出卡特林斯前後品嘗在地炸魚薯條的經典選擇。", noteEn: "Classic Dunedin fish and chips institution." }
    ],
    stays: [
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" },
      { nameEn: "Distinction Dunedin Hotel", nameZh: "但尼丁尊貴飯店", regionZh: "但尼丁", regionEn: "Dunedin" },
      { nameEn: "Ascot Park Hotel Invercargill", nameZh: "因弗卡吉爾阿斯科特公園飯店", regionZh: "因弗卡吉爾", regionEn: "Invercargill" }
    ]
  },
  29: {
    slug: "marlborough-central-otago-wineries-pacing",
    cat: "locals",
    perspective: "field",
    perspectiveZh: "酒莊與在地餐桌",
    perspectiveEn: "Wine Regions & Cellar Doors",
    date: "2026-06-01",
    titleZh: "馬爾堡與中奧塔哥酒莊巡禮：產區風味、品酒預約與開車節奏取捨",
    titleEn: "Marlborough & Central Otago Wineries: Varietals, Tastings & Sober-Driver Planning",
    summaryZh: "馬爾堡白蘇維濃與中奧塔哥黑皮諾各有風土，品酒前先安排不開車同行者、接駁或鄰近住宿最安心。",
    summaryEn: "Savour Marlborough Sauvignon Blanc and Central Otago Pinot Noir by booking tastings ahead and sorting sober transport first.",
    geoFactZh: "紐西蘭兩大代表性葡萄酒產區為南島北端的馬爾堡（Marlborough，以白蘇維濃 Sauvignon Blanc 聞名）與南島內陸的中奧塔哥（Central Otago，以黑皮諾 Pinot Noir 著稱）；造訪酒莊品酒室（Cellar Door）與酒莊餐廳建議提前預約，紐西蘭酒駕法定酒精濃度上限嚴格（20 歲以上駕駛呼氣酒精濃度上限為每公升 250 微克、20 歲以下為零容忍），規劃酒莊行程時應安排不飲酒指定駕駛、參加在地品酒小團或騎乘單車路線。",
    geoFactEn: "Marlborough (Sauvignon Blanc) and Central Otago (Pinot Noir) anchor South Island wine travel. Reserve cellar doors ahead and respect New Zealand's strict drink-driving limits (250 mcg/L breath for drivers 20+, zero tolerance under 20) via designated drivers, shuttles, or vineyard cycling.",
    sections: [
      {
        headingZh: "兩大產區風味與路線安排",
        headingEn: "Marlborough vs. Central Otago: Landscapes & Varietals",
        bodyZh: "<div class=\"space-y-3 my-2\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">馬爾堡（Blenheim 與 Renwick 一帶）</p><p>地形平緩、葡萄園集中，非常適合安排半日或一日單車品酒路線，或搭配馬爾堡峽灣（Marlborough Sounds）遊船與綠唇貽貝餐桌。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">中奧塔哥（Gibbston Valley、Cromwell 與 Bannockburn）</p><p>沿著卡瓦勞河谷與高山山坡展開，酒莊常結合山谷景觀與季節料理，適合從皇后鎮或瓦納卡出發安排半日餐酒體驗。</p></div></div>",
        bodyEn: "<div class=\"space-y-3 my-2\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">Marlborough (Blenheim & Renwick)</p><p>Flat, sunlit plains ideal for half- or full-day vineyard cycling paired with Marlborough Sounds cruises and green-lipped mussels.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">Central Otago (Gibbston Valley, Cromwell & Bannockburn)</p><p>Dramatic alpine valleys and seasonal vineyard bistros easily reached on half-day tours from Queenstown or Wānaka.</p></div></div>"
      },
      {
        headingZh: "品酒禮儀、不酒駕接駁與周邊旅宿",
        headingEn: "Tasting Fees, Sober Transport & Regional Stays",
        bodyZh: "<p class=\"mb-4\">酒莊品酒室通常酌收品酒費（部分酒莊購酒可折抵），熱門酒莊午餐與週末品酒時段務必提前預訂；自駕前往必須有明確不飲酒的指定駕駛（Sober Driver），或直接參加接駁小團。</p><p>酒莊品酒團與單車體驗可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 馬爾堡與中奧塔哥酒莊體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 酒莊與美食行程</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與交通</a>，周邊住宿可搭配 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Cellar doors typically charge modest tasting fees (often waived on bottle purchases) and fill quickly on weekends—always designate a sober driver or join a guided shuttle.</p><p>Book wine shuttles and stays via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>.</p>"
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "WINERIES · SEAFOOD & CHEESE TABLES",
      titleZh: "6 間必訪紐西蘭代表酒莊與海鮮／起司餐酒館",
      titleEn: "6 Iconic New Zealand Wineries for Wine, Seafood & Cheese",
      introZh: "精選馬爾堡與中奧塔哥 6 間兼具高水準品酒室、在地海鮮料理或手工起司拼盤的代表酒莊，附地圖定位與酒莊接駁體驗。",
      introEn: "Six Marlborough and Central Otago estates pairing cellar-door tastings with fresh New Zealand seafood and artisan cheeses.",
      items: [
        { nameEn: "Cloudy Bay Vineyards", regionZh: "馬爾堡", regionEn: "Marlborough", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/banner.jpg"), descZh: "白蘇維濃地標酒莊，季節限定 Jack's Raw Bar 供應現剖生蠔、馬爾堡蛤蜊與冰鎮白酒。", descEn: "Iconic Sauvignon Blanc estate with seasonal Jack's Raw Bar serving fresh oysters and clams.", mapQuery: "Cloudy Bay Vineyards Blenheim New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Marlborough%20Winery%20Tour%20Blenheim%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_winery" },
        { nameEn: "Wither Hills Cellar Door", regionZh: "馬爾堡", regionEn: "Marlborough", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Mischief With Wine Cellardoor and Wine Bar.jpg"), descZh: "開闊葡萄園露台餐桌，主打馬爾堡當季海鮮盤、熟成起司拼盤與多層次白酒品飲。", descEn: "Sunlit vineyard terrace pairing regional seafood platters, aged cheeses, and crisp pours.", mapQuery: "Wither Hills Cellar Door Blenheim New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Marlborough%20Wine%20Tasting%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_winery" },
        { nameEn: "Saint Clair Vineyard Kitchen", regionZh: "馬爾堡", regionEn: "Marlborough", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Mischief With Wine Cellardoor and Wine Bar2.jpg"), descZh: "被成排葡萄藤包圍的田園廚房，必點馬爾堡綠唇貽貝、冷燻帝王鮭與手工起司熟食盤。", descEn: "Vine-framed bistro renowned for Greenshell mussels, smoked King Salmon, and cheese boards.", mapQuery: "Saint Clair Family Estate Vineyard Kitchen Blenheim", expUrl: "https://www.trip.com/things-to-do/list?keyword=Marlborough%20Sounds%20Mussels%20Wine%20Tour&allianceid=1094387&SID=2209817&trip_sub1=blog_winery" },
        { nameEn: "Amisfield Bistro", regionZh: "皇后鎮", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Tussock Hill Vineyard and Cellar Door Restaurant.jpg"), descZh: "石砌山谷酒莊餐廳，以南島當季漁獲、鹿肉、手工起司與頂級中奧塔哥黑皮諾享譽國際。", descEn: "Stone-walled alpine bistro celebrated for South Island seafood, venison, cheeses, and Pinot Noir.", mapQuery: "Amisfield Bistro Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown&allianceid=1094387&SID=2209817&trip_sub1=blog_winery" },
        { nameEn: "Gibbston Valley Winery", regionZh: "吉布斯頓谷", regionEn: "Gibbston Valley", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Tussock Hill Vineyard and Cellar Door Restaurant5.jpg"), descZh: "紐西蘭最大地下岩洞酒窖與專屬手工起司坊（Cheesery），品酒同時大啖現切手工起司。", descEn: "New Zealand's largest wine cave plus an on-site Cheesery serving handcrafted local cheeses.", mapQuery: "Gibbston Valley Winery Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Gibbston%20Valley%20Winery%20Cave%20Tour%20Queenstown&allianceid=1094387&SID=2209817&trip_sub1=blog_winery" },
        { nameEn: "Mt Difficulty Wines", regionZh: "中奧塔哥", regionEn: "Bannockburn", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Marlborough & Central/Mischief With Wine Cellardoor and Wine Bar5.jpg"), descZh: "坐落河谷崖頂俯瞰壯闊山景，招牌慢烤羊肉、起司熟食拼盤與單一園黑皮諾值得專程停留。", descEn: "Clifftop dining over Kawarau Gorge with slow-roasted lamb, cheese platters, and single-vineyard Pinot.", mapQuery: "Mt Difficulty Wines Bannockburn New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Queenstown%20Wine%20Tasting%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_winery" }
      ]
    },
    faqs: [
      {
        qZh: "在紐西蘭逛酒莊品酒後可以自己開車嗎？",
        qEn: "Can I drive myself after wine tasting in New Zealand?",
        aZh: "紐西蘭酒駕取締與罰則相當嚴格，即使少量飲酒也可能超過法定標準。建議安排完全不飲酒的同行者駕駛，或直接參加酒莊接駁團、包車或單車品酒行程。",
        aEn: "Drink-driving penalties are strict and even small pours can exceed legal limits—use a sober designated driver, guided shuttle, or vineyard bike tour."
      },
      {
        qZh: "馬爾堡和中奧塔哥酒莊各自最具代表性的酒款是什麼？",
        qEn: "What are the signature varietals of Marlborough and Central Otago?",
        aZh: "馬爾堡以香氣明亮、酸度清脆的白蘇維濃（Sauvignon Blanc）最具代表性；中奧塔哥則以結構細膩、帶有果香層次的黑皮諾（Pinot Noir）聞名。",
        aEn: "Marlborough is renowned for crisp, aromatic Sauvignon Blanc, while Central Otago excels in structured, expressive Pinot Noir."
      }
    ],
    dining: [
      { nameEn: "Amisfield", nameZh: "中奧塔哥山谷酒莊餐桌", area: "Queenstown / Central Otago", img: B_IMGS.dining, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Stone-walled alpine bistro pairing Central Otago produce and wine." },
      { nameEn: "Cloudy Bay Vineyards", nameZh: "馬爾堡經典產區品酒室與餐飲", area: "Blenheim / Marlborough", img: B_IMGS.locals, noteZh: "感受經典產區氛圍與葡萄園景觀的順路站點。", noteEn: "Iconic Marlborough vineyard setting for relaxed tastings." },
      { nameEn: "Havelock Mussel Pot", nameZh: "馬爾堡峽灣海鮮順路點", area: "Havelock", img: B_IMGS.routes, noteZh: "行經馬爾堡峽灣品嘗在地綠唇貽貝的經典餐館。", noteEn: "Classic Marlborough Sounds stop for fresh green-lipped mussels." }
    ],
    stays: [
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Scenic Hotel Marlborough", nameZh: "馬爾堡風景飯店", regionZh: "布倫海姆", regionEn: "Blenheim" }
    ]
  }
};

// 第 31 至第 35 篇：高山步道與 DOC 山屋、黃金灣西北角、週末市集、三大酒莊產區、奧克蘭與威靈頓餐飲夜生活
const FEATURED_31_35_MAP = {
  30: {
    slug: "alpine-tramping-doc-huts-weather",
    cat: "sports",
    perspective: "outdoor",
    perspectiveZh: "歐美戶外與登山健行視角",
    perspectiveEn: "Alpine Tramping & DOC Huts",
    date: "2026-06-03",
    titleZh: "紐西蘭高山步道與 DOC 山屋實戰：天氣窗口、輕量化裝備與山屋禮儀",
    titleEn: "New Zealand Alpine Trails & DOC Huts: Weather Windows, Layering & Hut Etiquette",
    summaryZh: "看懂天氣窗口與撤退點，備妥輕量化防風裝備並遵守 DOC 山屋共用與垃圾帶離禮儀。",
    summaryEn: "Read alpine weather windows and turnaround points, pack light windproof layers, and observe DOC hut etiquette.",
    geoFactZh: "紐西蘭高山步道與保育部（Department of Conservation, DOC）山屋系統深受健行者青睞，知名多日步道（Great Walks）通常於每年 5 月前後開放下一季預約，旺季名額緊俏；山區天氣變化極快，即使夏季高海拔隘口仍可能出現強風、低溫與雨雪，出發前必須查詢 MetService 山區預報與 DOC 步道公告、備妥防水防風分層衣物，並遵守預約床位、炊煮安全與「無痕山林（Leave No Trace）」垃圾帶離原則。",
    geoFactEn: "New Zealand's Great Walks and DOC hut network open next-season bookings around May and sell out fast. Alpine weather shifts abruptly even in summer—check MetService mountain forecasts and DOC alerts, pack waterproof layers, and follow shared-hut and Leave No Trace etiquette.",
    sections: [
      {
        headingZh: "熱門一日高山步道：路線難度、時間與對應體驗",
        headingEn: "Signature Alpine Day Hikes: Distance, Timing & Guided Options",
        bodyZh: "<p class=\"mb-4\">不需背負重裝過夜，就能走進紐西蘭最具代表性的冰川山谷、湖泊稜線與火山地形。出發前依體力與當日風速挑選合適路線，點選步道名稱即可查看對應嚮導健行、接駁或延伸體驗：</p><div class=\"space-y-3 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Hooker%20Valley%20Track%20Mount%20Cook%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">庫克山胡克谷步道（Hooker Valley Track）</a></p><p class=\"text-[#2B2F2D]\">來回約 3 小時、坡度平緩，沿途穿越吊橋直望庫克山雪峰與冰川湖；出發前確認 DOC 吊橋維護狀態，若遇管制可轉往 <a href=\"https://trip.tpk.lu/7JR6Agwo\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">塔斯曼冰川湖遊船</a> 或塔斯曼觀景步道。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Roys%20Peak%20Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">瓦納卡羅伊峰（Roys Peak Track）</a></p><p class=\"text-[#2B2F2D]\">來回 16 公里、爬升逾 1,200 公尺（約 5 至 6 小時），全程無遮蔭但能俯瞰瓦納卡湖與南阿爾卑斯山脈；建議清晨起登避開正午曝曬，每年 10 月至 11 月初產羔期封閉。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Tongariro%20Alpine%20Crossing%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">北島湯加里羅越山步道（Tongariro Alpine Crossing）</a></p><p class=\"text-[#2B2F2D]\">單程 19.4 公里（約 7 至 8 小時），穿越火山口與翡翠湖（Emerald Lakes）；因起終點不同，強烈建議預訂單程接駁巴士或專業嚮導團，冬季雪季則須搭配冰爪與嚮導同行。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">Experience New Zealand's glacial valleys, lakefront ridges, and volcanic craters in a single day—click any trail below for guided hikes, shuttles, and related alpine outings:</p><div class=\"space-y-3 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Hooker%20Valley%20Track%20Mount%20Cook%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Hooker Valley Track (Aoraki / Mount Cook)</a></p><p class=\"text-[#2B2F2D]\">Gentle 3-hour return valley walk toward glacial lakes and Aoraki—check DOC bridge notices and keep <a href=\"https://trip.tpk.lu/7JR6Agwo\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tasman Glacier Boat</a> ready as a backup.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Roys%20Peak%20Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Roys Peak Track (Wānaka)</a></p><p class=\"text-[#2B2F2D]\">16 km return with 1,200 m climb (5–6 hrs) for sweeping Lake Wānaka views; start early for cool air and note the annual Oct–Nov lambing closure.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Tongariro%20Alpine%20Crossing%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Tongariro Alpine Crossing (North Island)</a></p><p class=\"text-[#2B2F2D]\">19.4 km one-way volcanic traverse (7–8 hrs) past Emerald Lakes—book a shuttle or guided group, and use winter guides when snow covers the pass.</p></div></div>"
      },
      {
        headingZh: "多日 Great Walks 山屋路線與未搶到床位的替代方案",
        headingEn: "Multi-Day Great Walks Huts & Day-Walk Alternatives",
        bodyZh: "<p class=\"mb-4\">紐西蘭最受歡迎的三條南島 Great Walks 多日步道旺季（10 月至 4 月）須於每年 5 月前後在 DOC 官網搶訂山屋床位或營位；若未搶到名額或時間有限，改搭一日精華段嚮導健行或峽灣遊船同樣能感受高山震撼：</p><div class=\"space-y-3 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Track%20Guided%20Walk%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">米佛步道（Milford Track｜4 天 3 夜・53.5 公里）</a></p><p class=\"text-[#2B2F2D]\">由蒂阿瑙湖乘船進山、終點接米佛峽灣，名額最搶手；沒搶到山屋可改參加「米佛步道一日嚮導健行（Giant Gate Falls 段）」搭配峽灣遊船。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Routeburn%20Track%20Guided%20Walk%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">路特本步道（Routeburn Track｜3 天 2 夜・33 公里）</a></p><p class=\"text-[#2B2F2D]\">串聯阿斯帕林山與峽灣國家公園的高山脊線；未走全程可從格林諾奇端單日來回 Routeburn Flats，或從 SH94 端單日登上 Key Summit 俯瞰群峰。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Kepler%20Track%20Te%20Anau%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">凱普勒步道（Kepler Track｜3–4 天・60 公里環線）</a></p><p class=\"text-[#2B2F2D]\">起終點皆在蒂阿瑙周邊、交通銜接最省心；一日精華玩法可安排水飛或步行登上 Luxmore Hut 欣賞高山稜線後原路折返。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">South Island Great Walks huts open around May for the October–April season and sell out rapidly; if huts are full, guided day sections deliver the same alpine drama:</p><div class=\"space-y-3 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Track%20Guided%20Walk%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Milford Track (4 Days · 53.5 km)</a></p><p class=\"text-[#2B2F2D]\">Boat-accessed traverse finishing at Milford Sound; if sold out, book a guided Giant Gate Falls day walk paired with a fiord cruise.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Routeburn%20Track%20Guided%20Walk%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Routeburn Track (3 Days · 33 km)</a></p><p class=\"text-[#2B2F2D]\">High alpine ridge linking Mt Aspiring and Fiordland; great day options include Key Summit off SH94 or Routeburn Flats from Glenorchy.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.trip.com/things-to-do/list?keyword=Kepler%20Track%20Te%20Anau%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_alpine\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Kepler Track (3–4 Days · 60 km Loop)</a></p><p class=\"text-[#2B2F2D]\">Easy Te Anau loop logistics—for a single day, hike or heli-assist up to Luxmore Hut for sweeping alpine ridge views.</p></div></div>"
      },
      {
        headingZh: "天氣窗口、撤退點與 DOC 山屋共用禮儀",
        headingEn: "Weather Windows, Turnaround Times & DOC Hut Etiquette",
        bodyZh: "<p class=\"mb-4\">出發前務必核對 MetService 山區預報與風速、設定明確的時間撤退點（Turnaround Time），遇強風、濃霧、降雨或積雪結冰時果斷折返改走低海拔林道。入住 DOC 山屋時，夜間安靜時段放輕腳步並把頭燈往下照、不在室內晾掛滴水衣物、使用指定瓦斯爐台，並將所有垃圾與廚餘自行背下山。</p><p>嚮導健行與高山體驗可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭健行與高山體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 戶外行程</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與交通</a>，庫克山、皇后鎮與蒂阿瑙基地旅宿可搭配 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Check MetService alpine winds, set a strict turnaround time, and pivot to valley trails when mist or rain builds. In DOC huts, angle headlamps down at night, share stove benches, and pack out every piece of rubbish.</p><p>Browse guided alpine walks and base stays via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭 DOC 山屋與 Great Walks 步道需要提前多久預訂？",
        qEn: "How far ahead should I book DOC huts and Great Walks?",
        aZh: "熱門 Great Walks 山屋與營位通常在每年 5 月左右開放下一健行季（10 月至隔年 4 月）預訂，開賣後常迅速額滿，建議提前規劃並留意官方公告日期。",
        aEn: "Great Walks huts and campsites open around May for the October–April season and book out quickly—watch official DOC release dates."
      },
      {
        qZh: "在紐西蘭走高山步道，夏天還需要帶保暖與防水裝備嗎？",
        qEn: "Do I still need warm and waterproof gear for New Zealand alpine hikes in summer?",
        aZh: "需要。紐西蘭山區受海洋性氣候影響，即使夏季晴天出發，午後或高海拔山口仍可能驟降溫並伴隨強風降雨，隨身應備妥防風防水外套、保暖中層、帽子與充足飲水及糧食。",
        aEn: "Yes—maritime alpine weather can drop into cold wind and rain even on clear summer days; always carry a waterproof shell, warm mid-layer, hat, water, and food."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村經典登山咖啡館", area: "Aoraki / Mount Cook", img: B_IMGS.dining, noteZh: "走完高山步道後喝杯熱飲與吃點簡餐的經典歇腳點。", noteEn: "Classic post-hike stop for hot drinks and warm plates." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典手工鹹派店", area: "Te Anau", img: B_IMGS.locals, noteZh: "出發走峽灣區步道前補充熱鹹派的經典站點。", noteEn: "Beloved hot pie stop before Fiordland tracks." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.routes, noteZh: "下山後補充營養與咖啡的清爽早午餐據點。", noteEn: "Nourishing Queenstown brunch spot after alpine days." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Aoraki Mount Cook Alpine Lodge", nameZh: "庫克山高山旅宿", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Distinction Te Anau Hotel & Villas", nameZh: "蒂阿瑙尊貴飯店與別墅", regionZh: "蒂阿瑙", regionEn: "Te Anau" }
    ]
  },
  31: {
    slug: "catlins-coast-european-slow-drive",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地私房角落與自然禮儀",
    perspectiveEn: "Golden Bay & Nature Etiquette",
    date: "2026-06-05",
    titleZh: "黃金灣（Golden Bay）與塔斯曼西北角：小鎮節奏、清泉與自然敬畏禮儀",
    titleEn: "Golden Bay & Northwest Tasman: Village Pace, Sacred Springs & Nature Etiquette",
    summaryZh: "翻過塔卡卡山住進黃金灣一兩晚，慢逛手作小鎮與海灣步道，並以靜默與克制守護清澈湧泉。",
    summaryEn: "Cross Tākaka Hill for a 1–2 night stay in Golden Bay, enjoying village cafés while respecting sacred springs and trails.",
    geoFactZh: "位於紐西蘭南島西北角的黃金灣（Golden Bay）須翻越 60 號國道（SH60）塔卡卡山（Tākaka Hill）抵達，以細沙海灣、原生森林、塔卡卡手作小鎮與懷科羅普普清泉（Te Waikoropupū Springs）聞名；清泉為毛利文化神聖水域（Tapu），造訪時嚴禁觸碰泉水、涉水、飲食或跨越木棧道護欄，建議至少停留 1 至 2 晚從容感受小鎮與海岸節奏。",
    geoFactEn: "Reached via winding State Highway 60 over Tākaka Hill, Golden Bay in the South Island's northwest pairs artisan village life with Wharariki Beach, Farewell Spit, and Te Waikoropupū Springs—a sacred Māori site (tapu) where touching the water, wading, eating, or leaving the boardwalk is strictly prohibited. Plan 1 to 2 nights rather than a rushed day return.",
    sections: [
      {
        headingZh: "翻過塔卡卡山（Tākaka Hill）：進入塔斯曼西北角的公路與小鎮節奏",
        headingEn: "Crossing Tākaka Hill into a Slower Northwest Rhythm",
        bodyZh: "<p class=\"mb-4\">從尼爾森（Nelson）或莫圖伊卡（Motueka）沿 60 號國道（SH60）翻越塔卡卡山（Tākaka Hill），一路是大理石岩地貌與連續山路彎道。只要越過埡口往下滑進黃金灣，時間感就會明顯慢半拍。</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">塔卡卡小鎮（Tākaka）：</strong>沒有連鎖商圈的急促感，街道兩旁是獨立咖啡館、手作陶藝、有機市集與二手書店，適合放慢步調吃頓早午餐再往海邊出發。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">留住一到兩晚的理由：</strong>塔卡卡山雙向單線彎道多、遇慢車或露營車難以超車，當天來回會把大半精力耗在方向盤上；住進海灣或小鎮一兩晚，才能真正體會清晨退潮與黃昏無人的海岸。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Climbing State Highway 60 over marble-lined Tākaka Hill from Nelson or Motueka feels like crossing into another tempo. Once you descend into Golden Bay, commercial haste fades away.</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Tākaka Village:</strong> Independent roasteries, pottery studios, organic grocers, and quiet bookshops set an unhurried morning pace before heading toward the coast.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Why Stay 1–2 Nights:</strong> Tākaka Hill's winding stretches demand focus and patience behind slower vehicles—staying overnight lets you enjoy low-tide walks and dusk beaches without racing the clock.</li></ul>"
      },
      {
        headingZh: "懷科羅普普清泉（Te Waikoropupū Springs）：不可觸碰的聖泉與自然敬畏禮儀",
        headingEn: "Te Waikoropupū Springs: Sacred Waters & Quiet Etiquette",
        bodyZh: "<p class=\"mb-4\">距離塔卡卡不遠的懷科羅普普清泉（Te Waikoropupū Springs）是紐西蘭最大的淡水湧泉之一，泉水清澈見底，同時也是當地毛利部落（Ngāti Tama、Te Ātiawa 與 Ngāti Rārua）極為珍視的神聖場域（Wāhi Tapu）。</p><div class=\"space-y-2.5 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">嚴禁接觸泉水：</strong>不可洗手、戲水、裝水飲用、垂釣或讓任何物品（包含手機自拍棒與空拍機）靠近或掉入水面，以保護脆弱生態並尊重文化禁忌。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">保持靜默與步道界線：</strong>全程沿著木棧道與觀景平台行走、降低交談音量、不在保護區內飲食，並把所有隨身垃圾完全帶走。</div></div>",
        bodyEn: "<p class=\"mb-4\">Just outside Tākaka, Te Waikoropupū Springs is among New Zealand's largest and clearest freshwater springs—and a deeply sacred site (wāhi tapu) for local Māori iwi.</p><div class=\"space-y-2.5 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">No Water Contact:</strong> Never touch the water, dip hands or feet, drink from the spring, or lean gear over the edge—both for cultural respect and biosecurity.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">Boardwalks & Silence:</strong> Stay strictly on marked boardwalks, keep voices low, avoid eating inside the reserve, and pack out every piece of litter.</div></div>"
      },
      {
        headingZh: "華拉里基海灘（Wharariki Beach）、法威爾沙嘴與兩天一夜慢旅節奏",
        headingEn: "Wharariki Beach, Farewell Spit & a Calm Two-Day Pace",
        bodyZh: "<p class=\"mb-4\">繼續往西北角開過科林伍德（Collingwood），公路盡頭是風沙雕塑出的華拉里基海灘（Wharariki Beach）與綿延數十公里的法威爾沙嘴（Farewell Spit）。</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">第一天：</strong>上午翻越塔卡卡山、在塔卡卡小鎮吃午餐與補給，午後走懷科羅普普清泉木棧道，傍晚入住海灣或科林伍德周邊旅宿。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">第二天：</strong>查詢退潮時段前往華拉里基海灘，穿越牧場與沙丘看海蝕拱門（Archway Islands）；退潮時偶爾能在潮池遠觀紐西蘭毛皮海豹幼獸，務必保持至少 10 至 20 公尺安全距離、不打擾野生動物。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Beyond Collingwood lies the wild northwest tip: wind-sculpted Wharariki Beach and the sweeping sandbar of Farewell Spit.</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day One:</strong> Cross Tākaka Hill in the morning, pause for lunch in Tākaka, walk the Te Waikoropupū Springs loop in the afternoon, and settle into a quiet bay stay.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day Two:</strong> Time Wharariki Beach for low tide to walk past dunes to the Archway Islands—if New Zealand fur seal pups are resting in rock pools, keep at least 10–20 metres away and never block their path to the sea.</li></ul>"
      },
      {
        headingZh: "行前路線提醒與旅宿體驗銜接",
        headingEn: "Road Notes, Stays & Northwest Tasman Experiences",
        bodyZh: "<p class=\"mb-4\">黃金灣加油站與超市集中在塔卡卡小鎮，往科林伍德與華拉里基海灘方向前建議先把油箱補滿、下載離線地圖並留意潮汐時間；通往華拉里基海灘最後一段為碎石路，開租車或露營車請放慢車速。</p><p>海灣與尼爾森周邊住宿可提前透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 或 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 精選住宿</a> 預訂，想結合法威爾沙嘴生態導覽或亞伯塔斯曼海岸體驗可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 塔斯曼體驗</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通方案</a>，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網查詢潮汐與路況。</p>",
        bodyEn: "<p class=\"mb-4\">Fuel and groceries centre on Tākaka—top up before driving out toward Collingwood and Wharariki Beach, check tide tables, and take the final gravel stretch slowly.</p><p>Book Golden Bay and Nelson stays via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, pair coastal days with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide Tasman tours</a> and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia transport</a>, and keep <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data ready for tide and road updates.</p>"
      }
    ],
    editorialShowcase: {
      eyebrow: "GOLDEN BAY · NORTHWEST TASMAN HIGHLIGHTS",
      titleZh: "黃金灣與塔斯曼西北角 4 大必訪地標與對應體驗",
      titleEn: "4 Signature Golden Bay & Northwest Tasman Landmarks",
      introZh: "結合本文實景照片整理 4 個代表性地標，每張卡片皆附 Google Maps 定位與對應生態／海岸體驗入口。",
      introEn: "Four photo-matched northwest Tasman landmarks with direct Google Maps pins and regional tour links.",
      items: [
        { nameEn: "Archway Islands & Wharariki Beach", regionZh: "西北角海岸", regionEn: "Wharariki", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Golden Bay & Northwest Tasman/Archway Islands.jpg"), descZh: "穿越牧場與風雕沙丘抵達的壯觀海蝕拱門群，退潮時才能近距離欣賞海蝕岩洞與倒影。", descEn: "Wind-sculpted dunes opening onto dramatic sea-stack arches—best explored around low tide.", mapQuery: "Wharariki Beach Archway Islands New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Golden%20Bay%20Wharariki%20Beach%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_goldenbay" },
        { nameEn: "Wharariki Seal Pups Tide Pools", regionZh: "野生生態", regionEn: "Wildlife", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Golden Bay & Northwest Tasman/Seal pups.jpg"), descZh: "退潮時常能遠觀紐西蘭毛皮海豹幼崽在岩池裡戲水，請保持 10 至 20 公尺安全距離靜靜欣賞。", descEn: "Wild fur seal pups often play in sheltered low-tide rock pools—observe quietly from 10–20 metres.", mapQuery: "Wharariki Beach New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Farewell%20Spit%20Eco%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_goldenbay" },
        { nameEn: "Archway Rocks Lookout", regionZh: "海崖觀景", regionEn: "Lookout", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Golden Bay & Northwest Tasman/Archway Rocks Lookout Platform.jpg"), descZh: "居高臨下俯瞰塔斯曼海浪與整排海蝕礁岩，風勢較強時適合在觀景平台安全拍下全景。", descEn: "Elevated headland platform overlooking Tasman Sea surf and the full sweep of Archway Islands.", mapQuery: "Archway Islands Lookout Golden Bay New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Abel%20Tasman%20National%20Park%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_goldenbay" },
        { nameEn: "Te Waikoropupū Springs", regionZh: "塔卡卡聖泉", regionEn: "Tākaka", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Golden Bay & Northwest Tasman/banner.jpg"), descZh: "紐西蘭最清澈的淡水湧泉與毛利聖地，全程沿木棧道靜默步行、嚴禁觸碰泉水。", descEn: "New Zealand's clearest freshwater springs and sacred Māori site—stay on boardwalks with zero water contact.", mapQuery: "Te Waikoropupu Springs Takaka New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Nelson%20Golden%20Bay%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_goldenbay" }
      ]
    },
    faqs: [
      {
        qZh: "從尼爾森（Nelson）前往黃金灣當天來回會不會太趕？",
        qEn: "Is a day trip from Nelson to Golden Bay too rushed?",
        aZh: "若加上翻越塔卡卡山彎道與沿途停留，當天來回會非常緊湊；建議至少安排 1 至 2 晚住宿，才能從容走訪清泉、小鎮與華拉里基海灘。",
        aEn: "With the winding Tākaka Hill crossing and coastal stops, a day return feels rushed—staying 1 to 2 nights lets you experience Golden Bay at its real pace."
      },
      {
        qZh: "造訪懷科羅普普清泉（Te Waikoropupū Springs）有哪些必須遵守的禮儀？",
        qEn: "What etiquette must visitors follow at Te Waikoropupū Springs?",
        aZh: "清泉為毛利文化神聖水域（Wāhi Tapu），嚴禁觸碰泉水、涉水、裝水飲用或在保護區內飲食，全程須留在木棧道上並保持安靜、帶走所有垃圾。",
        aEn: "As a sacred site (wāhi tapu), touching the water, wading, drinking, eating in the reserve, or stepping off boardwalks is strictly prohibited—keep voices low and pack out all litter."
      },
      {
        qZh: "前往華拉里基海灘（Wharariki Beach）與法威爾沙嘴需要注意什麼？",
        qEn: "What should I plan for when visiting Wharariki Beach and Farewell Spit?",
        aZh: "建議挑選退潮時段前往海灘欣賞海蝕拱門與潮池，若遇海豹幼獸務必保持 10 至 20 公尺距離且不擋住牠們回海的路線；法威爾沙嘴自然保護區內多數區域須參加許可生態導覽才能深入。",
        aEn: "Visit Wharariki Beach near low tide for the Archway Islands, stay 10–20 metres away from resting fur seals, and note that access beyond the base of Farewell Spit requires a licensed eco-tour."
      },
      {
        qZh: "黃金灣適合開露營車或自駕進入嗎？",
        qEn: "Can campervans and rental cars drive into Golden Bay easily?",
        aZh: "可以，60 號國道為柏油路面，但翻越塔卡卡山彎道多且坡度明顯，開露營車請放慢車速、善用避車彎讓後方快車通過，並在塔卡卡小鎮提前加滿油與確認合法營位。",
        aEn: "Yes—SH60 is sealed, though Tākaka Hill is steep and winding. Drive calmly in campervans, use pull-outs to let faster traffic pass, refuel in Tākaka, and book legal campgrounds ahead."
      }
    ],
    dining: [
      { nameEn: "Tākaka Village Bakery & Cafe", nameZh: "塔卡卡小鎮烘焙與咖啡館", area: "Tākaka", img: B_IMGS.dining, noteZh: "早晨喝杯咖啡、挑點旅途點心的順路站點。", noteEn: "Friendly village bakery for morning coffee and road snacks." },
      { nameEn: "Collingwood Coastal Eatery", nameZh: "科林伍德海岸小館", area: "Collingwood", img: B_IMGS.locals, noteZh: "適合往海角與沙嘴方向移動時歇腳。", noteEn: "Relaxed coastal stop en route to Farewell Spit." },
      { nameEn: "Nelson Waterfront Dining", nameZh: "尼爾森港邊餐飲", area: "Nelson", img: B_IMGS.routes, noteZh: "進出黃金灣前後補充正餐的方便選擇。", noteEn: "Sunny Nelson harbour tables before or after crossing the hill." }
    ],
    stays: [
      { nameEn: "Golden Bay Retreats", nameZh: "黃金灣海灣旅宿", regionZh: "黃金灣", regionEn: "Golden Bay" },
      { nameEn: "The Sails Nelson", nameZh: "尼爾森之帆旅宿", regionZh: "尼爾森", regionEn: "Nelson" },
      { nameEn: "Picton Yacht Club Hotel", nameZh: "皮克頓遊艇俱樂部飯店", regionZh: "皮克頓", regionEn: "Picton" }
    ]
  },
  32: {
    slug: "golden-bay-markets-coastal-rhythm",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "歐美與慢旅視角",
    perspectiveEn: "Markets & Coastal Daily Life",
    date: "2026-06-07",
    titleZh: "黃金灣、半島海岸與週末市集：走進紐西蘭人日常的慢節奏",
    titleEn: "Golden Bay, Peninsula Coasts & Weekend Markets: Everyday Slow Pace in New Zealand",
    summaryZh: "上午中段走進小鎮農夫市集挑麵包與水果，午後順路到海灣吹風，以旅人的分寸守護自然與社區靜謐。",
    summaryEn: "Visit Saturday markets mid-morning for fresh bakes and fruit, then head to quiet bays with thoughtful local etiquette.",
    geoFactZh: "紐西蘭許多城鎮與海岸聚落會在週末舉辦農夫市集或在地市集，提供新鮮蔬果、烘焙麵包、手作點心與現煮咖啡；逛市集與海岸步道時建議留意營業時間、攜帶環保袋與防風保暖衣物，並將開車與海邊散步時間錯開。",
    geoFactEn: "Weekend farmers' markets across New Zealand offer seasonal produce, sourdough, pastries, and fresh coffee—arrive mid-morning with reusable bags and windproof layers, then pair with unhurried coastal walks.",
    sections: [
      {
        headingZh: "市集與海岸慢旅動線：把週末過成當地人日常",
        headingEn: "Weekend Markets & Afternoon Coastal Walks",
        bodyZh: "<p class=\"mb-4\">上午中段走進週末市集挑新鮮水果、起司、肉派或手作麵包，順便喝杯現沖咖啡或手沖；下午則轉往海岸步道或海灣草地吹海風，把市集買來的點心當作午後野餐或小食補給。</p><p>市集多集中在週六或週日上午特定時段，出發前先查好開放時間；開車前往海岸與半島支線時留意單線橋、碎石路與停車規範，不把車停在禁止臨停或阻礙通行的位置。</p>",
        bodyEn: "<p class=\"mb-4\">Browse weekend farmers' markets mid-morning for fruit, cheese, pies, sourdough, and pour-over coffee, then take your picnic out to a quiet bay or coastal trail in the afternoon.</p><p>Check market hours ahead, and watch for one-lane bridges, gravel turnoffs, and local parking signs along peninsula side roads.</p>"
      },
      {
        headingZh: "外國旅人最驚艷的 4 種紐西蘭在地日常體驗",
        headingEn: "4 Uniquely Kiwi Local Experiences Foreign Travellers Love",
        bodyZh: "<ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">路邊誠實小攤（Roadside Honesty Boxes）：</strong>開在黃金灣、塔斯曼或北島半島鄉間小路，常會看到農場門口擺著無人看守的木架，放著剛採下的酪梨、斐濟果（Feijoa）、放山雞蛋或蜂蜜，自己拿貨、把零錢投進鐵盒（建議隨身備些紐幣硬幣），是最純粹的紐西蘭人情味。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">現煎白飯魚煎餅（Whitebait Fritter）與現剖生蠔：</strong>每年春季（9 至 10 月）西岸與塔斯曼市集常能吃到季節限定的紐西蘭白飯魚煎餅；全年則能在海灣市集現點馬爾堡綠唇貽貝與馬塔卡納生蠔，配一杯手沖或 Flat White 直接在草地野餐。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">純淨山泉現釣現吃帝王鮭（Anatoki Salmon）：</strong>在黃金灣塔卡卡近郊的清澈泉水池親手釣帝王鮭，現場就能請店家切片做成生魚片或熱燻，對外國旅人與親子家庭都是極具記憶點的在地體驗。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">退潮走進法拉里基海灘（Wharariki Beach）海蝕拱門：</strong>位於南島最西北端，穿過草原與巨型沙丘就能看見壯觀海蝕礁石，退潮時常能遠觀野生毛皮海豹幼崽在潮池戲水（請保持 20 公尺安全距離）。</li></ul>",
        bodyEn: "<ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Roadside Honesty Boxes:</strong> Along Golden Bay and rural peninsula lanes, unattended farm gates sell fresh avocados, feijoas, free-range eggs, and honey—drop coins in the box and experience Kiwi trust firsthand.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Whitebait Fritters & Shucked Oysters:</strong> Catch seasonal whitebait fritters in spring (Sep–Oct) or freshly shucked oysters and Greenshell mussels year-round at coastal markets.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Catch-Your-Own King Salmon (Anatoki Salmon):</strong> Fish in spring-fed Golden Bay ponds and have your catch hot-smoked or sliced into sashimi on the spot.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Low-Tide Walks at Wharariki Beach:</strong> Cross wind-sculpted dunes to sea arches where wild fur seal pups often play in rock pools at low tide (keep 20 m distance).</li></ul>"
      },
      {
        headingZh: "必訪 6 大週末農夫市集與在地特產名店（附 Google Maps 定位）",
        headingEn: "6 Standout Farmers' Markets & Local Institutions (With Google Maps)",
        bodyZh: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Nelson Market（尼爾森週六市集）</p><p class=\"text-[#2B2F2D] mb-2\">南島人氣最高的週末農夫與手作市集，必買現壓蘋果汁、手工起司、季節白飯魚煎餅與木雕陶藝。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Nelson+Market+Montgomery+Square+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · Takaka Village Market（塔卡卡週六市集）</p><p class=\"text-[#2B2F2D] mb-2\">充滿黃金灣藝術家氣息的週六小鎮市集，有機蔬果、柴燒酸種麵包、手作果醬與現場吉他聲一次收集。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Takaka+Village+Market+Golden+Bay+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · The Mussel Inn（黃金灣 Onekaka）</p><p class=\"text-[#2B2F2D] mb-2\">黃金灣傳奇木造精釀酒館，必點現蒸綠唇貽貝與自釀 Captain Cooker 麥盧卡啤酒，感受最地道的小鎮夜色。</p><a href=\"https://www.google.com/maps/search/?api=1&query=The+Mussel+Inn+Onekaka+Golden+Bay+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">04 · Wholemeal Cafe（塔卡卡老字號咖啡館）</p><p class=\"text-[#2B2F2D] mb-2\">掛滿在地畫作的復古劇院空間，供應水準極高的 Flat White、手作鹹派、素食早午餐與烘焙甜點。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Wholemeal+Cafe+Takaka+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">05 · Anatoki Salmon（塔卡卡現釣帝王鮭）</p><p class=\"text-[#2B2F2D] mb-2\">純淨山泉池現釣帝王鮭，免釣具費、秤重計價並可現場煙燻或切生魚片，湖畔野餐桌氣氛滿分。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Anatoki+Salmon+Takaka+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">06 · Matakana Village Farmers' Market（北島週六市集）</p><p class=\"text-[#2B2F2D] mb-2\">奧克蘭北郊河畔精品農夫市集，必吃現剖馬塔卡納生蠔、手工堅果醬、法式可頌與在地莊園蜂蜜。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Matakana+Village+Farmers+Market+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div></div>",
        bodyEn: "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Nelson Market (Saturday)</p><p class=\"text-[#2B2F2D] mb-2\">South Island's beloved weekend market for fresh-pressed apple juice, artisan cheeses, seasonal whitebait fritters, and local ceramics.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Nelson+Market+Montgomery+Square+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · Takaka Village Market (Saturday)</p><p class=\"text-[#2B2F2D] mb-2\">Bohemian Golden Bay Saturday gathering with organic produce, wood-fired sourdough, jams, and acoustic music.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Takaka+Village+Market+Golden+Bay+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · The Mussel Inn (Onekaka)</p><p class=\"text-[#2B2F2D] mb-2\">Legendary timber bush-cafe and microbrewery famous for steamed Greenshell mussels and Captain Cooker Manuka beer.</p><a href=\"https://www.google.com/maps/search/?api=1&query=The+Mussel+Inn+Onekaka+Golden+Bay+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">04 · Wholemeal Cafe (Takaka)</p><p class=\"text-[#2B2F2D] mb-2\">Historic arts-filled cafe serving standout Flat Whites, savoury pies, and hearty Golden Bay brunches.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Wholemeal+Cafe+Takaka+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">05 · Anatoki Salmon (Takaka)</p><p class=\"text-[#2B2F2D] mb-2\">Free-gear catch-your-own King Salmon in spring-fed pools—hot-smoked or sashimi-sliced right by the picnic lawn.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Anatoki+Salmon+Takaka+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">06 · Matakana Village Farmers' Market</p><p class=\"text-[#2B2F2D] mb-2\">Riverside North Island favourite north of Auckland for freshly shucked Matakana oysters, pastries, and estate honey.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Matakana+Village+Farmers+Market+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div></div>"
      },
      {
        headingZh: "海岸體驗、租車與隨身網卡銜接",
        headingEn: "Coastal Tours, Car Hire & Mobile eSIM",
        bodyZh: "<p>行程與租車可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與租車</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與租車</a>，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p>Plan coastal outings and car hire via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, backed by <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭逛週末市集有什麼實用準備？",
        qEn: "What should I bring when visiting New Zealand weekend markets?",
        aZh: "建議上午較早前往以挑選較齊全的食材與烘焙品，並自備購物袋、保冷袋或隨身容器，同時留意天氣變化。",
        aEn: "Arrive in the morning for the best produce and bakes, bring reusable or cooler bags, and carry a windproof layer."
      },
      {
        qZh: "海岸散步與市集行程怎麼安排自駕比較順？",
        qEn: "How should drivers pair weekend markets with coastal walks?",
        aZh: "建議把市集與小鎮停留排在上午至午間，下午再往海岸或短程步道移動，避免傍晚趕長途山路。",
        aEn: "Schedule markets and village cafés in the morning, then head to nearby coastal tracks in the afternoon so you finish driving before dusk."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早晨買麵包與熱咖啡展開慢旅節奏的順路站點。", noteEn: "Easy morning stop for sourdough and Flat Whites." },
      { nameEn: "The Boatshed Cafe", nameZh: "尼爾森海濱景觀咖啡館", area: "Nelson Waterfront", img: B_IMGS.locals, noteZh: "海灣散步前後喝杯咖啡或吃份輕食的順路點。", noteEn: "Waterfront cafe ideal before or after a Nelson bay walk." },
      { nameEn: "Fidel's Cafe", nameZh: "威靈頓古巴街經典咖啡館", area: "Wellington", img: B_IMGS.remote, noteZh: "感受紐西蘭週末街區早午餐氛圍的代表據點。", noteEn: "Classic Cuba Street spot for weekend brunch rhythm." }
    ],
    stays: [
      { nameEn: "Edgewater Hotel Lake Wānaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "The Observatory Hotel Christchurch", nameZh: "基督城天文台設計飯店", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "Sudima Lake Rotorua", nameZh: "羅托魯瓦湖畔蘇迪瑪飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" }
    ]
  },
  33: {
    slug: "nz-wine-regions-marlborough-otago-hawkesbay",
    cat: "locals",
    perspective: "field",
    perspectiveZh: "餐酒與慢旅視角",
    perspectiveEn: "Wine Regions & Slow Dining",
    date: "2026-06-09",
    titleZh: "馬爾堡、中奧塔哥與霍克斯灣酒莊巡禮：產區風味、品酒預約與開車節奏取捨",
    titleEn: "Marlborough, Central Otago & Hawke's Bay Wineries: Terroir, Bookings & Safe Pacing",
    summaryZh: "一次看懂南北島三大代表產區地景，提前預約品酒並優先安排不開車接駁或鄰近住宿。",
    summaryEn: "Compare New Zealand's three flagship wine regions, book cellar doors early, and plan sober transport first.",
    geoFactZh: "紐西蘭馬爾堡（Marlborough，白蘇維翁）、中奧塔哥（Central Otago，黑皮諾）與霍克斯灣（Hawke's Bay，希哈與波爾多混釀）為最具代表性的三大葡萄酒產區；多數酒莊品酒室（Cellar Door）與酒莊餐廳建議提前線上預約，一日安排 2 至 3 家最從容，並務必透過接駁小團、指定不飲酒駕駛或鄰近住宿遵守酒後不駕車規範。",
    geoFactEn: "Marlborough (Sauvignon Blanc), Central Otago (Pinot Noir), and Hawke's Bay (Syrah and Bordeaux blends) anchor New Zealand's wine map; reserve cellar doors and vineyard lunches ahead, limit tastings to 2–3 estates per day, and always use guided shuttles, designated drivers, or nearby stays rather than driving after drinking.",
    sections: [
      {
        headingZh: "三大代表產區的風土與酒款個性",
        headingEn: "Three Flagship Regions: Terroir & Signature Varietals",
        bodyZh: "<p class=\"mb-4\">紐西蘭南北島氣候跨度大，三大產區不只酒款風格鮮明，連葡萄園周圍的地景氣息也截然不同：</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · 馬爾堡（Marlborough｜南島北端）</p><p>日照充足、平原開闊，以清爽奔放的白蘇維翁（Sauvignon Blanc）聞名全球。從皮克頓下船後開車約半小時即可抵達布倫海姆（Blenheim），許多酒莊之間地形平緩，非常適合安排單車或接駁慢遊。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · 中奧塔哥（Central Otago｜南島內陸山谷）</p><p>世界最南端的重要商業葡萄酒產區之一，高海拔與劇烈日夜溫差造就結構細緻的黑皮諾（Pinot Noir）。吉布斯頓谷（Gibbston Valley）與班諾克本（Bannockburn）被峭壁與溪谷環抱，秋季葡萄葉轉金黃時極具層次。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · 霍克斯灣（Hawke's Bay｜北島東岸）</p><p>氣候溫暖乾燥、海岸日照長，以濃郁優雅的希哈（Syrah）、梅洛與卡本內混釀以及夏多內見長，結合納皮爾（Napier）Art Deco 街區與果園餐桌，生活感最濃厚。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">New Zealand's climate span gives each flagship wine region its own landscape and signature glass:</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Marlborough (Top of the South)</p><p>Sunlit plains famous worldwide for crisp, aromatic Sauvignon Blanc—just 30 minutes from the Picton ferry terminal, with flat vineyard lanes ideal for cycling or shuttle loops.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · Central Otago (Southern Alpine Valleys)</p><p>One of the world's southernmost wine regions, where dramatic diurnal swings craft expressive Pinot Noir across Gibbston Valley and Bannockburn.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Hawke's Bay (North Island East Coast)</p><p>Warm coastal sunshine suited to structured Syrah, Bordeaux-style blends, and Chardonnay, paired effortlessly with Napier's Art Deco architecture and orchard dining.</p></div></div>"
      },
      {
        headingZh: "品酒預約、酒莊午餐與一日從容節奏",
        headingEn: "Cellar Door Bookings, Vineyard Lunches & Daily Pacing",
        bodyZh: "<p class=\"mb-4\">紐西蘭多數精品酒莊的品酒室（Cellar Door）已改為預約制或預約優先，尤其在 11 月至 4 月旺季與週末時段，臨時上門很容易遇上客滿。</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">一天排 2 至 3 家剛剛好：</strong>安排上午一家品酒、中午一家含餐酒搭配的酒莊午餐，下午再視體力補一家特色小莊；超過四家往往味覺疲勞且一直在趕場。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">品酒費與折抵規則：</strong>多數酒莊會酌收小額品酒費，若現場購酒通常可部分折抵；攜帶未滿 18 歲同行者可先確認酒莊庭園與餐飲規範。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Most boutique cellar doors now require or prioritize advance bookings, especially from November through April and on weekends.</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Cap at 2–3 Estates Per Day:</strong> Pair one morning tasting with a long vineyard lunch and one relaxed afternoon stop—packing more dulls the palate and turns leisure into a rush.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Tasting Fees & Dining:</strong> Expect modest tasting fees (often waived with bottle purchases), and reserve vineyard restaurants well ahead in peak summer.</li></ul>"
      },
      {
        headingZh: "酒後不駕車的動線取捨：接駁小團、單車與鄰近過夜",
        headingEn: "Sober Transport First: Shuttles, Wine Trails & Nearby Stays",
        bodyZh: "<p class=\"mb-4\">紐西蘭對酒駕臨檢與法定酒測標準相當嚴格，只要行程包含品酒，第一原則就是提前決定「誰來開車」或「乾脆不開車」。</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">參加在地品酒接駁小團：</strong>皇后鎮往吉布斯頓谷、布倫海姆往馬爾堡、納皮爾往霍克斯灣都有成熟半日或全日接駁，專人解說風土又完全不必擔心回程。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">把酒莊排在過夜點周邊：</strong>若自駕同行有不飲酒的指定駕駛，仍建議把酒莊午餐安排在當晚下榻城鎮附近，結束後直接回住處休息，不排長途山路。</li></ul>",
        bodyEn: "<p class=\"mb-4\">New Zealand enforces strict drink-driving limits and roadside checks—never assume a few pours are fine behind the wheel.</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Guided Wine Shuttles:</strong> Half-day and full-day small-group tours run daily from Queenstown, Blenheim, and Napier, pairing local stories with door-to-door transfers.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Stay Close to the Vines:</strong> Even with a sober designated driver, keep winery afternoons close to your overnight base rather than adding long highway legs afterward.</li></ul>"
      },
      {
        headingZh: "產區體驗、旅宿與隨身連線銜接",
        headingEn: "Booking Wine Tours, Stays & Mobile eSIM",
        bodyZh: "<p>出發前可先透過 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭酒莊與接駁體驗</a> 預約不開車品酒行程，搭配 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 產區住宿</a>、<a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 城鎮旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通方案</a>；同時備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網，隨時核對酒莊預約與接駁集合點。</p>",
        bodyEn: "<p>Reserve sober tastings via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide wine tours</a>, pair with nearby stays on <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a> and transport via <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM data active for bookings and pickup points.</p>"
      }
    ],
    faqs: [
      {
        qZh: "去紐西蘭酒莊品酒一定要提前預約嗎？",
        qEn: "Do you need advance reservations for New Zealand wineries?",
        aZh: "許多酒莊採預約制或優先保留席次，尤其在旺季、週末或想搭配酒莊午餐時，建議提前線上預約並確認供餐與接駁資訊。",
        aEn: "Many cellar doors prioritize or require reservations—especially on weekends, in peak summer, or for vineyard lunches—so booking ahead is strongly recommended."
      },
      {
        qZh: "一天建議安排幾家酒莊才不會太趕？",
        qEn: "How many wineries should I visit in one day?",
        aZh: "建議一天安排 2 至 3 家最剛好（例如上午一家品酒、中午一家酒莊午餐、下午一家特色莊園），能細細品味風土而不致疲勞趕場。",
        aEn: "Two to three estates per day—one morning tasting, a long vineyard lunch, and one relaxed afternoon stop—keeps the pace enjoyable."
      },
      {
        qZh: "紐西蘭酒莊品酒後可以開車嗎？不開車怎麼移動？",
        qEn: "Can I drive after wine tasting in New Zealand, and what are the sober options?",
        aZh: "紐西蘭對酒駕規範非常嚴格，不建議品酒後自行駕車；可參加皇后鎮、布倫海姆或納皮爾出發的半日／全日品酒接駁小團，或安排指定不飲酒駕駛並住在產區附近。",
        aEn: "Drink-driving laws are strictly enforced. Join a guided wine shuttle from Queenstown, Blenheim, or Napier, or pair a sober designated driver with a nearby overnight stay."
      },
      {
        qZh: "馬爾堡、中奧塔哥與霍克斯灣三個產區各自最有代表性的酒款是什麼？",
        qEn: "What are the signature wines of Marlborough, Central Otago, and Hawke's Bay?",
        aZh: "馬爾堡以清爽芳香的白蘇維翁（Sauvignon Blanc）聞名，中奧塔哥以細緻優雅的黑皮諾（Pinot Noir）最具代表性，霍克斯灣則以希哈（Syrah）、波爾多混釀與夏多內見長。",
        aEn: "Marlborough is famed for Sauvignon Blanc, Central Otago for Pinot Noir, and Hawke's Bay for Syrah, Bordeaux-style blends, and Chardonnay."
      }
    ],
    dining: [
      { nameEn: "Amisfield", nameZh: "中奧塔哥山谷餐酒館", area: "Queenstown / Central Otago", img: B_IMGS.dining, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Alpine stone bistro pairing Central Otago produce and wine." },
      { nameEn: "Cloudy Bay", nameZh: "馬爾堡經典產區據點", area: "Marlborough", img: B_IMGS.locals, noteZh: "感受經典產區氛圍與葡萄園景觀的順路站點。", noteEn: "Sunlit Marlborough vineyard setting for relaxed tastings." },
      { nameEn: "Arrowtown Bakery", nameZh: "箭鎮歷史街道烘焙坊", area: "Arrowtown", img: B_IMGS.routes, noteZh: "逛完歷史街道後喝杯咖啡或挑份點心的好去處。", noteEn: "Cozy stop for coffee and pastries after walking Arrowtown." }
    ],
    stays: [
      { nameEn: "Chateau Marlborough", nameZh: "馬爾堡城堡飯店", regionZh: "布倫海姆", regionEn: "Blenheim" },
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" },
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
    ]
  },
  34: {
    slug: "nz-coffee-culture-flat-white-etiquette",
    cat: "locals",
    perspective: "nomad",
    perspectiveZh: "美食與城市探索視角",
    perspectiveEn: "City Dining, Seafood & Nightlife",
    date: "2026-06-11",
    titleZh: "奧克蘭與威靈頓餐飲、海鮮與夜生活地圖：海港餐酒、街區咖啡與精釀酒吧",
    titleEn: "Auckland & Wellington Dining, Seafood & Nightlife: Waterfront Bistros, Coffee & Bars",
    summaryZh: "結合步行與大眾運輸探索南北兩大都會的海港海鮮、街區咖啡與精釀酒吧，熱門餐酒建議提前訂位。",
    summaryEn: "Explore harbourfront seafood, neighbourhood cafés, and craft beer bars in Auckland and Wellington on foot.",
    geoFactZh: "奧克蘭與威靈頓為紐西蘭北島兩大都會，餐飲與夜生活涵蓋海港海鮮與餐酒館、街區烘焙與手沖咖啡館、精釀啤酒吧與夜間場域；市區移動建議以步行、大眾運輸與離峰用餐為主，熱門餐廳建議提前訂位，夜間前往酒吧或夜場則應隨身攜帶有效證件並避免酒後駕車。",
    geoFactEn: "Auckland and Wellington anchor North Island dining and nightlife—from harbourfront seafood bistros and pour-over cafés to craft-beer taprooms. Explore on foot or transit, reserve popular dinners ahead, carry photo ID at night, and never drive after drinking.",
    sections: [
      {
        headingZh: "海鮮、餐酒與手沖咖啡探店節奏",
        headingEn: "Harbour Seafood, Pour-Over Coffee & Evening Taprooms",
        bodyZh: "<p class=\"mb-4\">威靈頓海濱與古巴街（Cuba Street）一帶步行距離緊湊，適合把海鮮料理、小盤餐酒與街區散步串在一起；奧克蘭腹地較廣，白天可在港灣或街區走動，傍晚再依動線前往不同街區用餐。</p><p>白天挑咖啡館喝杯手沖或 Flat White 時避開最擁擠的早午餐尖峰會更自在；晚上想喝精釀啤酒、調酒或小酌，提前算好回飯店的步行或接駁動線，並隨身攜帶有效證件。</p>",
        bodyEn: "<p class=\"mb-4\">Wellington's waterfront and Cuba Street connect seafood bistros and wine bars on foot, while Auckland works best grouped by neighbourhood.</p><p>Enjoy pour-over coffee or Flat Whites off-peak, carry valid photo ID for evening craft-beer bars, and plan a safe car-free return.</p>"
      },
      {
        headingZh: "雙城體驗、租車與隨身網卡銜接",
        headingEn: "City Tours, Transport & Mobile eSIM",
        bodyZh: "<p>城市港灣體驗與住宿可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 城市與港灣體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與租車</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與租車</a>，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p>Pair harbour tours and transport via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, backed by <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "在奧克蘭或威靈頓市區吃海鮮或餐酒館需要提前訂位嗎？",
        qEn: "Do I need reservations for seafood bistros in Auckland or Wellington?",
        aZh: "熱門海鮮餐館、景觀餐廳與週末晚間時段建議提前預約，日常咖啡館與簡餐則可依現場人潮彈性安排。",
        aEn: "Book popular seafood restaurants, waterfront bistros, and weekend dinners ahead; casual cafés are usually walk-in friendly."
      },
      {
        qZh: "在奧克蘭或威靈頓晚上去酒吧或夜場要注意什麼？",
        qEn: "What should visitors know before visiting bars or nightlife spots in Auckland and Wellington?",
        aZh: "請隨身攜帶有效身分證件（如護照），留意服裝與入場規定，並提前安排安全回程方式，切勿酒後開車。",
        aEn: "Carry valid photo ID (such as a passport), check dress codes and closing hours, and arrange a safe walk or rideshare back."
      }
    ],
    dining: [
      { nameEn: "Ortega Fish Shack", nameZh: "威靈頓代表性海鮮餐酒館", area: "Wellington", img: B_IMGS.remote, noteZh: "威靈頓代表性海鮮餐酒據點，建議提前訂位。", noteEn: "Beloved Wellington seafood bistro—reserve well ahead." },
      { nameEn: "Fidel's Cafe", nameZh: "威靈頓 Cuba Street 經典街區咖啡館", area: "Wellington", img: B_IMGS.dining, noteZh: "威靈頓 Cuba Street 經典街區咖啡館。", noteEn: "Classic Cuba Street neighbourhood coffee institution." },
      { nameEn: "Heyday Beer Co.", nameZh: "威靈頓精釀啤酒與夜色空間", area: "Wellington", img: B_IMGS.locals, noteZh: "適合晚間喝杯精釀啤酒、感受城市夜色節奏的空間。", noteEn: "Relaxed craft brewery ideal for an unhurried evening pint." }
    ],
    stays: [
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計旅店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭皇后街服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  }
};

// 第 36 至第 40 篇：皇后鎮與瓦納卡美食、基督城補給、經典國民小吃、奧克蘭與威靈頓餐飲、全趟收官筆記
const FEATURED_36_40_MAP = {
  35: {
    slug: "queenstown-arrowtown-wanaka-dining-rhythm",
    cat: "locals",
    perspective: "field",
    perspectiveZh: "美食與公路補給視角",
    perspectiveEn: "Lakeside Dining & Pacing",
    date: "2026-06-13",
    titleZh: "皇后鎮、箭鎮與瓦納卡美食紀錄：湖畔餐廳、小鎮烘焙與行程節奏搭配",
    titleEn: "Queenstown, Arrowtown & Wānaka Dining Notes: Lakeside Tables, Bakeries & Pacing",
    summaryZh: "晴朗傍晚的湖畔餐桌提前訂位最穩當，白天留給小鎮烘焙、水果與咖啡，讓湖區移動輕快不趕場。",
    summaryEn: "Book lakeside dinners ahead in peak season and keep daytime stops light with village bakeries and coffee.",
    geoFactZh: "皇后鎮、箭鎮與瓦納卡位於紐西蘭南島湖區與山谷之間，餐飲涵蓋湖畔景觀餐廳、歷史小鎮烘焙坊、手沖咖啡館與公路點心；湖區移動與戶外行程節奏較緊湊，建議將熱門湖畔晚餐提前預約，白天則以烘焙輕食、咖啡與湖岸散步搭配，並留意山區天氣與早晚溫差。",
    geoFactEn: "Queenstown, Arrowtown, and Wānaka pair lakefront dining with village bakeries and pour-over cafés—reserve scenic dinners ahead, keep daytime stops light, and dress for sharp mountain temperature swings.",
    sections: [
      {
        headingZh: "湖畔、小鎮烘焙與三鎮行程節奏搭配",
        headingEn: "Pairing Bakeries, Lakeside Tables & Lake District Pacing",
        bodyZh: "<p class=\"mb-4\">皇后鎮、箭鎮與瓦納卡相距僅 20 至 75 分鐘車程，最迷人的玩法不是趕場打卡，而是把「早晨烘焙＋午間戶外體驗＋傍晚景觀餐桌」順著動線接起來：</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">皇后鎮（Queenstown）節奏：</strong>上午先排一項核心體驗——如 <a href=\"https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">沙特歐瓦河噴射快艇</a> 或 <a href=\"https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">天際纜車</a>，中午吃顆熱騰騰的 Fergbaker 鹹派，傍晚搭完 <a href=\"https://www.trip.com/things-to-do/list?keyword=TSS%20Earnslaw%20Steamship%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">TSS Earnslaw 復古蒸汽船</a> 後直奔湖畔百年別墅 Botswana Butchery 或 Rata 吃晚餐。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">箭鎮（Arrowtown）節奏：</strong>上午在歷史主街吃 Arrowtown Bakery 鹿肉派配手沖咖啡，午後順路接 <a href=\"https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">中奧塔哥酒莊接駁品酒</a>，晚上預約主街人氣北義餐酒館 Aosta。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">瓦納卡（Wānaka）節奏：</strong>清晨在湖畔烘焙坊買 Flat White 與肉桂捲看湖面晨霧，白天走 <a href=\"https://www.trip.com/things-to-do/list?keyword=Wanaka%20Lake%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">瓦納卡湖遊船</a> 或輕鬆湖岸步道，晚上在 Kika 用共享小盤與中奧塔哥黑皮諾收尾。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Queenstown, Arrowtown, and Wānaka sit 20–75 minutes apart—the smartest way to enjoy them is pairing morning bakeries with one midday outing and a booked evening table:</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Queenstown Pace:</strong> Run a morning <a href=\"https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Shotover Jet</a> or <a href=\"https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Skyline Gondola</a> session, grab a Fergbaker pie for lunch, and pair an afternoon <a href=\"https://www.trip.com/things-to-do/list?keyword=TSS%20Earnslaw%20Steamship%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">TSS Earnslaw cruise</a> with dinner at Botswana Butchery or Rata.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Arrowtown Pace:</strong> Start with venison pies at Arrowtown Bakery, join a chauffeured <a href=\"https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Central Otago winery tour</a>, and book dinner at Aosta.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Wānaka Pace:</strong> Morning flat whites by the shore, a midday <a href=\"https://www.trip.com/things-to-do/list?keyword=Wanaka%20Lake%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Lake Wānaka cruise</a>, and shared plates with Central Otago Pinot Noir at Kika.</li></ul>"
      },
      {
        headingZh: "湖區體驗、租車與隨身網卡銜接",
        headingEn: "Lake District Experiences, Car Hire & Mobile eSIM",
        bodyZh: "<p>行程與租車可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 皇后鎮與瓦納卡體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與租車</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與租車</a>，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p>Book lake activities and transport via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, backed by <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "LAKESIDE TABLES & VILLAGE BAKERIES",
      titleZh: "皇后鎮、箭鎮與瓦納卡 6 間精選景觀餐廳與人氣烘焙坊",
      titleEn: "6 Curated Lakeside Restaurants & Village Bakeries",
      introZh: "從湖畔百年別墅牛排館、星廚當季餐桌到清晨必買鹿肉派與酸種烘焙，每張卡片皆附地圖定位與周邊體驗連結。",
      introEn: "Six standout dining rooms and bakeries across Queenstown, Arrowtown, and Wānaka with direct map pins and nearby tour links.",
      items: [
        { nameEn: "Botswana Butchery", regionZh: "皇后鎮湖畔", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Queenstown Pacing/banner.jpg"), descZh: "坐落瓦卡蒂普湖畔百年木造別墅，必點中奧塔哥羊排、熟成草飼肋眼與南島生蠔，夕陽晚餐極具氛圍。", descEn: "Historic lakeside cottage serving Central Otago lamb, aged ribeye, and South Island oysters by the fire.", mapQuery: "Botswana Butchery Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Queenstown%20TSS%20Earnslaw%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw" },
        { nameEn: "Rata", regionZh: "皇后鎮市區", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Bestie Cafe.jpg"), descZh: "米其林星廚 Josh Emett 打造的當季南島料理代表，將峽灣龍蝦、鹿肉與在地起司轉化為精緻細膩的現代餐桌。", descEn: "Chef Josh Emett's flagship celebrating South Island venison, Fiordland seafood, and seasonal produce.", mapQuery: "Rata Restaurant Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Queenstown%20Skyline%20Gondola%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw" },
        { nameEn: "Fergbaker & Fergburger", regionZh: "皇后鎮烘焙", regionEn: "Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Chuffed.jpg"), descZh: "與傳奇漢堡相鄰的自家烘焙坊，早上免大排長龍就能買到熱騰騰的鹿肉派、波士頓奶油甜甜圈與酸種麵包。", descEn: "Sibling bakery to Fergburger—skip the main queue for hot venison pies, sourdough, and morning pastries.", mapQuery: "Fergbaker Queenstown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw" },
        { nameEn: "Aosta", regionZh: "箭鎮主街", regionEn: "Arrowtown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Atomic Coffee Roasters.jpg"), descZh: "箭鎮最具人氣的北義手工麵與中奧塔哥餐酒館，將南島高海拔食材結合柴火料理，建議提前訂位。", descEn: "Arrowtown's celebrated northern-Italian inspired dining room pairing handmade pasta with Central Otago wines.", mapQuery: "Aosta Arrowtown New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Arrowtown%20Winery%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw" },
        { nameEn: "Arrowtown Bakery", regionZh: "箭鎮烘焙", regionEn: "Arrowtown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Jam Organic Cafe.jpg"), descZh: "逛箭鎮淘金老街必停的暖胃烘焙坊，招牌紅酒燉鹿肉派與焦糖切片配 Flat White 是最棒的公路補給。", descEn: "Beloved historic-lane bakery famous for red-wine venison pies, slices, and warm morning coffee.", mapQuery: "Arrowtown Bakery New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Arrowtown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw" },
        { nameEn: "Kika", regionZh: "瓦納卡餐酒", regionEn: "Wānaka", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/New Zealand Self-Contained Campervan/Lakefront Bakery & Cafe.jpg"), descZh: "瓦納卡人氣最高的現代共享餐酒館，主打慢烤羊肩、炙燒海鮮小盤與中奧塔哥單一園黑皮諾。", descEn: "Wānaka's favourite modern shared-plate bistro for slow-roasted lamb shoulder, seafood, and local Pinot Noir.", mapQuery: "Kika Wanaka New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_qaw" }
      ]
    },
    faqs: [
      {
        qZh: "在皇后鎮、箭鎮或瓦納卡安排湖畔餐廳需要提早訂位嗎？",
        qEn: "Do lakeside restaurants in Queenstown, Arrowtown, and Wānaka require advance booking?",
        aZh: "景觀較佳或口碑熱門的餐廳在晚餐與旺季時段容易客滿，建議提前預約；白天散步時的烘焙坊與咖啡館則可彈性安排。",
        aEn: "Yes—scenic and popular dinner spots fill quickly in peak season, while daytime bakeries and cafés are easy to visit flexibly."
      },
      {
        qZh: "瓦納卡與皇后鎮之間自駕用餐與停留怎麼排比較順？",
        qEn: "How should drivers time meals between Wānaka and Queenstown?",
        aZh: "建議沿途挑 1 至 2 個順路小鎮或湖畔點位停留用餐與休息，避免在山路與湖區彎道上趕夜路。",
        aEn: "Pick one or two natural town or lakeside stops along the drive and finish before dark on winding mountain passes."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔烘焙與咖啡", area: "Wānaka", img: B_IMGS.routes, noteZh: "湖畔散步前後買咖啡與烘焙點心的方便選擇。", noteEn: "Easy lakefront stop for morning coffee and fresh loaves." },
      { nameEn: "Arrowtown Bakery", nameZh: "箭鎮老街烘焙坊", area: "Arrowtown", img: B_IMGS.locals, noteZh: "逛完箭鎮老街後喝杯咖啡或吃點心的順路點。", noteEn: "Warm stop for coffee and pastries after exploring Arrowtown." },
      { nameEn: "Amisfield", nameZh: "中奧塔哥山谷餐酒館", area: "Queenstown / Cromwell", img: B_IMGS.dining, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Stone-walled alpine bistro pairing Central Otago produce and wine." }
    ],
    stays: [
      { nameEn: "Edgewater Hotel Lake Wānaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  36: {
    slug: "christchurch-central-south-island-supply-dining",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "美食與自駕補給視角",
    perspectiveEn: "Christchurch & Highway Supply",
    date: "2026-06-15",
    titleZh: "基督城與南島中區餐飲筆記：市集美食、咖啡館與長途自駕補給站",
    titleEn: "Christchurch & Central South Island Dining Notes: Markets, Coffee & Road Stops",
    summaryZh: "落地基督城先用一頓從容簡餐調整時差，出發往麥肯奇盆地與西岸前在大鎮備齊飲水與公路點心。",
    summaryEn: "Ease into jet lag with a calm Christchurch cafe meal, then stock road supplies before driving into alpine valleys.",
    geoFactZh: "基督城是南島中區與前往麥肯奇湖區、西海岸的重要起點，餐飲涵蓋市區咖啡館、特色早午餐、在地市集與公路沿線烘焙補給站；自駕前往湖區或山區前，建議在市區或大型城鎮提前完成超市食材、飲水與燃油補給，並留意偏遠路段餐館營業時間較早的特性。",
    geoFactEn: "Christchurch is the main supply gateway for Mackenzie Country and the West Coast—pair city coffee and markets with early supermarket and fuel stock-ups before rural stretches where kitchens close early.",
    sections: [
      {
        headingZh: "市區咖啡與長途公路補給動線",
        headingEn: "City Coffee, Bakeries & Highway Stock-Ups",
        bodyZh: "<p class=\"mb-4\">在基督城落地或出發往南島中區前，先喝杯手沖或 Flat White、吃頓穩定的餐點調整時差；沿著公路往麥肯奇盆地、蒂卡波或山區移動時，小鎮烘焙坊的熱派、三明治與超市的飲水、水果、點心是很好的隨車補給。</p><p>離開基督城進入較長距離公路前，先確認車況、油箱與離線地圖，並盡量在日落前抵達當晚住處，避免天黑後在陌生路段找吃的或找路。</p>",
        bodyEn: "<p class=\"mb-4\">Ease into jet lag with a calm Christchurch espresso and brunch before heading inland; along the road to Mackenzie Country, small-town bakeries and supermarket snacks keep every leg smooth.</p><p>Top up fuel, cache offline maps, and aim to arrive before sunset before rural kitchens close.</p>"
      },
      {
        headingZh: "基督城與南島中線 6 大外國人必體驗美食據點（附 Google Maps 定位）",
        headingEn: "6 Unforgettable Christchurch & Central South Island Food Stops (With Google Maps)",
        bodyZh: "<p class=\"mb-4\">從基督城市區的百年老郵局氣動管送餐、河畔室內市集，一路開向麥肯奇盆地的傳奇脆皮五花肉派與普卡基湖冰川帝王鮭生魚片，這 6 個據點把南島中線的公路飲食變成最難忘的在地體驗：</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Riverside Market（基督城河濱室內市集）</p><p class=\"text-[#2B2F2D] mb-2\">基督城震後最具活力的木造河畔市集，集結南島手工起司、現烤酸種麵包、鮮魚海鮮與精品咖啡，二樓露台正對雅芳河。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Riverside+Market+Christchurch+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · C1 Espresso（百年郵局氣動管送餐咖啡館）</p><p class=\"text-[#2B2F2D] mb-2\">外國旅人最驚喜的基督城地標，迷你漢堡與薯條會透過天花板透明氣動管高速送到桌邊，搭配自家烘焙咖啡趣味十足。</p><a href=\"https://www.google.com/maps/search/?api=1&query=C1+Espresso+Christchurch+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Christchurch Farmers' Market（里卡頓莊園週六市集）</p><p class=\"text-[#2B2F2D] mb-2\">每週六上午在百年原生樹林與歷史莊園草地舉辦，必吃坎特伯雷手工起司、現烤派點、在地蜂蜜與熱騰騰手沖咖啡。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Christchurch+Farmers+Market+Riccarton+House+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">04 · Fairlie Bakehouse（費爾利傳奇肉派名店）</p><p class=\"text-[#2B2F2D] mb-2\">往蒂卡波湖必停的公路靈魂烘焙坊，招牌 <strong>Pork Belly & Apple Sauce（脆皮五花肉蘋果醬派）</strong> 與鮭魚培根派常年排隊。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Fairlie+Bakehouse+Fairlie+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">05 · Mt Cook Alpine Salmon（普卡基湖畔冰川帝王鮭）</p><p class=\"text-[#2B2F2D] mb-2\">正對牛奶藍普卡基湖與庫克山雪峰的直營小木屋，現買一盒冰川冷水養殖的鮮甜帝王鮭生魚片在湖畔享用，無可取代。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Mt+Cook+Alpine+Salmon+Lake+Pukaki+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">06 · Astro Cafe（約翰山天文台山頂玻璃屋）</p><p class=\"text-[#2B2F2D] mb-2\">海拔 1,029 公尺 360 度俯瞰蒂卡波湖與麥肯奇盆地，點一杯 Flat White 配手工司康，體驗南島視野最壯闊的山頂咖啡。</p><a href=\"https://www.google.com/maps/search/?api=1&query=Astro+Cafe+Mt+John+Lake+Tekapo+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a></div></div>",
        bodyEn: "<p class=\"mb-4\">From pneumatic-tube sliders in a historic Christchurch post office to legendary pork-belly pies in Fairlie and glacial King Salmon sashimi beside Lake Pukaki, these six stops turn the Central South Island drive into a culinary highlight:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Riverside Market (Christchurch)</p><p class=\"text-[#2B2F2D] mb-2\">Lively timber indoor market overlooking the Avon River packed with South Island cheeses, sourdough, fresh seafood, and craft coffee.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Riverside+Market+Christchurch+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · C1 Espresso (Christchurch CBD)</p><p class=\"text-[#2B2F2D] mb-2\">Iconic former post-office café where sliders and curly fries shoot to your table through overhead pneumatic tubes alongside house-roasted coffee.</p><a href=\"https://www.google.com/maps/search/?api=1&query=C1+Espresso+Christchurch+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Christchurch Farmers' Market (Riccarton)</p><p class=\"text-[#2B2F2D] mb-2\">Saturday-morning gathering beneath historic Riccarton Bush trees for Canterbury cheeses, pastries, honey, and fresh espresso.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Christchurch+Farmers+Market+Riccarton+House+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">04 · Fairlie Bakehouse (Fairlie)</p><p class=\"text-[#2B2F2D] mb-2\">Essential highway bakery en route to Lake Tekapo—famous for its <strong>Pork Belly & Apple Sauce</strong> and Salmon & Bacon meat pies.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Fairlie+Bakehouse+Fairlie+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">05 · Mt Cook Alpine Salmon (Lake Pukaki)</p><p class=\"text-[#2B2F2D] mb-2\">Lakeside shop facing turquoise Lake Pukaki and Aoraki—pick up fresh glacier-fed King Salmon sashimi for an unforgettable road picnic.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Mt+Cook+Alpine+Salmon+Lake+Pukaki+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">06 · Astro Cafe (Mt John, Lake Tekapo)</p><p class=\"text-[#2B2F2D] mb-2\">Glass-walled observatory café at 1,029 m with 360-degree views over Lake Tekapo and the Mackenzie Basin.</p><a href=\"https://www.google.com/maps/search/?api=1&query=Astro+Cafe+Mt+John+Lake+Tekapo+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a></div></div>"
      },
      {
        headingZh: "南島中區體驗、租車與隨身網卡銜接",
        headingEn: "Central South Island Tours, Car Hire & Mobile eSIM",
        bodyZh: "<p>行程與租車可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 基督城與南島體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與租車</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與租車</a>，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p>Compare regional tours and vehicles via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, backed by <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "從基督城出發往南島中區或湖區自駕，餐飲補給要注意什麼？",
        qEn: "What should drivers keep in mind for food supplies leaving Christchurch?",
        aZh: "部分湖區與山區小鎮餐館打烊較早，建議在出發前或下午提前在超市與烘焙店備妥飲水、點心與隔天早餐。",
        aEn: "Rural lake towns close kitchens early—stock water, snacks, and next-day breakfast at supermarkets or bakeries each afternoon."
      },
      {
        qZh: "在基督城或南島中區喝咖啡與吃早午餐有什麼建議？",
        qEn: "Any tips for coffee and brunch in Christchurch and Central South Island?",
        aZh: "挑動線順路的市區咖啡館或烘焙店，避開最尖峰時段，並把長途開車時間留給光線充足的白天。",
        aEn: "Pick cafés along your exit route, avoid weekend peak queues, and save long driving legs for clear daylight."
      }
    ],
    dining: [
      { nameEn: "C1 Espresso", nameZh: "基督城市中心特色咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "很有特色的城市咖啡館，適合平日離峰時段坐坐。", noteEn: "Lively central Christchurch cafe best enjoyed off-peak." },
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.routes, noteZh: "進出麥肯奇盆地與湖區最受歡迎的公路補給站。", noteEn: "Beloved highway pie stop entering Mackenzie Country." },
      { nameEn: "The Greedy Cow Cafe", nameZh: "蒂卡波湖畔人氣早午餐咖啡館", area: "Lake Tekapo", img: B_IMGS.locals, noteZh: "湖區早午餐與喝咖啡的熱門據點。", noteEn: "Popular Lake Tekapo stop for brunch and coffee." }
    ],
    stays: [
      { nameEn: "The Observatory Hotel Christchurch", nameZh: "基督城天文台設計飯店", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" }
    ]
  },
  37: {
    slug: "nz-classic-road-snacks-pies-fish-chips-hokey-pokey",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地日常與公路點心視角",
    perspectiveEn: "Classic Kiwi Road Snacks",
    date: "2026-06-17",
    titleZh: "紐西蘭經典國民小吃與公路點心：肉派、炸魚薯條與 Hokey Pokey 冰淇淋",
    titleEn: "Classic New Zealand Road Snacks: Meat Pies, Fish & Chips & Hokey Pokey",
    summaryZh: "開在紐西蘭公路上最接地氣的補給，是小鎮麵包店剛出爐的熱肉派、海邊現炸魚薯條與午後一球 Hokey Pokey。",
    summaryEn: "The truest highway fuel in New Zealand is a flaky bakery meat pie, seaside fish and chips, and a scoop of Hokey Pokey.",
    geoFactZh: "肉派（Meat Pie）、炸魚薯條（Fish & Chips）與蜂巢太妃糖風味的 Hokey Pokey 冰淇淋是紐西蘭日常常見的平價點心與公路補給，適合穿插在自駕移動、湖畔停留或海邊散步時享用；食用剛出爐的熱派或炸物時需留意高溫燙口與份量控制，在海邊或湖岸進食時留意海鷗與水鳥靠近，並妥善帶走包裝垃圾以維護環境整潔。",
    geoFactEn: "Savoury meat pies, seaside fish and chips, and honeycomb-toffee Hokey Pokey ice cream are everyday New Zealand road staples ideal for highway stops and lakeside walks—let hot fillings cool before biting, watch out for coastal gulls, and always pack out all wrappers.",
    sections: [
      {
        headingZh: "為什麼公路旅行少不了這三樣？不佔時間卻很有現場感",
        headingEn: "Why Kiwi Road Trips Belong to Pies, Chips & Hokey Pokey",
        bodyZh: "<p class=\"mb-4\">開在紐西蘭的公路上，有時中午還在山谷或湖岸之間移動，不想花一兩個小時等正餐上菜，這時一顆熱騰騰的肉派、一份現炸的炸魚薯條，或是一球 Hokey Pokey 冰淇淋，就能把旅途節奏接得很順。</p><p>它們不是講究擺盤的精緻料理，而是融入當地人日常生活的補給：開長途前買顆派當早午餐、傍晚在港邊吹風吃炸魚薯條、午後散步來一球冰淇淋。實戰上最舒服的做法是當作公路與散步的穿插點心，中間搭配超市水果、沙拉與飲水，腸胃與體力都會更輕鬆。</p>",
        bodyEn: "<p class=\"mb-4\">When you are mid-drive between alpine valleys and lakeshores, you rarely want a two-hour sit-down lunch. A hot bakery pie, paper-wrapped fish and chips, or an afternoon scoop of Hokey Pokey keeps the road rhythm effortless.</p><p>Treat them as iconic highway punctuation rather than every single meal—balance them with supermarket fruit, salads, and plenty of water.</p>"
      },
      {
        headingZh: "三種經典國民小吃與順路店家、吃法建議",
        headingEn: "Three Classic Staples: How to Enjoy Them & Worthwhile Stops",
        bodyZh: "<div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · 肉派（Meat Pie）— 小鎮烘焙坊的熱騰騰補給</p><p>酥脆派皮包覆燉煮入味的牛肉起司、肉汁牛肉、培根蛋或羊肉內餡。剛出爐時內餡溫度極高，第一口先稍微放涼再咬避免燙口。順路店家推薦：費爾利 Fairlie Bakehouse、箭鎮 Arrowtown Bakery 與瓦納卡 Lakefront Bakery & Cafe。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · 炸魚薯條（Fish & Chips）— 港灣與湖畔的分享型美味</p><p>外酥內嫩的現炸魚排搭配薯條擠上檸檬，份量通常很足、適合兩人以上分食。在港邊或海灘享用時留意海鷗與水鳥，吃完立刻收好紙盒。順路據點參考：尼爾森 The Boatshed Cafe、哈夫洛克 Havelock Mussel Pot 與各地人潮穩定的港邊小館。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Hokey Pokey 冰淇淋 — 帶著焦糖脆粒的紐西蘭經典</p><p>香草冰淇淋混入脆口蜂巢太妃糖顆粒，晴朗午後或走完步道後來一球最過癮。天暖時融化快，留意滴落並把杯匙丟進垃圾桶；瓦納卡 Lakefront Bakery & Cafe 與蒂卡波、皇后鎮湖畔冰品小舖都很順路。</p></div></div>",
        bodyEn: "<div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Meat Pies — Small-Town Bakery Fuel</p><p>Flaky pastry filled with steak and cheese, mince, bacon and egg, or lamb—always let fresh fillings cool before biting. Great stops include Fairlie Bakehouse, Arrowtown Bakery, and Lakefront Bakery & Cafe in Wānaka.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · Fish & Chips — Harbour Sharing Portions</p><p>Crisp battered fish and thick chips with lemon—portions are generous and ideal to share by the water. Watch for gulls and pack wrappers cleanly; try The Boatshed Cafe in Nelson, Havelock Mussel Pot, or busy local chip shops.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Hokey Pokey Ice Cream — Honeycomb Crunch</p><p>Creamy vanilla studded with crunchy honeycomb toffee pieces—best enjoyed after a sunny walk around Lake Tekapo, Wānaka, or Queenstown.</p></div></div>"
      },
      {
        headingZh: "公路點心安全與行程、旅宿、網卡銜接",
        headingEn: "Roadside Etiquette, Stays & Mobile eSIM",
        bodyZh: "<p>享用點心務必先將車輛停妥在合法休息區、城鎮或海邊長椅旁，不要邊開車邊進食，並將所有包裝垃圾帶走。沿線美食與海岸體驗可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與交通</a>，城鎮與湖區住宿可透過 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 銜接，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨時查沿線烘焙坊營業時間。</p>",
        bodyEn: "<p>Always pull into a legal rest area or town park before eating rather than snacking behind the wheel, and pack out all wrappers. Pair coastal drives with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, backed by <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭買肉派或炸魚薯條有什麼點餐與食用提醒？",
        qEn: "Any tips when ordering meat pies or fish and chips in New Zealand?",
        aZh: "多數店家為現點現做或櫃檯自取，肉派內餡通常很燙，建議稍放涼再吃；炸魚薯條份量較足，適合分食，若在海邊或湖畔用餐，請留意海鷗與水鳥並妥善處理垃圾。",
        aEn: "Let hot pie fillings cool slightly before biting, expect made-to-order waits at chip shops (portions are great to share), and keep food away from seabirds."
      },
      {
        qZh: "什麼是紐西蘭常見的 Hokey Pokey 冰淇淋？",
        qEn: "What is Hokey Pokey ice cream in New Zealand?",
        aZh: "Hokey Pokey 是紐西蘭很具代表性的冰淇淋口味，通常以香草冰淇淋搭配蜂巢太妃糖顆粒，兼具奶香與焦糖脆感。",
        aEn: "Hokey Pokey is New Zealand's signature ice cream flavour—creamy vanilla studded with crunchy honeycomb toffee pieces."
      },
      {
        qZh: "公路自駕途中吃點心或買補給要注意什麼？",
        qEn: "What should drivers keep in mind when eating road snacks in New Zealand?",
        aZh: "建議先將車輛安全停妥於休息區、城鎮或海邊與湖畔旁再享用，不要邊開車邊進食，並將垃圾與包裝帶走以維持環境整潔。",
        aEn: "Pull safely into a rest area, town, or lakeside stop before eating rather than eating while driving, and pack out all rubbish."
      }
    ],
    dining: [
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.dining, noteZh: "往返麥肯奇湖區與公路沿線很具代表性的烘焙停靠點。", noteEn: "Iconic South Island highway bakery stop for hot pies." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.locals, noteZh: "湖畔早晨買烘焙點心、派與咖啡的順路站點。", noteEn: "Easy lakefront stop for pastries, pies, and morning coffee." },
      { nameEn: "The Boatshed Cafe", nameZh: "尼爾森海濱景觀餐館", area: "Nelson", img: B_IMGS.routes, noteZh: "搭配海灣散步與沿海移動時的餐飲據點。", noteEn: "Waterfront Nelson cafe ideal during coastal drives." }
    ],
    stays: [
      { nameEn: "Distinction Te Anau Hotel & Villas", nameZh: "蒂阿瑙尊貴飯店與別墅", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Edgewater Hotel Lake Wānaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" }
    ]
  },
  38: {
    slug: "auckland-wellington-urban-dining-coffee-map",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "美食與城市探索視角",
    perspectiveEn: "Auckland & Wellington Dining",
    date: "2026-06-19",
    titleZh: "奧克蘭與威靈頓餐飲與咖啡地圖：海港餐酒、街區烘焙與城市移動節奏",
    titleEn: "Auckland & Wellington Dining & Coffee Notes: Waterfront Bistros & Walkable Streets",
    summaryZh: "把車留在飯店，靠步行與大眾運輸逛奧克蘭港灣與威靈頓 Cuba Street，離峰喝咖啡、傍晚吹海風吃晚餐。",
    summaryEn: "Leave the car parked and explore Auckland's waterfront and Wellington's Cuba Street on foot for coffee and harbor dining.",
    geoFactZh: "在紐西蘭奧克蘭（Auckland）與威靈頓（Wellington）安排餐飲與咖啡時，建議依城市步行密度與當日移動路線挑店，熱門餐館、海鮮料理與週末早午餐或晚餐尖峰建議提前預約或錯開時段；威靈頓市中心與海濱、古巴街（Cuba Street）一帶步行友善，奧克蘭則較適合依街區分區移動，並留意市中心停車成本、店家營業時間與夜間交通安排。",
    geoFactEn: "When dining across Auckland and Wellington, match spots to each city's geography: Wellington's Te Aro, waterfront, and Cuba Street are compact and walkable, whereas Auckland works best explored district by district on transit rather than hunting CBD parking. Book popular seafood and bistro tables ahead and check kitchen closing times.",
    sections: [
      {
        headingZh: "雙城移動與吃飯節奏：別在市區裡為了找車位耗掉大半天",
        headingEn: "Two Distinct City Rhythms: Walkable Wellington vs. District-Hopping Auckland",
        bodyZh: "<p class=\"mb-4\">在奧克蘭與威靈頓旅行或短居，餐飲選擇多、風格也豐富，但最容易讓人疲憊的往往不是沒東西吃，而是路線繞來繞去、車位難找，或到了熱門時段才發現客滿：</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">威靈頓的步行串聯感</p><p>市中心、Te Aro、古巴街（Cuba Street）與海濱之間距離緊湊，沒有跨區開車需求時靠雙腳慢慢走、吹海風逛街區，從早上的咖啡館到傍晚的海港餐酒館都能順理成章接在一起。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">奧克蘭的分區移動感</p><p>腹地廣、街區各有個性（Britomart、Parnell、Grey Lynn、K Road 或北岸海灘），適合把同方向的點排在同一天，避免為了喝杯咖啡跨區折返；市中心停車費偏高，能步行或搭大眾運輸就盡量少開車。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">The fastest way to tire out in Auckland or Wellington is zigzagging across districts or hunting scarce CBD parking:</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">Walkable Wellington</p><p>Te Aro, Cuba Street, and the waterfront sit within an easy stroll—link morning espresso, lunch bakeries, and evening harbour bistros completely car-free.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">District-Based Auckland</p><p>Group stops by neighbourhood—Britomart, Parnell, Grey Lynn, K Road, or the North Shore—and use ferries, buses, or walking to avoid steep central parking fees.</p></div></div>"
      },
      {
        headingZh: "海港餐酒與街區烘焙：把慢慢坐留給對的時段",
        headingEn: "Waterfront Bistros, Neighbourhood Bakeries & Off-Peak Cafés",
        bodyZh: "<ul class=\"space-y-3 my-2\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">午餐與烘焙補給：</strong>白天想走路看風景時，街區烘焙坊、三明治、輕食與海邊小館最輕快，不會吃得太撐而想睡覺。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">海港餐酒與晚餐節奏：</strong>把需要坐下來慢慢吃的海鮮與餐酒館留在傍晚或晚上，熱門餐廳與週末晚間建議提前訂位；遇下雨或起風時，有室內座位與暖氣的空間比硬撐坐戶外更舒服。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">咖啡館與工作分流：</strong>早午餐尖峰人潮多且未必有插座，想安靜喝杯 Flat White 或看書挑平日離峰最自在；需要穩定網路與桌面開會仍以定點住處或共享空間為主。</li></ul>",
        bodyEn: "<ul class=\"space-y-3 my-2\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Light Daytime Bakeries:</strong> Keep lunch quick with neighbourhood sourdough, pies, or waterfront counters while exploring.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Reserved Harbour Dinners:</strong> Save unhurried seafood and bistro tables for evening—book ahead for weekends and pick warm indoor seating on windy nights.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Off-Peak Coffee vs. Work:</strong> Enjoy Flat Whites off-peak rather than during brunch rushes, and keep video calls at your fibre-connected stay or coworking desk.</li></ul>"
      },
      {
        headingZh: "精選街區咖啡館筆記：Kaffee Eis Cuba Street、West Two Espresso 與 Prefab（ACME）",
        headingEn: "Selected Coffee Stops: Kaffee Eis Cuba Street, West Two Espresso & Prefab (ACME)",
        bodyZh: "<p class=\"mb-4\">如果想在威靈頓用步行串起三家風格截然不同的咖啡據點，這三間在地人氣店很值得排進散步動線：</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.google.com/maps/search/?api=1&query=Kaffee+Eis+Cuba+Street+Wellington+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] whitespace-nowrap inline-flex items-center shrink-0\">Kaffee Eis Cuba Street</a></p><p>位在古巴街核心地段，結合義式手工冰淇淋（Gelato）與香濃濃縮咖啡，逛街走累時點一杯 Flat White 或一球季節口味冰淇淋坐在街邊看人潮非常愜意。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.google.com/maps/search/?api=1&query=West+Two+Espresso+Wellington+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] whitespace-nowrap inline-flex items-center shrink-0\">West Two Espresso</a></p><p>節奏輕快的街區精品濃縮咖啡吧，出杯俐落、豆香乾淨，適合早晨出門散步或轉場途中快速外帶一杯道地紐西蘭咖啡。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.google.com/maps/search/?api=1&query=Prefab+Eatery+ACME+Wellington+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] whitespace-nowrap inline-flex items-center shrink-0\">Prefab（ACME）</a></p><p>威靈頓 Te Aro 具代表性的寬敞餐館與 ACME 咖啡旗艦據點，挑高工業風空間明亮舒適，從酸種麵包早午餐到經典 ACME 咖啡杯具一次體驗，平日離峰時段來訪最從容。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">Three distinct Wellington coffee stops that pair effortlessly into a single walkable day:</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · <a href=\"https://www.google.com/maps/search/?api=1&query=Kaffee+Eis+Cuba+Street+Wellington+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] whitespace-nowrap inline-flex items-center shrink-0\">Kaffee Eis Cuba Street</a></p><p>Right in the heart of Cuba Street, pairing small-batch gelato with rich espresso—ideal for an afternoon pause while watching street life go by.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · <a href=\"https://www.google.com/maps/search/?api=1&query=West+Two+Espresso+Wellington+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] whitespace-nowrap inline-flex items-center shrink-0\">West Two Espresso</a></p><p>A crisp, neighbourhood espresso bar serving clean, balanced cups—great for a morning grab-and-go before walking the waterfront.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · <a href=\"https://www.google.com/maps/search/?api=1&query=Prefab+Eatery+ACME+Wellington+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] whitespace-nowrap inline-flex items-center shrink-0\">Prefab (ACME)</a></p><p>Wellington's iconic Te Aro hall and ACME Coffee flagship—high ceilings, house sourdough brunch, and signature ACME cups best enjoyed off-peak on weekdays.</p></div></div>"
      },
      {
        headingZh: "夜間小酌提醒與雙城資源銜接",
        headingEn: "Evening Drinks, Closing Times & Practical City Links",
        bodyZh: "<p class=\"mb-4\">晚上在威靈頓古巴街或奧克蘭各街區小酌精釀啤酒或調酒，記得隨身攜帶有效身分證件、提前算好回程步行或叫車動線、酒後絕對不開車；同時留意紐西蘭多數餐飲與咖啡館的收餐與打烊時間，別拖得太晚才找晚餐。</p><p>城市餐飲、港灣與周邊體驗可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a>、<a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與交通</a>，雙城住宿可搭配 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>，隨身網路備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Carry valid photo ID for evening craft beer or cocktail bars, plan a safe walk or rideshare back, and check kitchen closing hours before heading out late.</p><p>Explore harbour tours and city stays via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> keeping maps and bookings live.</p>"
      }
    ],
    faqs: [
      {
        qZh: "在奧克蘭或威靈頓市區用餐需要提前訂位嗎？",
        qEn: "Should you book restaurants ahead in Auckland and Wellington?",
        aZh: "熱門餐酒館、海鮮餐廳與週末熱門時段建議提前預約，日常咖啡館與簡餐則可依現場人潮與離峰時段彈性安排。",
        aEn: "Yes for popular seafood spots, bistros, and weekend peaks; casual daytime cafés can be visited flexibly off-peak."
      },
      {
        qZh: "在奧克蘭與威靈頓自由行，市區移動怎麼排比較省心？",
        qEn: "How should I get around Auckland and Wellington for dining?",
        aZh: "威靈頓市中心與海濱、古巴街一帶步行可及性高，奧克蘭則建議依街區分區規劃並善用步行與大眾運輸，減少在市中心繞路找車位與支付高額停車費的時間成本。",
        aEn: "Walk everywhere in central Wellington, and explore Auckland district by district using ferries, buses, or walking to skip CBD parking stress."
      },
      {
        qZh: "在奧克蘭或威靈頓的咖啡館久坐或工作要注意什麼？",
        qEn: "What should I keep in mind when working from cafés in Auckland or Wellington?",
        aZh: "建議避開早午餐與午間尖峰時段，留意店家座位與筆電及插座規範，若需要長時間專注或進行視訊會議，仍以定點住宿或合適的工作空間為主。",
        aEn: "Avoid brunch and lunch rushes, check laptop and outlet policies, and keep video calls or deep focus blocks at your fibre-connected stay or coworking space."
      }
    ],
    dining: [
      { nameEn: "Ortega Fish Shack", nameZh: "威靈頓人氣海鮮餐酒館", area: "Wellington", img: B_IMGS.dining, noteZh: "重視海鮮與餐桌氛圍的餐館，適合安排晚餐時段並提前預約。", noteEn: "Beloved Wellington seafood bistro—book ahead for dinner." },
      { nameEn: "Fidel's Cafe", nameZh: "威靈頓古巴街經典咖啡館", area: "Wellington", img: B_IMGS.locals, noteZh: "充滿街區生活感的經典咖啡館，適合早晨或午後歇腳。", noteEn: "Iconic Cuba Street cafe full of neighbourhood rhythm." },
      { nameEn: "Heyday Beer Co.", nameZh: "威靈頓古巴街精釀啤酒吧", area: "Wellington", img: B_IMGS.remote, noteZh: "結合精釀啤酒與輕鬆聚會氛圍的酒吧據點，適合傍晚至夜間小酌。", noteEn: "Relaxed Cuba Street craft brewery ideal for evening drinks." }
    ],
    stays: [
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "Naumi Studio Hotel Wellington", nameZh: "威靈頓 Naumi 設計旅宿", regionZh: "威靈頓", regionEn: "Wellington" }
    ]
  },
  39: {
    slug: "new-zealand-trip-closing-notes-weather-rhythm",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "全趟收官與行前整合視角",
    perspectiveEn: "Closing Field Notes",
    date: "2026-06-21",
    titleZh: "紐西蘭自由行收官筆記：把天氣彈性、真實節奏與用心感受帶回家",
    titleEn: "New Zealand Closing Notes: Leaving Room for Weather, Pace & Quiet Moments",
    summaryZh: "真正讓人反覆回味的不是趕場打卡，而是留白後的無風清晨、轉角雪山與帶著尊重走過南北島的從容。",
    summaryEn: "The moments that stay with you aren't rushed checklists, but still lakes at dawn, mountain bends, and respectful slow travel.",
    geoFactZh: "一趟兼顧安全、舒適與深度體驗的紐西蘭自由行，核心在於依季節與天數設定合理移動距離、為天氣與路況保留彈性備案，並以尊重自然與在地文化的步調走訪南北島；旅程收尾時，比起趕完所有點位，更值得把時間留給安靜時刻、真實感受與行前入境、生物安全及交通安全的完整落實。",
    geoFactEn: "A safe, rewarding New Zealand journey rests on realistic daily distances for your season, flexible weather backups, and respectful pacing across both islands; as the trip winds down, leave space for quiet moments alongside solid biosecurity, road-safety, and departure prep.",
    sections: [
      {
        headingZh: "風景會過去，但留白與天氣彈性會變成最深的記憶",
        headingEn: "Leaving Room for Weather & Quiet Moments That Stay",
        bodyZh: "<p class=\"mb-4\">走完紐西蘭一圈，準備打包行李、走向機場或準備前往下一站時，回頭看這趟旅程，真正讓人反覆回味的，往往不是某張標準明信片角度的照片，而是某天清晨湖面剛好平靜如鏡、某段山路轉彎後突然撞見雪山稜線，或是傍晚在超市挑好食材、坐在窗邊看著天色慢慢暗下來的安靜時刻。</p><p>紐西蘭的魅力在於它的真實與多變。旅途中難免會遇到下雨、起霧、強風、船班調整或臨時改變主意的日子，但只要每天不把行程塞到滿、留出天氣與體力的緩衝，那些突發變化反而會變成整趟旅程最有故事感的片段。</p>",
        bodyEn: "<p class=\"mb-4\">Packing up at the end of a New Zealand loop, what lingers longest is rarely a postcard checklist—it is a mirror-still lake at dawn, a sudden alpine ridge around a bend, or cooking a quiet supermarket dinner as dusk settles.</p><p>Aotearoa is real and changeable. Rain, mist, crosswinds, and ferry shifts happen, yet when days leave breathing room, unexpected detours become the stories you remember most.</p>"
      },
      {
        headingZh: "真實節奏與用心感受：帶回家的不只是照片",
        headingEn: "Honest Pacing & Present Attention: More Than Photographs",
        bodyZh: "<p class=\"mb-4\">發現紐西蘭的美麗，在於用心感受每一陣風、每一片雲影與山光。無論是一個人出發、跟伴侶慢旅、帶孩子一起生活，還是邊工作邊停留一陣子，當你願意把節奏放慢，少了日常瑣事的緊繃與催促，很多細微的感受就會浮現出來：</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">對自然與社區的尊重：</strong>在海邊、湖畔、步道與小鎮之間移動時，把垃圾帶走、不干擾野生動物、尊重當地文化與安靜作息，讓這片土地維持它原本的純粹。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">對自己與家人的專注：</strong>有時候是一起在草地上吹風、一起去超市挑水果晚餐，或是看著孩子在陌生街道與自然裡好奇探索、慢慢長大，這些日常片段比任何趕場行程都更有重量。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Whether travelling solo, with a partner, with children, or working remotely, slowing down lets quieter details surface:</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Respect for Land & Communities:</strong> Pack out all litter, keep distance from wildlife, and honour local culture and village quiet so Aotearoa stays unspoiled.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Presence with Yourself & Family:</strong> Grassy afternoons, grocery runs, and watching kids explore unfamiliar streets carry more weight than rushing between attractions.</li></ul>"
      },
      {
        headingZh: "收尾與返程前的務實叮嚀",
        headingEn: "Calm Departure Prep & Planning Your Next Chapter",
        bodyZh: "<p class=\"mb-4\">旅程最後一天，把心力放在從容與安全上，比硬要塞進最後一個景點更重要：預留充足的還車、前往機場或跨城移動時間，留意山路彎道、路況與天氣變化、不趕夜路；確認護照、證件、訂房與交通憑證、隨身行李與行動網路備援都已整理妥當，讓每一次出發與返程都能穩穩落地。</p><p>為下一趟紐西蘭旅程預留靈感時，可參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿與交通</a>、<a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a>，並備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身行動上網。</p>",
        bodyEn: "<p class=\"mb-4\">On departure day, trade one last detour for calm logistics: allow generous buffer for rental return and airport transfers, avoid night mountain drives, and double-check passports, vouchers, and mobile data.</p><p>When planning your next chapter, browse <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, backed by <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "規劃第一趟紐西蘭自由行時，最值得優先確認的三件事是什麼？",
        qEn: "What are the top three things to confirm when planning a first New Zealand trip?",
        aZh: "建議優先確認旅遊季節與天數對應的路線節奏、交通方式（自駕、露營車或大眾與接駁）與行前入境及生物安全規範。",
        aEn: "Start by aligning route pacing with your season and days, choosing your transport mode (car, campervan, or transit), and completing entry and biosecurity requirements."
      },
      {
        qZh: "紐西蘭自由行遇到天氣變差或行程延誤時，怎麼調整比較好？",
        qEn: "How should I adjust my New Zealand itinerary if weather turns or delays happen?",
        aZh: "應先以行車與戶外安全為優先，適度延後移動、替換成短程散步或室內與城鎮備案，並為後續路段留出緩衝，不硬撐趕完所有原定點位。",
        aEn: "Put road and outdoor safety first—delay driving, swap to short walks or town/indoor backups, and keep buffer rather than forcing every planned stop."
      },
      {
        qZh: "旅程最後一天安排自駕或搭機返程時，有什麼收尾建議？",
        qEn: "What are the best tips for the final driving and departure day in New Zealand?",
        aZh: "建議把單日移動距離抓得寬裕一點，提早確認路況、油量與航廈及還車動線，避免把行程壓到最後一刻。",
        aEn: "Keep final-day driving short, verify road alerts, fuel, and rental-return timing early, and avoid cutting airport arrivals close."
      }
    ],
    dining: [
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔景觀餐館", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "湖景與在地料理兼具，適合作為南島湖區記憶點之一。", noteEn: "Lake-view dining anchoring a memorable Mackenzie stop." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典鹹派補給站", area: "Te Anau", img: B_IMGS.dining, noteZh: "公路旅途中的經典鹹派補給站。", noteEn: "Iconic highway pie stop along the Fiordland road." },
      { nameEn: "Amisfield", nameZh: "中奧塔哥產區餐酒館", area: "Central Otago", img: B_IMGS.locals, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Memorable Central Otago vineyard meal to close the loop." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" }
    ]
  }
};

// 第 11 至第 15 篇：親子慢旅、7/10/14 天路線取捨、四季氣候、不自駕大眾運輸、右駕與單線橋實況
const FEATURED_11_15_MAP = {
  10: {
    slug: "family-slow-travel-lakeside-supermarket-rhythm",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "北島地熱與火山路線",
    perspectiveEn: "North Island Geothermal & Lakes",
    date: "2026-04-28",
    titleZh: "北島地熱與火山景觀：羅托魯瓦（Rotorua）與陶波湖（Taupo）怎麼排才不重複？",
    titleEn: "North Island Geothermal & Volcanic Lakes: Pacing Rotorua and Lake Taupō Without Overlap",
    summaryZh: "把羅托魯瓦聚焦地熱谷、紅木森林與毛利文化，陶波湖留給湖岸、胡卡瀑布與輕鬆散步，避免景點高度重疊。",
    summaryEn: "Focus Rotorua on geothermal valleys, redwoods, and Māori culture, and save Lake Taupō for lakeside calm and Huka Falls.",
    geoFactZh: "北島地熱與火山帶的景點性質相近，建議將羅托魯瓦（Rotorua）聚焦於地熱谷、森林與毛利文化體驗，陶波湖（Taupo）則留給湖岸、胡卡瀑布（Huka Falls）與火山口景觀，避免兩地排入過多重複行程。",
    geoFactEn: "North Island geothermal sights can feel repetitive if overpacked—dedicate Rotorua to geysers, redwood trails, and Māori culture, and reserve Lake Taupō for open water, Huka Falls, and volcanic views.",
    sections: [
      {
        headingZh: "兩地景觀分工：羅托魯瓦看地熱森林，陶波湖看火山口大湖",
        headingEn: "Splitting the Landscape: Rotorua Thermal Forests vs. Lake Taupō Water",
        bodyZh: "很多旅人排北島時，把羅托魯瓦和陶波湖各塞滿三四個地熱公園或溫泉，結果走完一天覺得硫磺味與蒸氣畫面高度重疊。最清爽的排法是明確分工：羅托魯瓦只挑一個主力地熱園區（如 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Wai-O-Tapu 地熱谷或 Te Puia 毛利文化村</a>）加上紅木森林樹冠步道（Redwoods Treewalk）；開 1 小時 15 分鐘到陶波湖後，把重心完全轉向開闊湖岸、澎湃的胡卡瀑布（Huka Falls）與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">陶波湖毛利岩雕遊船或噴射快艇</a>。",
        bodyEn: "Avoid thermal fatigue by dividing roles clearly: focus Rotorua on one signature <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">geothermal valley or Māori cultural village</a> plus the Redwoods Treewalk, then drive 75 minutes to Lake Taupō for open lakefront calm, Huka Falls, and <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Māori Rock Carvings cruises or jet boats</a>."
      },
      {
        headingZh: "獨女獨旅、情侶蜜月與親子家庭：天數與行程節奏建議",
        headingEn: "Solo Female, Honeymoon & Family Pacing Across 2–4 Days",
        bodyZh: "· <strong>獨女獨旅（2 天 1 夜）</strong>：白天在羅托魯瓦走紅木森林與 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Polynesian Spa 湖景地熱池</a>，晚上選住市中心步行生活圈明亮的 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">羅托魯瓦湖畔旅宿</a>，隔天順路逛胡卡瀑布與陶波湖畔咖啡館。<br>· <strong>情侶蜜月（3 天 2 夜）</strong>：羅托魯瓦與陶波湖各留一晚，把預算留給森林地熱私人湯屋與陶波湖黃昏帆船遊湖，兩地皆挑選安靜面湖的 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 湖景度假飯店</a>。<br>· <strong>帶孩子家庭（3 至 4 天）</strong>：連住兩晚減少收行李，上午安排 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">愛哥頓農場（Agrodome）或天際纜車滑板車（Skyline Luge）</a>，下午回湖畔草地放風，跨點移動可透過 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 北島自駕租車</a> 彈性銜接。",
        bodyEn: "· <strong>Solo female (2 days / 1 night)</strong>: Walk Redwoods, soak at <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Polynesian Spa</a>, stay in a bright central <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Rotorua hotel</a>, and visit Huka Falls the next morning.<br>· <strong>Couples / honeymoon (3 days / 2 nights)</strong>: Split two quiet nights across lakeside <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com resorts</a> with private thermal pools and a Taupō sunset sail.<br>· <strong>Families (3–4 days)</strong>: Stay two nights per base, pair <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Agrodome or Skyline Luge</a> with lakeside lawns, and book an <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia rental car</a>."
      },
      {
        headingZh: "露營車自駕提醒：Holiday Park 與 DOC 營地怎麼挑？",
        headingEn: "Campervan Notes: Holiday Parks vs. DOC Campsites",
        bodyZh: "· <strong>Holiday Park（假日公園）優先優勢</strong>：羅托魯瓦與陶波湖周邊有多座附設天然地熱溫泉池、完整熱水衛浴、洗衣房與 240V 插電營位（Powered Site）的假日公園，開露營車連住兩晚能輕鬆補水、排污與充飽電瓶。<br>· <strong>DOC 營地與湖畔過夜規範</strong>：若想停靠陶波湖畔或森林周邊的保育部（DOC）營地，務必先確認車輛持有 2026 新制綠標（Green Warrant）並遵守各湖區地方議會的停靠時段與天數限制；途中備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 隨時查詢營位與排污站。",
        bodyEn: "· <strong>Holiday Parks</strong>: Several Rotorua and Taupō parks include natural thermal pools, 240V Powered Sites, laundry, and dump stations—ideal for recharging.<br>· <strong>DOC & lakeside rules</strong>: Confirm your van holds a 2026 Green Warrant before parking at self-contained sites, and keep <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs ready to check camp availability."
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "NORTH ISLAND GEOTHERMAL · 3 SIGNATURE STOPS",
      titleZh: "羅托魯瓦與陶波湖 3 大火山地熱核心地標",
      titleEn: "3 Signature Rotorua & Lake Taupō Volcanic Stops",
      introZh: "精選不重複的北島三大火山與地熱亮點，結合地圖定位與對應門票／遊船體驗入口。",
      introEn: "Three distinct North Island geothermal and volcanic highlights with Google Maps pins and direct tour links.",
      items: [
        { nameEn: "Wai-O-Tapu & Rotorua Geothermal", regionZh: "羅托魯瓦 · 地熱奇觀", regionEn: "Rotorua · Geothermal", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/North Island Geothermal /banner.jpg"), descZh: "北島最具視覺張力的彩色地熱奇觀，香檳池（Champagne Pool）礦物結晶與間歇泉展現地球原始能量。", descEn: "Vivid mineral terraces, steaming Champagne Pool, and active geysers showcasing Rotorua's volcanic core.", mapQuery: "Wai-O-Tapu Thermal Wonderland Rotorua New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Wai-O-Tapu%20Rotorua%20Geothermal%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_geothermal" },
        { nameEn: "Huka Falls", regionZh: "陶波 · 冰藍急流瀑布", regionEn: "Taupō · Waterfall", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/North Island Geothermal /Huka Falls 2026-12-04 上午10.53.34.jpg"), descZh: "懷卡托河水收束進狹窄火山岩峽谷，每秒逾 22 萬公升冰藍色急流奔騰傾瀉，免費步道即可近距離感受震撼水氣。", descEn: "Over 220,000 litres of electric-blue Waikato River water per second thundering through a narrow volcanic gorge.", mapQuery: "Huka Falls Taupo New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Huka%20Falls%20Jet%20Boat%20Taupo%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_geothermal" },
        { nameEn: "Lake Taupō & Māori Rock Carvings", regionZh: "陶波湖 · 火山湖遊船", regionEn: "Lake Taupō · Cruise", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/North Island Geothermal /Taupō.jpg"), descZh: "紐西蘭最大火山口湖，乘帆船或遊船前往只能從水上抵達的礦灣毛利岩雕（Mine Bay），遠眺湯加里羅雪峰。", descEn: "Sail New Zealand's largest volcanic caldera lake to the boat-only Mine Bay Māori Rock Carvings.", mapQuery: "Lake Taupo Mine Bay Maori Rock Carvings New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Lake%20Taupo%20Maori%20Rock%20Carvings%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_geothermal" }
      ]
    },
    faqs: [
      {
        qZh: "羅托魯瓦到陶波湖開車要多久？",
        qEn: "How long is the drive from Rotorua to Lake Taupō?",
        aZh: "沿 5 號國道（SH5）行駛純車程約 1 小時 15 分鐘，途中可順路停靠地熱景觀或湖畔休息站，節奏相當輕鬆。",
        aEn: "About 1 hour 15 minutes along SH5, with easy geothermal and lakeside pull-outs along the way."
      }
    ],
    dining: [
      { nameEn: "Stratosfare / Rotorua Lakefront", nameZh: "羅托魯瓦湖畔景觀餐館", area: "Rotorua", img: B_IMGS.dining, noteZh: "適合在結束地熱或森林步道後悠閒用餐。", noteEn: "Relaxed Rotorua dining after geothermal and forest walks." },
      { nameEn: "Capers Cafe", nameZh: "羅托魯瓦在地人氣早午餐館", area: "Rotorua", img: B_IMGS.remote, noteZh: "品項豐富、早晨出發前喝咖啡吃早餐很順手。", noteEn: "Generous breakfast and espresso before heading south." },
      { nameEn: "The Jolly Good Fellows", nameZh: "陶波湖畔輕鬆餐館", area: "Lake Taupō", img: B_IMGS.locals, noteZh: "陶波湖散步後享用熱食與飲品的在地據點。", noteEn: "Casual lakefront plates and drinks in Taupō." }
    ],
    stays: [
      { nameEn: "Pullman Rotorua", nameZh: "羅托魯瓦鉑爾曼飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Millennium Hotel Rotorua", nameZh: "羅托魯瓦千禧飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Hilton Lake Taupo", nameZh: "陶波湖希爾頓飯店", regionZh: "陶波湖", regionEn: "Lake Taupō" }
    ]
  },
  11: {
    slug: "how-many-days-new-zealand-7-10-14-tradeoffs",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "西海岸冰川與雨林公路",
    perspectiveEn: "West Coast Glaciers & Haast Pass",
    date: "2026-04-30",
    titleZh: "西海岸冰川與雨林公路：法蘭茲約瑟夫、福斯冰川與哈斯特通道（Haast Pass）移動節奏",
    titleEn: "West Coast Glaciers & Rainforest Highway: Franz Josef, Fox Glacier & Haast Pass Pacing",
    summaryZh: "西海岸雨量豐沛、天氣多變，將冰川直升機排在行程前段並為哈斯特通道單線橋與彎道留足餘裕。",
    summaryEn: "Schedule weather-sensitive glacier flights early and leave plenty of margin for Haast Pass bridges and bends.",
    geoFactZh: "紐西蘭南島西海岸（West Coast）雨量充沛、山海落差大，法蘭茲約瑟夫冰川（Franz Josef）與福斯冰川（Fox Glacier）一帶的冰川健行或直升機飛行高度仰賴天氣，橫越哈斯特通道（Haast Pass）則需留意彎道、單線橋與當日路況。",
    geoFactEn: "New Zealand's West Coast combines rainforest, sea cliffs, and glaciers—Franz Josef and Fox Glacier heli-hikes depend heavily on clear skies, while Haast Pass requires unhurried driving across bends and one-lane bridges.",
    sections: [
      {
        headingZh: "法蘭茲約瑟夫（Franz Josef）與福斯冰川（Fox Glacier）有什麼不同？",
        headingEn: "Franz Josef vs. Fox Glacier: Village Pace & Ice Access",
        bodyZh: "· <strong>法蘭茲約瑟夫（Franz Josef）</strong>：小鎮機能、餐館與雨林度假村選擇較集中，適合把冰川飛行、森林步道與晚間休息串在一起。<br>· <strong>福斯冰川（Fox Glacier）</strong>：小鎮尺度更小、步調安靜，鄰近馬瑟森湖（Lake Matheson），晴朗清晨的雪山湖面鏡像倒影極具留白感。<br>· <strong>冰川現況與靠近方式</strong>：受冰川消退與安全限制影響，目前無法像過去那樣步行走到冰舌腳下摸冰，多數近距離踏上冰面或探索冰裂隙的行程皆須搭乘直升機降落冰面；出發前可比對 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">法蘭茲約瑟夫與福斯冰川直升機體驗</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">西海岸冰川與雨林行程總覽</a>。",
        bodyEn: "· <strong>Franz Josef</strong>: More concentrated dining, rainforest lodges, and heli bases.<br>· <strong>Fox Glacier</strong>: Quieter village pace right next to Lake Matheson's mirror reflections.<br>· <strong>Ice access reality</strong>: Due to glacier retreat, stepping onto the ice requires a helicopter landing—compare <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Franz Josef & Fox heli-hikes</a> and <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">West Coast tours</a> ahead."
      },
      {
        headingZh: "怎麼去？冰川直升機健行流程與能看到什麼？",
        headingEn: "Getting There, Heli-Hike Flow & What You See",
        bodyZh: "· <strong>交通動線</strong>：自駕沿南島西岸 6 號國道（SH6）推進——由北邊霍基蒂卡（Hokitika）南下，或由瓦納卡（Wānaka）翻越哈斯特通道北上；沿途彎道與單線橋密集，切忌把西岸當成兩小時經過的趕路帶。<br>· <strong>行程三步驟</strong>：基地報到領取冰爪與防風裝備、依當日雲底與風速搭直升機起飛飛越冰瀑降落冰面、最後由專業嚮導帶領穿冰爪行走於藍白冰裂隙與融水溪流間再飛返基地。<br>· <strong>獨特視覺落差</strong>：藍白冰川、U 型山谷緊鄰濃綠潮濕溫帶雨林與塔斯曼海，這種「冰、林、海」短距離交會是西海岸獨有記憶。",
        bodyEn: "· <strong>Route</strong>: Drive SH6 south from Hokitika or north from Wānaka over Haast Pass—never treat glacier country as a quick pass-through.<br>· <strong>Heli-hike flow</strong>: Check in for crampons and shells, fly above icefalls to land on the upper glacier, and follow guides across blue crevasses and meltwater channels.<br>· <strong>The contrast</strong>: Ice, temperate rainforest, and Tasman Sea meeting within minutes is uniquely West Coast."
      },
      {
        headingZh: "橫越哈斯特通道（Haast Pass）：導遊帶領、沿路風景與時間抓法",
        headingEn: "Crossing Haast Pass: Guided Pacing, Scenery & Drive Time",
        bodyZh: "· <strong>路線與導覽節奏</strong>：SH6 哈斯特通道串聯西海岸與瓦納卡湖區，穿越雨林、河谷與高山隘口。參加當地小團或包車時，導遊會先核對氣象與道路通報，並只挑選有合法停車位的瀑布與短步道停留，確保日落前離開彎道山區。<br>· <strong>沿路風景與時間</strong>：由西岸低海拔蕨類雨林一路爬升，過隘口後轉為開闊的哈威亞湖（Lake Hāwea）與瓦納卡湖草原。哈斯特至瓦納卡純車程約 2 小時（約 140 公里），加上瀑布與短步道停留建議抓半天至 3.5–6 小時；提前安排 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">南島自駕租車</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">西海岸與瓦納卡沿線住宿</a> 最從容。",
        bodyEn: "· <strong>Guided pacing</strong>: Guides check live SH6 alerts and stop only at safe waterfall lookouts so you clear mountain bends before dusk.<br>· <strong>Timing</strong>: Haast to Wānaka is ~140 km (~2 hours non-stop), best enjoyed over 3.5–6 hours with waterfall walks as rainforest opens into Lake Hāwea and Wānaka—book your <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">rental car</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">rainforest/lake stays</a> ahead."
      },
      {
        headingZh: "直升機搭乘注意、洋蔥式防風穿搭與雨林氣候提醒",
        headingEn: "Helicopter Safety, Layering & Rainforest Weather",
        bodyZh: "· <strong>直升機安全與天氣彈性</strong>：飛行完全看當日雲層與風速，務必排在西岸前段天數保留候補空間；登機聽從指示避開旋翼並收妥帽子等鬆脫物，預約時如實填寫體重申報。<br>· <strong>防風防水洋蔥式穿搭</strong>：外層穿防風防水衝鋒外套、中層搭刷毛或輕羽絨、下身穿快乾防風長褲（避免牛仔褲濕了又冷又難乾），並備妥毛帽、手套、太陽眼鏡（冰面反光強）、防曬乳與抓地力好的健行鞋襪。<br>· <strong>雨林健行與通訊備援</strong>：西岸步道雨後木棧道與樹根濕滑，放慢腳步且遇雨可彈性改走短程雨林步道或泡溫泉；途中備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 隨時確認飛行通知與路況。",
        bodyEn: "· <strong>Heli safety</strong>: Book flights on your first West Coast day for weather flexibility, secure loose hats, and declare accurate weights.<br>· <strong>What to wear</strong>: Waterproof wind shell, warm mid-layer, quick-dry trousers (never jeans), beanie, gloves, sunglasses for ice glare, and grippy hiking boots.<br>· <strong>Rainy-day pivot</strong>: Wet roots get slick—slow down and pivot to short rainforest walks or hot pools, keeping <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIM active for flight updates."
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "WEST COAST GLACIERS & HAAST PASS · 6 STOPS",
      titleZh: "西海岸冰川與哈斯特通道 6 大必訪健行與體驗地標",
      titleEn: "6 Signature West Coast Glacier & Rainforest Highway Stops",
      introZh: "結合直升機冰川健行、鏡面湖泊與溫帶雨林瀑布步道，每張卡片整理所需時間、亮點與對應行程入口。",
      introEn: "Six glacier flights, mirror-lake walks, and rainforest waterfall stops with timing notes, maps, and direct tour links.",
      items: [
        { nameEn: "Franz Josef Glacier Heli-Hike", regionZh: "法蘭茲約瑟夫 · 3–4 小時", regionEn: "Franz Josef · 3–4 hrs", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Franz Josef.jpg"), descZh: "搭直升機越過溫帶雨林直接降落冰川高處，穿冰爪隨專業嚮導穿越藍冰裂隙與冰洞地形。", descEn: "Fly over rainforest straight onto the ice, exploring blue crevasses and ice caves with a glacier guide.", mapQuery: "Franz Josef Glacier New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Franz%20Josef%20Glacier%20Heli%20Hike%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_westcoast" },
        { nameEn: "Fox Glacier Heli-Hike & Valley", regionZh: "福斯冰川 · 3–4 小時", regionEn: "Fox Glacier · 3–4 hrs", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Fox Glacier2.jpg"), descZh: "步調較安靜的冰川小鎮據點，可安排直升機冰面健行或高空雪降飛行，近距離感受冰河尺度。", descEn: "Quieter glacier village offering dramatic heli-hikes and alpine snow landings high on Fox Glacier.", mapQuery: "Fox Glacier New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Fox%20Glacier%20Heli%20Hike%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_westcoast" },
        { nameEn: "Lake Matheson Mirror Walk", regionZh: "馬瑟森湖 · 1.5 小時", regionEn: "Fox Glacier · 1.5 hrs", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Fox Glacier3.jpg"), descZh: "全長 2.6 公里平緩環湖林道，無風清晨能拍出庫克山與塔斯曼山倒映深色湖面的經典鏡像。", descEn: "Flat 2.6 km forest loop famous for still-morning mirror reflections of Aoraki and Mt Tasman.", mapQuery: "Lake Matheson Fox Glacier New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Lake%20Matheson%20Fox%20Glacier%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_westcoast" },
        { nameEn: "Roberts Point Track", regionZh: "雨林吊橋 · 5 小時", regionEn: "Franz Josef · 5 hrs", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Franz Josef 2026-12-07 下午2.06.49.jpg"), descZh: "來回 12.3 公里進階健行，穿越多座懸索吊橋與原始溫帶雨林，登高俯瞰法蘭茲約瑟夫冰川全景。", descEn: "Rewarding 12.3 km return hike across suspension bridges to an elevated panorama of Franz Josef Glacier.", mapQuery: "Roberts Point Track Franz Josef New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Franz%20Josef%20Glacier%20Walk%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_westcoast" },
        { nameEn: "Blue Pools Track", regionZh: "哈斯特通道 · 1 小時", regionEn: "Haast Pass · 1 hr", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Fox Glacier4.jpg"), descZh: "來回 3 公里平緩林道接雙吊橋，俯瞰冰川融水匯入清澈見底的藍綠色深潭，是 SH6 必停中繼點。", descEn: "Easy 3 km beech-forest walk to suspension bridges hovering over crystal-clear turquoise glacier pools.", mapQuery: "Blue Pools Track Haast Pass New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Wanaka%20Haast%20Pass%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_westcoast" },
        { nameEn: "Thunder Creek & Fantail Falls", regionZh: "雨林瀑布 · 15 分鐘", regionEn: "Haast Pass · 15 min", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/Fox Glacier6.jpg"), descZh: "哈斯特通道沿線最親民的短程雨林步道，僅需 5 至 10 分鐘即可近賞 28 公尺高落差瀑布與蕨類森林。", descEn: "Effortless 5–10 minute rainforest walks off SH6 to a 28-metre waterfall framed by lush ferns.", mapQuery: "Thunder Creek Falls Haast Pass New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=West%20Coast%20Glaciers%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_westcoast" }
      ]
    },
    faqs: [
      {
        qZh: "冰川直升機行程如果遇到天氣取消怎麼辦？",
        qEn: "What happens if a glacier helicopter flight is cancelled due to weather?",
        aZh: "多數業者會依當日氣象與安全標準調整或退款，建議出發前確認最新條款，並預備雨林步道或湖畔散步等備案。",
        aEn: "Operators reschedule or refund according to safety conditions—check booking terms ahead and keep rainforest tracks or lake walks as backups."
      }
    ],
    dining: [
      { nameEn: "Alice May", nameZh: "法蘭茲約瑟夫冰川小鎮餐酒館", area: "Franz Josef", img: B_IMGS.routes, noteZh: "冰川小鎮裡氣氛溫暖、份量實在的晚餐據點。", noteEn: "Warm, hearty West Coast dinner staple in Franz Josef." },
      { nameEn: "The Westhaven", nameZh: "西海岸公路沿線餐館", area: "West Coast", img: B_IMGS.dining, noteZh: "適合雨林公路移動途中停靠享用熱食。", noteEn: "Welcoming hot meal stop along the rainforest highway." },
      { nameEn: "Haast World Heritage Hotel Dining", nameZh: "哈斯特通道補給餐飲點", area: "Haast", img: B_IMGS.locals, noteZh: "進入哈斯特通道前後補充熱飲與餐食的實用站點。", noteEn: "Practical meal and coffee stop before or after Haast Pass." }
    ],
    stays: [
      { nameEn: "Te Waonui Forest Retreat", nameZh: "法蘭茲約瑟夫雨林精品度假村", regionZh: "法蘭茲約瑟夫", regionEn: "Franz Josef" },
      { nameEn: "Rainforest Retreat", nameZh: "法蘭茲約瑟夫雨林木屋旅宿", regionZh: "法蘭茲約瑟夫", regionEn: "Franz Josef" },
      { nameEn: "Heartland Hotel Fox Glacier", nameZh: "福斯冰川中心飯店", regionZh: "福斯冰川", regionEn: "Fox Glacier" }
    ]
  },
  12: {
    slug: "new-zealand-seasons-daylight-weather-flexibility",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "峽灣與南境海岸",
    perspectiveEn: "Fiordland & Southern Coast",
    date: "2026-05-02",
    titleZh: "峽灣與南境海岸：米佛峽灣（Milford Sound）當日往返或住蒂阿瑙（Te Anau）？",
    titleEn: "Milford Sound Day Trip vs. Staying in Te Anau: Pacing SH94 & Fiord Cruises",
    summaryZh: "住蒂阿瑙能大幅縮短 SH94 清晨與傍晚車程，出發前核對高山段路況並帶妥甲板防風外套。",
    summaryEn: "Overnighting in Te Anau trims hours off the SH94 drive and gets you onto Milford Sound cruises without dusk fatigue.",
    geoFactZh: "前往米佛峽灣（Milford Sound）時，住在蒂阿瑙（Te Anau）能大幅縮短清晨與傍晚的單程車程，比直接從皇后鎮當日來回輕鬆許多；94 號公路（Milford Road）高山段易有雪況、落石或起霧，出發前務必核對最新道路資訊。",
    geoFactEn: "Base yourself in Te Anau to cut the Milford Sound drive in half compared with a Queenstown day trip, and always check SH94 alpine road alerts before departing.",
    sections: [
      {
        headingZh: "行程怎麼排最順？住蒂阿瑙與親子行程亮點",
        headingEn: "Best Pacing: Overnighting in Te Anau & Family Highlights",
        bodyZh: "· <strong>住蒂阿瑙 1 至 2 晚最從容</strong>：前一日下午從皇后鎮慢慢開到蒂阿瑙湖畔入住、加滿油並在超市備妥隔天早午餐與飲水；隔天一早沿 94 號公路（SH94）進入峽灣國家公園，沿途從容停靠觀景台與短步道，搭完峽灣遊船後不必摸黑趕長途山路。若時間有限必須當日往返，務必極早出發並精簡中途停留。<br>· <strong>適合親子看的亮點</strong>：蒂阿瑙湖岸草地放電、SH94 沿線溪谷與瀑布觀察、遊船甲板看陡峭岩壁與飛瀑水氣，每天挑 1 至 2 個主力點即可，記得幫孩子帶妥甲板防風保暖層與暈船備案。出發前可先比對 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 峽灣遊船與南境行程</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與住宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 蒂阿瑙湖畔旅宿</a>。",
        bodyEn: "· <strong>Stay 1–2 nights in Te Anau</strong>: Arrive the afternoon before to refuel and buy picnic supplies, then drive SH94 refreshed the next morning without a dark mountain return.<br>· <strong>Family highlights</strong>: Lake Te Anau lawns, SH94 waterfalls, and cliffside cruise decks—pack windproof layers for kids and compare <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide cruises</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com Te Anau stays</a>."
      },
      {
        headingZh: "米佛峽灣現場看點，以及合法野餐與推薦營地清單",
        headingEn: "Milford Sound Highlights, Legal Picnics & Recommended Campsites",
        bodyZh: "· <strong>米佛峽灣（Milford Sound）現場看點</strong>：峽灣由古代冰河深切而成，最具代表性的是直插水面的教冠峰（Mitre Peak）、高達百公尺的史特靈瀑布（Stirling Falls）與鮑文瀑布（Bowen Falls）；雨天時兩側岩壁更會湧現數十道臨時飛瀑，航行途中常有機會在礁岩與水面遇見紐西蘭毛皮海豹與海豚。<br>· <strong>合法野餐與推薦合法營地</strong>：SH94 沿線停車灣與野餐區可臨停野餐（務必帶走垃圾），但峽灣國家公園嚴禁路邊隨處過夜。開露營車建議提前預約合法營地：<strong>Milford Sound Lodge Campervan Park</strong>（米佛峽灣內唯一附 240V 插電位與熱水衛浴的營地，旺季極搶手）、<strong>Cascade Creek DOC Campsite</strong>（SH94 沿線鄰近埃格林頓谷地的保育部自然營地），或回到蒂阿瑙入住設施齊全的 <strong>Te Anau Lakeview Holiday Park</strong> 與 <strong>Tasman Holiday Parks - Te Anau</strong> 補水、排污與洗烘衣物。",
        bodyEn: "· <strong>Milford Sound highlights</strong>: Carved by ancient glaciers, the fiord pairs sheer Mitre Peak with Stirling and Bowen Falls—rain triggers dozens of temporary cliffside waterfalls, with fur seals and dolphins often spotted along the cruise.<br>· <strong>Legal picnics & recommended campsites</strong>: Enjoy picnics at marked SH94 laybys (pack out all rubbish), and always stay overnight at legal camps: <strong>Milford Sound Lodge Campervan Park</strong> (the only powered site inside Milford—book early), <strong>Cascade Creek DOC Campsite</strong> along SH94, or full-service <strong>Te Anau Lakeview Holiday Park</strong> and <strong>Tasman Holiday Parks - Te Anau</strong>."
      },
      {
        headingZh: "開起來會很累嗎？駕駛疲勞度與真實時間預估",
        headingEn: "Driver Fatigue & Realistic Time Buffers",
        bodyZh: "從皇后鎮單程前往米佛峽灣約 280 至 290 公里，受限於 SH94 多彎山路、單線橋、荷馬隧道單向放行與無訊號路段，單程實際行車常超過 3.5 至 4.5 小時（不含拍照休息），整天往返對專注力是一大考驗。除純車程外務必多抓 1 至 2 小時停靠與起霧緩衝，把「蒂阿瑙往米佛峽灣單程」當作半日慢行，避免回程壓在天黑後。",
        bodyEn: "Queenstown to Milford Sound is 280–290 km (3.5–4.5+ hours each way before stops) across winding passes, Homer Tunnel queues, and dead-signal zones. Add 1–2 hours of buffer and treat Te Anau to Milford as a relaxed half-day leg."
      },
      {
        headingZh: "公路臨檢測速、安全注意與 SH94 沿途停靠點",
        headingEn: "Speed Checks, Road Safety & Key SH94 Stops",
        bodyZh: "· <strong>臨檢與測速</strong>：紐西蘭公路常有警方酒駕／超速臨檢與移動式測速照相，務必遵守速限、繫妥安全帶並開啟近光燈；進 SH94 高山段前先查即時路況與冬季雪鏈通報。<br>· <strong>沿途值得停靠方向</strong>：蒂阿瑙湖畔（出發前散步調節奏）、SH94 沿線合法觀景台與森林溪谷（不占用車道或盲彎）、以及荷馬隧道（Homer Tunnel）前後高山谷地（配合單向放行指示與拉開車距）。進入峽灣無訊號區前，先在蒂阿瑙透過 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 下載離線地圖。",
        bodyEn: "· <strong>Enforcement & alerts</strong>: Watch speed limits, seatbelts, and police alcohol/speed checks, and verify live SH94 avalanche or snow-chain notices.<br>· <strong>Key stops</strong>: Te Anau Lakefront, marked SH94 rainforest/waterfall lookouts, and the alpine valley around Homer Tunnel—cache offline maps on <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> before leaving town."
      }
    ],
    faqs: [
      {
        qZh: "下雨天搭米佛峽灣遊船還值得去嗎？",
        qEn: "Is a Milford Sound cruise still worth taking in the rain?",
        aZh: "雨天時山壁常會出現許多臨時小瀑布，水氣與雲霧交織出另一種峽灣氛圍，只要做好防風防雨準備即可。",
        aEn: "Yes—rain activates dozens of temporary cliffside waterfalls and misty peaks; just pack waterproof layers."
      }
    ],
    dining: [
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典手工鹹派店", area: "Te Anau", img: B_IMGS.locals, noteZh: "清晨出發前往峽灣前順路買份熱鹹派的必停小店。", noteEn: "Classic hot pies to grab before heading up Milford Road." },
      { nameEn: "The Fat Duck", nameZh: "蒂阿瑙在地人氣餐酒館", area: "Te Anau", img: B_IMGS.dining, noteZh: "結束峽灣行程後在蒂阿瑙吃頓踏實晚餐的好選擇。", noteEn: "Hearty Southland dinner spot after returning from the fiord." },
      { nameEn: "Fiordland Lodge Dining", nameZh: "峽灣湖景莊園餐飲空間", area: "Te Anau", img: B_IMGS.remote, noteZh: "面向蒂阿瑙湖景的沉穩餐桌體驗。", noteEn: "Unhurried lakeview dining overlooking Lake Te Anau." }
    ],
    stays: [
      { nameEn: "Fiordland Lodge", nameZh: "峽灣湖景原木莊園", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Distinction Te Anau Hotel & Villas", nameZh: "蒂阿瑙尊貴飯店與別墅", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Radisson Hotel Queenstown", nameZh: "皇后鎮麗笙飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  13: {
    slug: "new-zealand-without-a-car-trains-buses-tours",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "皇后鎮戶外活動與慢活",
    perspectiveEn: "Queenstown Adventure & Pacing",
    date: "2026-05-04",
    titleZh: "皇后鎮戶外活動與節奏：高空彈跳、噴射快艇、纜車與湖畔慢活怎麼搭？",
    titleEn: "Queenstown Pacing: Balancing Bungy, Jet Boats & Gondola Rides with Lakefront Calm",
    summaryZh: "每天最多排一項高張力戶外體驗，穿插湖畔散步、箭鎮咖啡與夕陽纜車，讓皇后鎮行程更有層次。",
    summaryEn: "Cap high-adrenaline activities at one per day and balance them with lakeside walks, Arrowtown coffee, and sunset gondola views.",
    geoFactZh: "皇后鎮（Queenstown）集結了高空彈跳、高空跳傘、噴射快艇、天際纜車與湖畔步道，建議將高張力活動與湖畔散步、酒莊或小鎮咖啡交錯安排，每天最多排一項主力戶外體驗，避免體力與感官過度疲勞。",
    geoFactEn: "Queenstown packs bungy, skydiving, jet boats, and gondola rides into one valley—limit intense activities to one per day and alternate with lakeside walks and cafes.",
    sections: [
      {
        headingZh: "高空彈跳、噴射快艇與天際纜車：特色、高度與安全觀察",
        headingEn: "Bungy, Jet Boats & Skyline Gondola: Highlights & Safety",
        bodyZh: "· <strong>高空彈跳（Bungy Jumping）</strong>：卡瓦勞大橋（Kawarau Bridge，約 43 公尺）與落差更高的內維斯峽谷（Nevis）最具代表性；正規業者皆有嚴格裝備檢查、體重與健康評估，並受當日風速影響，起跳前聽從指示即可。<br>· <strong>噴射快艇（Jet Boating）</strong>：在沙特歐瓦河（Shotover River）或達特河（Dart River）淺水峽谷高速疾駛與 360 度甩尾，感官刺激但不必承受高空墜落壓力；務必穿好救生衣、抓緊扶手並備妥防風外套。<br>· <strong>天際纜車（Skyline Gondola）</strong>：登上鮑勃峰（Bob's Peak）俯瞰皇后鎮與瓦卡蒂普湖，並可搭配滑板車（Luge），是各年齡層皆宜的低門檻視野據點；強風或雷雨時可能調整營運。<br>· <strong>歐美 vs. 亞洲旅人觀察</strong>：歐美長線旅人常密集串聯極限運動、山地車與健行；亞洲旅人則偏好將天際纜車、蒸汽船與一項指標刺激體驗結合拍照與慢旅。可提前比對 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 皇后鎮戶外票券</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 皇后鎮行程門票</a>。",
        bodyEn: "· <strong>Bungy</strong>: Kawarau Bridge (43m) and Nevis Canyon offer iconic freefalls under strict weight/safety checks and wind limits.<br>· <strong>Jet Boating</strong>: Shotover and Dart River canyons deliver high-speed 360° spins without height anxiety—wear a windproof shell.<br>· <strong>Skyline Gondola</strong>: Bob's Peak panoramic views plus Luge tracks suit every age group. Compare slots on <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a> and <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>."
      },
      {
        headingZh: "獨旅、親子與情侶路線規劃：每天一項主力體驗最從容",
        headingEn: "Solo, Family & Couples Pacing Across 3–4 Days",
        bodyZh: "· <strong>獨旅（3 天 2 夜）</strong>：Day 1 瓦卡蒂普湖畔散步配黃昏天際纜車；Day 2 上午挑一項主力挑戰（噴射快艇或高空彈跳），下午湖岸放空降溫；Day 3 晨間步道後銜接瓦納卡或蒂阿瑙。<br>· <strong>親子（3 至 4 天）</strong>：以湖畔草地放電、天際纜車、湖上蒸汽船與箭鎮平緩林蔭小徑為主，避開高張力連排（極限項目多有年齡與體重限制）。<br>· <strong>情侶（3 至 4 天）</strong>：少換飯店連住面湖景觀房，將預算留給雙人噴射快艇或峽谷湯屋，再安排一天箭鎮與酒莊山谷漫遊。住宿與跨城交通可搭配 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 皇后鎮旅宿</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 精選住宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 租車與交通</a>。",
        bodyEn: "· <strong>Solo (3 days)</strong>: Day 1 lake walk and sunset gondola; Day 2 one headline thrill plus quiet lakefront recovery; Day 3 morning track before heading on.<br>· <strong>Family (3–4 days)</strong>: Focus on lawns, Skyline Gondola, steamship cruises, and Arrowtown.<br>· <strong>Couples (3–4 days)</strong>: Stay put in one lakeview room via <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a> or <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, pairing one shared thrill with hot pools and vineyards via <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>."
      },
      {
        headingZh: "露營車湖畔慢活停靠點與夜間合法過夜營地",
        headingEn: "Campervan Lakeside Day Stops & Legal Overnight Camps",
        bodyZh: "· <strong>白天合法停車看景方向</strong>：<strong>Queenstown Gardens</strong>（<a href=\"https://www.google.com/maps/search/?api=1&query=Queenstown+Gardens\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）、<strong>Frankton Arm / Lake Hayes</strong>（<a href=\"https://www.google.com/maps/search/?api=1&query=Lake+Hayes+Queenstown\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）與瓦卡蒂普湖南岸 <strong>Kingston</strong>（<a href=\"https://www.google.com/maps/search/?api=1&query=Kingston+Lake+Wakatipu\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#141514] hover:opacity-70 whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>）沿線合法停車灣，適合白天停妥後步行賞湖。<br>· <strong>夜間合法過夜營地</strong>：皇后鎮市區與湖畔嚴禁隨處過夜，露營車建議提前預訂皇后鎮、Frankton、箭鎮或 Kingston 合法假日公園（Holiday Park），240V 插電、洗烘衣與排污最省心；並備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 即時確認場次與營位。",
        bodyEn: "· <strong>Daytime lake stops</strong>: Park in legal bays at <strong>Queenstown Gardens</strong>, <strong>Frankton Arm / Lake Hayes</strong>, or <strong>Kingston</strong> for scenic walks.<br>· <strong>Overnight camps</strong>: Overnight roadside parking is strictly banned—book a legal Holiday Park around Queenstown, Frankton, Arrowtown, or Kingston for 240V power and dump stations, with <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs ready."
      }
    ],
    faqs: [
      {
        qZh: "高空彈跳、噴射快艇和天際纜車，第一次去皇后鎮怎麼排才不會太累？",
        qEn: "How should first-timers pace bungy, jet boating, and the Skyline Gondola in Queenstown?",
        aZh: "建議每天最多排一項主力戶外體驗，把高刺激或體力消耗較大的項目（如高空彈跳、噴射快艇）與天際纜車、湖畔散步交錯安排，並留出午後休息與天氣彈性。",
        aEn: "Cap headline thrills at one per day, alternating bungy or jet boating with the Skyline Gondola, lakeside walks, and afternoon buffers."
      },
      {
        qZh: "高空彈跳、噴射快艇與纜車各自的特色與主要風險是什麼？",
        qEn: "What are the main differences and weather risks across bungy, jet boats, and the gondola?",
        aZh: "高空彈跳主打高空落差與強烈心理衝擊；噴射快艇主打河道高速與轉向水花；天際纜車主打高處俯瞰湖山與低門檻體驗。三者都會受到風速、雨霧或營運條件影響，並需遵守裝備、體重／年齡與安全指示。",
        aEn: "Bungy delivers vertical freefall, jet boats deliver fast canyon spins, and the gondola offers accessible panoramic views—all depend on wind/weather and safety rules."
      },
      {
        qZh: "開露營車可以在皇后鎮湖邊隨便停下來過夜看風景嗎？",
        qEn: "Can campervans freedom camp overnight by the lake in Queenstown?",
        aZh: "不行。湖畔與市區周邊有嚴格的停車與過夜露營規範，白天可在合法停車處短暫停靠散步，晚上則應前往合法的假日公園或符合規定的營地過夜，避免罰單或安全風險。",
        aEn: "No—strict bylaws prohibit roadside overnighting; enjoy legal bays by day and book a licensed Holiday Park or designated campsite at night."
      }
    ],
    dining: [
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.dining, noteZh: "靠近市區坡道，適合活動前後吃份清爽早午餐。", noteEn: "Bright hillside cafe ideal before or after morning outings." },
      { nameEn: "The Stoaker Room", nameZh: "皇后鎮橡木桶燻烤餐酒", area: "Queenstown", img: B_IMGS.locals, noteZh: "適合夜晚放慢步調享用餐酒料理。", noteEn: "Unhurried barrel-smoked plates and Central Otago wine." },
      { nameEn: "Vudu Cafe & Larder", nameZh: "皇后鎮湖畔人氣早午餐", area: "Queenstown", img: B_IMGS.remote, noteZh: "湖邊喝咖啡與吃早午餐的經典老字號。", noteEn: "Classic lakefront spot for espresso and hearty brunch." }
    ],
    stays: [
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖景飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Hilton Queenstown Resort & Spa", nameZh: "皇后鎮希爾頓度假飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Millbrook Resort", nameZh: "箭鎮米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" }
    ]
  },
  14: {
    slug: "nz-right-hand-drive-one-lane-bridges-gravel",
    cat: "locals",
    perspective: "field",
    perspectiveZh: "酒莊與美食慢旅",
    perspectiveEn: "Wine Regions & Slow Dining",
    date: "2026-05-06",
    titleZh: "紐西蘭酒莊與美食慢旅：中奧塔哥（Central Otago）、霍克斯灣與馬爾堡怎麼逛？",
    titleEn: "New Zealand Wine & Slow Dining: Touring Central Otago, Hawke's Bay & Marlborough",
    summaryZh: "認識紐西蘭三大葡萄酒產區風土，透過包車或導覽解決不酒駕移動，把時間留給葡萄園餐桌。",
    summaryEn: "Explore Central Otago, Marlborough, and Hawke's Bay by guided tour or shuttle so everyone can savour vineyard lunches safely.",
    geoFactZh: "紐西蘭葡萄酒產區各有風土特色，中奧塔哥（Central Otago）以高山葡萄園與黑皮諾聞名，馬爾堡（Marlborough）以白蘇維濃與海岸景觀見長，霍克斯灣（Hawke's Bay）則融合酒莊、果園與 Art Deco 街區；安排酒莊行程時務必先規劃不酒駕的移動方式。",
    geoFactEn: "Central Otago excels in alpine Pinot Noir, Marlborough in crisp Sauvignon Blanc, and Hawke's Bay in orchards and Art Deco charm—always arrange safe, car-free transport when tasting.",
    sections: [
      {
        headingZh: "霍克斯灣三大亮點：酒莊產區、果園農產與 Art Deco 街區",
        headingEn: "Hawke's Bay's Three Pillars: Wineries, Orchards & Art Deco Streets",
        bodyZh: "· <strong>酒莊與產區氛圍</strong>：霍克斯灣日照充足、氣候溫暖，涵蓋納皮爾（Napier）、黑斯廷斯（Hastings）、哈夫洛克諾斯（Havelock North）與 Te Awanga 海岸一帶。許多酒莊結合葡萄園庭園與餐廳，品酒務必事前安排包車、酒莊導覽接駁或單車路線，嚴守酒後不駕車。<br>· <strong>果園、農產與週末市集</strong>：盛產蘋果、梨子、核果與蜂蜜，週末農夫市集適合採買當季水果與酸種麵包野餐；實際造訪果園時留意開放季節與採摘規範。<br>· <strong>1931 Art Deco 建築街區</strong>：納皮爾市中心保存密集的裝飾藝術（Art Deco）幾何立面與色彩，漫步市區並接續 Marine Parade 海濱步道，就能感受海濱小城的歷史溫度。可提前瀏覽 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 北島與霍克斯灣體驗</a> 與 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程票券</a>。",
        bodyEn: "· <strong>Wineries</strong>: Sunlit estates across Napier, Hastings, Havelock North, and Te Awanga pair cellar doors with garden dining—always arrange shuttles or guided tours.<br>· <strong>Orchards & markets</strong>: Weekend farmers' markets showcase apples, stone fruit, honey, and sourdough.<br>· <strong>Art Deco Napier</strong>: Stroll 1931 geometric facades and Marine Parade, pairing with <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide Hawke's Bay tours</a> and <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com tickets</a>."
      },
      {
        headingZh: "霍克斯灣一日遊怎麼走？建築、酒莊與高處觀景動線",
        headingEn: "One-Day Hawke's Bay Flow: Napier, Vineyards & Te Mata Peak",
        bodyZh: "· <strong>上午｜Art Deco 街區散步與早咖啡</strong>：從納皮爾市中心出發，看建築立面配一杯 Flat White，順便確認當日酒莊與步道開放狀況。<br>· <strong>中午｜酒莊午餐或產區餐桌</strong>：往黑斯廷斯、哈夫洛克諾斯或海岸酒莊區移動，透過接駁或指定不開車駕駛悠閒享用庭園午餐。<br>· <strong>下午｜果園市集、Te Mata Peak 與海濱吹風</strong>：依季節逛農產市集或登高 Te Mata Peak 俯瞰平原與海岸，傍晚前回到 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 或 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 納皮爾與霍克斯灣旅宿</a> 休息。",
        bodyEn: "· <strong>Morning</strong>: Coffee and Art Deco architecture walk in central Napier.<br>· <strong>Midday</strong>: Sober-transport vineyard lunch around Hastings or Havelock North.<br>· <strong>Afternoon</strong>: Seasonal orchard stops, Te Mata Peak views, and Marine Parade breezes before returning to <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> or <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com stays</a>."
      },
      {
        headingZh: "親子路線與在地餐桌：海濱放電、寬敞草地酒莊與港灣晚餐",
        headingEn: "Family Pacing & Local Dining: Marine Parade, Estates & Ahuriri",
        bodyZh: "· <strong>帶孩子怎麼玩</strong>：納皮爾 Marine Parade 海濱步道平坦開闊，可搭配當地水族館、溫水泳池、公園野餐或特定季節的海岸生態導覽；挑有寬敞草地與戶外座位的親子友善酒莊，大人用餐時孩子也能自在活動。<br>· <strong>在地餐桌方向</strong>：酒莊餐桌可留意 Mission Estate Winery、Church Road Winery、Clearview Estate Winery 或 Black Barn（週末建議提前預約）；傍晚則推薦到納皮爾 Ahuriri 港灣周邊或哈夫洛克諾斯鎮中心吃晚餐。途中備妥 <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> 隨身 eSIM 隨時確認酒莊與餐廳訂位。",
        bodyEn: "· <strong>Families</strong>: Pair flat Marine Parade walks, the aquarium, and park picnics with lawn-equipped wineries so kids have room to play.<br>· <strong>Dining</strong>: Book estate tables at Mission Estate, Church Road, Clearview, or Black Barn ahead, and enjoy evening meals around Ahuriri harbour or Havelock North—backed by <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> eSIMs."
      }
    ],
    faqs: [
      {
        qZh: "霍克斯灣一天可以同時逛 Art Deco 街區與酒莊嗎？",
        qEn: "Can I visit both Napier's Art Deco district and Hawke's Bay wineries in one day?",
        aZh: "可以，納皮爾市中心、酒莊產區與周邊小鎮距離相對集中，只要把移動路線串順、提前預約熱門餐廳並安排好不酒駕的交通方式，一天就能兼顧建築散步與餐酒節奏。",
        aEn: "Yes—Napier, nearby estates, and Havelock North sit close together; book lunch ahead and arrange sober transport to enjoy both comfortably in a day."
      },
      {
        qZh: "帶小孩去霍克斯灣會不會覺得都在逛酒莊？",
        qEn: "Is Hawke's Bay enjoyable for families with kids?",
        aZh: "不會，只要把酒莊午餐搭配海濱步道、公園草地、水族館或自然景觀等親子友善點位，就能兼顧大人想吃的美食與孩子需要的活動空間。",
        aEn: "Very much so—pairing lawn-friendly winery lunches with Marine Parade, parks, the aquarium, and coastal sights keeps everyone happy."
      }
    ],
    dining: [
      { nameEn: "Mission Estate Winery", nameZh: "霍克斯灣歷史酒莊餐飲", area: "Napier / Hawke's Bay", img: B_IMGS.dining, noteZh: "結合歷史建築、葡萄園景觀與餐酒體驗的經典據點。", noteEn: "Historic Napier estate pairing heritage architecture with vineyard dining." },
      { nameEn: "Ahuriri Waterfront Dining", nameZh: "納皮爾海港區海濱咖啡與餐館", area: "Ahuriri, Napier", img: B_IMGS.locals, noteZh: "適合午後散步吹海風、喝杯咖啡或安排晚餐的順路區段。", noteEn: "Relaxed waterfront cafes and bistros along Napier's harbour." },
      { nameEn: "Havelock North & Hastings Bakeries", nameZh: "哈夫洛克諾斯／黑斯廷斯街區烘焙", area: "Havelock North / Hastings", img: B_IMGS.routes, noteZh: "串聯產區與山坡景觀時喝咖啡、吃輕食的好去處。", noteEn: "Village bakeries and coffee stops between wineries and Te Mata Peak." }
    ],
    stays: [
      { nameEn: "Napier & Hawke's Bay Selected Stays", nameZh: "納皮爾／霍克斯灣精選旅宿", regionZh: "霍克斯灣", regionEn: "Hawke's Bay" },
      { nameEn: "Pullman Rotorua", nameZh: "羅托魯瓦鉑爾曼飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" }
    ]
  }
};

window.BLOG_40_ARTICLES = RAW_40.map((r, idx) => {
  const [rawSlug, rawCat, rawDate, img, diningKey, stayKey, rawTitleZh, rawTitleEn, rawSummaryZh, rawSummaryEn, rawGeoFactZh, rawGeoFactEn] = r;
  const ov = FEATURED_5_OVERRIDES[idx] || FEATURED_11_15_MAP[idx] || FEATURED_16_20_MAP[idx] || FEATURED_21_25_MAP[idx] || FEATURED_26_30_MAP[idx] || FEATURED_31_35_MAP[idx] || FEATURED_36_40_MAP[idx];
  const slug = ov ? ov.slug : rawSlug;
  const cat = ov ? ov.cat : rawCat;
  const date = ov ? ov.date : rawDate;
  const titleZh = ov ? ov.titleZh : rawTitleZh;
  const titleEn = ov ? ov.titleEn : rawTitleEn;
  const summaryZh = ov ? ov.summaryZh : rawSummaryZh;
  const summaryEn = ov ? ov.summaryEn : rawSummaryEn;
  const geoFactZh = ov ? ov.geoFactZh : rawGeoFactZh;
  const geoFactEn = ov ? ov.geoFactEn : rawGeoFactEn;

  // 之後可自行替換此處 5 張大版面實景照網址（editorialPhotos: [{ url, altZh, altEn, captionZh, captionEn }]）
  const ARTICLE_1_LOCAL_PHOTOS = [
    encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/10-Day South Island1.jpg"),
    encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/10-Day South Island2.jpg"),
    encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/10-Day South Island3.jpg"),
    encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/10-Day South Island4.jpg"),
    encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/10-Day South Island5.jpg")
  ];
  const others = GALLERY_POOL.filter((g) => g.url !== img);
  const picked = [];
  for (let i = 0; i < 4; i++) {
    picked.push(others[(idx + i * 2) % others.length]);
  }
  const editorialPhotos =
    idx === 0
      ? ARTICLE_1_LOCAL_PHOTOS.map((u, pIdx) => ({
          url: u,
          altZh: `${titleZh} — 實景影像 0${pIdx + 1}`,
          altEn: `${titleEn} — Field photograph 0${pIdx + 1}`,
          captionZh: `0${pIdx + 1} · ${titleZh}`,
          captionEn: `0${pIdx + 1} · ${titleEn}`
        }))
      : [
          {
            url: img,
            altZh: `${titleZh} — 主視覺實景`,
            altEn: `${titleEn} — Lead field photograph`,
            captionZh: `01 · ${titleZh}`,
            captionEn: `01 · ${titleEn}`
          },
          ...picked.map((p, pIdx) => ({
            url: p.url,
            altZh: `${titleZh} — ${p.capZh}`,
            altEn: `${titleEn} — ${p.capEn}`,
            captionZh: `0${pIdx + 2} · ${p.capZh}`,
            captionEn: `0${pIdx + 2} · ${p.capEn}`
          }))
        ];
  const leadImg = idx === 0 ? ARTICLE_1_LOCAL_PHOTOS[0] : img;

  const perspective = ov ? ov.perspective : PERSPECTIVE_MAP[slug] || "field";
  const pLabel = PERSPECTIVE_LABELS[perspective] || PERSPECTIVE_LABELS.field;

  return {
    id: idx + 1,
    slug,
    cat,
    perspective,
    perspectiveZh: ov ? ov.perspectiveZh : pLabel.zh,
    perspectiveEn: ov ? ov.perspectiveEn : pLabel.en,
    date,
    img: leadImg,
    editorialPhotos,
    galleryImages: editorialPhotos,
    altZh: `${titleZh} — 紐西蘭現場紀實影像`,
    altEn: `${titleEn} — New Zealand field photography`,
    titleZh,
    titleEn,
    summaryZh,
    summaryEn,
    geoFactZh,
    geoFactEn,
    sections: ov ? ov.sections : buildReporterSections(perspective, cat, geoFactZh, geoFactEn),
    editorialShowcase: ov && ov.editorialShowcase ? ov.editorialShowcase : null,
    faqs: ov
      ? ov.faqs
      : [
          {
            qZh: `規劃「${titleZh}」時最常忽略的細節是什麼？`,
            qEn: `What detail is most often overlooked when planning "${titleEn}"?`,
            aZh: geoFactZh,
            aEn: geoFactEn
          },
          {
            qZh: "什麼季節最適合參考這篇筆記安排行程？",
            qEn: "Which season works best for this itinerary focus?",
            aZh: "紐西蘭春秋兩季（3–5 月與 9–11 月）氣溫宜人且人潮相對平緩；夏季（12–2 月）日照最長，冬季（6–8 月）則須加強保暖與雪地路況核對。",
            aEn: "Shoulder seasons (Mar–May and Sep–Nov) balance calm weather with fewer crowds; summer (Dec–Feb) offers long daylight, while winter (Jun–Aug) requires alpine road checks."
          }
        ],
    dining: ov ? ov.dining : DINING_POOLS[diningKey] || DINING_POOLS.south,
    stays: ov ? ov.stays : STAY_POOLS[stayKey] || STAY_POOLS.south
  };
});

// 第 41 至第 45 篇｜親子旅遊行程安排（SEO / GEO 深度長文版）
const EXTRA_FAMILY_41_45 = [
  {
    id: 41,
    slug: "family-south-island-7-day-queenstown-te-anau-wanaka",
    cat: "routes",
    perspective: "family",
    perspectiveZh: "親子行程安排・南島 7 天 6 夜",
    perspectiveEn: "Family Itinerary · 7-Day South Island",
    date: "2026-06-23",
    seoKeywords: ["紐西蘭親子行程 7 天", "南島親子自駕", "皇后鎮帶小孩行程", "蒂阿瑙米佛峽灣親子"],
    img: encodeURI("紐西蘭照片/首頁/South Island Glaciers & Alpine Lakes.jpg"),
    titleZh: "皇后鎮、蒂阿瑙與瓦納卡 7 天精華環線：獨旅、情侶與親子路線實錄",
    titleEn: "7-Day South Island Family Loop: Queenstown, Te Anau & Wānaka Without Long Mountain Drives",
    summaryZh: "以皇后鎮、蒂阿瑙與瓦納卡為核心三角，將單日車程壓在 1.5 至 3 小時內，直接對照獨旅、情侶與親子的 7 天行程與景點節奏。",
    summaryEn: "Focus on Queenstown, Te Anau, and Wānaka with 1.5–3 hour drives—comparing 7-day solo, couples, and family pacing side by side.",
    geoFactZh: "規劃 7 天 6 夜紐西蘭南島精華環線時，以皇后鎮（Queenstown）、蒂阿瑙（Te Anau）與瓦納卡（Wānaka）為核心三角最能避免長途拉車；將米佛峽灣（Milford Sound）安排於蒂阿瑙過夜隔日出發，單日純車程控制在 1.5 至 3 小時內，無論獨旅、情侶或親子家庭皆能兼顧湖泊、峽灣與休息節奏。",
    geoFactEn: "A 7-day South Island loop anchored on Queenstown, Te Anau, and Wānaka keeps daily drives within 1.5–3 hours; staying overnight in Te Anau before Milford Sound balances fiords, lakes, and rest for solo travellers, couples, and families.",
    sections: [
      {
        headingZh: "獨旅、情侶、親子 7 天節奏精簡對照表",
        headingEn: "7-Day Pacing Matrix: Solo vs. Couples vs. Family",
        bodyZh: "<p class=\"mb-4\">同一條「皇后鎮・蒂阿瑙・瓦納卡」7 天三角環線，三種旅伴的核心差異在於每日留白、步道強度與住宿房型取捨：</p><div class=\"overflow-x-auto my-5 border border-[#E2E5E3] rounded-none\"><table class=\"w-full text-left border-collapse text-sm leading-relaxed\"><thead><tr class=\"bg-[#141514] text-white text-xs tracking-wider\"><th class=\"py-3 px-4 font-semibold whitespace-nowrap border-r border-[#2B2F2D]\">天數與據點</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">單人獨旅（高彈性・深步道）</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">情侶同行（景觀餐桌・留白慢旅）</th><th class=\"py-3 px-4 font-semibold\">親子家庭（穩作息・少換宿）</th></tr></thead><tbody class=\"divide-y divide-[#E2E5E3] text-[#2B2F2D]\"><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 1–2<br><span class=\"text-xs font-normal text-[#0F4C5C]\">皇后鎮</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">市區咖啡館調時差、預約一項主力戶外體驗（<a href=\"https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">噴射快艇</a>或<a href=\"https://www.trip.com/things-to-do/list?keyword=Kawarau%20Bridge%20Bungy%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">高空彈跳</a>），傍晚走湖畔步道。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">湖景旅宿</a>入住、搭<a href=\"https://www.trip.com/things-to-do/list?keyword=TSS%20Earnslaw%20Steamship%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">復古蒸汽船遊瓦卡蒂普湖</a>與湖畔晚餐，節奏鬆弛不趕點。</td><td class=\"py-3 px-4 align-top\">湖畔草坡放電調時差、超市補齊水果點心，隔日搭<a href=\"https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">天際纜車與滑板車</a>。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 3–4<br><span class=\"text-xs font-normal text-[#0F4C5C]\">蒂阿瑙・米佛峽灣</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">前晚住蒂阿瑙、隔早走 SH94 搭<a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20Kayak%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">早班峽灣遊船或獨木舟</a>，沿途停靠觀景點拍照。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">蒂阿瑙湖畔慢晚餐＋隔日<a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">米佛峽灣遊船</a>，回程不趕夜路直接續住蒂阿瑙休息。</td><td class=\"py-3 px-4 align-top\">蒂阿瑙過夜拆解車程、備齊防風外套與熱派點心，隔日從容搭<a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">米佛峽灣遊船</a>。</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 5–6<br><span class=\"text-xs font-normal text-[#0F4C5C]\">瓦納卡・箭鎮</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">清晨登<a href=\"https://www.trip.com/things-to-do/list?keyword=Roys%20Peak%20Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">羅伊峰（Roys Peak）</a>或湖岸長程單車，午後在咖啡館整理旅途筆記。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">中奧塔哥酒莊午間品酒</a>（安排接駁不酒駕）、<a href=\"https://www.trip.com/things-to-do/list?keyword=Arrowtown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">箭鎮老街</a>散步與瓦納卡孤獨樹夕陽。</td><td class=\"py-3 px-4 align-top\">走平緩 SH6 河谷線進瓦納卡，住附洗烘衣機的<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">湖景公寓</a>、走訪<a href=\"https://www.trip.com/things-to-do/list?keyword=Wanaka%20Lavender%20Farm%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">瓦納卡薰衣草農場</a>與湖畔野餐。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 7<br><span class=\"text-xs font-normal text-[#0F4C5C]\">皇后鎮返程</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">清晨最後一杯 Flat White，加滿油還車前往皇后鎮機場（ZQN）。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">湖畔慢早餐後預留 2 小時還車與辦理登機，從容收尾。</td><td class=\"py-3 px-4 align-top\">前晚先洗烘完衣物打包，上午輕鬆退房、預留充裕緩衝至機場還車。</td></tr></tbody></table></div>",
        bodyEn: "<p class=\"mb-4\">The same Queenstown–Te Anau–Wānaka triangle adapts cleanly to solo, couples, and family travel by shifting trail intensity and nightly bases:</p><div class=\"overflow-x-auto my-5 border border-[#E2E5E3] rounded-none\"><table class=\"w-full text-left border-collapse text-sm leading-relaxed\"><thead><tr class=\"bg-[#141514] text-white text-xs tracking-wider\"><th class=\"py-3 px-4 font-semibold whitespace-nowrap border-r border-[#2B2F2D]\">Days & Base</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">Solo (Flexible & Trails)</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">Couples (Dining & Slow Pace)</th><th class=\"py-3 px-4 font-semibold\">Family (Sleep & Easy Pace)</th></tr></thead><tbody class=\"divide-y divide-[#E2E5E3] text-[#2B2F2D]\"><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 1–2<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Queenstown</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Coffee crawl, one signature outdoor thrill (<a href=\"https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">jet boat</a> or <a href=\"https://www.trip.com/things-to-do/list?keyword=Kawarau%20Bridge%20Bungy%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">bungy</a>), and evening lakefront walk.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Lake-view check-in</a>, <a href=\"https://www.trip.com/things-to-do/list?keyword=TSS%20Earnslaw%20Steamship%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">vintage steamship cruise</a> on Lake Wakatipu, and lakeside dining.</td><td class=\"py-3 px-4 align-top\">Lakeside lawns for jet-lag recovery, supermarket snack run, and <a href=\"https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Skyline Gondola & Luge</a>.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 3–4<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Te Anau & Milford</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Overnight Te Anau, early SH94 drive for first <a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20Kayak%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Milford cruise or kayak</a>, scenic stops en route.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Te Anau lake dinner + <a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Milford Sound cruise</a> next day, staying a second calm night before driving on.</td><td class=\"py-3 px-4 align-top\">Te Anau base cuts driving in half; pack windproof layers and meat pies for the <a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Milford Sound cruise</a>.</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 5–6<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Wānaka & Arrowtown</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.trip.com/things-to-do/list?keyword=Roys%20Peak%20Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Roys Peak sunrise hike</a> or lakeside cycling, plus an unhurried café afternoon.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Chauffeured Central Otago winery lunch</a>, <a href=\"https://www.trip.com/things-to-do/list?keyword=Arrowtown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Arrowtown stroll</a>, and sunset by Lake Wānaka.</td><td class=\"py-3 px-4 align-top\">Gentler SH6 gorge drive, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lakefront apartment</a> with laundry, and <a href=\"https://www.trip.com/things-to-do/list?keyword=Wanaka%20Lavender%20Farm%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Wānaka Lavender Farm</a>.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 7<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Queenstown Exit</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Final flat white, refuel, and drop off car at Queenstown Airport (ZQN).</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Slow lakeside breakfast with a clean 2-hour airport and car-return buffer.</td><td class=\"py-3 px-4 align-top\">Pack and finish laundry the night before; relaxed morning checkout and airport drop-off.</td></tr></tbody></table></div>"
      },
      {
        headingZh: "Day 1–7 逐日路線與景點節奏",
        headingEn: "Day-by-Day Route & Scenic Pacing",
        bodyZh: "<ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 1｜皇后鎮落地適應（車程約 20 分鐘）：</strong><a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">皇后鎮機場取車</a>入住市區或<a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">湖畔旅宿</a>，先在超市備妥飲水與水果。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 2｜皇后鎮核心體驗日：</strong>每天最多排一項主力活動——獨旅挑<a href=\"https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">噴射快艇</a>或<a href=\"https://www.trip.com/things-to-do/list?keyword=Kawarau%20Bridge%20Bungy%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">高空彈跳</a>、情侶搭<a href=\"https://www.trip.com/things-to-do/list?keyword=TSS%20Earnslaw%20Steamship%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">蒸汽船</a>、親子搭<a href=\"https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">天際纜車</a>。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 3｜皇后鎮往蒂阿瑙（車程約 2 小時）：</strong>沿湖岸南下入住蒂阿瑙，加滿油、買好熱派與隔日早餐，傍晚可順遊<a href=\"https://www.trip.com/things-to-do/list?keyword=Te%20Anau%20Glowworm%20Caves%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">蒂阿瑙螢火蟲洞</a>或在湖畔散步休息。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 4｜米佛公路 SH94 與<a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">米佛峽灣遊船</a>（單程約 2 小時）：</strong>早起出發預留荷馬隧道管制緩衝，搭船時備防風保暖層，沿途停靠艾格林頓山谷與鏡湖。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 5｜蒂阿瑙往瓦納卡（車程約 2.5 至 3 小時）：</strong>親子與怕暈車者走平緩的 SH6 河谷線，途中順遊<a href=\"https://www.trip.com/things-to-do/list?keyword=Arrowtown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">箭鎮老街</a>與烘焙坊，傍晚抵達瓦納卡入住<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">湖景公寓</a>。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 6｜瓦納卡慢活日（零長途移動）：</strong>獨旅走<a href=\"https://www.trip.com/things-to-do/list?keyword=Roys%20Peak%20Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">羅伊峰步道</a>或騎車、情侶安排<a href=\"https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">中奧塔哥酒莊品酒</a>、親子造訪<a href=\"https://www.trip.com/things-to-do/list?keyword=Wanaka%20Lavender%20Farm%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">瓦納卡薰衣草農場</a>並完成洗烘衣物。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 7｜瓦納卡返回皇后鎮機場（車程約 1 小時 15 分鐘）：</strong>預留還車與登機緩衝，順暢結束 7 天環線。</li></ul>",
        bodyEn: "<ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 1 · Queenstown Arrival (20 min drive):</strong> <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Collect your car</a>, settle into a <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lakefront stay</a>, and stock groceries.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 2 · Queenstown Core Activity:</strong> Pick one headline outing—<a href=\"https://www.trip.com/things-to-do/list?keyword=Shotover%20Jet%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">jet boat</a> or <a href=\"https://www.trip.com/things-to-do/list?keyword=Kawarau%20Bridge%20Bungy%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">bungy</a> (solo), <a href=\"https://www.trip.com/things-to-do/list?keyword=TSS%20Earnslaw%20Steamship%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">TSS Earnslaw steamship</a> (couples), or <a href=\"https://www.trip.com/things-to-do/list?keyword=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Skyline Gondola</a> (family).</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 3 · Queenstown to Te Anau (2 hrs):</strong> Refuel in Te Anau, grab pies, and add <a href=\"https://www.trip.com/things-to-do/list?keyword=Te%20Anau%20Glowworm%20Caves%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Te Anau Glowworm Caves</a> or an evening lake walk.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 4 · SH94 & <a href=\"https://www.trip.com/things-to-do/list?keyword=Milford%20Sound%20Cruise%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-semibold whitespace-nowrap inline-flex items-center shrink-0\">Milford Sound Cruise</a> (2 hrs each way):</strong> Depart early for Homer Tunnel buffer with stops at Eglinton Valley and Mirror Lakes.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 5 · Te Anau to Wānaka (2.5–3 hrs):</strong> Take the gentler SH6 gorge road with an <a href=\"https://www.trip.com/things-to-do/list?keyword=Arrowtown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Arrowtown</a> bakery stop before checking into a <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lakefront apartment</a>.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 6 · Wānaka Zero-Drive Day:</strong> Hike <a href=\"https://www.trip.com/things-to-do/list?keyword=Roys%20Peak%20Wanaka%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Roys Peak</a> (solo), enjoy a <a href=\"https://www.trip.com/things-to-do/list?keyword=Central%20Otago%20Winery%20Tour%20Queenstown%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Central Otago winery lunch</a> (couples), or visit <a href=\"https://www.trip.com/things-to-do/list?keyword=Wanaka%20Lavender%20Farm%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_7day\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Wānaka Lavender Farm</a> (family).</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 7 · Wānaka to Queenstown Airport (75 min):</strong> Leave a clean 2-hour margin for refuelling and car return.</li></ul>"
      },
      {
        headingZh: "峽灣無訊號路段與隨身 eSIM 備援",
        headingEn: "Fiordland Signal Gaps & Mobile eSIM Backup",
        bodyZh: "<p>94 號公路（SH94）進入峽灣國家公園後幾乎全線無行動訊號，出發前務必在蒂阿瑙下載 Google Maps 離線地圖並截圖船班憑證；平時跨城導航與即時氣象查詢，建議提前開通 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p>SH94 into Fiordland has virtually zero mobile reception—download offline maps and screenshot cruise tickets in Te Anau. For town-to-town navigation and live weather alerts, set up <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a> before arrival.</p>"
      }
    ],
    faqs: [
      {
        qZh: "7 天南島環線適合第一次去紐西蘭嗎？",
        qEn: "Is this 7-day South Island loop suitable for first-time visitors?",
        aZh: "非常適合。將範圍鎖定皇后鎮、蒂阿瑙與瓦納卡，單日車程短且景觀涵蓋湖泊、峽灣與高山小鎮，獨旅、情侶與親子都能從容走完。",
        aEn: "Yes—focusing on Queenstown, Te Anau, and Wānaka keeps driving short while delivering lakes, fiords, and alpine towns for solo, couples, and family trips."
      },
      {
        qZh: "從皇后鎮往瓦納卡，要走皇冠山脈公路還是 SH6 河谷線？",
        qEn: "Should I drive Crown Range Road or SH6 between Queenstown and Wānaka?",
        aZh: "SH6 河谷線坡度平緩、彎道較少，對親子家庭、露營車與冬季行車更友善；皇冠山脈公路風景壯闊但髮夾彎多且冬季易結冰，需視車型與路況評估。",
        aEn: "SH6 via the Kawarau Gorge is flatter and gentler for families, campervans, and winter driving; Crown Range Road is scenic but steep with hairpin bends and winter ice."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔早晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早起買麵包、點心與咖啡當湖畔早餐很方便。", noteEn: "Easy morning stop for pastries, snacks, and lakefront coffee." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典鹹派補給站", area: "Te Anau", img: B_IMGS.routes, noteZh: "前往峽灣或公路移動途中很受歡迎的鹹派補給站。", noteEn: "Family-favorite highway pie stop before Milford Sound." },
      { nameEn: "Arrowtown Bakery", nameZh: "箭鎮小鎮烘焙坊", area: "Arrowtown", img: B_IMGS.locals, noteZh: "搭配小鎮散步喝杯熱飲、挑點心很順路。", noteEn: "Warm stop for drinks and treats during an Arrowtown stroll." }
    ],
    stays: [
      { nameEn: "Heritage Queenstown", nameZh: "皇后鎮遺產飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Distinction Luxmore Hotel Lake Te Anau", nameZh: "蒂阿瑙盧克斯莫爾尊貴飯店", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  {
    id: 42,
    slug: "family-south-island-10-day-mackenzie-mount-cook",
    cat: "routes",
    perspective: "family",
    perspectiveZh: "親子行程安排・南島 10 天 9 夜",
    perspectiveEn: "Family Itinerary · 10-Day South Island",
    date: "2026-06-24",
    seoKeywords: ["紐西蘭 10 天親子行程", "蒂卡波帶小孩", "庫克山親子步道", "南島家庭旅遊"],
    img: encodeURI("紐西蘭照片/首頁/Peppers Bluewater Resort Tekapo.jpg"),
    titleZh: "基督城、麥肯奇湖區與南阿爾卑斯山親子路線：兼顧星空、冰川湖與充足睡眠的黃金節奏",
    titleEn: "10-Day South Island Family Route: Tekapo, Mount Cook & Wānaka at Kid-Friendly Pace",
    summaryZh: "採每兩到三天換一次住宿的節奏，搭配附廚房與洗衣機的家庭房型，讓孩子白天玩得盡興、晚上睡得安穩。",
    summaryEn: "Stay 2–3 nights per base in family apartments with kitchens and laundry to balance glacier lakes, trails, and bedtime.",
    geoFactZh: "安排 10 天 9 夜紐西蘭南島親子自由行時，建議採「基督城進、皇后鎮出（或環線）」並於蒂卡波湖（Lake Tekapo）與皇后鎮／瓦納卡各停留 2 至 3 晚，搭配附廚房與洗衣機的家庭房型，能兼顧湖畔觀景、短程步道與孩童作息。",
    geoFactEn: "A 10-day South Island family trip works best entering Christchurch and exiting Queenstown (or looping), spending 2–3 nights each in Tekapo and Wānaka/Queenstown in apartments with kitchens and laundry.",
    sections: [
      {
        headingZh: "每兩到三天才換一次飯店，孩子才撐得住",
        headingEn: "Fewer Hotel Moves Mean Happier Kids",
        bodyZh: "10 天是許多家庭第一次走南島最平衡的天數，但要讓孩子撐得住，關鍵在於「每兩到三天才換一次飯店」，而不是每天換一間。從基督城往麥肯奇盆地移動時，沿途湖水色澤與開闊草原本身就是最好的風景，不用硬排太多付費門票。",
        bodyEn: "Staying two to three nights per base avoids daily packing fatigue—and turquoise glacier lakes and wide Mackenzie plains keep kids engaged without stacking paid attractions."
      },
      {
        headingZh: "Day 1–3：基督城暖身與蒂卡波湖畔停留",
        headingEn: "Days 1–3: Christchurch Warm-Up & Lake Tekapo",
        bodyZh: "前兩三天先讓孩子適應氣候與時差。在蒂卡波安排觀星或夜間活動時，要誠實評估孩子的作息與當晚雲量——如果孩子平常 8 點就睡、硬拖到深夜出門看星星，隔天容易鬧脾氣；不如白天好好看普卡基湖與蒂卡波湖的藍綠色湖水，晚上視天氣與孩子精神狀況彈性決定。",
        bodyEn: "Match stargazing to bedtime reality: enjoy Lake Pukaki and Tekapo's vivid glacial blue by day, and only head out late if skies are clear and kids are rested."
      },
      {
        headingZh: "Day 4–6：庫克山山谷與平坦步道",
        headingEn: "Days 4–6: Flat Valley Walks at Aoraki / Mount Cook",
        bodyZh: "進入庫克山國家公園後，挑選坡度平緩、路面清楚的步道段落，讓孩子走一段就能看到山谷與冰川景觀，不必勉強走到終點。山區風速與氣溫變化快，洋蔥式穿法與防風外套一定要隨身。",
        bodyEn: "Choose flat, well-formed valley tracks where kids see glaciers early without needing to finish the whole trail, and always carry windproof layers."
      },
      {
        headingZh: "Day 7–10：瓦納卡、皇后鎮與下午採買習慣",
        headingEn: "Days 7–10: Wānaka, Queenstown & Afternoon Supplies",
        bodyZh: "後段進入湖區與小鎮節奏，白天安排輕鬆散步或搭乘適合親子的觀光體驗，晚餐善用超市採買搭配餐廳換口味。根據 Google Maps 評論提醒，紐西蘭小鎮超商與餐廳打烊時間較早，下午先備好零食、水果與飲水，帶小孩出門會安心很多。",
        bodyEn: "Mix family-friendly dining with apartment cooking, and restock fruit, snacks, and water in the afternoon before small-town shops close."
      },
      {
        headingZh: "10 天南島路線三種旅伴行程對照表：親子、獨旅、情侶怎麼排？",
        headingEn: "10-Day South Island Itinerary Matrix: Family vs. Solo vs. Couples",
        bodyZh: "<p class=\"mb-4\">同樣走「基督城・蒂卡波湖・庫克山・瓦納卡・皇后鎮」這條經典南島 10 天路線，不同旅伴在住宿據點、步道難度與每日留白上各有截然不同的取捨。以下將 10 天拆成五個段落，直接對照親子家庭、單人獨旅與情侶蜜月的排法差異：</p><div class=\"overflow-x-auto my-6 border border-[#E2E5E3] rounded-none\"><table class=\"w-full text-left border-collapse text-sm leading-relaxed\"><thead><tr class=\"bg-[#141514] text-white text-xs tracking-wider\"><th class=\"py-3.5 px-4 font-semibold whitespace-nowrap border-r border-[#2B2F2D]\">天數與據點</th><th class=\"py-3.5 px-4 font-semibold border-r border-[#2B2F2D]\">親子家庭（穩作息・少拉車）</th><th class=\"py-3.5 px-4 font-semibold border-r border-[#2B2F2D]\">單人獨旅（高彈性・深健行）</th><th class=\"py-3.5 px-4 font-semibold\">情侶蜜月（景觀餐桌・留白慢旅）</th></tr></thead><tbody class=\"divide-y divide-[#E2E5E3] text-[#2B2F2D]\"><tr class=\"bg-white\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 1–2<br><span class=\"text-xs font-normal text-[#0F4C5C]\">基督城</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">市區植物園草地放風、河畔散步調時差，傍晚在大型超市一次補齊蛋奶水果與點心，讓孩子早早入睡。</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">走訪市區街角精品咖啡館與藝術街區，檢查租車車況與離線地圖，順路採買健行乾燥糧食與防風裝備。</td><td class=\"py-3.5 px-4 align-top\">入住設計感精品旅宿，午後在雅芳河畔散步喝 Flat White，晚上安排一頓當季食材餐酒館開啟旅程。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 3–4<br><span class=\"text-xs font-normal text-[#0F4C5C]\">蒂卡波湖</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">中途停靠費爾利（Fairlie）吃熱派拆解車程；住附廚房家庭公寓，白天看湖水藍、晚上依雲量與睡眠彈性決定是否觀星。</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">清晨登約翰山（Mt John）健行俯瞰麥肯奇盆地，夜晚守候暗空保護區銀河與極光預報，行程隨天氣即時微調。</td><td class=\"py-3.5 px-4 align-top\">預約湖畔景觀餐桌與夜間溫泉觀星時段，清晨避開人潮在好牧羊人教堂湖岸靜看晨霧與雪山倒影。</td></tr><tr class=\"bg-white\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 5–6<br><span class=\"text-xs font-normal text-[#0F4C5C]\">庫克山</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">沿普卡基湖開 1 小時餘抵達，挑坡度平緩的塔斯曼冰川河谷短步道，走到觀景段即可折返，留體力回房喝熱飲休息。</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">趁早出發走深度高山步道（視當日開放與天候評估）或預約冰川湖船與直升機健行，傍晚在山谷咖啡館整理筆記。</td><td class=\"py-3.5 px-4 align-top\">入住正對雪峰的山谷旅宿，白天漫步冰川谷地或安排景觀飛行體驗，傍晚在房內落地窗前看夕陽染紅南阿爾卑斯山。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 7–8<br><span class=\"text-xs font-normal text-[#0F4C5C]\">瓦納卡</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">經林迪斯隘口平穩移動，連住兩晚含洗烘衣機的湖景公寓一次清完衣物，白天在湖畔草地野餐與小鎮烘焙坊慢逛。</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">挑戰羅伊峰（Roys Peak）日出或湖岸單車長距離騎行，午後找間湖畔咖啡館看書放空，享受不被打擾的獨處節奏。</td><td class=\"py-3.5 px-4 align-top\">排一趟中奧塔哥酒莊午間品酒（安排接駁不酒駕），傍晚在瓦納卡湖畔散步看孤獨樹與暮色，節奏鬆弛有留白。</td></tr><tr class=\"bg-white\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 9–10<br><span class=\"text-xs font-normal text-[#0F4C5C]\">箭鎮・皇后鎮</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">走平緩的 SH6 河谷線避開陡峭彎道，搭天際纜車看湖景與滑板車，最後一天從皇后鎮機場輕鬆還車返程。</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">自選一項高張力戶外體驗（如噴射快艇、滑翔傘或高空彈跳），其餘時間散步箭鎮老街與湖畔步道，收束整趟旅程。</td><td class=\"py-3.5 px-4 align-top\">入住箭鎮度假村或瓦卡蒂普湖畔景觀房，安排復古蒸汽船遊湖與湖畔晚餐，把最後兩晚留給不趕路的雙人時光。</td></tr></tbody></table></div><p class=\"mt-4\">延伸體驗與行前銜接可搭配 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 南島體驗</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與旅宿</a>、<a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通租車</a>；隨身行動上網備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a> 與 <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>，查路況與高山氣象更即時。</p>",
        bodyEn: "<p class=\"mb-4\">The same 10-day Christchurch, Tekapo, Mount Cook, Wānaka, and Queenstown route plays out very differently depending on who you travel with. Here is how families, solo travellers, and couples can each pace all 10 days:</p><div class=\"overflow-x-auto my-6 border border-[#E2E5E3] rounded-none\"><table class=\"w-full text-left border-collapse text-sm leading-relaxed\"><thead><tr class=\"bg-[#141514] text-white text-xs tracking-wider\"><th class=\"py-3.5 px-4 font-semibold whitespace-nowrap border-r border-[#2B2F2D]\">Days & Base</th><th class=\"py-3.5 px-4 font-semibold border-r border-[#2B2F2D]\">Family (Sleep & Easy Pace)</th><th class=\"py-3.5 px-4 font-semibold border-r border-[#2B2F2D]\">Solo (Flexible & Trail Depth)</th><th class=\"py-3.5 px-4 font-semibold\">Couples (Scenic Dining & Slow Pace)</th></tr></thead><tbody class=\"divide-y divide-[#E2E5E3] text-[#2B2F2D]\"><tr class=\"bg-white\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 1–2<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Christchurch</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Botanic Gardens lawns for jet-lag recovery, one big supermarket run for fruit and dairy, and early bedtimes.</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Specialty coffee crawl, vehicle check, offline map downloads, and packing trail snacks and wind layers.</td><td class=\"py-3.5 px-4 align-top\">Boutique city stay, Avon River afternoon stroll with flat whites, and a seasonal bistro dinner.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 3–4<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Lake Tekapo</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Break the drive with Fairlie meat pies; stay in a kitchen apartment and only stargaze if skies are clear and kids are rested.</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Sunrise hike up Mt John overlooking the Mackenzie Basin, plus flexible night-sky and aurora watching.</td><td class=\"py-3.5 px-4 align-top\">Lake-view dinner and evening hot-pool stargazing, followed by a quiet dawn walk by the Church of the Good Shepherd.</td></tr><tr class=\"bg-white\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 5–6<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Mount Cook</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Easy 75-minute drive past Lake Pukaki; walk flat Tasman Glacier valley sections and turn back before fatigue sets in.</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Early start for longer alpine tracks (weather permitting) or a glacier boat/heli-hike, then alpine café downtime.</td><td class=\"py-3.5 px-4 align-top\">Mountain-facing lodge stay, glacier valley stroll or scenic flight, and alpenglow sunset views from the room.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 7–8<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Wānaka</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Smooth drive over Lindis Pass; two nights in a lakefront apartment with laundry, plus lakefront picnics and bakeries.</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Roys Peak sunrise hike or long lakeside cycling, followed by an unhurried afternoon reading at a lakefront café.</td><td class=\"py-3.5 px-4 align-top\">Chauffeured Central Otago winery lunch (zero drink-driving) and golden-hour walks along the Wānaka shore.</td></tr><tr class=\"bg-white\"><td class=\"py-3.5 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 9–10<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Arrowtown & Queenstown</span></td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Take the gentler SH6 gorge route, ride Skyline Gondola and Luge, and return the car cleanly at Queenstown Airport.</td><td class=\"py-3.5 px-4 align-top border-r border-[#E2E5E3]\">Pick one signature adrenaline session (jet boat, paraglide, or bungy), paired with Arrowtown lanes and lakefront walks.</td><td class=\"py-3.5 px-4 align-top\">Arrowtown resort or lakeside suite, vintage steamship cruise, and unhurried farewell dinners by Lake Wakatipu.</td></tr></tbody></table></div><p class=\"mt-4\">Plan experiences and stays via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and keep alpine weather and road checks live with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a> and <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "帶小孩去蒂卡波與庫克山，什麼季節比較好？",
        qEn: "Which season is best for visiting Tekapo and Mount Cook with kids?",
        aZh: "春夏日照長、白天戶外時間充裕，秋冬則能看到雪山與冬季氛圍，但山區氣溫低且風大，務必依季節準備保暖衣物與防滑鞋款。",
        aEn: "Spring and summer offer long daylight for outdoor walks, while autumn and winter bring snow-dusted peaks—pack warm layers and grippy footwear for alpine wind."
      },
      {
        qZh: "同樣 10 天南島行程，親子、獨旅與情侶最大的差別在哪裡？",
        qEn: "How does the same 10-day South Island route differ for families, solo travellers, and couples?",
        aZh: "親子首重「每 2 晚換一次附廚房與洗衣機的住處」與白日短程平緩步道；獨旅能依天氣即時調整高山健行與夜間觀星；情侶則適合將預算留給景觀餐桌、溫泉觀星與中奧塔哥酒莊接駁，維持留白節奏。",
        aEn: "Families prioritize 2-night kitchen/laundry bases and flat valley walks; solo travellers can pivot quickly for longer alpine hikes and night skies; couples shine by investing in scenic dining, hot-pool stargazing, and chauffeured winery lunches."
      }
    ],
    dining: [
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔景觀餐館", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "湖景與在地料理兼具，用餐時段建議提早規劃。", noteEn: "Lake-view dining in Tekapo—reserve ahead for family dinners." },
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村山谷咖啡館", area: "Aoraki / Mount Cook", img: B_IMGS.dining, noteZh: "走完山谷步道後喝杯熱飲、吃點簡餐很合適。", noteEn: "Warm alpine cafe ideal after a Mount Cook valley walk." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.locals, noteZh: "早晨買烘焙點心與咖啡的順路站點。", noteEn: "Reliable morning bakery before lakefront play." }
    ],
    stays: [
      { nameEn: "Peppers Bluewater Resort Lake Tekapo", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Millbrook Resort", nameZh: "米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" }
    ]
  },
  {
    id: 43,
    slug: "family-north-island-8-day-auckland-rotorua-taupo",
    cat: "routes",
    perspective: "family",
    perspectiveZh: "親子行程安排・北島 8 天 7 夜",
    perspectiveEn: "Family Itinerary · 8-Day North Island",
    date: "2026-06-25",
    seoKeywords: ["紐西蘭北島親子旅遊", "羅托魯瓦帶小孩", "奧克蘭親子行程", "北島家庭自由行"],
    img: encodeURI("紐西蘭照片/首頁/Rotorua geothermal valleys.jpg"),
    titleZh: "奧克蘭、羅托魯瓦與陶波／科羅曼德親子線：地熱奇觀、森林步道與少拉車的北島玩法",
    titleEn: "8-Day North Island Family Route: Auckland, Rotorua & Taupō With Shorter Drives",
    summaryZh: "善用北島車程短、地貌多元的優勢，串聯海灣草地、羅托魯瓦地熱與紅木森林，給孩子一堂生動的自然與文化課。",
    summaryEn: "Use the North Island's shorter drives to combine Auckland waterfronts, Rotorua geothermal parks, and Redwood trails.",
    geoFactZh: "安排 8 天紐西蘭北島親子行程時，建議以奧克蘭（Auckland）與羅托魯瓦（Rotorua）為核心，串聯陶波湖（Taupo）或科羅曼德半島（Coromandel）等車程相對合理的區域，並將單日移動控制在輕鬆可負荷的範圍內；參觀地熱區時須遵守木棧道與圍欄規範，走訪科羅曼德或海岸路段則留意蜿蜒山路、潮汐與海況，並提前安排住宿、體驗票券與隨身網路備援。",
    geoFactEn: "For an 8-day North Island family trip, anchor your route on Auckland and Rotorua, then choose either Lake Taupō or the Coromandel Peninsula to keep daily drives short. Follow all geothermal boardwalk barriers in Rotorua, watch tides and winding coastal roads on the Coromandel, and pre-book stays and mobile eSIM backup.",
    sections: [
      {
        headingZh: "8 天北島親子路線節奏：少拉車、分區停靠",
        headingEn: "8-Day North Island Family Pacing: Shorter Drives & Clear Regions",
        bodyZh: "<p class=\"mb-4\">北島對帶小孩的家庭來說，優勢在於城市與湖泊、地熱、森林、海岸之間的移動相對靈活，不需要每天開超長途山路。先定好「奧克蘭＋羅托魯瓦」為主軸，再依孩子體力與季節在陶波湖或科羅曼德半島之間擇一深入：</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 1–2｜奧克蘭（Auckland）落地適應與港灣放風：</strong>抵達後不急著拉長途，在港灣、公園草地或海邊調時差，並於超市備齊飲水與水果。參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">奧克蘭市區與港灣體驗</a> 與 <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 奧克蘭行程</a>。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 3–5｜羅托魯瓦（Rotorua）地熱、紅木森林與文化體驗：</strong>逛地熱公園務必牽好手、走在指定木棧道與圍欄內；紅木森林適合早晚光影柔和時散步。參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">羅托魯瓦地熱與文化體驗</a>。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 6–7｜陶波湖（Taupō）或科羅曼德半島二選一：</strong>走陶波湖沿 SH5 南下約 1 小時 15 分鐘，專注寬闊湖岸與水流景觀；或改往東岸科羅曼德半島享受海灣沙灘與原生林。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 8｜返回奧克蘭與返程緩衝：</strong>預留充裕車程回到奧克蘭整理行李、補齊伴手禮並核對航班時間。</li></ul>",
        bodyEn: "<p class=\"mb-4\">The North Island rewards families with varied landscapes just a couple of hours apart. Anchor on Auckland and Rotorua, then pick either Lake Taupō or the Coromandel Peninsula:</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Days 1–2 · Auckland Arrival:</strong> Recover with waterfront parks and a supermarket run, plus <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Auckland harbour experiences</a> or <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday tours</a>.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Days 3–5 · Rotorua Geothermal & Redwoods:</strong> Hold hands on geothermal boardwalks, stroll the Redwoods morning or dusk, and add <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Rotorua cultural experiences</a>.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Days 6–7 · Lake Taupō or Coromandel Peninsula:</strong> Drive 75 minutes south to Taupō's lakefront and falls, or head east to Coromandel's sandy bays and native forest.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Day 8 · Return to Auckland:</strong> Leave generous margin for weekend traffic, packing, and airport transfers.</li></ul>"
      },
      {
        headingZh: "科羅曼德半島（Coromandel）親子景點整理與玩法",
        headingEn: "Coromandel Peninsula with Kids: Bays, Rainforest & Village Stops",
        bodyZh: "<p class=\"mb-4\">科羅曼德半島（<a href=\"https://www.google.com/maps/search/?api=1&query=Coromandel+Peninsula+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps 定位</a>）順著海岸線起伏，一邊是海灣沙灘、一邊是原生林與小鎮步調。帶小孩建議挑 1 至 2 個海灣或短程步道慢慢走：</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · 海灣沙灘與看潮汐散步（Whitianga 港灣與平緩海灘）</p><p>讓孩子吹海風、看水鳥與船隻進出；礁石與海邊務必留意潮汐與海浪變化，不讓孩子靠近浪湧較大或濕滑的岩石邊緣。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · 原生溫帶雨林短程步道</p><p>感受蕨類與高大樹林的遮蔭涼意，挑選路面清楚、距離短的段落即可；林間較潮濕，幫孩子穿防滑鞋款更穩當。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · 小鎮停靠與午間補給（Coromandel Town / Whitianga）</p><p>串聯烘焙店、輕食小館與港邊散步，下午四點前先備好飲水與點心；半島彎道多且週末車流較多，出發前先查路況。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">The Coromandel Peninsula (<a href=\"https://www.google.com/maps/search/?api=1&query=Coromandel+Peninsula+New+Zealand\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Google Maps</a>) pairs sheltered bays with native forest—pick 1–2 spots per day rather than rushing the whole loop:</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">01 · Sheltered Bays & Tide Walks (Whitianga)</p><p>Great for sand play and watching harbour boats—always watch tide shifts and keep children back from wet rocks or surf.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">02 · Short Native Rainforest Tracks</p><p>Stick to well-marked short fern-canopy loops and wear grippy shoes on damp forest boards.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">03 · Village Bakeries & Early Resupply</p><p>Pair Coromandel Town or Whitianga cafés with harbour strolls, stock snacks before 4 PM, and allow extra time on winding weekend roads.</p></div></div>"
      },
      {
        headingZh: "北島住宿、交通與隨身網卡銜接",
        headingEn: "North Island Stays, Transport & Mobile eSIM",
        bodyZh: "<p>北島家庭旅宿可提前透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 預訂，跨城租車與體驗可搭配 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a>、<a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 體驗</a> 與 <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 行程</a>；隨身行動上網備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>，查詢潮汐與路況更安心。</p>",
        bodyEn: "<p>Book North Island family stays via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, pair transport and tours with <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, and <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, and stay online for tide and highway updates with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "帶小孩逛羅托魯瓦地熱區有哪些安全提醒？",
        qEn: "What safety rules matter most in Rotorua's geothermal parks with kids?",
        aZh: "務必全程走在指定木棧道或步道內，不跨越護欄、不觸碰熱水或泥漿，並牽好孩子、避免在步道上奔跑。",
        aEn: "Stay strictly on marked boardwalks and paths, never cross barriers or touch thermal water or mud, and hold children's hands without running."
      },
      {
        qZh: "科羅曼德半島適合安排幾天停留？",
        qEn: "How many days should families spend on the Coromandel Peninsula?",
        aZh: "若從奧克蘭出發，安排 2 至 3 天能較從容地兼顧海岸公路、森林步道與小鎮節奏，避免當日匆忙來回。",
        aEn: "Two to three days from Auckland lets you enjoy coastal drives, forest tracks, and village stops without rushing a day return."
      },
      {
        qZh: "8 天北島親子行程，羅托魯瓦和陶波湖該怎麼分配才不會覺得重複？",
        qEn: "How can families split Rotorua and Lake Taupō without overlap?",
        aZh: "可將羅托魯瓦聚焦於地熱景觀、紅木森林與毛利文化體驗，陶波湖則留給湖岸散步、水流景觀與輕鬆休息，避免兩地排入過多同質性景點。",
        aEn: "Focus Rotorua on geothermal parks, Redwoods, and Māori culture, and save Lake Taupō for open lakefront walks, waterfalls, and relaxed downtime."
      }
    ],
    dining: [
      { nameEn: "Ciabatta Bakery & Cafe", nameZh: "羅托魯瓦早晨酸種烘焙坊", area: "Rotorua", img: B_IMGS.dining, noteZh: "早晨喝杯咖啡、挑麵包開啟北島行程很順手。", noteEn: "Great morning bakery stop before Rotorua parks." },
      { nameEn: "Whitianga Harbourfront Dining & Cafe", nameZh: "科羅曼德東岸港邊餐飲與咖啡館", area: "Whitianga", img: B_IMGS.routes, noteZh: "海灣散步前後補充能量的順路點。", noteEn: "Easy harbourfront stop before or after coastal walks." },
      { nameEn: "Mojo Coffee", nameZh: "奧克蘭／威靈頓市區咖啡館", area: "Auckland / Wellington", img: B_IMGS.remote, noteZh: "市區移動時買杯飲品與輕食的方便選擇。", noteEn: "Convenient city stop for coffee and quick family snacks." }
    ],
    stays: [
      { nameEn: "Pullman Rotorua", nameZh: "羅托魯瓦鉑爾曼飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Novotel Rotorua Lakeside", nameZh: "羅托魯瓦湖畔諾富特飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Grand Mercure Puka Park Resort", nameZh: "科羅曼德普卡公園美爵度假村", regionZh: "科羅曼德", regionEn: "Coromandel" }
    ]
  },
  {
    id: 44,
    slug: "family-both-islands-14-day-ferry-domestic-flight",
    cat: "routes",
    perspective: "family",
    perspectiveZh: "親子行程安排・南北雙島 14 天 13 夜",
    perspectiveEn: "Family Itinerary · 14-Day Both Islands",
    date: "2026-06-26",
    seoKeywords: ["紐西蘭 14 天南北島親子", "庫克海峽渡輪親子", "紐西蘭雙島家庭自由行"],
    img: encodeURI("紐西蘭照片/首頁/FIORDLAND · SOUNDS.jpg"),
    titleZh: "跨島慢旅親子全覽：怎麼搭渡輪與國內線，才不會讓大人小孩都累垮？",
    titleEn: "14-Day North & South Island Family Plan: Balancing Ferries, Flights & Rest Days",
    summaryZh: "把跨島日拆成「半日移動＋半日短程停留」，兩週南北雙島也能走得從容，不變成每天換飯店的馬拉松。",
    summaryEn: "Treat Cook Strait crossings or domestic flights as half-day transit days so a 14-day two-island trip stays relaxed.",
    geoFactZh: "規劃 14 天南北雙島紐西蘭親子行程時，建議挑選 2 至 3 個核心區域深入而非塞滿全境，並將跨島移動拆解為「半日移動＋半日短程停留」；庫克海峽渡輪（Interislander 或 Bluebridge）航程約 3 至 3.5 小時且車輛需提前 60 至 90 分鐘報到，適合想看海峽與海岸景觀且當天不趕長途夜路的家庭；若跨區距離遠或同行者易暈船、趕時間，則可評估搭配紐西蘭國內航班，並為天氣與孩童作息保留休息日。",
    geoFactEn: "For a 14-day North & South Island family trip, focus on 2–3 core regions rather than circling the entire country, and treat inter-island crossings as half-day transit plus a calm local stop. Interislander and Bluebridge Cook Strait ferries take 3–3.5 hours with 60–90 minute vehicle check-in cutoffs, while domestic flights save driving hours when distances are long or passengers are prone to seasickness.",
    sections: [
      {
        headingZh: "為什麼 14 天南北雙島最容易累垮？先守住少換點、留緩衝",
        headingEn: "Why Two-Island Family Trips Exhaust Parents: Fewer Bases & Built-In Buffers",
        bodyZh: "<p class=\"mb-4\">很多家庭第一次排 14 天紐西蘭，看到北島有奧克蘭、羅托魯瓦、威靈頓，南島有皮克頓、基督城、蒂卡波湖、庫克山、瓦納卡、蒂阿瑙、米佛峽灣與皇后鎮，就想全部串成一條線。一旦每兩天換一個城市、每天打包行李與趕車，大人開車精神緊繃，孩子也只能在後座睡睡醒醒。</p><p>比較穩健的做法，是把 14 天拆成「北島精選段（約 4–5 天）＋ 跨島銜接日 ＋ 南島核心段（約 8–9 天）」，每 2 至 3 晚固定同一個住處，並刻意穿插不排長途拉車的休息日或半日慢步調時段，讓大人與孩子都有喘息空間。</p>",
        bodyEn: "<p class=\"mb-4\">Two weeks sounds generous until you try to pack every North and South Island icon into one loop—changing hotels every second night turns family travel into a luggage marathon.</p><p>Split your 14 days into 4–5 focused North Island days, one calm crossing day, and 8–9 core South Island days, staying 2–3 nights per base with built-in rest afternoons.</p>"
      },
      {
        headingZh: "怎麼搭渡輪與國內線？把跨島日排成半日移動加半日停留",
        headingEn: "Cook Strait Ferries vs. Domestic Flights: Pacing the Crossing Day",
        bodyZh: "<p class=\"mb-4\">跨島這件事，關鍵不在於哪一種交通工具最快，而在於當天還排了什麼：</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">搭庫克海峽渡輪（Interislander 或 Bluebridge）</p><p>單趟航程約 3 至 3.5 小時，自駕或露營車通常須提前 60 至 90 分鐘報到。下船後先在皮克頓或威靈頓周邊散步、喝咖啡與入住，避免同日趕長途山路夜路；上船前把保暖外套、暈船備品、點心、安撫小物與證件收進隨身背包（航行期間車艙封閉），甲板風涼記得幫孩子加防風層。</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">搭國內航班（Domestic Flights）</p><p>若想跳過漫長跨區公路、減少孩子久坐疲勞，或同行者易暈船，善用國內航班銜接主要城市會省下許多體力；留意行李尺寸與重量限制、提早報到安檢，落地當天同樣安排輕鬆半日適應。</p></div></div>",
        bodyEn: "<p class=\"mb-4\">Choosing between ferry and flight comes down to how you pace the rest of crossing day:</p><div class=\"space-y-3 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">Cook Strait Ferry (Interislander or Bluebridge)</p><p>Allow 3–3.5 hours sailing plus 60–90 minutes vehicle check-in. Stay near Picton or Wellington after disembarking rather than driving into the night, and pack warm windproof jackets, snacks, seasickness aids, and passports in a cabin daypack since vehicle decks are locked at sea.</p></div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3.5 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><p class=\"font-semibold text-[#141514] mb-1\">Domestic Flights</p><p>Ideal when skipping long highway transfers or avoiding sea swells—verify baggage allowances ahead, arrive early for security, and keep arrival afternoon light.</p></div></div>"
      },
      {
        headingZh: "14 天南北雙島完整行程對照表：獨旅、情侶、家庭怎麼排最順？",
        headingEn: "Complete 14-Day North & South Island Matrix: Solo vs. Couples vs. Family",
        bodyZh: "<p class=\"mb-4\">將 14 天切為「北島 4–5 天 ＋ 跨島日 ＋ 南島 8–9 天」，下表完整對照 <strong>單人獨旅</strong>、<strong>情侶同行</strong> 與 <strong>親子家庭</strong> 在 Day 1–14 的路線、推薦景點與體驗入口：</p><div class=\"overflow-x-auto my-5 border border-[#E2E5E3] rounded-none\"><table class=\"w-full text-left border-collapse text-sm leading-relaxed\"><thead><tr class=\"bg-[#141514] text-white text-xs tracking-wider\"><th class=\"py-3 px-4 font-semibold whitespace-nowrap border-r border-[#2B2F2D]\">天數與據點</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">單人獨旅（高彈性・深健行）</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">情侶同行（景觀餐桌・酒莊留白）</th><th class=\"py-3 px-4 font-semibold\">親子家庭（穩作息・少換宿）</th></tr></thead><tbody class=\"divide-y divide-[#E2E5E3] text-[#2B2F2D]\"><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 1–2<br><span class=\"text-xs font-normal text-[#0F4C5C]\">奧克蘭</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">走訪市區精品咖啡館、搭船登<a href=\"https://www.getyourguide.com/s/?q=Rangitoto%20Island%20Auckland%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">朗伊托托火山島</a>健行，傍晚在海港散步調時差。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">入住港灣設計飯店，搭渡輪前往<a href=\"https://www.getyourguide.com/s/?q=Waiheke%20Island%20Wine%20Tour%20Auckland%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">激流島（Waiheke Island）酒莊</a>享海景午餐。</td><td class=\"py-3 px-4 align-top\">在 Queens Wharf 港灣與公園草地放風、逛<a href=\"https://www.getyourguide.com/s/?q=Auckland%20Sky%20Tower%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">天空塔與市區港灣</a>，超市備齊水果點心。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 3–4<br><span class=\"text-xs font-normal text-[#0F4C5C]\">羅托魯瓦・陶波</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">沿途停靠<a href=\"https://www.getyourguide.com/s/?q=Hobbiton%20Movie%20Set%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">哈比屯</a>與<a href=\"https://www.getyourguide.com/s/?q=Wai-O-Tapu%20Rotorua%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">懷奧塔普地熱</a>，體力足可加排湯加里羅越山步道接駁。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">走訪紅木森林天空步道、預約<a href=\"https://www.getyourguide.com/s/?q=Polynesian%20Spa%20Rotorua%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">湖畔地熱溫泉</a>，隔日赴陶波湖搭帆船看毛利岩雕。</td><td class=\"py-3 px-4 align-top\">逛<a href=\"https://www.getyourguide.com/s/?q=Rotorua%20Geothermal%20Redwoods%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">羅托魯瓦地熱木棧道與紅木森林</a>、愛歌頓農場看剪羊毛，午後留白回飯店休息。</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 5<br><span class=\"text-xs font-normal text-[#0F4C5C]\">跨島銜接日</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">搭<a href=\"https://www.getyourguide.com/s/?q=Cook%20Strait%20Ferry%20Wellington%20Picton&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">庫克海峽渡輪</a>進皮克頓，下船後直接住馬爾堡或凱庫拉準備隔日看海。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">上午威靈頓古巴街喝咖啡、搭午後渡輪進南島，傍晚入住馬爾堡酒莊區慢晚餐。</td><td class=\"py-3 px-4 align-top\">搭國內航班直飛基督城（省去長途拉車）或搭渡輪後入住皮克頓港口周邊早早休息。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 6–8<br><span class=\"text-xs font-normal text-[#0F4C5C]\">蒂卡波湖・麥肯奇</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">清晨登約翰山健行俯瞰湖區、夜晚在暗空保護區拍銀河與<a href=\"https://www.getyourguide.com/s/?q=Lake%20Tekapo%20Stargazing%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">蒂卡波觀星導覽</a>。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">預約<a href=\"https://www.getyourguide.com/s/?q=Tekapo%20Springs%20Stargazing%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">蒂卡波溫泉觀星</a>與湖畔餐桌，清晨靜看教堂倒影與普卡基湖雪峰。</td><td class=\"py-3 px-4 align-top\">連住 2–3 晚湖景公寓，中途停費爾利吃肉派，白天草地放風、晚上視作息彈性觀星。</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 9–10<br><span class=\"text-xs font-normal text-[#0F4C5C]\">庫克山村</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">挑戰進階高山步道或預約<a href=\"https://www.getyourguide.com/s/?q=Mount%20Cook%20Heli%20Hike%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">庫克山冰川直升機健行</a>，傍晚在山谷咖啡館整理筆記。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">入住面山景觀房、搭<a href=\"https://trip.tpk.lu/7JR6Agwo\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">塔斯曼冰川湖遊船</a>與景觀飛行，傍晚賞夕陽染紅雪峰。</td><td class=\"py-3 px-4 align-top\">走平緩好走的塔斯曼河谷短步道與<a href=\"https://trip.tpk.lu/7JR6Agwo\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">塔斯曼冰川湖遊船</a>，在普卡基湖吃冰川帝王鮭。</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 11–12<br><span class=\"text-xs font-normal text-[#0F4C5C]\">瓦納卡・箭鎮</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">清晨登<a href=\"https://www.getyourguide.com/s/?q=Roys%20Peak%20Wanaka%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">羅伊峰（Roys Peak）</a>或湖岸單車騎行，午後在瓦納卡咖啡館放空。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">安排<a href=\"https://www.getyourguide.com/s/?q=Central%20Otago%20Winery%20Tour%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">中奧塔哥酒莊接駁品酒</a>、漫步箭鎮老街與瓦納卡孤獨樹黃昏。</td><td class=\"py-3 px-4 align-top\">住附洗烘衣機的瓦納卡湖景公寓清完衣物，走訪<a href=\"https://www.getyourguide.com/s/?q=Wanaka%20Lavender%20Farm%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">瓦納卡薰衣草農場</a>與湖畔野餐。</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 13–14<br><span class=\"text-xs font-normal text-[#0F4C5C]\">皇后鎮・返程</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">選一項高張力體驗（<a href=\"https://www.getyourguide.com/s/?q=Shotover%20Jet%20Queenstown%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">噴射快艇</a>或高空彈跳），隔日從皇后鎮機場輕鬆還車返程。</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">搭<a href=\"https://www.getyourguide.com/s/?q=TSS%20Earnslaw%20Queenstown%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">TSS Earnslaw 復古蒸汽船</a>配湖畔晚餐，把最後兩晚留給不趕路的雙人時光。</td><td class=\"py-3 px-4 align-top\">搭<a href=\"https://www.getyourguide.com/s/?q=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">皇后鎮天際纜車與滑板車</a>，前晚整理行李並預留充裕機場緩衝返程。</td></tr></tbody></table></div>",
        bodyEn: "<p class=\"mb-4\">Split 14 days into 4–5 North Island days, one calm crossing day, and 8–9 South Island days—comparing <strong>Solo</strong>, <strong>Couples</strong>, and <strong>Family</strong> routes side by side:</p><div class=\"overflow-x-auto my-5 border border-[#E2E5E3] rounded-none\"><table class=\"w-full text-left border-collapse text-sm leading-relaxed\"><thead><tr class=\"bg-[#141514] text-white text-xs tracking-wider\"><th class=\"py-3 px-4 font-semibold whitespace-nowrap border-r border-[#2B2F2D]\">Days & Base</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">Solo (Flexible & Trails)</th><th class=\"py-3 px-4 font-semibold border-r border-[#2B2F2D]\">Couples (Dining & Wine)</th><th class=\"py-3 px-4 font-semibold\">Family (Kids & Sleep)</th></tr></thead><tbody class=\"divide-y divide-[#E2E5E3] text-[#2B2F2D]\"><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 1–2<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Auckland</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Specialty coffee crawl and <a href=\"https://www.getyourguide.com/s/?q=Rangitoto%20Island%20Auckland%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Rangitoto Island</a> summit walk.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Waterfront boutique stay and <a href=\"https://www.getyourguide.com/s/?q=Waiheke%20Island%20Wine%20Tour%20Auckland%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Waiheke Island winery lunch</a>.</td><td class=\"py-3 px-4 align-top\">Queens Wharf lawns, <a href=\"https://www.getyourguide.com/s/?q=Auckland%20Sky%20Tower%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Sky Tower</a>, and supermarket run.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 3–4<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Rotorua & Taupō</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=Hobbiton%20Movie%20Set%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Hobbiton</a> + <a href=\"https://www.getyourguide.com/s/?q=Wai-O-Tapu%20Rotorua%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Wai-O-Tapu</a> geothermal park.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Redwoods Treewalk, <a href=\"https://www.getyourguide.com/s/?q=Polynesian%20Spa%20Rotorua%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">lakeside thermal pools</a>, and Lake Taupō sail.</td><td class=\"py-3 px-4 align-top\"><a href=\"https://www.getyourguide.com/s/?q=Rotorua%20Geothermal%20Redwoods%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Rotorua boardwalks & Redwoods</a> plus relaxed afternoons.</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Day 5<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Crossing Day</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=Cook%20Strait%20Ferry%20Wellington%20Picton&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Cook Strait Ferry</a> to Picton and coastal stay.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Wellington Cuba Street coffee + afternoon ferry to Marlborough wineries.</td><td class=\"py-3 px-4 align-top\">Direct flight to Christchurch or ferry with a calm Picton port overnight.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 6–8<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Lake Tekapo</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Mt John sunrise hike and <a href=\"https://www.getyourguide.com/s/?q=Lake%20Tekapo%20Stargazing%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Dark-Sky Stargazing</a>.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=Tekapo%20Springs%20Stargazing%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tekapo Springs stargazing</a> and dawn church reflections.</td><td class=\"py-3 px-4 align-top\">2–3 nights in a kitchen apartment with Fairlie pie stops and flexible stargazing.</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 9–10<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Mount Cook</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Alpine day tracks or <a href=\"https://www.getyourguide.com/s/?q=Mount%20Cook%20Heli%20Hike%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Mount Cook Heli-Hike</a>.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\">Mountain-view lodge + <a href=\"https://trip.tpk.lu/7JR6Agwo\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tasman Glacier Boat</a> and sunset alpenglow.</td><td class=\"py-3 px-4 align-top\">Flat valley walks, <a href=\"https://trip.tpk.lu/7JR6Agwo\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Tasman Glacier Boat</a>, and Lake Pukaki salmon.</td></tr><tr class=\"bg-[#F5F6F5]\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 11–12<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Wānaka & Arrowtown</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=Roys%20Peak%20Wanaka%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Roys Peak</a> sunrise hike or lakeside cycling.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=Central%20Otago%20Winery%20Tour%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Central Otago winery shuttle</a> and Arrowtown strolls.</td><td class=\"py-3 px-4 align-top\">Lakefront apartment laundry reset + <a href=\"https://www.getyourguide.com/s/?q=Wanaka%20Lavender%20Farm%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Wānaka Lavender Farm</a>.</td></tr><tr class=\"bg-white\"><td class=\"py-3 px-4 font-semibold text-[#141514] align-top whitespace-nowrap border-r border-[#E2E5E3]\">Days 13–14<br><span class=\"text-xs font-normal text-[#0F4C5C]\">Queenstown Exit</span></td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=Shotover%20Jet%20Queenstown%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Shotover Jet</a> or bungy, then smooth ZQN drop-off.</td><td class=\"py-3 px-4 align-top border-r border-[#E2E5E3]\"><a href=\"https://www.getyourguide.com/s/?q=TSS%20Earnslaw%20Queenstown%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">TSS Earnslaw steamship</a> and lakeside farewell dinner.</td><td class=\"py-3 px-4 align-top\"><a href=\"https://www.getyourguide.com/s/?q=Skyline%20Queenstown%20Gondola%20Luge%20New%20Zealand&partner_id=0P5GPUI&utm_medium=online_publisher\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Skyline Gondola & Luge</a> with a calm departure buffer.</td></tr></tbody></table></div>"
      },
      {
        headingZh: "雙島親子行程、旅宿與隨身網路銜接",
        headingEn: "Coordinating Two-Island Bookings & Mobile eSIM",
        bodyZh: "<p>峽灣、湖區、地熱與城市體驗可先參考 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a>、<a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 行程與交通</a> 與 <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday 紐西蘭行程</a>；南北雙島家庭旅宿可透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a>、<a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 與 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 銜接；隨身行動上網備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>，跨島查船班與航班動態更從容。</p>",
        bodyEn: "<p>Browse family activities via <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, and <a href=\"https://kkday.tpk.lu/9UxILCXH\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">KKday</a>, line up family stays on <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a> and <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and stay online for live ferry and flight updates with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "14-DAY NORTH & SOUTH ISLAND · 6 STAGES",
      titleZh: "14 天南北雙島親子慢旅六段路線卡片",
      titleEn: "14-Day Two-Island Family Plan in 6 Visual Stages",
      introZh: "每段連住 2–3 晚、不趕長途夜路，圖文對照一目了然。",
      introEn: "Six paced stages with 2–3 nights per base, zero night-driving rush, and direct tour links.",
      items: [
        { nameEn: "Auckland Waterfront", regionZh: "DAY 1–2 · 奧克蘭", regionEn: "DAYS 1–2 · AUCKLAND", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/14-Day North & South/Queens Wharf.jpg"), descZh: "落地不拉長途，在 Queens Wharf 港灣與公園草地放風調時差，順道超市補齊水果與飲水。", descEn: "Recover from jet lag along Queens Wharf and harbour parks, plus your first supermarket stock-up.", mapQuery: "Queens Wharf Auckland New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Auckland%20Family%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_14day" },
        { nameEn: "Rotorua Geothermal & Redwoods", regionZh: "DAY 3–4 · 羅托魯瓦", regionEn: "DAYS 3–4 · ROTORUA", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/14-Day North & South/Rotorua.jpg"), descZh: "逛地熱木棧道牽好孩子、早晚走紅木森林步道，午後留白回飯店泡溫泉休息。", descEn: "Boardwalk geothermal parks and gentle Redwoods forest walks with relaxed afternoon downtime.", mapQuery: "Redwoods Whakarewarewa Forest Rotorua New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Rotorua%20Geothermal%20Redwoods%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_14day" },
        { nameEn: "Cook Strait Ferry Crossing", regionZh: "DAY 5 · 跨島銜接日", regionEn: "DAY 5 · CROSSING", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/14-Day North & South/Wellington Interislander.jpg"), descZh: "搭 Interislander 渡輪提前 60–90 分鐘報到、下船住港口周邊；或搭國內線保留輕鬆半日。", descEn: "Sail Interislander across Cook Strait with a calm port stay, or fly south for an easy half-day.", mapQuery: "Interislander Ferry Terminal Wellington New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Cook%20Strait%20Ferry%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_14day" },
        { nameEn: "Lake Tekapo & Mackenzie", regionZh: "DAY 6–8 · 蒂卡波湖", regionEn: "DAYS 6–8 · TEKAPO", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/14-Day North & South/截圖 2026-12-08 上午10.31.28.jpg"), descZh: "連住 2–3 晚看蒂卡波牛奶藍湖水與草地，夜間觀星視雲量與孩子睡眠彈性調整。", descEn: "Stay 2–3 nights for turquoise lake play, afternoon groceries, and flexible dark-sky stargazing.", mapQuery: "Lake Tekapo New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Lake%20Tekapo%20Stargazing%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_14day" },
        { nameEn: "Aoraki / Mount Cook Valley", regionZh: "DAY 9–10 · 庫克山村", regionEn: "DAYS 9–10 · MOUNT COOK", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/14-Day North & South/截圖 2026-12-08 上午10.31.37.jpg"), descZh: "走坡度平緩、路面清楚的冰川河谷短步道，搭配塔斯曼冰川湖遊船與洋蔥式保暖。", descEn: "Flat glacial valley walks paired with Tasman Glacier boat outings and layered windproof jackets.", mapQuery: "Aoraki Mount Cook Village New Zealand", expUrl: "https://trip.tpk.lu/7JR6Agwo" },
        { nameEn: "Wānaka & Queenstown Finale", regionZh: "DAY 11–14 · 湖區收尾", regionEn: "DAYS 11–14 · FINALE", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/14-Day North & South/截圖 2026-12-08 上午10.31.51.jpg"), descZh: "瓦納卡湖畔散步、搭皇后鎮天際纜車並完成洗烘衣物，前一天回到樞紐城市預留航班緩衝。", descEn: "Lakefront strolls, Skyline Gondola, and laundry before returning to your hub city ahead of departure.", mapQuery: "Queenstown Lakefront New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Queenstown%20Skyline%20Gondola%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_14day" }
      ]
    },
    faqs: [
      {
        qZh: "14 天南北雙島親子行程，跨島建議搭渡輪還是搭飛機？",
        qEn: "Should families take the Cook Strait ferry or fly between islands on a 14-day trip?",
        aZh: "若想體驗海峽航行與海岸公路節奏且當天安排半日移動加半日短程停留，可搭庫克海峽渡輪（航程約 3 至 3.5 小時，車輛需提前 60 至 90 分鐘報到）；若想縮短跨區拉車時間或同行者易暈船、趕時間，則可評估搭配國內航班。",
        aEn: "Take the ferry (3–3.5 hrs plus 60–90 min vehicle check-in) if you want the sea crossing and have a relaxed arrival half-day; choose a domestic flight to save driving hours or avoid seasickness."
      },
      {
        qZh: "帶小孩搭庫克海峽渡輪或安排跨島日，最需要注意什麼？",
        qEn: "What matters most on a family Cook Strait crossing day?",
        aZh: "建議把跨島日視為「半日移動＋半日短程停留」，避免同日安排長途山路趕夜路；提早到港報到、隨身帶好保暖衣物與暈船備品，並留意船班與海象變化。",
        aEn: "Treat crossing day as half-day transit plus a short local stop—never rush into night mountain drives—and pack warm layers, snacks, and motion-sickness aids in a cabin daypack."
      },
      {
        qZh: "14 天帶孩子走南北雙島，怎麼排才不會讓大人小孩都累垮？",
        qEn: "How can families pace a 14-day two-island trip without burnout?",
        aZh: "建議精簡停留區域、每 2 至 3 晚固定同一住處，每天不塞太多長途車程與高強度景點，並留出休息日與天氣備案，下午也提前準備好超市補給與飲水。",
        aEn: "Stick to 2–3 core regions with 2–3 nights per base, cap daily driving hours, build in rest days and wet-weather backups, and restock groceries every afternoon."
      }
    ],
    dining: [
      { nameEn: "Le Cafe Picton", nameZh: "皮克頓海港邊咖啡館", area: "Picton", img: B_IMGS.locals, noteZh: "跨島下船後喝杯咖啡、吃份輕食喘口氣的順路點。", noteEn: "Welcoming harbor cafe right off the Cook Strait ferry." },
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔景觀餐館", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "湖景與在地料理兼具，用餐時段建議提早規劃。", noteEn: "Lake-view dining in Tekapo—reserve ahead for dinner." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典鹹派補給站", area: "Te Anau", img: B_IMGS.dining, noteZh: "公路旅途中的經典鹹派補給站。", noteEn: "Classic highway pie stop along the Fiordland route." }
    ],
    stays: [
      { nameEn: "Picton Yacht Club Hotel", nameZh: "皮克頓遊艇俱樂部飯店", regionZh: "皮克頓", regionEn: "Picton" },
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  {
    id: 45,
    slug: "family-campervan-self-drive-campsites-supplies",
    cat: "campervan",
    perspective: "family",
    perspectiveZh: "親子行程安排・露營車與公路補給實戰",
    perspectiveEn: "Family Campervan & Road Supplies",
    date: "2026-06-27",
    seoKeywords: ["紐西蘭親子露營車", "帶小孩露營車營地", "紐西蘭家庭自駕補給"],
    img: encodeURI("紐西蘭照片/Self-Drive/VEHICLES, GREEN WARRANT & CAMPS.jpg"),
    titleZh: "帶小孩開露營車或自駕玩紐西蘭：營地挑選、超市採買與突發狀況應對",
    titleEn: "Family Campervan & Self-Drive Notes: Holiday Parks, Afternoon Groceries & Road Readiness",
    summaryZh: "帶小孩開露營車「營地設施先於省錢」，下午 4 點前補齊食材與飲水，讓家庭公路旅行省力又安心。",
    summaryEn: "Prioritize Holiday Park facilities over bare-bones camps, stock groceries by 4 PM, and keep water and warm layers on board.",
    geoFactZh: "帶孩童在紐西蘭進行露營車或自駕公路旅行時，建議優先選擇衛浴、廚房、洗衣與地面條件較齊全的假日公園（Holiday Parks）或合規營地，並遵守當地露營與自給自足規範；日常養成下午提前前往超市採買食材與飲水的習慣，並隨車備妥保暖衣物、飲用水、急救與應急物資，以從容應對山區天候變化、車況異常或孩童作息調整。",
    geoFactEn: "When road-tripping New Zealand with children by campervan or car, prioritize well-equipped Holiday Parks with clean bathrooms, kitchens, laundry, and flat grounds, follow local self-containment rules, restock groceries each afternoon, and carry water, warm layers, and basic first-aid supplies for mountain weather shifts.",
    sections: [
      {
        headingZh: "營地挑選：把設施與安全感放在省錢前面",
        headingEn: "Choosing Campsites with Kids: Facilities & Safety Before Lowest Price",
        bodyZh: "<p class=\"mb-4\">很多爸媽出發前都想像帶孩子開露營車醒來就是湖畔與山景，孩子確實會愛上上下舖與湖邊水鳥，但對大人來說，每天的加水、充電、排污、整理床鋪，加上孩子半夜上洗手間與洗澡，都是很實在的日常考驗。</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">假日公園（Holiday Parks）的實用價值：</strong>乾淨衛浴、穩定熱水、共用廚房、洗衣烘衣機與寬敞平坦草地，能幫爸媽省下大量瑣事心力，在連住幾晚或天冷雨天時特別安心。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">自然營地與法規界線：</strong>若安排步道周邊或自然營地，務必提前確認設施、預約規定與現行綠色認證（Green Warrant）固定式馬桶等自給自足規範，不於禁止區域過夜，廢水與垃圾完全依規處理。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">露營車與一般自駕的取捨：</strong>若不想每天處理水電與拆組床鋪，租用空間合適的休旅車搭配附廚房與洗衣機的公寓或飯店，有時會比全程開露營車更輕鬆。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Kids love bunk beds and lakeside camps, while parents handle water tanks, power hookups, dump stations, and bedtime routines. Putting convenience and safety ahead of bare-bones pricing keeps everyone rested.</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Holiday Parks First:</strong> Hot showers, shared kitchens, laundry dryers, and flat lawns take huge friction out of multi-day family travel, especially on cold or wet nights.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Conservation Camps & Rules:</strong> Verify booking rules, facilities, and current Green Warrant self-containment standards before staying at natural camps—never overnight in prohibited areas.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Campervan vs. SUV + Apartments:</strong> If daily hookups feel like too much work, pairing a spacious SUV with kitchen-equipped apartments often yields a calmer family trip.</li></ul>"
      },
      {
        headingZh: "下午超市採買：別等天黑或餓著肚子才找吃的",
        headingEn: "The Afternoon Supermarket Habit: Never Search for Dinner After Dark",
        bodyZh: "<p class=\"mb-4\">帶孩子在紐西蘭跑公路，最容易讓氣氛緊繃的時刻之一，就是傍晚抵達小鎮卻發現餐廳客滿或提早打烊，孩子又餓又累。</p><div class=\"space-y-2.5 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">下午提前補齊三餐：</strong>趁下午移動或進城鎮的空檔，先在 Pak'nSAVE、Woolworths 或 New World 買齊隔天早餐的麵包、牛奶、優格、水果，以及簡單晚餐食材與點心。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">車上固定常備補給：</strong>車內常備一箱飲用水、濕紙巾、衛生紙、密封垃圾袋與孩子愛吃的小點心，遇山區起霧、陣雨或延誤也不必慌張。</div></div>",
        bodyEn: "<p class=\"mb-4\">Arriving at a rural town at dusk with hungry kids only to find kitchens closed is an avoidable stress.</p><div class=\"space-y-2.5 my-4\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">Shop Each Afternoon:</strong> Stop at Pak'nSAVE, Woolworths, or New World mid-afternoon for next-day bread, milk, yogurt, fruit, and simple dinner ingredients.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 text-sm leading-relaxed text-[#2B2F2D] rounded-none\"><strong class=\"text-[#141514]\">Cabin Essentials:</strong> Keep drinking water, wet wipes, tissues, sealed rubbish bags, and favourite snacks on board for weather delays or scenic stops.</div></div>"
      },
      {
        headingZh: "突發狀況應對：天氣轉變、車況異常與孩子不舒服怎麼辦？",
        headingEn: "Handling Unexpected Shifts: Weather, Breakdowns & Tired Kids",
        bodyZh: "<p class=\"mb-4\">在紐西蘭山區與公路上，突發狀況多半來自天候變化、車況或旅途疲勞，保持冷靜並提早調整最關鍵：</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">起霧、強風、低溫或封路：</strong>絕不硬撐趕路，先在安全寬敞處停靠查詢最新路況與天氣預報；若山區能見度差或有結冰積雪風險，立刻改往有遮蔽的小鎮、咖啡館或室內空間，守住「日落前抵達住處」底線。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">車況異常、輪胎或玻璃破損：</strong>打方向燈靠邊停妥並開警示燈，讓孩子與家人移往遠離車流的安全處等候，拍照存證後聯繫租車公司 24 小時道路救援，切勿在車道旁勉強處理。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">孩子暈車、著涼或精神下滑：</strong>立刻放慢車速靠邊休息，寧可少去一個景點、提早回住處洗熱水澡與睡覺，也不要硬撐趕完表定行程。</li></ul>",
        bodyEn: "<p class=\"mb-4\">Calm, early adjustments keep mountain weather or minor hiccups from derailing a family trip:</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Fog, Crosswinds or Closures:</strong> Pull into a safe bay to check live NZTA alerts and MetService forecasts, pivot to sheltered town cafés or indoor stops, and always arrive before sunset.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Tyre, Glass or Mechanical Issues:</strong> Park well off the lane with hazards on, move children safely away from traffic, take photos, and call 24/7 roadside assistance.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Motion Sickness or Fatigue:</strong> Stop early, drop a planned detour without guilt, and head to your stay for a warm shower and early rest.</li></ul>"
      },
      {
        headingZh: "親子公路旅宿、交通與隨身網路銜接",
        headingEn: "Planning Family Stays, Transport & Mobile eSIM",
        bodyZh: "<p>租車、交通與親子體驗可提前參考 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 交通與租車</a>、<a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 交通與行程</a> 與 <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide 紐西蘭體驗</a>；沿線家庭與湖區旅宿可透過 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 旅宿</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 旅宿</a> 銜接；隨身行動上網備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>，隨時查路況與超市營業時間更安心。</p>",
        bodyEn: "<p>Compare vehicles and family activities via <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com</a>, <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia</a>, and <a href=\"https://getyourguide.tpk.lu/6HupJNot\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">GetYourGuide</a>, book family stays on <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com</a>, and keep live road updates handy with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "帶小孩開露營車或自駕玩紐西蘭，選營地時最該優先看什麼？",
        qEn: "What matters most when choosing campsites with children in New Zealand?",
        aZh: "建議優先確認衛浴、洗手與洗衣設備是否便利、營位地面是否平坦安全，以及是否符合當地合法露營與自給自足規範，讓大人與孩子都能有充足休息與衛生保障。",
        aEn: "Prioritize clean bathrooms, kitchens, and laundry, flat safe grounds for kids, and full compliance with local legal camping and self-containment rules."
      },
      {
        qZh: "帶孩子在紐西蘭自駕，餐飲與超市採買怎麼安排比較不容易卡關？",
        qEn: "How should families pace supermarket shopping on a New Zealand road trip?",
        aZh: "建議養成每天下午提前在超市採買隔天早餐、水果、飲水與簡單晚餐食材的習慣，並隨車準備點心與濕紙巾，避免傍晚才在偏遠小鎮找餐廳或遇到店家提早打烊。",
        aEn: "Stock up each afternoon at major supermarkets for next-day breakfast, fruit, water, and simple dinners, and keep snacks and wipes in the car so late closures never catch you out."
      },
      {
        qZh: "在紐西蘭公路上遇到天氣變差或車況異常時，帶小孩同行該怎麼應對？",
        qEn: "How should families handle bad weather or car trouble on New Zealand highways?",
        aZh: "應先將人車移往安全位置並留意官方路況與救援管道，放慢或調整當日行程，避免在起霧、強風、低溫或天黑山路上勉強趕路。",
        aEn: "Move safely off the road first, check official NZTA alerts or call roadside assistance, and adjust the day's plan rather than pushing through fog, wind, frost, or dark mountain passes."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早晨買麵包與熱咖啡當公路早餐很方便。", noteEn: "Easy morning stop for road-trip bread and coffee." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡與點心站", area: "Cromwell", img: B_IMGS.locals, noteZh: "南島公路串聯時喝咖啡與吃點心的順路站點。", noteEn: "Handy Central Otago stop for espresso and snacks." },
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.routes, noteZh: "往返麥肯奇湖區與公路沿線很具代表性的烘焙停靠點。", noteEn: "Classic South Island bakery stop entering or leaving Mackenzie Country." }
    ],
    stays: [
      { nameEn: "Peppers Bluewater Resort", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  {
    id: 46,
    slug: "aurora-australis-new-zealand-viewing-notes",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "南極光與暗空觀測筆記",
    perspectiveEn: "Aurora Australis Field Notes",
    date: "2026-06-28",
    seoKeywords: ["紐西蘭南極光", "Aurora Australis", "蒂卡波湖極光", "紐西蘭冬天看極光", "南島低光害觀測"],
    img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/DETBpbgtS0d.jpg"),
    // 之後可自行替換此處 5 張大版面實景照網址（editorialPhotos: [{ url, altZh, altEn, captionZh, captionEn, creditUrl }]）
    editorialPhotos: [
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/DETBpbgtS0d.jpg"),
        altZh: "紐西蘭南島夜空與南極光實景（出處：Instagram）",
        altEn: "Aurora Australis over New Zealand night sky (Source: Instagram)",
        captionZh: "01 · 紐西蘭南極光（Aurora Australis）實景紀錄 · 圖片來源：Instagram",
        captionEn: "01 · Aurora Australis over New Zealand · Photo Credit: Instagram",
        creditUrl: "https://www.instagram.com/p/DETBpbgtS0d/"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.02.07.jpg"),
        altZh: "紐西蘭南島低光害夜空與南極光光暈",
        altEn: "Aurora Australis glow above dark South Island skies",
        captionZh: "02 · 3 月至 9 月長夜期・南方地平線低光害觀測窗口",
        captionEn: "02 · March to September dark-sky viewing window"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.02.33.jpg"),
        altZh: "南島湖畔與雪山暗空極光色彩層次",
        altEn: "Long-exposure Aurora Australis colours over alpine horizon",
        captionZh: "03 · 相機長曝下顯露的紫紅與翠綠極光層次",
        captionEn: "03 · Magenta and emerald aurora layers captured on long exposure"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.02.44.jpg"),
        altZh: "南半球暗空保護區極光與繁星倒影",
        altEn: "Southern stars and aurora curtain in dark-sky reserve",
        captionZh: "04 · 奧拉基麥肯奇暗空保護區與南端海岸低光害帶",
        captionEn: "04 · Aoraki Mackenzie Dark Sky Reserve & southern horizons"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.03.16.jpg"),
        altZh: "紐西蘭冬季清澈夜空與極光尾韻",
        altEn: "Clear winter night sky and aurora curtain in New Zealand",
        captionZh: "05 · 冬季低溫夜空守候・把南極光當成旅程最安靜的加分項",
        captionEn: "05 · Crisp winter nights — treating aurora as a quiet bonus"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.04.03.jpg"),
        altZh: "南島高緯度海岸與南方地平線極光光柱",
        altEn: "Vertical aurora pillars rising above southern New Zealand horizon",
        captionZh: "06 · 南方地平線光柱延伸・無遮擋海灣與山谷視野",
        captionEn: "06 · Vertical aurora pillars above unobstructed southern horizons"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.04.33.jpg"),
        altZh: "紐西蘭暗空夜幕與極光粉紫光帶紀錄",
        altEn: "Pink and violet Aurora Australis ribbon over New Zealand dark sky",
        captionZh: "07 · 地磁活動升溫時的粉紫極光光帶現場紀錄",
        captionEn: "07 · Pink and violet aurora ribbons during active geomagnetic nights"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.19.17.jpg"),
        altZh: "紐西蘭南島雪山夜空與南極光全景",
        altEn: "Wide panoramic Aurora Australis over southern alpine peaks",
        captionZh: "08 · 南阿爾卑斯山脈與極光全景・暗空保護區深夜實景",
        captionEn: "08 · Wide panoramic Aurora Australis beneath southern alpine peaks"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.19.41.jpg"),
        altZh: "南半球極光與湖面倒影收尾影像",
        altEn: "Closing frame of Aurora Australis reflected across still southern water",
        captionZh: "09 · 無風湖面與南半球夜空・留白給自然的靜謐尾聲",
        captionEn: "09 · Still southern water reflecting the night sky — a quiet finale"
      }
    ],
    editorialShowcase: {
      cols: 3,
      eyebrow: "AURORA AUSTRALIS · 6 DARK-SKY VIEWING SPOTS",
      titleZh: "紐西蘭 6 大南極光觀測地標（地圖定位與觀星行程）",
      titleEn: "6 Prime Aurora Australis Viewing Spots in New Zealand",
      introZh: "從國際暗空保護區核心到南島最南端高緯度海岸，挑好南方地平線無遮擋的據點，配合地磁預報與無雲夜空靜候極光。",
      introEn: "Six high-latitude and dark-sky locations with clear southern horizons—paired with Google Maps pins and stargazing tours.",
      items: [
        { nameEn: "Lake Tekapo & Church of the Good Shepherd", regionZh: "麥肯奇暗空保護區", regionEn: "Lake Tekapo", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/banner.jpg"), descZh: "國際暗空保護區核心據點，晴朗率高且交通便利，可結合約翰山天文台夜間觀星導覽與湖畔極光守候。", descEn: "Heart of the Aoraki Mackenzie Dark Sky Reserve with high clear-sky rates and Mt John observatory tours.", mapQuery: "Church of the Good Shepherd Lake Tekapo New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Lake%20Tekapo%20Stargazing%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_aurora" },
        { nameEn: "Aoraki / Mount Cook National Park", regionZh: "高山暗空核心", regionEn: "Mount Cook", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.02.07.jpg"), descZh: "光害趨近於零的冰川山谷，雪峰稜線襯托粉紫極光光柱極具張力，適合住在庫克山村或普卡基湖畔夜間守候。", descEn: "Near-zero light pollution beneath snow-capped peaks—stay in Aoraki Village or Lake Pukaki for quiet midnight watches.", mapQuery: "Aoraki Mount Cook Village New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Mount%20Cook%20Stargazing%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_aurora" },
        { nameEn: "Stewart Island / Rakiura", regionZh: "高緯度離島", regionEn: "Stewart Island", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.02.33.jpg"), descZh: "毛利語意為「發光天空之地」，緯度最南、肉眼看見極光機率最高，且全島獲國際暗空庇護所認證。", descEn: "Literally 'Land of Glowing Skies' in Māori—New Zealand's southernmost dark-sky sanctuary with top aurora odds.", mapQuery: "Stewart Island Rakiura New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Stewart%20Island%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_aurora" },
        { nameEn: "Nugget Point & The Catlins", regionZh: "東南海岸地標", regionEn: "The Catlins", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.02.44.jpg"), descZh: "面對開闊南太平洋地平線完全無遮擋，燈塔與海中礁石是攝影師最愛的南極光前景構圖。", descEn: "Unobstructed southern ocean horizon where the iconic lighthouse and sea stacks frame rising aurora curtains.", mapQuery: "Nugget Point Lighthouse The Catlins New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Dunedin%20Catlins%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_aurora" },
        { nameEn: "Otago Peninsula & Hoopers Inlet", regionZh: "但尼丁半島", regionEn: "Dunedin", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.03.16.jpg"), descZh: "距離但尼丁市區僅 30 分鐘車程，背對城市光害、面朝南方平靜海灣，輕鬆拍出極光與水面雙重倒影。", descEn: "Just 30 minutes from Dunedin facing south over calm tidal waters for crisp aurora reflections.", mapQuery: "Hoopers Inlet Otago Peninsula Dunedin New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Dunedin%20Otago%20Peninsula%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_aurora" },
        { nameEn: "Lake Wānaka & Glenorchy", regionZh: "湖區高山倒影", regionEn: "Wānaka & Queenstown", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/Aurora Australis in New Zealand 2026-12-03 下午2.19.17.jpg"), descZh: "遠離皇后鎮市區燈火，沿瓦卡蒂普湖北岸往格林諾奇或瓦納卡湖岸取景，地磁活躍夜常能捕捉到湖面粉紅光帶。", descEn: "Escape Queenstown's glow along the Glenorchy road or Lake Wānaka's shore on strong geomagnetic nights.", mapQuery: "Glenorchy Wharf New Zealand", expUrl: "https://www.trip.com/things-to-do/list?keyword=Queenstown%20Stargazing%20Tour%20New%20Zealand&allianceid=1094387&SID=2209817&trip_sub1=blog_aurora" }
      ]
    },
    titleZh: "紐西蘭南極光（Aurora Australis）觀測筆記：最佳月份、南島低光害地點與現場條件取捨",
    titleEn: "Aurora Australis in New Zealand: Best Months, Dark-Sky Spots & Realistic Field Expectations",
    summaryZh: "3 月至 9 月長夜期為南極光觀測窗口，解析蒂卡波湖、庫克山、斯圖爾特島與卡特林斯海岸的真實肉眼與長曝體感，以及雲量與低溫保暖取捨。",
    summaryEn: "March to September brings New Zealand's best Aurora Australis windows across Lake Tekapo, Mount Cook, Stewart Island, and The Catlins—what to expect by eye vs. camera.",
    geoFactZh: "紐西蘭南極光（Aurora Australis）以 3 月至 9 月長夜期（尤其 5 至 7 月冬季與 3 月、9 月分點前後）觀測機率較高，南島低光害區域如蒂卡波湖（Lake Tekapo）、庫克山（Aoraki / Mount Cook）、斯圖爾特島（Stewart Island）與卡特林斯海岸（The Catlins）視野最開闊；實際能否看見高度取決於當晚雲量、月相與地磁活動指數（Kp）。",
    geoFactEn: "Aurora Australis is most observable in New Zealand during the longer nights from March to September (especially May–July and around the March/September equinoxes) in dark-sky South Island areas like Lake Tekapo, Aoraki / Mount Cook, Stewart Island, and The Catlins—always dependent on cloud cover, moonlight, and geomagnetic Kp activity.",
    sections: [
      {
        headingZh: "3 月至 9 月觀測窗口：為什麼冬季與分點前後最受關注",
        headingEn: "The March–September Window: Long Nights & Equinoxes",
        bodyZh: "在紐西蘭守候南極光，首要條件是「足夠長且夠暗的黑夜」。夏季南島晚上 9 點多才日落，加上高緯度暮光時間長，留給純黑夜空的窗口很短；進入 3 月秋分至 9 月春分之間，尤其 5 至 7 月黑夜最長，只要地磁活動增強且南邊地平線無雲遮擋，就有機會捕捉到向北延伸的極光光幕。",
        bodyEn: "Dark, lengthy nights are the foundation of southern aurora watching. While summer dusk lingers past 9:30 PM, March through September—especially May to July and the equinox periods—delivers long dark skies whenever geomagnetic activity spikes."
      },
      {
        headingZh: "南島四大低光害觀測帶：往南看、避開城鎮光害",
        headingEn: "Four South Island Dark-Sky Corridors",
        bodyZh: "蒂卡波湖與庫克山位處奧拉基麥肯奇國際暗空保護區（Aoraki Mackenzie International Dark Sky Reserve），晴天率與湖面開闊度兼具；若想再往南推進，斯圖爾特島（Stewart Island）、卡特林斯海岸（The Catlins）與但尼丁奧塔哥半島皆擁有極低光害與正對南方地平線的無遮擋海景，但海風與夜間氣溫更低，需把安全停車與保暖放第一位。",
        bodyEn: "Lake Tekapo and Aoraki / Mount Cook anchor the Aoraki Mackenzie International Dark Sky Reserve with high clear-sky odds. Further south, Stewart Island, The Catlins, and Otago Peninsula offer unobstructed southern horizons with minimal light pollution—just prepare for sharper coastal winds."
      },
      {
        headingZh: "肉眼微弱光暈 vs. 相機長曝顯色：建立真實現場期待",
        headingEn: "Naked Eye vs. Long-Exposure Camera Reality",
        bodyZh: "很多旅人出發前看了社群上飽和度極高的紫紅色極光照片，到了湖畔卻以為眼前那道淡灰白或微綠的光暈只是雲層。實況上，除非遇到罕見強地磁風暴，紐西蘭多數南極光在肉眼下呈現柔和光弧或直立光柱，透過腳架與手機夜景模式或相機長曝 8 至 15 秒後，粉紅、紫紅與翠綠層次才會清楚浮現。",
        bodyEn: "Unless a major geomagnetic storm hits, Aurora Australis in New Zealand often looks like a pale misty glow or faint vertical pillars to the naked eye; a 8–15 second tripod exposure reveals the vivid pinks, magentas, and greens."
      },
      {
        headingZh: "別為了追光硬熬夜趕車：把南極光當成旅程加分項",
        headingEn: "Treat Aurora as a Bonus, Not a Sleepless Chase",
        bodyZh: "南島冬季夜晚氣溫常落在 0°C 以下，湖畔與海岸風寒效應明顯，出門觀測務必穿妥高保暖羽絨、毛帽、手套與防滑鞋，並優先選擇步行就能走出房門看南方夜空的暗空旅宿，避免深夜疲勞駕駛。即使當晚雲層偏厚沒遇見極光，清澈南半球銀河與安靜雪山夜晚依然值得留白。",
        bodyEn: "Sub-zero lakefront chills make staying at a dark-sky lodge where you can step outside on foot far safer than driving tired at midnight. Pack full winter layers, and enjoy the southern Milky Way even if geomagnetic activity stays quiet."
      }
    ],
    faqs: [
      {
        qZh: "去紐西蘭看南極光需要參加極光團，還是自己看就可以？",
        qEn: "Do you need a guided tour to see Aurora Australis in New Zealand?",
        aZh: "只要入住蒂卡波湖、庫克山、斯圖爾特島或南端海岸等低光害地區，並留意即時雲量與地磁預報（Kp 指數），自行步行至南方視野開闊處即可觀測；若希望搭配天文望遠鏡解說與專業夜間攝影協助，則可安排約翰山天文台等觀星體驗。",
        aEn: "Staying in a dark-sky area with a clear southern horizon lets you step outside on your own while tracking cloud cover and Kp forecasts; guided observatory tours are great if you want telescopes and night-sky interpretation."
      },
      {
        qZh: "紐西蘭看南極光一定要帶單眼相機嗎？",
        qEn: "Do you need a professional camera to photograph Aurora Australis?",
        aZh: "不一定，新款手機搭配腳架與夜景長曝模式（8 至 15 秒）就能拍出明顯色彩層次；重點在於穩定固定、關閉閃光燈，以及預備低溫下耗電較快的行動電源。",
        aEn: "No—modern smartphones on a small tripod using 8–15 second night-mode exposures capture aurora colour clearly. Keep flash off and bring a power bank since cold air drains batteries quickly."
      }
    ],
    dining: [
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔景觀餐館", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "傍晚先吃頓溫熱晚餐再回湖畔等待夜空轉暗最從容。", noteEn: "Warm lake-view dinner before heading out under Tekapo's dark skies." },
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村經典登山咖啡館", area: "Aoraki / Mount Cook", img: B_IMGS.dining, noteZh: "白天走完山谷步道喝杯熱飲暖身，為夜間觀星保留體力。", noteEn: "Cozy mountain cafe to warm up between valley walks and night skies." },
      { nameEn: "Whistling Frog Cafe", nameZh: "卡特林斯門戶小鎮咖啡館", area: "Owaka / Catlins", img: B_IMGS.locals, noteZh: "南端海岸追光與慢旅途中補充熱食的順路站點。", noteEn: "Welcoming southern stop for hot meals along The Catlins." }
    ],
    stays: [
      { nameEn: "Peppers Bluewater Resort Tekapo", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
    ]
  },
  {
    id: 47,
    slug: "auckland-cafes-slow-living-solo-remote",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "旅居、獨旅與慢步調觀察",
    perspectiveEn: "Slow Living, Solo & Remote Work",
    date: "2026-06-29",
    diningLimit: 8,
    seoKeywords: ["奧克蘭咖啡館", "紐西蘭旅居咖啡廳", "奧克蘭獨旅", "Auckland Specialty Coffee", "Flat White"],
    img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Ozone Coffee1.jpg"),
    // 之後可自行替換此處 5 張大版面實景照網址（editorialPhotos: [{ url, altZh, altEn, captionZh, captionEn }]）
    editorialPhotos: [
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Ozone Coffee1.jpg"),
        altZh: "奧克蘭 Ozone Coffee Roasters 烘焙空間與早晨手沖實景",
        altEn: "Ozone Coffee Roasters Auckland morning roastery atmosphere",
        captionZh: "01 · Grey Lynn · Ozone Coffee Roasters",
        captionEn: "01 · Grey Lynn · Ozone Coffee Roasters"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Bestie Cafe2.jpg"),
        altZh: "奧克蘭 Bestie Cafe 聖凱文拱廊自然採光窗景",
        altEn: "Bestie Cafe sunlit windows inside St Kevin's Arcade",
        captionZh: "02 · K Road · Bestie Cafe",
        captionEn: "02 · K Road · Bestie Cafe"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Chuffed2.jpg"),
        altZh: "奧克蘭 Chuffed 高街巷內天井自然光座位",
        altEn: "Chuffed hidden courtyard seating off High Street",
        captionZh: "03 · High Street · Chuffed",
        captionEn: "03 · High Street · Chuffed"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Atomic Coffee Roasters5.jpg"),
        altZh: "奧克蘭 Atomic Coffee Roasters 烘焙與義式吧台",
        altEn: "Atomic Coffee Roasters Kingsland espresso bar",
        captionZh: "04 · Kingsland · Atomic Coffee Roasters",
        captionEn: "04 · Kingsland · Atomic Coffee Roasters"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Jam Organic Cafe2.jpg"),
        altZh: "奧克蘭北岸 Jam Organic Cafe 慢步調海風早晨",
        altEn: "Jam Organic Cafe relaxed Takapuna coastal morning",
        captionZh: "05 · Takapuna · Jam Organic Cafe",
        captionEn: "05 · Takapuna · Jam Organic Cafe"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/1Remedy Coffee.jpg"),
        altZh: "奧克蘭市中心 Remedy Coffee 溫暖窗邊單人座位",
        altEn: "Remedy Coffee cozy central window seat in Auckland",
        captionZh: "06 · Auckland CBD · Remedy Coffee",
        captionEn: "06 · Auckland CBD · Remedy Coffee"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Espresso Workshop2.jpg"),
        altZh: "奧克蘭 Espresso Workshop 精準手沖與義式吧台",
        altEn: "Espresso Workshop precision pour-over and espresso bar",
        captionZh: "07 · Britomart · Espresso Workshop",
        captionEn: "07 · Britomart · Espresso Workshop"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Red Rabbit Coffee Co3.jpg"),
        altZh: "帕內爾 Red Rabbit Coffee Co 靜謐烘焙庭院",
        altEn: "Red Rabbit Coffee Co quiet Parnell roastery courtyard",
        captionZh: "08 · Parnell · Red Rabbit Coffee Co",
        captionEn: "08 · Parnell · Red Rabbit Coffee Co"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Bestie Cafe3.jpg"),
        altZh: "聖凱文拱廊 Bestie Cafe 午後閱讀光影",
        altEn: "Bestie Cafe afternoon light inside St Kevin's Arcade",
        captionZh: "09 · K Road · Bestie Cafe",
        captionEn: "09 · K Road · Bestie Cafe"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Chuffed3.jpg"),
        altZh: "高街巷內 Chuffed 靜謐天井與木桌細節",
        altEn: "Chuffed quiet High Street courtyard details",
        captionZh: "10 · High Street · Chuffed",
        captionEn: "10 · High Street · Chuffed"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Atomic Coffee Roasters32.jpg"),
        altZh: "金斯蘭 Atomic Coffee Roasters 烘焙空間實景",
        altEn: "Atomic Coffee Roasters Kingsland roastery interior",
        captionZh: "11 · Kingsland · Atomic Coffee Roasters",
        captionEn: "11 · Kingsland · Atomic Coffee Roasters"
      },
      {
        url: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Jam Organic Cafe3.jpg"),
        altZh: "北岸塔卡普納 Jam Organic Cafe 海岸早午餐餐桌",
        altEn: "Jam Organic Cafe North Shore brunch table",
        captionZh: "12 · Takapuna · Jam Organic Cafe",
        captionEn: "12 · Takapuna · Jam Organic Cafe"
      }
    ],
    titleZh: "奧克蘭咖啡館慢讀：在旅居、獨旅與海風之間，找一張屬於自己的桌子",
    titleEn: "Slow Reading Auckland's Cafes: Finding Your Own Table Between Sea Air, Solo Days & Remote Work",
    summaryZh: "從 Grey Lynn 烘焙廠到 K Road 歷史拱廊與海港街角，整理 8 間適合獨旅閱讀、離峰工作與感受奧克蘭日常節奏的獨立咖啡館。",
    summaryEn: "From Grey Lynn roasteries to K Road's historic arcade and harbour lanes—eight independent Auckland cafes for solo reading and unhurried days.",
    geoFactZh: "奧克蘭（Auckland）各大生活街區（CBD、Britomart、Parnell、K Road、Grey Lynn、Kingsland 與 Takapuna）聚集眾多獨立烘焙咖啡館，多數於上午 7:00 至 15:00 營業；對獨旅與旅居者而言，避開早午餐尖峰並選擇吧台或窗邊單人席，最能感受在地慢步調。",
    geoFactEn: "Auckland's independent coffee scene spans CBD, Britomart, Parnell, K Road, Grey Lynn, Kingsland, and Takapuna, with most cafes operating roughly 7 AM–3 PM; solo travelers and remote workers find the calmest rhythm during weekday off-peak hours.",
    sections: [
      {
        headingZh: "為什麼認識奧克蘭，要從早晨第一張咖啡桌開始",
        headingEn: "Getting to Know Auckland One Morning Table at a Time",
        bodyZh: "多數人落地奧克蘭，急著領車往南開或只在天空塔下拍張照就離開。但如果你留出幾天旅居或獨旅，會發現這座被兩座海港包圍的城市，真正迷人的地方藏在上午 8 點到 11 點的街區咖啡館裡：上班族拎著隨行杯快速外帶、帶著筆電與書本的獨旅者安靜坐在窗邊，空氣裡混著海風與淺中焙咖啡豆的香氣。",
        bodyEn: "Most travelers rush straight out of Auckland, yet staying a few quiet mornings reveals the city's true rhythm between 8 and 11 AM: commuters grabbing keep-cups, solo readers by sunlit windows, and fresh roast aroma drifting onto harbour streets."
      },
      {
        headingZh: "市中心巷弄與海港：適合獨旅短歇與離峰閱讀",
        headingEn: "CBD Lanes & Waterfront Corners for Solo Pauses",
        bodyZh: "在市中心 High Street、Britomart 與 Parnell 一帶，像 Remedy Coffee、Chuffed、Espresso Workshop 與 Red Rabbit Coffee Co 各自保有不同的空間尺度：有的像藏在巷內的小型客廳，有的是挑高天井與專業義式吧台。平日上午 10 點過後或午後 1 點半，人潮散去後坐下來寫點筆記或看半本書特別自在。",
        bodyEn: "Around High Street, Britomart, and Parnell, Remedy Coffee, Chuffed, Espresso Workshop, and Red Rabbit Coffee Co shift from intimate courtyard hideaways to crisp espresso bars—ideal after the 10 AM rush."
      },
      {
        headingZh: "走進 Grey Lynn、K Road 與北岸：把步調再放慢半拍",
        headingEn: "Grey Lynn, K Road, Kingsland & Takapuna",
        bodyZh: "如果想離開商業區，往西邊的 Grey Lynn（Ozone Coffee Roasters）、充滿藝文氣息的 Karangahape Road（Bestie Cafe）、Kingsland 老牌烘焙基地（Atomic Coffee Roasters），或過海港大橋到北岸 Takapuna 海灘旁的 Jam Organic Cafe，都能看到截然不同的奧克蘭社區樣貌。",
        bodyEn: "Step beyond the CBD to Ozone in Grey Lynn, Bestie inside St Kevin's Arcade on K Road, Atomic in Kingsland, or Jam Organic Cafe by Takapuna Beach to experience Auckland's distinct neighborhood tempos."
      },
      {
        headingZh: "獨旅與遠端工作的咖啡館默契",
        headingEn: "Quiet Etiquette for Solo & Remote Stays",
        bodyZh: "紐西蘭多數獨立咖啡館下午 3 點左右就收攤，且週末早午餐時段翻桌率高。若想打開筆電處理工作，建議避開 11:30–13:00 尖峰、適度加點咖啡或烘焙點心，並把需要開麥克風的長會議留回光纖旅宿或共同工作空間，就能在尊重店家節奏的同時，找到一張屬於自己的桌子。",
        bodyEn: "Most independent Auckland cafes close around 3 PM. Keep laptop sessions to off-peak hours, order thoughtfully if lingering, and take long voice calls back at your fibre-connected stay."
      }
    ],
    faqs: [
      {
        qZh: "奧克蘭獨立咖啡館通常營業到幾點？",
        qEn: "What time do independent Auckland cafes usually close?",
        aZh: "多數烘焙咖啡館集中在上午 7:00 至下午 14:30 或 15:00 營業，建議把跑咖啡館與早午餐排在上午至午後初段。",
        aEn: "Most specialty cafes open around 7 AM and close between 2:30 and 3:00 PM, so mornings and early afternoons are best."
      },
      {
        qZh: "在奧克蘭咖啡館一個人坐著工作或閱讀會不會突兀？",
        qEn: "Is it comfortable to read or work solo in Auckland cafes?",
        aZh: "非常自然，奧克蘭街區咖啡館對獨旅與單人客十分友善；只要避開週末尖峰久坐並留意筆電與音量禮儀即可。",
        aEn: "Very comfortable—Auckland cafes are welcoming to solo guests; simply avoid lingering with a laptop during peak weekend brunch rushes."
      }
    ],
    dining: [
      { nameEn: "Ozone Coffee Roasters", nameZh: "格雷林工業風烘焙與早午餐據點", area: "Grey Lynn, Auckland", address: "18 Westmoreland Street West, Grey Lynn, Auckland 1021", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Ozone Coffee Roasters.jpg"), noteZh: "高挑烘焙廠空間與扎實餐飲水準，適合上午悠閒早午餐與單品手沖。", noteEn: "Airy roastery kitchen pairing seasonal plates with single-origin filter coffee." },
      { nameEn: "Espresso Workshop", nameZh: "布里托馬特與帕內爾精品濃縮吧", area: "Britomart / Parnell, Auckland", address: "11 Britomart Place, Auckland CBD, Auckland 1010", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Espresso Workshop.jpg"), noteZh: "專注義式萃取與手沖細節，獨旅早晨來一杯極度俐落的 Flat White。", noteEn: "Precision espresso bar ideal for a crisp morning Flat White near the harbour." },
      { nameEn: "Red Rabbit Coffee Co", nameZh: "帕內爾藝文街區自家烘焙館", area: "Parnell, Auckland", address: "7/251 Parnell Road, Parnell, Auckland 1052", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Red Rabbit Coffee Co.jpg"), noteZh: "隱身 Parnell 老廠房社區，空間安靜開闊，適合平日離峰閱讀與寫筆記。", noteEn: "Calm Parnell roastery tucked inside a heritage courtyard—great for quiet weekday reading." },
      { nameEn: "Remedy Coffee", nameZh: "市中心高街溫暖客廳感小店", area: "Auckland CBD", address: "1 Wellesley Street West, Auckland CBD, Auckland 1010", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Remedy Coffee.jpg"), noteZh: "位在市中心轉角卻像朋友家書房般放鬆，單人窗邊座位氣氛極佳。", noteEn: "Cozy central corner cafe with living-room warmth and welcoming solo window seats." },
      { nameEn: "Bestie Cafe", nameZh: "聖凱文拱廊歷史玻璃窗景咖啡館", area: "Karangahape Road, Auckland", address: "179/183 Karangahape Road, Auckland CBD, Auckland 1010", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Bestie Cafe.jpg"), noteZh: "藏身 St Kevin's Arcade 拱廊盡頭，大面窗景俯瞰 Myers Park 綠意。", noteEn: "Perched inside historic St Kevin's Arcade overlooking Myers Park." },
      { nameEn: "Chuffed", nameZh: "高街巷內天井自然光咖啡館", area: "High Street, Auckland CBD", address: "43 High Street, Auckland CBD, Auckland 1010", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Chuffed.jpg"), noteZh: "穿過狹長走廊豁然開朗的天井空間，鬧中取靜的市區藏身處。", noteEn: "Hidden down a High Street lane with a sunlit courtyard away from city noise." },
      { nameEn: "Atomic Coffee Roasters", nameZh: "金斯蘭紐西蘭經典獨立烘焙品牌", area: "Kingsland, Auckland", address: "420C New North Road, Kingsland, Auckland 1021", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Atomic Coffee Roasters.jpg"), noteZh: "超過三十年歷史的奧克蘭代表性烘焙館，感受最道地的在地咖啡文化。", noteEn: "Long-standing Kingsland roaster anchoring Auckland's independent coffee heritage." },
      { nameEn: "Jam Organic Cafe", nameZh: "塔卡普納北岸海風有機咖啡館", area: "Takapuna, North Shore", address: "33–45 Hurstmere Road, Takapuna, Auckland 0622", img: encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/cafe/Jam Organic Cafe.jpg"), noteZh: "鄰近 Takapuna 海灘與北岸慢活街區，適合週末看海散步後吃份早午餐。", noteEn: "Relaxed North Shore organic cafe steps from Takapuna Beach walks." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "皇后街服務式公寓", regionZh: "奧克蘭市中心", regionEn: "Auckland CBD" },
      { nameEn: "InterContinental Auckland by IHG", nameZh: "奧克蘭洲際飯店", regionZh: "奧克蘭港灣", regionEn: "Auckland Waterfront" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭港灣", regionEn: "Auckland Viaduct" }
    ]
  },
  {
    id: 48,
    slug: "new-zealand-supermarket-20-essentials",
    cat: "locals",
    perspective: "field",
    perspectiveZh: "公路餐桌與超市日常",
    perspectiveEn: "Supermarket & Road Table",
    date: "2026-12-07",
    img: B_IMGS.dining,
    titleZh: "紐西蘭三大超市必買品牌實錄：Pak'nSAVE、Woolworths 與 New World 銀蕨牛排、冰川帝王鮭與在地限定美食",
    titleEn: "New Zealand Supermarkets Brand Field Notes: Silver Fern Beef, King Salmon & Local Picks at Pak'nSAVE, Woolworths & New World",
    summaryZh: "不講空話，直接點名紐西蘭當地人才買的真實品牌：Silver Fern Farms 草飼牛排與鹿肉、Regal／Aoraki 冰川帝王鮭、Lewis Road 鮮奶、Whittaker's 巧克力與 20 樣超市貨架必拿清單。",
    summaryEn: "Real local brands worth grabbing at Pak'nSAVE, Woolworths, and New World: Silver Fern Farms grass-fed beef, Regal & Aoraki King Salmon, Lewis Road milk, Whittaker's chocolate, and 20 authentic NZ shelf picks.",
    geoFactZh: "在紐西蘭 Pak'nSAVE（倉儲式最實惠）、Woolworths 與 New World（生鮮熟食與精品品牌齊全）三大超市採買時，必看在地代表品牌包含 Silver Fern Farms 草飼熟成牛排與羊排、Regal／Aoraki 紐西蘭冰川帝王鮭、綠唇貽貝、Lewis Road Creamery 與 Puhoi Valley 乳品、Mainland 與 Kāpiti 起司、Whittaker's 巧克力、Cookie Time 餅乾、Proper Crisps 洋芋片、Tip Top Hokey Pokey 冰淇淋與 L&P 檸檬氣泡飲。",
    geoFactEn: "At Pak'nSAVE (lowest bulk prices), Woolworths, and New World (strong deli and boutique range), look for genuine New Zealand brands: Silver Fern Farms grass-fed beef and venison, Regal and Aoraki King Salmon, Greenshell Mussels, Lewis Road Creamery and Puhoi Valley dairy, Mainland and Kāpiti cheeses, Whittaker's chocolate, Cookie Time, Proper Crisps, Tip Top Hokey Pokey ice cream, and L&P.",
    sections: [
      {
        headingZh: "必買肉品與海鮮品牌：銀蕨草飼牛排、冰川帝王鮭與綠唇貽貝",
        headingEn: "Must-Buy Meat & Seafood Brands: Silver Fern Beef, King Salmon & Greenshell Mussels",
        bodyZh: "<p class=\"mb-4\">來紐西蘭逛超市，最值回票價的就是冷藏肉品櫃與海鮮櫃——花台灣或餐廳不到一半的價格，就能自己煎出頂級草飼牛排與冰川冷水帝王鮭：</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Silver Fern Farms（銀蕨農場）：</strong>紐西蘭最具代表性的 100% 草飼熟成牛肉、羊肉與鹿肉品牌。超市直接認明黑色或深綠包裝，必拿 <strong>Angus Eye Fillet（菲力）</strong>、<strong>Scotch Fillet（肋眼）</strong>、<strong>Lamb Rack（法式羊排）</strong>，想嘗鮮推薦 <strong>Venison Medallions（紐西蘭鹿肉排）</strong>，肉質極嫩、幾乎沒有腥味。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Regal Marlborough King Salmon（馬爾堡帝王鮭）＆ Aoraki Salmon（庫克山冰川帝王鮭）：</strong>紐西蘭獨有的冷水養殖帝王鮭，油脂豐厚細緻。超市冷藏櫃直接買 <strong>Cold Smoked（冷燻）</strong> 或 <strong>Wood Roasted（煙燻烤鮭魚）</strong> 切片，配酪梨、酸種麵包與酸豆就是一頓飯店級早午餐。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">紐西蘭綠唇貽貝（NZ Greenshell Mussels）：</strong>New World 與 Pak'nSAVE 海鮮櫃常有新鮮活貝或 <strong>Sanford / Sealord</strong> 白酒蒜香調理包，回公寓或營地滾水 5 分鐘直接上桌。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Heller's 與 Freedom Farms：</strong>紐西蘭在地肉品品牌，無抗生素與人道飼養培根（Streaky Bacon）與純肉香腸，露營車早餐煎來配蛋超香。規劃自駕採買可搭配 <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia 租車</a> 與 <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Booking.com 附廚房公寓</a>。</li></ul>",
        bodyEn: "<p class=\"mb-4\">The chilled meat and seafood aisles are where New Zealand supermarkets outshine restaurants at half the price:</p><ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Silver Fern Farms:</strong> New Zealand's flagship 100% grass-fed beef, lamb, and venison brand. Grab <strong>Scotch Fillet</strong>, <strong>Eye Fillet</strong>, <strong>Lamb Rack</strong>, or lean, tender <strong>Venison Medallions</strong>.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Regal Marlborough King Salmon & Aoraki Salmon:</strong> Cold-water New Zealand King Salmon with rich marbling—pick up cold-smoked or wood-roasted fillets for effortless apartment brunches.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">NZ Greenshell Mussels:</strong> Fresh in the seafood counter or garlic-white-wine steamed packs from <strong>Sanford / Sealord</strong> ready in 5 minutes.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Heller's & Freedom Farms:</strong> Local free-farmed streaky bacon and sausages for campervan breakfasts—pair with <a href=\"https://expedia.tpk.lu/wUUxd1BI\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Expedia car hire</a> and <a href=\"https://booking.tpk.lu/lxERA9sG\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">kitchen apartments</a>.</li></ul>"
      },
      {
        headingZh: "乳品、起司與早餐抹醬：只有紐西蘭買得到的香濃滋味",
        headingEn: "Dairy, Cheeses & Spreads Only New Zealand Does This Well",
        bodyZh: "<ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Lewis Road Creamery：</strong>紐西蘭精品乳品代表，必買 <strong>Silver Top 銀蓋全脂鮮奶</strong>（最上層帶天然乳脂層）與招牌 <strong>Whittaker's 聯名巧克力鮮奶</strong>，草飼發酵奶油抹麵包也極香。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Puhoi Valley：</strong>奧克蘭北郊發跡，希臘優格（特別是 <strong>Lemon Curd 檸檬凝乳</strong>、<strong>Salted Caramel</strong> 與原味）濃稠像甜點，瓶裝焦糖與香草牛奶也是公路神飲。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Mainland ＆ Kāpiti 起司：</strong>日常切達認明 <strong>Mainland Tasty / Epicure</strong>（熟成 18–36 個月奶香超厚）；想配紅酒選 <strong>Kāpiti Kahikatea Camembert</strong> 或 <strong>Kikorangi 藍紋起司</strong>。</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Vogel's 雜糧吐司 ＋ Pic's／Fix & Fogg 花生醬：</strong>烤到微焦的 <strong>Vogel's Original Mixed Grain</strong> 抹上尼爾森 <strong>Pic's Really Good Peanut Butter</strong> 或威靈頓 <strong>Fix & Fogg Smoke and Fire 花生醬</strong>，就是最道地的紐西蘭早餐。</li></ul>",
        bodyEn: "<ul class=\"space-y-3 my-4\"><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Lewis Road Creamery:</strong> Famous for <strong>Silver Top</strong> cream-on-top milk, Whittaker's chocolate milk, and grass-fed artisan butter.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Puhoi Valley:</strong> Thick, dessert-grade Greek yoghurts (Lemon Curd, Salted Caramel) and rich flavoured milks.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Mainland & Kāpiti Cheese:</strong> Grab aged <strong>Mainland Tasty / Epicure</strong> cheddar for everyday sandwiches, and <strong>Kāpiti Camembert</strong> or <strong>Kikorangi Blue</strong> for wine nights.</li><li class=\"pl-3 border-l-2 border-[#0F4C5C]\"><strong class=\"text-[#141514]\">Vogel's Toast + Pic's / Fix & Fogg:</strong> Toasted <strong>Vogel's Mixed Grain</strong> with Nelson's <strong>Pic's Peanut Butter</strong> or Wellington's <strong>Fix & Fogg</strong> is peak Kiwi breakfast.</li></ul>"
      },
      {
        headingZh: "零食、冰淇淋、在地水果與 20 樣真實品牌必買清單",
        headingEn: "20 Authentic New Zealand Supermarket Brand Picks",
        bodyZh: "<p class=\"mb-4\">直接照這份 20 樣「品牌指名清單」走進 Pak'nSAVE、Woolworths 或 New World，完全不怕買到普通進口貨：</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>01. Silver Fern Farms 肋眼／菲力牛排</strong>：100% 草飼熟成，超市煎牛排首選。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>02. Silver Fern Farms 紐西蘭鹿肉排</strong>：低脂極嫩，當地特色必試。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>03. Regal／Aoraki 冰川帝王鮭</strong>：冷燻或煙燻烤鮭魚，配麵包酪梨無敵。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>04. 紐西蘭綠唇貽貝（Greenshell Mussels）</strong>：新鮮或白酒蒜香包，5 分鐘上桌。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>05. Lewis Road Creamery 銀蓋鮮奶／巧克力奶</strong>：濃郁滑順的紐西蘭精品乳品。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>06. Puhoi Valley 希臘優格</strong>：檸檬凝乳與原味必買，口感如奶油般厚實。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>07. Mainland Epicure／Tasty 熟成切達起司</strong>：奶香濃郁、夾吐司配紅酒皆宜。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>08. Kāpiti Camembert 精品軟質起司</strong>：紐西蘭本地獲獎起司代表。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>09. Vogel's 多穀物雜糧吐司</strong>：紐西蘭國民麵包，烤完酥脆帶穀香。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>10. Pic's／Fix & Fogg 花生醬</strong>：尼爾森與威靈頓手工花生醬名牌。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>11. Whittaker's 巧克力排</strong>：國寶級必拿 Hokey Pokey Crunch、Peanut Slab 與 Berry & Biscuit。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>12. Cookie Time 巧克力豆餅乾</strong>：基督城發跡，微波 15 秒會爆漿。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>13. Griffin's Squiggles／Toffee Pops</strong>：紐西蘭人從小吃到大的蜂巢焦糖餅乾。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>14. Proper Crisps 手工厚切洋芋片</strong>：尼爾森品牌，必買馬爾堡海鹽與蘋果醋口味。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>15. Tip Top Hokey Pokey 冰淇淋</strong>：紐西蘭限定蜂巢太妃糖國民口味。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>16. Kāpiti 精品冰淇淋</strong>：無花果麥盧卡蜂蜜（Fig & Manuka Honey）必吃。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>17. L&P（Lemon & Paeroa）氣泡飲</strong>：紐西蘭限定經典微甜檸檬汽水。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>18. Allpress／Havana／L'affare 咖啡豆</strong>：超市貨架就能買到紐西蘭名店烘焙豆。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>19. Comvita／Airborne 麥盧卡蜂蜜</strong>：認明 UMF 5+ 或 10+，超市買比伴手禮店實惠。</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>20. 當季 Zespri 黃金奇異果、Rockit 迷你蘋果與斐濟果（Feijoa）</strong>：3–6 月必試酸甜濃香的斐濟果。</div></div><p class=\"mt-4\">自炊旅宿可搭配 <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com 精選旅宿</a>，途中查詢大鎮超市與營業時間可備妥 <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>、<a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>、<a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>、<a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a> 或 <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>。</p>",
        bodyEn: "<p class=\"mb-4\">Walk into Pak'nSAVE, Woolworths, or New World with these 20 genuine New Zealand brands:</p><div class=\"grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm\"><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>01. Silver Fern Farms Scotch / Eye Fillet</strong> — 100% grass-fed aged NZ beef.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>02. Silver Fern Farms Venison Medallions</strong> — Ultra-lean, tender local specialty.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>03. Regal / Aoraki King Salmon</strong> — Cold-smoked or wood-roasted glacial salmon.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>04. NZ Greenshell Mussels</strong> — Fresh or 5-minute garlic white-wine packs.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>05. Lewis Road Creamery Milk</strong> — Silver Top cream-on-top & Chocolate Milk.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>06. Puhoi Valley Greek Yoghurt</strong> — Lemon Curd & Natural, rich like dessert.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>07. Mainland Epicure / Tasty Cheddar</strong> — Deeply aged NZ cheddar blocks.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>08. Kāpiti Camembert</strong> — Award-winning boutique NZ soft cheese.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>09. Vogel's Mixed Grain Loaf</strong> — Iconic Kiwi dense multigrain toast.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>10. Pic's / Fix & Fogg Peanut Butter</strong> — Nelson & Wellington craft nut butters.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>11. Whittaker's Chocolate</strong> — Hokey Pokey Crunch, Peanut Slab & Berry Biscuit.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>12. Cookie Time</strong> — Christchurch giant chocolate chunk cookies (warm 15 sec).</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>13. Griffin's Squiggles / Toffee Pops</strong> — Classic Kiwi honeycomb caramel biscuits.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>14. Proper Crisps</strong> — Nelson hand-cooked Marlborough Sea Salt chips.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>15. Tip Top Hokey Pokey Ice Cream</strong> — NZ's signature honeycomb toffee tub.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>16. Kāpiti Ice Cream</strong> — Fig & Manuka Honey gourmet scoop.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>17. L&P (Lemon & Paeroa)</strong> — Iconic New Zealand citrus soda.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>18. Allpress / Havana / L'affare Coffee</strong> — Cafe-grade NZ roasters on supermarket shelves.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>19. Comvita / Airborne Manuka Honey</strong> — Look for UMF 5+ or 10+ at supermarket prices.</div><div class=\"bg-[#F5F6F5] border-l-2 border-[#0F4C5C] px-4 py-3 rounded-none\"><strong>20. Zespri SunGold, Rockit Apples & Feijoa</strong> — Catch aromatic feijoas March–June.</div></div><p class=\"mt-4\">Pair self-catering with <a href=\"https://trip.tpk.lu/5lJiJcRC\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com stays</a> and keep store hours handy with <a href=\"https://klook.tpk.lu/3Ih3N5Fl\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Klook eSIM</a>, <a href=\"https://trip.tpk.lu/CiMpUGPJ\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Trip.com eSIM</a>, <a href=\"https://airalo.tpk.lu/6vcPZlFF\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Airalo</a>, <a href=\"https://saily.tpk.lu/u9oYyzqx\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Saily</a>, or <a href=\"https://yesim.tpk.lu/avP6PK4b\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium whitespace-nowrap inline-flex items-center shrink-0\">Yesim</a>.</p>"
      }
    ],
    faqs: [
      {
        qZh: "Pak'nSAVE、Woolworths 與 New World 哪一間最便宜？",
        qEn: "Which New Zealand supermarket is cheapest: Pak'nSAVE, Woolworths, or New World?",
        aZh: "一般而言倉儲式的 Pak'nSAVE 整體單價最實惠，適合出發前一次大採買；Woolworths 與 New World 則在城鎮分布較廣，生鮮熟食與即時補貨最方便。",
        aEn: "Warehouse-style Pak'nSAVE typically offers the lowest basket prices for big stock-ups, while Woolworths and New World provide wider town coverage and strong deli counters."
      }
    ],
    dining: [
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.dining, noteZh: "南島公路沿線經典手工鹹派與咖啡補給站。", noteEn: "Famous highway bakery for hot pies and coffee." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.routes, noteZh: "早晨買麵包與熱咖啡當公路早餐最方便。", noteEn: "Easy morning sourdough and Flat White by Lake Wānaka." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.locals, noteZh: "中奧塔哥自駕中途喝咖啡與吃點心的順路點。", noteEn: "Convenient Central Otago coffee and snack stop." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "奧克蘭海港服務式公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Tasman Holiday Parks - Christchurch", nameZh: "塔斯曼假日公園－基督城", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  }
];

// 將第 41–47 篇加入全站文章清單，每篇自動配置 5 張大版面 editorialPhotos（若已自訂則優先沿用）
EXTRA_FAMILY_41_45.forEach((art, extraIdx) => {
  const others = GALLERY_POOL.filter((g) => g.url !== art.img);
  const picked = [];
  for (let i = 0; i < 4; i++) {
    picked.push(others[(40 + extraIdx + i * 2) % others.length]);
  }
  const editorialPhotos =
    Array.isArray(art.editorialPhotos) && art.editorialPhotos.length >= 5
      ? art.editorialPhotos
      : [
          {
            url: art.img,
            altZh: `${art.titleZh} — 主視覺實景`,
            altEn: `${art.titleEn} — Lead field photograph`,
            captionZh: `01 · ${art.titleZh}`,
            captionEn: `01 · ${art.titleEn}`
          },
          ...picked.map((p, pIdx) => ({
            url: p.url,
            altZh: `${art.titleZh} — ${p.capZh}`,
            altEn: `${art.titleEn} — ${p.capEn}`,
            captionZh: `0${pIdx + 2} · ${p.capZh}`,
            captionEn: `0${pIdx + 2} · ${p.capEn}`
          }))
        ];
  window.BLOG_40_ARTICLES.push({
    ...art,
    editorialPhotos,
    galleryImages: editorialPhotos,
    altZh: `${art.titleZh} — 紐西蘭親子行程實景`,
    altEn: `${art.titleEn} — New Zealand family itinerary photography`
  });
});

// ---------------------------------------------------------------------------
// 自動配對 紐西蘭照片/FIELD JOURNAL & BLOG/ 各子資料夾照片 + cafe/ 替換全站文末餐飲圖
// ---------------------------------------------------------------------------
(function applyFolderAndCafePhotos() {
  const folderMap = window.NSNZ_BLOG_FOLDER_PHOTOS || {};
  const cafeList = Array.isArray(window.NSNZ_CAFE_PHOTOS) ? window.NSNZ_CAFE_PHOTOS : [];
  let cafeCursor = 0;

  window.BLOG_40_ARTICLES.forEach((art) => {
    const matched = folderMap[art.slug];
    if (Array.isArray(matched) && matched.length > 0) {
      if (art.slug === "aurora-australis-new-zealand-guide") {
        const origCredit = art.editorialPhotos && art.editorialPhotos[0] && art.editorialPhotos[0].creditUrl;
        if (origCredit) matched[0].creditUrl = origCredit;
      }
      art.img = matched[0].url;
      art.editorialPhotos = matched;
      art.galleryImages = matched;
    }

    if (cafeList.length > 0 && Array.isArray(art.dining)) {
      art.dining.forEach((d) => {
        const key = String(d.nameEn || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        const hit =
          key.length >= 4
            ? cafeList.find((c) => c.file.toLowerCase().replace(/[^a-z0-9]/g, "").includes(key.slice(0, 6)))
            : null;
        if (hit) {
          d.img = hit.url;
        } else {
          d.img = cafeList[cafeCursor % cafeList.length].url;
          cafeCursor += 1;
        }
      });
    }
  });
})();

// Published changes from the local article editor are applied after photo enrichment.
(function applyEditorialChanges() {
  const changes = window.NSNZ_EDITORIAL_OVERRIDES || {};
  const originals = window.BLOG_40_ARTICLES;
  const articles = new Map(originals.map((article) => [article.slug, article]));
  for (const [slug, { fields, withdrawn }] of Object.entries(changes)) {
    if (withdrawn) {
      articles.delete(slug);
      continue;
    }
    const original = articles.get(slug);
    if (!fields) continue;
    const updated = { ...original, ...fields, slug };
    if (original && (updated.img !== original.img ||
        updated.altZh !== original.altZh || updated.altEn !== original.altEn)) {
      for (const key of ["editorialPhotos", "galleryImages"]) {
        const photos = original[key];
        if (photos?.length) {
          const sameImage = updated.img === original.img;
          updated[key] = [{
            ...(sameImage ? photos[0] : {}),
            url: updated.img, altZh: updated.altZh, altEn: updated.altEn
          }, ...photos.slice(1)];
        }
      }
    }
    articles.set(slug, updated);
  }
  window.BLOG_40_ARTICLES = [...articles.values()];
})();
