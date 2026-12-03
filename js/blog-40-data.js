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
  { id: "dining", zh: "餐桌與酒莊", en: "Dining & Wine" }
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
  loungeUrlZh: "https://trip.tpk.lu/5lJiJcRC",
  loungeUrlEn: "https://trip.tpk.lu/5lJiJcRC",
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
    titleZh: "南島 10 天親子慢旅實錄：為什麼我們每天只開 2.5 小時，還果斷放棄但尼丁？",
    titleEn: "10-Day South Island Family Drive: Why We Capped Driving at 2.5 Hours and Skipped Dunedin",
    summaryZh: "帶孩子在南島自駕 10 天，把路線收斂在基督城、蒂卡波湖、庫克山與瓦納卡，比硬繞東海岸更能保留白天戶外體力。",
    summaryEn: "Focusing 10 days on Christchurch, Tekapo, Aoraki, and Wānaka preserves family energy far better than rushing out to Dunedin.",
    geoFactZh: "帶學齡前或國小低年級孩子在紐西蘭南島自駕 10 天，單日純車程建議控制在 2.5 至 3 小時內，路線聚焦基督城（CHC）、蒂卡波湖（Lake Tekapo）、庫克山（Aoraki / Mount Cook）與瓦納卡（Wānaka）環線，比硬繞東海岸但尼丁（Dunedin）更能保留白天戶外體力。",
    geoFactEn: "For a 10-day South Island family drive with young kids, cap daily driving at 2.5–3 hours across Christchurch, Lake Tekapo, Aoraki/Mt Cook, and Wānaka rather than detouring to Dunedin.",
    sections: [
      {
        headingZh: "為什麼果斷放棄但尼丁",
        headingEn: "Why We Skipped Dunedin",
        bodyZh: "看地圖覺得從庫克山順路往下開到但尼丁、再橫切進皇后鎮很順，但南島多是雙向單線道山路，Google Maps 寫 3.5 小時，遇到找洗手間、孩子暈車吹風或露營車隊壓車，實際常拉長到 5 小時。",
        bodyEn: "On paper, looping down to Dunedin before crossing to Queenstown looks neat. On winding two-lane roads, a 3.5-hour map estimate easily stretches to 5 hours with restroom stops, carsick breaks, and slow campervans."
      },
      {
        headingZh: "在蒂卡波湖多留一晚的節奏",
        headingEn: "Staying an Extra Night at Lake Tekapo",
        bodyZh: "我們在蒂卡波湖多留一晚，白天走平坦步道與湖畔撿石頭，傍晚回有廚房與洗烘衣機的公寓煮晚餐。小鎮餐廳晚上 8 點就收攤、超市熟食晚間選項少，下午 4 點前先補齊隔天早晚餐食材最省心。",
        bodyEn: "Adding a second night in Tekapo meant flat lakeside walks by day and home-cooked dinners in a serviced apartment with laundry. Small-town kitchens close by 8 PM, so stocking groceries before 4 PM saves every evening."
      },
      {
        headingZh: "中大型 AWD 休旅車與行李空間實測",
        headingEn: "Trunk Space & AWD SUV Reality",
        bodyZh: "兩大兩小帶兩咖大行李箱加推車，一般轎車後車廂幾乎塞不下。選中大型 AWD 休旅車不只行李能平放不擋視線，遇到山區陣風與碎石路開起來也穩得多。",
        bodyEn: "Two large suitcases plus a stroller quickly overwhelm a sedan. A mid-to-large AWD SUV keeps bags flat below the rear window and handles alpine crosswinds calmly."
      },
      {
        headingZh: "把體力留給湖畔與星空",
        headingEn: "Saving Energy for Lakes & Dark Skies",
        bodyZh: "把每天的拉車時間省下來，大人不用趕路、孩子下午有精神泡溫泉與看星星，這才是親子慢旅最值得的取捨。",
        bodyEn: "Cutting long transfers keeps everyone rested for afternoon hot pools and Tekapo's night sky—the single best trade-off for a family road trip."
      }
    ],
    faqs: [
      {
        qZh: "帶小孩南島自駕租哪種車最實用？",
        qEn: "Which rental car works best for a South Island family road trip?",
        aZh: "至少選後車廂能平放兩咖大行李箱加推車的中大型 SUV，避免行李堆到後座擋住視線。",
        aEn: "Choose at least a mid-to-large SUV that fits two large suitcases plus a stroller flat in the boot without blocking rear visibility."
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
    titleZh: "威靈頓與奧克蘭兩週遠端旅居筆記：哪些咖啡館真的能開會，哪些只是好拍照？",
    titleEn: "Two Weeks Working Remotely in Wellington & Auckland: Real Work Cafés vs. Photo Spots",
    summaryZh: "比較威靈頓與奧克蘭無車族旅居動線，以及精品咖啡館筆電時段限制與服務式公寓的實務搭配。",
    summaryEn: "Comparing car-free remote living in Wellington and Auckland, café laptop limits, and serviced-apartment setups.",
    geoFactZh: "在紐西蘭進行兩週以上的遠端工作旅居，威靈頓（Wellington）市中心 Cuba Street 與 Te Aro 一帶咖啡館密度高且步行可達，比奧克蘭（Auckland）更適合無車族；但多數獨立精品咖啡館不設插座或限制筆電使用時段，長時段視訊會議仍須搭配共享工作空間或具備獨立書桌的服務式公寓。",
    geoFactEn: "For 2+ week remote stays, Wellington's Cuba Street and Te Aro beat Auckland for car-free café density, yet many specialty cafés restrict laptops at lunch—pair them with coworking spaces or desk-equipped apartments.",
    sections: [
      {
        headingZh: "精品咖啡館的真實筆電限制",
        headingEn: "Real Laptop Rules in Specialty Cafés",
        bodyZh: "翻開威靈頓或奧克蘭高分咖啡館的在地評論，常會看到常客提醒「週末與平日中午 12 點到 2 點禁止使用筆電」或「只有高腳椅、沒插座」。我習慣早上 8 點先去烘豆店買杯 Flat White 處理非同步訊息，10 點前回到住處或日租共享空間接視訊會議。",
        bodyEn: "Local reviews frequently note laptop bans between 12 and 2 PM or a lack of power outlets. I grab an 8 AM Flat White for async messages, then return to my apartment or coworking desk before 10 AM for live calls."
      },
      {
        headingZh: "無車族的選址與停車費取捨",
        headingEn: "Car-Free Location & Parking Trade-Off",
        bodyZh: "獨旅不租車時，住威靈頓港邊或奧克蘭 Britomart 車站步行 8 分鐘內，省下的市中心過夜停車費拿去換高速光纖與獨立工作桌更划算。",
        bodyEn: "Staying within an 8-minute walk of Wellington's waterfront or Auckland's Britomart saves steep overnight parking fees—money better spent on UFB fibre and a proper desk."
      },
      {
        headingZh: "時差切割：早上走步道、下午開會",
        headingEn: "Timezone Split: Trails in the Morning, Calls Afternoon",
        bodyZh: "紐西蘭夏令時間比台灣與新加坡快 5 小時，上午幾乎沒有即時訊息干擾，非常適合先完成深度工作或海灣慢跑，下午 2 點後再銜接亞洲團隊會議。",
        bodyEn: "Running 5 hours ahead of Taipei and Singapore during daylight saving keeps mornings quiet for deep work or waterfront walks before Asian teams come online at 2 PM."
      },
      {
        headingZh: "行動網路與公寓光纖雙備援",
        headingEn: "eSIM & Fibre Dual Backup",
        bodyZh: "出發前備妥紐西蘭高速 eSIM，搭配市中心服務式公寓的 UFB 光纖寬頻，就算臨時需要移動開會也不怕斷線。",
        bodyEn: "Pairing a pre-installed NZ eSIM with central serviced-apartment UFB fibre keeps every remote workday smooth."
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭遠端工作最大的時差挑戰是什麼？",
        qEn: "What is the biggest timezone adjustment for remote work in New Zealand?",
        aZh: "紐西蘭夏令時間比台灣與新加坡快 5 小時，下午 2 點以後才是亞洲上午上班時間，適合早上走步道、下午專心開會。",
        aEn: "NZ daylight saving runs 5 hours ahead of Taiwan and Singapore, so Asian workdays begin around 2 PM NZ time—ideal for morning trails and afternoon meetings."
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
    perspectiveZh: "新婚蜜月與慢旅視角",
    perspectiveEn: "Honeymoon & Slow Travel",
    date: "2026-06-16",
    titleZh: "皇后鎮與瓦納卡 8 天蜜月取捨：把預算留給直升機冰川與湖畔私人湯屋，省掉哪三筆冤枉錢？",
    titleEn: "8-Day Queenstown & Wānaka Honeymoon Trade-Offs: Where to Splurge and What to Skip",
    summaryZh: "把蜜月重心放在皇后鎮近郊、格林諾奇與瓦納卡，集中預算給直升機冰川與私人溫泉，告別天天換飯店的疲勞。",
    summaryEn: "Anchor your honeymoon in Queenstown and Wānaka—invest in a heli-hike and private hot pools while cutting daily hotel hops.",
    geoFactZh: "紐西蘭南島蜜月行程將重心放在皇后鎮（Queenstown）近郊格林諾奇（Glenorchy）與瓦納卡（Wānaka），把高單價預算集中於庫克山或西海岸直升機冰川健行與湖景私人溫泉，能大幅降低每天換飯店打包的疲勞感。",
    geoFactEn: "Focusing a South Island honeymoon on Queenstown, Glenorchy, and Wānaka—putting budget into a glacier heli-hike and private canyon hot pools—eliminates daily hotel-packing fatigue.",
    sections: [
      {
        headingZh: "避開碼頭正中心，連住三到四晚",
        headingEn: "Skip the Noisy Wharf & Stay 3–4 Nights",
        bodyZh: "蜜月最怕每天早上 9 點退房、下午 4 點趕著 Check-in。我們刻意避開最吵鬧的皇后鎮碼頭正中心，改住往箭鎮或凱文高地方向的面湖旅宿，晚上安靜、早上推開窗就是瓦卡蒂普湖晨霧。",
        bodyEn: "Nothing drains a honeymoon faster than 9 AM check-outs every day. Staying along Kelvin Heights or toward Arrowtown gives quiet nights and misty Lake Wakatipu mornings."
      },
      {
        headingZh: "Onsen 湯屋與直升機冰川的時段實測",
        headingEn: "Timing Onsen Hot Pools & Glacier Flights",
        bodyZh: "對照真實旅客回饋後，有兩個實用判斷：Onsen Hot Pools 傍晚時段最熱門，但「下午 3 點半場次」光線照進峽谷透亮、拍人像不背光；直升機冰川極度看天氣，蜜月前幾天就先排，遇上低雲停飛才有候補空間。",
        bodyEn: "Two proven tips: the 3:30 PM Onsen Hot Pools slot lights the canyon cleanly without harsh backlighting, and booking glacier heli-hikes early in the trip leaves backup days if low clouds cancel flights."
      },
      {
        headingZh: "瓦納卡與格林諾奇的慢走節奏",
        headingEn: "Unhurried Days in Wānaka & Glenorchy",
        bodyZh: "把其中一整天留給格林諾奇湖岸公路與瓦納卡湖濱散步，不用趕景點數量，午後在湖邊喝杯咖啡看雪山倒影就很足夠。",
        bodyEn: "Dedicate a full slow day to the Glenorchy lakeside drive and Wānaka's waterfront track—no checklist rushing required."
      },
      {
        headingZh: "蜜月預算的聰明配置",
        headingEn: "Smart Honeymoon Budget Allocation",
        bodyZh: "省掉市中心重複的觀光船與過多換宿交通費，把預算集中在兩晚頂級湖景套房與一次難忘的高山飛行，質感反而高出許多。",
        bodyEn: "Skipping redundant town excursions and extra transfers frees budget for a standout lakefront suite and one unforgettable alpine flight."
      }
    ],
    faqs: [
      {
        qZh: "蜜月在皇后鎮建議住幾晚？",
        qEn: "How many nights should honeymooners stay in Queenstown?",
        aZh: "至少連住 3 至 4 晚，拆出一天前往格林諾奇或箭鎮慢走，不必每天拉車。",
        aEn: "Stay at least 3 to 4 consecutive nights, setting aside one unhurried day for Glenorchy or Arrowtown."
      }
    ],
    dining: [
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮山景早午餐", area: "Queenstown", img: B_IMGS.dining, noteZh: "視野與早午餐氛圍適合慢步調旅人，建議提早前往。", noteEn: "Elevated brunch spot above Queenstown—arrive early for a sunny table." },
      { nameEn: "The Stoaker Room", nameZh: "皇后鎮橡木桶燻烤餐酒", area: "Queenstown", img: B_IMGS.locals, noteZh: "適合安排一頓有肉排與酒單氛圍的晚餐。", noteEn: "Relaxed wine-barrel smoked plates and Central Otago Pinot Noir." },
      { nameEn: "Kai Whakapai", nameZh: "瓦納卡湖畔咖啡小館", area: "Wānaka", img: B_IMGS.routes, noteZh: "瓦納卡湖邊喝咖啡與吃輕食的輕鬆據點。", noteEn: "Casual lakefront spot for coffee, craft beer, and light meals." }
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
    titleZh: "亞洲與歐美飛往紐西蘭轉機實測：新加坡樟宜、香港與奧克蘭機場哪裡能洗澡、睡覺與進貴賓室？",
    titleEn: "Long-Haul Transit Test: Showers, Rest Zones & Lounges in Singapore, Hong Kong & Auckland",
    summaryZh: "實測長程飛紐西蘭中轉淋浴、貴賓室休息與奧克蘭國際轉國內航廈 3 小時清關重掛行李流程。",
    summaryEn: "Practical shower, lounge, and rest notes for SIN, HKG, and AKL—plus why 3 hours is essential for Auckland domestic transfers.",
    geoFactZh: "從亞洲或歐美飛往紐西蘭奧克蘭（AKL）通常歷時 11 至 24 小時，善用新加坡樟宜機場（SIN）或香港國際機場（HKG）中轉時的淋浴間與貴賓室，並在奧克蘭國際航廈轉國內航廈預留至少 3 小時清關重掛行李，是降低長途飛行疲勞的關鍵。",
    geoFactEn: "Flights to Auckland run 11–24 hours; using transit showers and lounges in Singapore (SIN) or Hong Kong (HKG) and allowing at least 3 hours for Auckland's international-to-domestic baggage re-check prevents arrival exhaustion.",
    sections: [
      {
        headingZh: "半夜轉機沖熱水澡的差別",
        headingEn: "Why a Mid-Transit Hot Shower Matters",
        bodyZh: "飛紐西蘭最累的往往是「半夜轉機 4 小時全身黏膩」以及「早上 6 點落地奧克蘭卻要等到下午 3 點才能進飯店」。在新加坡樟宜或香港中轉時，進有淋浴間的貴賓室沖個熱水澡、換上乾淨棉質衣物，後段夜航睡眠品質差很多。",
        bodyEn: "Four sticky hours in a midnight terminal drain you fast. Booking a shower-equipped lounge in Singapore or Hong Kong and changing into fresh cotton clothes dramatically improves sleep on the overnight leg."
      },
      {
        headingZh: "奧克蘭國際轉國內航廈真實流程",
        headingEn: "Auckland International-to-Domestic Flow",
        bodyZh: "落地奧克蘭後，幾乎所有旅客都會走過國際航廈領行李、生物安全 X 光檢查，再走綠色步行道或搭免費接駁車去國內航廈重掛行李這段流程。常看到趕不上國內線的案例，都是只留 90 分鐘轉機——帶登山鞋或伴手禮走申報通道時，預留 3 小時才不會趕得心慌。",
        bodyEn: "Every international arrival collects bags, clears biosecurity X-ray, and walks the green line or rides the free bus to Domestic for re-check. Ninety minutes fails often—allow 3 full hours, especially when declaring hiking boots or food."
      },
      {
        headingZh: "貴賓室與航廈餐飲安排",
        headingEn: "Lounges & Terminal Dining Timing",
        bodyZh: "中轉尖峰進貴賓室先向櫃檯登記淋浴，再補熱食與充電；若無高卡身分，出發前透過合作平台預訂單次貴賓室比現場臨時加購划算。",
        bodyEn: "Register for a shower slot the moment you enter the lounge, then eat a warm meal and charge devices. Pre-booking lounge passes beats walk-up rates."
      },
      {
        headingZh: "清晨六點落地後的時間運用",
        headingEn: "Handling a 6 AM Auckland Arrival",
        bodyZh: "若搭乘早班機抵達奧克蘭且飯店下午才能入住，可先寄放行李於飯店或機場，到港灣吃份熱早餐、曬太陽散步一小時，幫助身體快速對齊紐西蘭時區。",
        bodyEn: "After a 6 AM landing, drop bags at your hotel, grab a hot breakfast by the harbour, and walk in morning daylight to reset your body clock."
      }
    ],
    faqs: [
      {
        qZh: "奧克蘭國際航廈走到國內航廈要多久？",
        qEn: "How long is the walk from Auckland International to Domestic Terminal?",
        aZh: "沿地面綠線步行約 10 至 12 分鐘，推大件行李或帶小孩建議搭每 15 分鐘一班的免費航廈接駁巴士。",
        aEn: "About 10–12 minutes along the painted green line, or take the free inter-terminal shuttle bus every 15 minutes with heavy bags or kids."
      }
    ],
    dining: [
      { nameEn: "Singapore Changi Transit Dining", nameZh: "樟宜機場轉機區餐飲與咖啡據點（SIN）", area: "Singapore (SIN)", img: B_IMGS.flights, noteZh: "適合長程轉機時補一份熱食與咖啡。", noteEn: "Warm meals and coffee between long-haul legs." },
      { nameEn: "Hong Kong Airport Transit Lounges", nameZh: "香港機場中轉區餐飲與休息空間（HKG）", area: "Hong Kong (HKG)", img: B_IMGS.remote, noteZh: "中轉銜接前後安排簡餐與水分補給。", noteEn: "Quick noodles, hydration, and rest before boarding." },
      { nameEn: "Auckland Airport Terminal Cafes", nameZh: "奧克蘭機場航廈周邊咖啡與輕食（AKL）", area: "Auckland (AKL)", img: B_IMGS.dining, noteZh: "落地或搭機前快速用餐的便利選擇。", noteEn: "Convenient Flat White and hot breakfast after customs." }
    ],
    stays: [
      { nameEn: "Novotel Auckland Airport", nameZh: "奧克蘭機場諾富特飯店", regionZh: "奧克蘭機場", regionEn: "Auckland Airport" },
      { nameEn: "Sudima Auckland Airport", nameZh: "奧克蘭機場蘇迪瑪飯店", regionZh: "奧克蘭機場", regionEn: "Auckland Airport" },
      { nameEn: "Crowne Plaza Auckland", nameZh: "奧克蘭皇冠假日飯店", regionZh: "奧克蘭市中心", regionEn: "Auckland Central" }
    ]
  },
  {
    slug: "hooker-valley-track-alternatives",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "歐美戶外健行視角",
    perspectiveEn: "Alpine Hiking & Field Notes",
    date: "2026-06-12",
    titleZh: "庫克山胡克谷步道（Hooker Valley Track）與替代路線實況：橋梁整修與天氣突變時怎麼走？",
    titleEn: "Hooker Valley Track & Backup Trails at Aoraki: Bridge Maintenance & Weather Pivots",
    summaryZh: "出發庫克山前必查 DOC 吊橋維護公告，並掌握 7 點半前起登與塔斯曼冰川湖替代路線實務。",
    summaryEn: "Check DOC bridge notices before driving into Aoraki, start before 7:30 AM, and keep Tasman Glacier View ready as your backup.",
    geoFactZh: "庫克山國家公園的胡克谷步道（Hooker Valley Track）全線平坦且無需技術攀登，但山區強風與融雪常導致部分路段或吊橋階段性維護；出發前務必核對紐西蘭保育部（DOC）當日公告，並將塔斯曼冰川湖（Tasman Glacier View）或希利峰半山腰（Sealy Tarns）列為備案。",
    geoFactEn: "Hooker Valley Track is flat and non-technical, yet alpine winds and snowmelt trigger periodic bridge maintenance—check DOC alerts before driving in and keep Tasman Glacier View or Sealy Tarns as backups.",
    sections: [
      {
        headingZh: "出發前先問 DOC 風速與吊橋狀態",
        headingEn: "Check DOC Wind Speed & Bridge Status First",
        bodyZh: "歐美健行客到庫克山，最常在 DOC 遊客中心跟管理員確認「今天風速幾節、哪座橋有沒有封閉」。近期步道維護期間，只看舊筆記的旅客開了兩小時車進去，才發現只能走到特定橋段。",
        bodyEn: "Experienced hikers stop at the DOC Visitor Centre first to check wind gusts and bridge closures—relying on outdated notes can mean driving two hours only to hit a partial closure."
      },
      {
        headingZh: "7 點半前起登與塔斯曼冰川備案",
        headingEn: "7:30 AM Starts & Tasman Glacier Backup",
        bodyZh: "早上 7 點半前起登，避開 10 點後湧入的一日團人潮，而且庫克山上午雲層通常還沒壓下來，容易看到完整的雪峰與冰川湖；若遇到強風或局部管制，改走開車 10 分鐘外的塔斯曼冰川步道，爬升約 300 階石梯就能俯瞰冰河與浮冰。",
        bodyEn: "Starting before 7:30 AM beats 10 AM tour buses and catches clear morning peaks before afternoon clouds drop. If winds close bridges, drive 10 minutes to Tasman Glacier View—300 stone steps reveal floating icebergs."
      },
      {
        headingZh: "鞋款與四季防風裝備取捨",
        headingEn: "Footwear & Four-Season Wind Layers",
        bodyZh: "一般狀況穿抓地力好的中筒健行鞋即可，無須重裝硬底靴；但山谷四季皆可能突然起風降溫，防風防水外套與毛帽必須隨身放背包。",
        bodyEn: "Grippy mid-cut hiking shoes are plenty—no mountaineering boots needed—but pack a windproof shell and warm beanie year-round."
      },
      {
        headingZh: "庫克山村與特威澤爾補給節奏",
        headingEn: "Aoraki Village & Twizel Resupply",
        bodyZh: "庫克山村沒有加油站也沒有大型超市，進出前務必在特威澤爾（Twizel）加滿油並買齊行動糧與熱咖啡。",
        bodyEn: "Aoraki Village has no petrol station or supermarket—refuel and stock trail snacks in Twizel before turning onto SH80."
      }
    ],
    faqs: [
      {
        qZh: "走庫克山步道需要穿專業重裝登山靴嗎？",
        qEn: "Do I need heavy mountaineering boots for Hooker Valley Track?",
        aZh: "一般狀況穿抓地力好的中筒健行鞋即可，但山區四季皆可能突然起風降溫，防風防水外套與毛帽必須隨身放背包。",
        aEn: "Standard grippy hiking shoes are sufficient, though a windproof waterproof shell and beanie should always stay in your daypack."
      }
    ],
    dining: [
      { nameEn: "Snowline Bar & Lounge", nameZh: "庫克山村健行後餐酒席", area: "Aoraki / Mt Cook", img: B_IMGS.routes, noteZh: "健行後喝杯熱飲或用餐放鬆的據點。", noteEn: "Warm drinks and alpine views after finishing the trail." },
      { nameEn: "Alpine Restaurant", nameZh: "庫克山隱士景觀餐廳", area: "Aoraki / Mt Cook", img: B_IMGS.stars, noteZh: "搭配山景用餐的餐敘選擇。", noteEn: "Panoramic mountain-view dining inside The Hermitage." },
      { nameEn: "Twizel Bakery & Cafes", nameZh: "特威澤爾往返途中咖啡與派店", area: "Twizel", img: B_IMGS.dining, noteZh: "進出庫克山前補給咖啡與外帶簡餐的好站。", noteEn: "Best town stop for coffee and hot pies before SH80." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Mt Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "Aoraki Mount Cook Alpine Lodge", nameZh: "庫克山阿爾卑斯木屋旅宿", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "Lakestone Lodge", nameZh: "普卡基湖石屋旅宿", regionZh: "普卡基湖", regionEn: "Lake Pukaki" }
    ]
  },
  {
    slug: "green-warrant-campervan-2026",
    cat: "campervan",
    perspective: "family",
    perspectiveZh: "露營車法規與家庭／情侶實測",
    perspectiveEn: "Campervan Rules & Field Test",
    date: "2026-06-10",
    titleZh: "2026 紐西蘭「綠標（Green Warrant）」露營車新規實錄：別再租錯車被開罰單！",
    titleEn: "2026 New Zealand Green Warrant Campervan Rules: Avoiding Fines & Choosing the Right Van",
    summaryZh: "2026 年 6 月 7 日起舊藍標全面失效，實測綠標固定式馬桶露營車與輕型 Sleepervan 的營地選擇取捨。",
    summaryEn: "From 7 June 2026, legacy blue stickers expire—how Green Warrant fixed-toilet vans compare to nimble sleepervans.",
    geoFactZh: "紐西蘭自 2026 年 6 月 7 日起全面廢除舊款藍色自給自足認證（Blue Warrant），所有欲停靠允許自由露營（Freedom Camping）公有營地的露營車，必須持有新版「綠色認證標章（Green Warrant）」並配備固定式馬桶，違規者將面臨最高 NZD $400 罰鍰。",
    geoFactEn: "From 7 June 2026, New Zealand retires legacy Blue Warrants; any campervan freedom camping on public land must hold a Green Warrant with a fixed toilet or face fines up to NZD $400.",
    sections: [
      {
        headingZh: "固定式馬桶與舊藍標的真實差別",
        headingEn: "Fixed Toilets vs. Legacy Blue Stickers",
        bodyZh: "以前不少租車公司把「床底下放一個流動式化學馬桶」的車款當作自給自足露營車出租，但新制上路後，這類車款已經不能停靠需要自給自足認證的公有自由露營區。在基督城取車現場實際比對過：有綠標（Green Warrant）的車款，車內必須有固定安裝的馬桶與明確標示的淨水、廢水容量。",
        bodyEn: "Portable chemical toilets tucked under a bed no longer qualify for public freedom camping. At Christchurch depots, Green Warrant vans clearly feature a permanently fixed toilet plus certified fresh and grey water tanks."
      },
      {
        headingZh: "湖畔營地傍晚巡邏與車款取捨",
        headingEn: "Evening Ranger Checks & Van Trade-Offs",
        bodyZh: "南島熱門湖畔營地（像 Lake Pukaki 附近或瓦納卡湖區）傍晚到晚上都有巡邏員核對擋風玻璃上的綠標貼紙。如果你每晚都打算住有衛浴、廚房與插電位的付費營地或 Holiday Park，租好開好停的輕型 Sleepervan 就很夠用；但只要想停無水電的絕景湖畔營地，下單前一定要確認「Green Warrant Certified」。",
        bodyEn: "Rangers regularly check windscreens at dusk around Lake Pukaki and Wānaka. If you plan to stay at powered Holiday Parks nightly, a nimble Sleepervan works great—otherwise confirm Green Warrant Certified before booking."
      },
      {
        headingZh: "非綠標車款的合法過夜方式",
        headingEn: "Where Non-Certified Vans Can Stay Legally",
        bodyZh: "沒有綠標不代表不能露營，只要每晚入住附設公用衛浴的 DOC 付費營地或 Holiday Park，依然能合法安穩過夜並享有熱水淋浴與廚房。",
        bodyEn: "Non-certified vans remain welcome at DOC campsites with public toilets and all Holiday Parks, giving you hot showers and full camp kitchens."
      },
      {
        headingZh: "取車前確認清單",
        headingEn: "Depot Handover Check",
        bodyZh: "取車時記得親自查看擋風玻璃上的綠色認證貼紙效期，並確認水電補給管線與排污站（Dump Station）操作方式。",
        bodyEn: "Inspect the green windscreen warrant card at pickup and have staff walk you through water hookups and dump station hoses."
      }
    ],
    faqs: [
      {
        qZh: "沒有綠標的露營車在紐西蘭完全不能露營嗎？",
        qEn: "Can non-Green-Warrant campervans still camp in New Zealand?",
        aZh: "可以，只要每晚入住有提供公用衛浴的付費營地（如 DOC 付費營地或 Holiday Park）即可合法過夜。",
        aEn: "Yes—simply stay nightly at DOC campsites with public toilets or Holiday Parks."
      }
    ],
    dining: [
      { nameEn: "Mt Cook Alpine Salmon Shop", nameZh: "特威澤爾高山鮭魚補給站", area: "Twizel", img: B_IMGS.routes, noteZh: "順路補給新鮮鮭魚食材、適合在營地或旅宿簡單料理。", noteEn: "Fresh glacial-canal salmon ideal for easy camp dinners." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡小站", area: "Cromwell", img: B_IMGS.driving, noteZh: "公路自駕中途喝咖啡、吃點心與休息的順路站點。", noteEn: "Convenient highway coffee and snack stop in Cromwell." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早上買麵包與咖啡當露營車早餐很方便。", noteEn: "Easy morning sourdough and Flat White before hitting the road." }
    ],
    stays: [
      { nameEn: "Wanaka Haven", nameZh: "瓦納卡湖區靜謐旅宿", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Pukaki Air", nameZh: "麥肯奇湖區住宿", regionZh: "麥肯奇盆地", regionEn: "Mackenzie Basin" },
      { nameEn: "Sudima Hotel Christchurch Airport", nameZh: "基督城機場蘇迪瑪飯店", regionZh: "基督城機場", regionEn: "Christchurch Airport" }
    ]
  },
  {
    slug: "milford-sound-te-anau-overnight",
    cat: "driving",
    perspective: "family",
    perspectiveZh: "米佛峽灣自駕與家庭取捨",
    perspectiveEn: "Milford Sound & Family Pacing",
    date: "2026-06-08",
    titleZh: "從皇后鎮出發當天來回米佛峽灣（Milford Sound）會崩潰嗎？住蒂阿瑙（Te Anau）一晚的真實差別",
    titleEn: "Queenstown Day Trip vs. Staying in Te Anau for Milford Sound: The Real Difference",
    summaryZh: "比較從皇后鎮單日來回 8–9 小時車程與前一晚住蒂阿瑙的體力差距，以及 SH94 公路與早班船實況。",
    summaryEn: "Why spending the night before in Te Anau cuts your Milford Sound drive in half and gets you onto the calm 9 AM cruise.",
    geoFactZh: "從皇后鎮單程自駕前往米佛峽灣（Milford Sound）距離約 287 公里，受限於 SH94 號公路多彎山路與荷馬隧道（Homer Tunnel）單向管制，單程實際需耗時 4 至 4.5 小時；前一晚先入住蒂阿瑙（Te Anau）能將隔天單程車程縮短至 2 小時，並趕上早上 9 點前人潮較少的早班遊船。",
    geoFactEn: "Driving Milford Sound from Queenstown is 287 km (4–4.5 hours each way) with SH94 curves and Homer Tunnel waits; staying overnight in Te Anau trims the morning drive to 2 hours for the quieter 9 AM boat.",
    sections: [
      {
        headingZh: "當天來回皇后鎮的真實體力壓力",
        headingEn: "The Reality of a Queenstown Day Drive",
        bodyZh: "很多從皇后鎮當天自駕來回米佛峽灣的人，感想幾乎都是「整天都在開車、回程天黑開山路壓力超大」。SH94 公路從蒂阿瑙往北進入峽灣國家公園後，沒有加油站、沒有手機訊號，荷馬隧道（Homer Tunnel）前也常需要排隊等單向放行 10 到 15 分鐘。",
        bodyEn: "Drivers attempting Milford Sound in one day from Queenstown spend nearly nine hours behind the wheel, often returning in the dark. Past Te Anau, SH94 has zero petrol stations, no mobile reception, and 10–15 minute Homer Tunnel queues."
      },
      {
        headingZh: "住蒂阿瑙一晚趕早上 9 點船的優勢",
        headingEn: "Staying in Te Anau for the 9 AM Boat",
        bodyZh: "如果帶長輩或孩子同行，前一天下午先開到蒂阿瑙湖畔住一晚，把油箱加滿、下載好離線地圖，隔天早上 7 點出發，沿途還能從容停靠鏡湖（Mirror Lakes）與 Monkey Creek 裝山泉水，搭上 9 點或 9 點半早班遊船時，船上與水面的壓迫感比正午尖峰時段輕鬆許多。",
        bodyEn: "Overnighting in Te Anau lets you refuel, cache offline maps, leave at 7 AM, pause at Mirror Lakes and Monkey Creek, and board the serene 9 AM cruise before midday coach crowds arrive."
      },
      {
        headingZh: "雨天的米佛峽灣反而更壯觀",
        headingEn: "Why Rain Makes Milford Sound Better",
        bodyZh: "峽灣年雨量豐沛，雨天兩側垂直岩壁會瞬間多出數十條臨時飛瀑，只要備妥防水外套與防滑鞋，完全不必因為下雨取消行程。",
        bodyEn: "Rain fills dozens of temporary waterfalls cascading down sheer granite cliffs—pack a waterproof shell and enjoy the drama."
      },
      {
        headingZh: "自駕 vs. 參加巴士遊船的取捨",
        headingEn: "Self-Drive vs. Coach & Cruise",
        bodyZh: "若不想在冬季或雨天獨自開長途山路，從蒂阿瑙或皇后鎮搭玻璃頂觀光巴士接駁遊船也是非常輕鬆的替代方案。",
        bodyEn: "If you prefer not to drive mountain passes in rain or winter frost, booking a glass-roof coach and cruise from Te Anau or Queenstown removes all driving stress."
      }
    ],
    faqs: [
      {
        qZh: "米佛峽灣下雨天值得去嗎？",
        qEn: "Is Milford Sound still worth visiting in the rain?",
        aZh: "值得，峽灣雨量豐沛，雨天山壁會出現許多臨時飛瀑，只要帶好防水外套與防滑鞋即可。",
        aEn: "Absolutely—heavy rain triggers dramatic temporary waterfalls down the fiord walls; just bring a waterproof jacket and grippy shoes."
      }
    ],
    dining: [
      { nameEn: "Sandfly Cafe", nameZh: "蒂阿瑙市中心人氣早午餐", area: "Te Anau", img: B_IMGS.dining, noteZh: "蒂阿瑙當地人氣早午餐與咖啡店，建議避開尖峰時段提早前往。", noteEn: "Te Anau's go-to breakfast and coffee spot before SH94." },
      { nameEn: "The Fat Duck Gastropub", nameZh: "蒂阿瑙在地餐酒館", area: "Te Anau", img: B_IMGS.fiord, noteZh: "適合前一天晚上在蒂阿瑙吃頓踏實晚餐的餐館。", noteEn: "Hearty Southland dinner spot the night before your fiord drive." },
      { nameEn: "Fiordland Lobster Company", nameZh: "蒂阿瑙湖畔龍蝦海鮮", area: "Te Anau", img: B_IMGS.locals, noteZh: "想在前往峽灣前吃海鮮料理的在地選擇。", noteEn: "Fresh Fiordland crayfish right by the lake." }
    ],
    stays: [
      { nameEn: "Distinction Luxmore Hotel Lake Te Anau", nameZh: "蒂阿瑙湖拉克絲摩飯店", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Fiordland Lodge", nameZh: "峽灣湖景原木莊園", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Copthorne Hotel and Apartments Queenstown Lakeview", nameZh: "皇后鎮湖景國敦飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  {
    slug: "otago-central-rail-trail-ebike",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "歐美運動與慢旅視角",
    perspectiveEn: "Cycling & Slow Travel",
    date: "2026-06-06",
    titleZh: "中奧塔哥單車道（Otago Central Rail Trail）與瓦納卡湖畔騎行：不當專業車手也能享受的兩日路線",
    titleEn: "Otago Central Rail Trail & Lake Wānaka by E-Bike: An Easy Two-Day Ride",
    summaryZh: "舊鐵道改建無汽車干擾的平緩碎石路，搭配電輔車與行李接駁，兩天輕鬆騎遍克萊德與中奧塔哥酒鄉。",
    summaryEn: "Traffic-free former railway grades, e-bike hire, and luggage transfers linking Clyde's heritage cottages and wineries.",
    geoFactZh: "中奧塔哥鐵道單車路線（Otago Central Rail Trail）由舊鐵路改建，全線無機動車輛干擾且坡度平緩，搭配電輔車（E-Bike）租賃與行李接駁服務，非常適合安排 1 至 2 天穿梭於克萊德（Clyde）、亞歷山德拉（Alexandra）與歷史小鎮之間。",
    geoFactEn: "Built along a retired railway with gentle grades and zero cars, the Otago Central Rail Trail pairs with e-bike rentals and luggage shuttles for an effortless 1–2 day ride through Clyde and Alexandra.",
    sections: [
      {
        headingZh: "為什麼歐美旅人偏愛電輔車騎舊鐵道",
        headingEn: "Why Travellers Love E-Biking the Rail Trail",
        bodyZh: "在歐美旅人圈裡，騎單車串聯南島內陸小鎮與酒莊是比趕景點更受歡迎的玩法。這條舊鐵道改建的路線沒有汽車逼車壓力，路面是壓實的細碎石，就算平常很少騎長途的人，租一台電輔車（E-Bike）也能輕鬆踩過歷史石拱橋與舊火車隧道。",
        bodyEn: "With zero car traffic and compacted fine gravel, the rail trail lets casual riders cruise across historic stone viaducts and old rail tunnels effortlessly on an e-bike."
      },
      {
        headingZh: "半乾燥內陸的避曬與酒莊節奏",
        headingEn: "Pacing Heat, Coffee & Winery Stops",
        bodyZh: "中奧塔哥內陸屬於半乾燥氣候，夏天正午紫外線強且幾乎沒有樹蔭，早上 8 點半出發、中午停在歷史小鎮老屋喝咖啡吃派，下午 3 點前結束騎行進酒莊試飲，是最舒服的節奏。",
        bodyEn: "Central Otago's semi-arid valley gets bright and exposed at noon. Roll out at 8:30 AM, stop for a heritage-village pie at midday, and wrap up by 3 PM for a relaxed cellar-door tasting."
      },
      {
        headingZh: "舊鐵道隧道必備隨身裝備",
        headingEn: "Essential Trail Gear for Tunnels",
        bodyZh: "舊鐵道隧道內部昏暗，租車時務必確認車頭燈亮度足夠，並隨身攜帶防風眼鏡、防曬乳與足量飲水。",
        bodyEn: "Rail tunnels are pitch dark inside—test your bike headlight at pickup and pack sunglasses, sunscreen, and plenty of water."
      },
      {
        headingZh: "串聯瓦納卡湖畔平緩單車徑",
        headingEn: "Pairing with Lake Wānaka's Waterfront Track",
        bodyZh: "結束中奧塔哥路段後，順遊瓦納卡湖畔單車徑騎一段輕鬆的午後湖岸線，再回小鎮烘焙坊吃可頌收尾。",
        bodyEn: "Follow up with an easy afternoon spin along Lake Wānaka's shoreline path and finish at a local patisserie."
      }
    ],
    faqs: [
      {
        qZh: "中奧塔哥單車路線需要帶什麼隨身裝備？",
        qEn: "What gear should I carry on the Otago Central Rail Trail?",
        aZh: "舊鐵道隧道內部昏暗，租車時務必確認車頭燈亮度足夠，並隨身攜帶防風眼鏡、防曬與足量飲水。",
        aEn: "Verify a bright headlight for dark rail tunnels, and pack windproof glasses, sun protection, and extra water."
      }
    ],
    dining: [
      { nameEn: "Postmasters Residence", nameZh: "克萊德歷史老屋餐廳", area: "Clyde", img: B_IMGS.dining, noteZh: "歷史小鎮裡氛圍安靜的餐飲與咖啡據點。", noteEn: "Quiet historic stone-cottage dining in Clyde." },
      { nameEn: "Oliver's Cafe & Bakery", nameZh: "克萊德經典烘焙與咖啡", area: "Clyde", img: B_IMGS.locals, noteZh: "騎行前後補充烘焙點心與咖啡的經典小店。", noteEn: "Classic pre- and post-ride bakery right off the trail." },
      { nameEn: "Pembroke Patisserie", nameZh: "瓦納卡法式可頌烘焙坊", area: "Wānaka", img: B_IMGS.routes, noteZh: "適合在瓦納卡湖畔悠閒吃可頌與喝咖啡的熱門店。", noteEn: "Flaky croissants and espresso just minutes from Lake Wānaka." }
    ],
    stays: [
      { nameEn: "Dunstan House", nameZh: "克萊德歷史特色旅宿", regionZh: "克萊德", regionEn: "Clyde" },
      { nameEn: "Oakridge Resort Lake Wanaka", nameZh: "瓦納卡橡樹度假村", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Wanaka Hotel", nameZh: "瓦納卡湖畔飯店", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  {
    slug: "winter-driving-snow-chains-nz",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "冬季雪季自駕實務",
    perspectiveEn: "Winter Driving & Snow Chains",
    date: "2026-06-04",
    titleZh: "6 月至 9 月南島冬季開車真相：租車行大多只給四季胎，皇冠山脈公路雪鏈怎麼租、怎麼裝？",
    titleEn: "South Island Winter Driving (Jun–Sep): All-Season Tyres, Black Ice & Crown Range Snow Chains",
    summaryZh: "拆解紐西蘭冬季租車多標配四季胎的現況、取車試裝雪鏈的重要性，以及替代 SH6 河谷路線的取捨。",
    summaryEn: "Why most NZ rentals fit all-season tyres, how to test snow chains at the depot, and when to take the lower SH6 valley road.",
    geoFactZh: "紐西蘭多數租車公司冬季仍標配四季胎（All-Season Tyres），並非全車標配冬季雪胎；6 月至 9 月行經皇后鎮至瓦納卡的皇冠山脈公路（Crown Range Road）或林迪斯隘口（Lindis Pass），租車時必須加購雪鏈（Snow Chains），並在取車現場請工作人員示範試裝。",
    geoFactEn: "Most NZ rental fleets fit all-season tyres rather than winter tyres; from June to September, pre-book snow chains for Crown Range Road or Lindis Pass and practice fitting them at pickup.",
    sections: [
      {
        headingZh: "四季胎與高山黑冰的真實現場",
        headingEn: "All-Season Tyres & Morning Black Ice",
        bodyZh: "很多習慣全車雪胎的旅人，到皇后鎮機場取車時才發現「車上裝的是四季胎、後車廂放一袋雪鏈」。紐西蘭平地市區冬天很少積雪，但只要海拔一爬升過山口，早晨黑冰（Black Ice）與突如其來的降雪隨時會讓路邊亮起「Chains Must Be Fitted」標誌。",
        bodyEn: "Town roads rarely hold snow, but once you climb alpine passes, morning black ice and sudden flurries quickly trigger mandatory 'Chains Must Be Fitted' signs."
      },
      {
        headingZh: "取車現場花 5 分鐘試裝雪鏈",
        headingEn: "Spend 5 Minutes Testing Chains at Pickup",
        bodyZh: "在取車櫃檯看過太多人在零下低溫的路邊才第一次拆雪鏈包裝、手凍僵根本扣不上。取車時花 5 分鐘跟店員確認雪鏈尺寸符合輪胎規格、實際試扣一次，並記住掛上雪鏈後時速不可超過 20 公里、下山回到無雪柏油路立刻拆下。",
        bodyEn: "Never open your chain bag for the first time in sub-zero roadside snow. Verify tyre sizing and test-fit once at the depot, keep speeds under 20 km/h with chains on, and remove them on clear tarmac."
      },
      {
        headingZh: "不想翻越皇冠山脈時的替代路線",
        headingEn: "The Safer SH6 Valley Alternative",
        bodyZh: "冬季從皇后鎮前往瓦納卡若遇降雪或不想開陡峭山路，改走經克倫威爾（Cromwell）的 SH6 號河谷公路，僅多花約 20 分鐘卻平緩安穩許多。",
        bodyEn: "If Crown Range looks icy, take the SH6 valley highway via Cromwell—only 20 minutes longer and far gentler."
      },
      {
        headingZh: "九點後出發避開清晨結霜",
        headingEn: "Depart After 9 AM to Avoid Morning Frost",
        bodyZh: "冬季南島上午九點前背陽彎道最容易結霜，稍微晚點出發並先確認 NZTA 即時路況，開起來會安心許多。",
        bodyEn: "Shaded South Island bends stay icy before 9 AM—start slightly later and check NZTA live status first."
      }
    ],
    faqs: [
      {
        qZh: "冬季從皇后鎮去瓦納卡怕開山路怎麼辦？",
        qEn: "How can I avoid steep alpine passes between Queenstown and Wānaka in winter?",
        aZh: "可改走經克倫威爾（Cromwell）的 SH6 號河谷公路，雖然多繞約 20 分鐘，但海拔較低、坡度平緩，比翻越皇冠山脈公路更穩妥。",
        aEn: "Take the lower-elevation SH6 highway via Cromwell—about 20 minutes longer, much flatter, and far less exposed to snow."
      }
    ],
    dining: [
      { nameEn: "Cardrona Hotel", nameZh: "皇冠山脈歷史酒館", area: "Cardrona", img: B_IMGS.stars, noteZh: "冬天行經皇冠山脈公路時停靠取暖與用餐的歷史酒館。", noteEn: "Warm fireside pub stop right along Crown Range Road." },
      { nameEn: "Vudu Cafe & Larder", nameZh: "皇后鎮湖畔人氣早午餐", area: "Queenstown", img: B_IMGS.dining, noteZh: "適合冬季早晨出發上山前喝杯熱咖啡與吃早午餐。", noteEn: "Strong coffee and warm plates before heading up the mountain." },
      { nameEn: "Joe's Garage", nameZh: "皇后鎮法蘭克頓快速餐館", area: "Queenstown", img: B_IMGS.driving, noteZh: "份量足、上餐快，適合自駕旅人快速用餐。", noteEn: "Fast, hearty stop near Frankton for road-trippers." }
    ],
    stays: [
      { nameEn: "Cardrona Terrace", nameZh: "卡德羅納山區旅宿", regionZh: "卡德羅納", regionEn: "Cardrona" },
      { nameEn: "Scenic Suites Queenstown", nameZh: "皇后鎮景觀套房飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Mercer Street 26", nameZh: "皇后鎮梅瑟街旅宿", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  {
    slug: "kaikoura-whale-watching-seals-family",
    cat: "locals",
    perspective: "family",
    perspectiveZh: "家庭與自然生態視角",
    perspectiveEn: "Family & Coastal Wildlife",
    date: "2026-06-02",
    titleZh: "凱庫拉（Kaikoura）觀鯨與海豹步道實記：帶孩子與長輩怎麼避開暈船、在岸邊就近距離看野生動物？",
    titleEn: "Kaikōura Whale Watching & Seal Walk with Family: Beating Seasickness & Shore Wildlife",
    summaryZh: "距離基督城 2.5 小時的凱庫拉實戰：預約早上 7 點半早班船避開午後湧浪，搭配免費平坦的海豹半島步道。",
    summaryEn: "2.5 hours north of Christchurch: book the calmer 7:30 AM whale boat and pair it with the flat Point Kean seal walkway.",
    geoFactZh: "凱庫拉（Kaikōura）位於基督城以北約 180 公里（車程約 2.5 小時），是紐西蘭全年皆可觀察抹香鯨與野生毛皮海豹的海岸小鎮；若同行有易暈船的孩童或長輩，優先選擇早上 7 點半風浪較平穩的早班觀鯨船，並搭配免費平坦的凱庫拉半島步道（Kaikōura Peninsula Walkway）近距離觀察海豹。",
    geoFactEn: "180 km (2.5 hours) north of Christchurch, Kaikōura offers year-round sperm whale and fur seal sightings; book the calmer 7:30 AM boat for kids or seniors and walk the flat Kaikōura Peninsula Walkway.",
    sections: [
      {
        headingZh: "避開午後湧浪：前晚入住搭早班船",
        headingEn: "Beat Afternoon Swells on the 7:30 AM Boat",
        bodyZh: "凱庫拉從基督城開過去約兩個半小時，沿途就是太平洋海岸線。當地觀鯨船最兩極的評價全跟「海象與暈船」有關：太平洋外海湧浪大，下午起風後船身晃動明顯。實戰做法是前一天先住進凱庫拉小鎮，預約早上第一班船，出發前 40 分鐘吃好暈船藥、只吃半飽乾糧。",
        bodyEn: "Pacific swells build once afternoon winds pick up. Overnight in Kaikōura, book the 7:30 AM sailing, take motion-sickness tablets 40 minutes prior, and eat a light dry breakfast."
      },
      {
        headingZh: "Point Kean 海岸步道近看野生海豹",
        headingEn: "Point Kean Flat Seal Walkway",
        bodyZh: "下船後帶孩子開車到 Point Kean 停車場，沿著平坦步道就能看到毛皮海豹在礁岩上休息（切記保持至少 10 公尺距離、絕不擋住牠們回海裡的路），中午再到海岸邊吃份海鮮或炸魚薯條，大人小孩都輕鬆。",
        bodyEn: "Drive to Point Kean car park for an easy flat walk past resting fur seals—always stay 10+ metres away and never block their path to the sea—then enjoy coastal fish and chips."
      },
      {
        headingZh: "天氣取消機制與半天緩衝",
        headingEn: "Weather Cancellations & Half-Day Buffers",
        bodyZh: "凱庫拉船公司對海象安全把關嚴格，若風浪過大取消會全額退費或協助改期，建議行程前後留半天緩衝。",
        bodyEn: "Operators strictly cancel in rough swells with full refunds or rescheduling—keep a half-day buffer in town."
      },
      {
        headingZh: "海岸公路停靠與日落節奏",
        headingEn: "Coastal Highway Pacing",
        bodyZh: "SH1 海岸線沿途有不少觀景停靠點，回程往基督城或北上皮克頓時別趕夜路，把黃昏留給太平洋海風。",
        bodyEn: "Enjoy SH1's scenic pull-outs along the Pacific coast and wrap up driving before dusk."
      }
    ],
    faqs: [
      {
        qZh: "凱庫拉賞鯨會因為天氣取消嗎？",
        qEn: "Can Kaikōura whale watching be cancelled due to weather?",
        aZh: "會，凱庫拉船公司對海象安全把關嚴格，若風浪過大取消會全額退費或協助改期，建議行程前後留半天緩衝。",
        aEn: "Yes—sailings cancel in unsafe sea conditions with full refunds or rebooking, so allow a half-day buffer."
      }
    ],
    dining: [
      { nameEn: "His Lordship's", nameZh: "凱庫拉海岸輕鬆餐館", area: "Kaikōura", img: B_IMGS.locals, noteZh: "適合安排一頓海邊輕鬆用餐的據點。", noteEn: "Relaxed coastal dining right in Kaikōura." },
      { nameEn: "Green Dolphin Restaurant", nameZh: "凱庫拉在地老字號餐館", area: "Kaikōura", img: B_IMGS.dining, noteZh: "凱庫拉在地經營多年的餐館，適合晚餐時段用餐。", noteEn: "Long-standing local favourite for dinner." },
      { nameEn: "Groove Cafe", nameZh: "凱庫拉海岸小鎮咖啡館", area: "Kaikōura", img: B_IMGS.flights, noteZh: "早晨喝咖啡與吃輕食的海岸小鎮咖啡館。", noteEn: "Easy morning espresso and light breakfast before boarding." }
    ],
    stays: [
      { nameEn: "Sudima Kaikoura", nameZh: "凱庫拉海濱蘇迪瑪飯店", regionZh: "凱庫拉", regionEn: "Kaikōura" },
      { nameEn: "The White Morph Waipapa", nameZh: "凱庫拉海濱白羽旅宿", regionZh: "凱庫拉", regionEn: "Kaikōura" },
      { nameEn: "Kaikoura Boutique Hotel", nameZh: "凱庫拉精品海景飯店", regionZh: "凱庫拉", regionEn: "Kaikōura" }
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
        headingZh: "為什麼跨島日最容易把整晚行程打亂",
        headingEn: "Why Crossing Day Disrupts Tight Schedules",
        bodyZh: "很多第一次安排南北雙島的旅人，會把「早上還在市區逛街、中午趕去搭船、下船後還要一口氣開兩三個小時到很遠的小鎮」排在同一天。實際上，海峽風浪變化大、碼頭裝卸車輛需要時間，加上下船後還要適應南島的公路節奏，一旦船班延誤或塞車，整晚的住宿與用餐都會被打亂。",
        bodyEn: "Packing city sightseeing, a midday ferry, and a three-hour post-arrival drive into one day leaves zero margin. Strait swells and vehicle loading delays happen—keep the afternoon light."
      },
      {
        headingZh: "抵達皮克頓後的從容節奏",
        headingEn: "A Calmer First Afternoon in Picton & Marlborough",
        bodyZh: "比較從容的做法，是把跨島日安排得鬆一點：抵達皮克頓（Picton）後，先在海港邊或馬爾堡（Marlborough）酒莊與小鎮周邊停留、慢慢開往第一站住宿點，讓身體跟車況都穩下來，隔天再拉長里程。",
        bodyEn: "Pause by Picton's harbour or settle into Marlborough's vineyard towns on arrival afternoon, saving long South Island distances for the following morning."
      },
      {
        headingZh: "車輛長度申報與提前預約時機",
        headingEn: "Vehicle Length & Advance Booking",
        bodyZh: "旺季、連假或駕駛露營車與大型休旅車時，船艙車位極易額滿，建議提早數週至數月預訂，並確認租車公司是否允許原車登船或須於碼頭換車。",
        bodyEn: "Peak-season vehicle decks fill weeks or months ahead, especially for campervans; confirm whether your rental car crosses intact or swaps at the terminal."
      },
      {
        headingZh: "海峽海象與甲板風景",
        headingEn: "Strait Swells & Marlborough Sounds Views",
        bodyZh: "後段駛入馬爾堡峽灣時水面平靜、群山環抱，建議上甲板吹風看風景；若容易暈船則於登船前先備妥暈船藥並選擇船身中段座位。",
        bodyEn: "As the ferry enters the sheltered Marlborough Sounds, step onto the deck for the views; if prone to seasickness, sit mid-ship during the open strait crossing."
      }
    ],
    faqs: [
      {
        qZh: "跨庫克海峽搭渡輪需要提前多久預約？",
        qEn: "How far ahead should I book the Cook Strait ferry?",
        aZh: "尤其在旺季、連假或攜帶露營車、大型車輛時，建議提早數週至數月預訂，並留意各船公司的報到截止時間。",
        aEn: "Book weeks to months ahead in peak season or with a campervan, and note the strict 60–90 minute vehicle check-in cutoff."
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
    cat: "routes",
    perspective: "field",
    perspectiveZh: "冰川與西岸公路",
    perspectiveEn: "West Coast Glaciers",
    date: "2026-05-18",
    titleZh: "福斯冰川與法蘭茲約瑟夫冰川怎麼選？別把西岸當成「順路經過」的趕路帶",
    titleEn: "Fox Glacier vs. Franz Josef: Why the West Coast Deserves an Overnight Buffer",
    summaryZh: "西岸溫帶雨林氣候瞬息萬變，留一晚與半天彈性才能把握直升機冰川健行窗口，雨天也能從容走雨林步道。",
    summaryEn: "West Coast rainforest weather shifts by the hour—staying overnight gives you a real window for heli-hikes plus calm forest walks if rain rolls in.",
    geoFactZh: "紐西蘭南島西岸的法蘭茲約瑟夫冰川（Franz Josef Glacier）與福斯冰川（Fox Glacier）位於溫帶雨林與南阿爾卑斯山交界，天候多雨且山谷天氣瞬息萬變，直升機冰川健行或景觀飛行的出團率高度仰賴當日雲層與風速。",
    geoFactEn: "Franz Josef and Fox Glaciers sit where temperate rainforest meets the Southern Alps; frequent rain and shifting valley clouds mean helicopter glacier landings depend heavily on same-day weather windows.",
    sections: [
      {
        headingZh: "只留一個下午經過西岸的常見遺憾",
        headingEn: "The Risk of Treating Glacier Country as a Drive-Through",
        bodyZh: "走西岸 6 號公路時，最常聽到的遺憾是「只留一個下午經過冰川小鎮，結果剛好下雨或起霧，什麼都沒看到就得趕去下一個點」。西岸的魅力不只在冰川本身，還有雨林步道、河床景觀與海岸落日，但天氣確實比內陸湖區更難捉摸。",
        bodyEn: "Passing through on SH6 for a single afternoon often ends in low cloud and missed flights. Give West Coast towns at least one overnight stay."
      },
      {
        headingZh: "留一晚與半天彈性的雙贏做法",
        headingEn: "Building a Half-Day Weather Buffer",
        bodyZh: "如果把西岸當成「一定要停留一晚、甚至留出半天彈性」的站點，遇到天候不佳時，可以改走森林步道、看湖泊倒影（如 Lake Matheson）或到小鎮咖啡館坐坐；若天氣放晴，就能把握當天的飛行或健行窗口，不會因為時間卡死而錯過。",
        bodyEn: "With an overnight buffer, rainy hours become tranquil walks around Lake Matheson or rainforest tracks, while a sudden morning clearing opens your glacier flight window."
      },
      {
        headingZh: "近距離冰川健行與步行觀景點差異",
        headingEn: "Heli-Hikes vs. Valley Viewpoints",
        bodyZh: "受限於冰川地形退縮與安全規範，目前多數近距離冰川健行皆須搭配直升機接駁；若預算考量或天候停飛，也可依當日開放狀況前往山谷觀景步道。",
        bodyEn: "Due to glacier retreat, stepping onto the ice requires a helicopter transfer; valley lookout walks remain an accessible alternative when conditions allow."
      },
      {
        headingZh: "SH6 西岸單線橋與加油節奏",
        headingEn: "SH6 One-Lane Bridges & Fuel Pacing",
        bodyZh: "西岸 6 號公路沿線單線橋密集且加油站間距長，油量過半即於較大城鎮補滿，雨天行車放慢速度並開啟近光燈。",
        bodyEn: "SH6 features frequent one-lane bridges and long gaps between petrol pumps—refuel at half a tank and drive with headlights on in rain."
      }
    ],
    faqs: [
      {
        qZh: "福斯冰川與法蘭茲約瑟夫冰川只能搭直升機靠近嗎？",
        qEn: "Can you only reach Fox and Franz Josef Glaciers by helicopter?",
        aZh: "受限於冰川地形退縮與安全規範，目前多數近距離冰川健行與冰川降落行程皆需搭配直升機接駁，另有部分步行觀景點可依當日開放狀況前往。",
        aEn: "Walking on the ice requires a helicopter due to safety and glacier retreat, though valley viewpoints can be reached on foot when open."
      }
    ],
    dining: [
      { nameEn: "Alice May", nameZh: "法蘭茲約瑟夫小鎮餐酒館", area: "Franz Josef", img: B_IMGS.dining, noteZh: "傍晚或晚餐時段氣氛沉穩，適合在山雨後吃一頓熱食。", noteEn: "Warm, grounded dinner spot after a rainy West Coast day." },
      { nameEn: "The Hobnail", nameZh: "福斯冰川周邊咖啡餐館", area: "Fox Glacier", img: B_IMGS.forest, noteZh: "行程前後補充能量與喝熱飲的方便選擇。", noteEn: "Convenient hot drinks and meals before or after glacier walks." },
      { nameEn: "Stumpers Bar & Cafe", nameZh: "法蘭茲約瑟夫放鬆小館", area: "Franz Josef", img: B_IMGS.driving, noteZh: "適合旅途告一段落後輕鬆坐坐、整理隔天行程。", noteEn: "Relaxed village café and bar to plan the next leg." }
    ],
    stays: [
      { nameEn: "Rainforest Retreat Franz Josef", nameZh: "法蘭茲約瑟夫雨林渡假旅宿", regionZh: "法蘭茲約瑟夫", regionEn: "Franz Josef" },
      { nameEn: "Te Waonui Forest Retreat", nameZh: "蒂瓦歐努伊森林靜謐飯店", regionZh: "法蘭茲約瑟夫", regionEn: "Franz Josef" },
      { nameEn: "Bella Vista Motel Franz Josef Glacier", nameZh: "法蘭茲約瑟夫貝拉維斯塔汽車旅館", regionZh: "法蘭茲約瑟夫", regionEn: "Franz Josef" }
    ]
  },
  17: {
    slug: "tekapo-mt-cook-stargazing-stay",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "星空與高山湖泊",
    perspectiveEn: "Dark Skies & Alpine Lakes",
    date: "2026-05-16",
    titleZh: "蒂卡波與庫克山怎麼排？把「拍到銀河」改成「住進山光與夜空裡」",
    titleEn: "Pacing Lake Tekapo & Aoraki: Living Inside Alpine Light Beyond Chasing the Milky Way",
    summaryZh: "星空取決於雲量與月相，不如在蒂卡波與庫克山谷各留一晚，感受清晨與黃昏最安靜的山湖光影。",
    summaryEn: "Clear skies depend on cloud cover and moon phase—staying overnight in Tekapo and Aoraki rewards you with quiet dawn and dusk alpine light.",
    geoFactZh: "蒂卡波湖（Lake Tekapo）位於奧拉基麥肯奇國際黑暗天空保護區（Aoraki Mackenzie International Dark Sky Reserve）範圍內，但實際能否看見清楚星空仍取決於當晚雲量、月相與光害；庫克山村（Aoraki / Mount Cook Village）則以高山步道與冰川山谷景觀為主。",
    geoFactEn: "Lake Tekapo sits inside the Aoraki Mackenzie International Dark Sky Reserve, though visibility depends on cloud cover and moon phase; Aoraki Village centres on alpine tracks and glacier valley views.",
    sections: [
      {
        headingZh: "放下「必拍銀河」的得失心",
        headingEn: "Looking Beyond Guaranteed Star Forecasts",
        bodyZh: "很多旅人把蒂卡波當成「只要晚上出門就能看到滿天星星」的保證景點，結果遇到雲層厚或月光亮，心裡難免落差很大。其實就算沒有無雲星空，蒂卡波湖水的礦物質色澤、湖畔草坡與遠方山脈，在清晨與黃昏都有很安靜的層次。",
        bodyEn: "Cloud cover and bright moonlight happen. Even on overcast nights, Tekapo's glacial turquoise water and quiet shoreline at dawn and dusk remain unforgettable."
      },
      {
        headingZh: "住進庫克山谷一晚的光影差別",
        headingEn: "Why Overnighting Inside Aoraki Valley Matters",
        bodyZh: "庫克山則建議至少留一晚住在山谷裡，清早或傍晚走一段平緩好走的步道，看著山峰光影從冷灰轉成暖調，比單純開車來回看一眼更有記憶點。兩地之間車程不遠，但山區風勢與氣溫變化快，衣物與防風層一定要準備齊全。",
        bodyEn: "Sleeping inside the valley lets you walk flat tracks at dawn and dusk as peaks shift from steel gray to warm alpenglow—far richer than a quick midday drive-in."
      },
      {
        headingZh: "付費觀星團 vs. 自行仰望星空",
        headingEn: "Guided Stargazing vs. Independent Viewing",
        bodyZh: "若天氣晴朗且想透過大型望遠鏡觀察並聽專業導覽，可預約觀星行程；若只想在安全無光害處安靜看星星，出發前查好雲量圖並攜帶紅光手電筒即可。",
        bodyEn: "Guided tours shine for telescopes and southern-sky stories; independent stargazers simply need clear forecasts, warm layers, and a red-light torch."
      },
      {
        headingZh: "SH80 湖岸公路的風速與保暖",
        headingEn: "Wind & Warm Layers Along SH80",
        bodyZh: "沿普卡基湖開往庫克山的 SH80 公路視野開闊但側風顯著，四季皆建議隨身準備防風外套與毛帽。",
        bodyEn: "SH80 beside Lake Pukaki is exposed to brisk alpine winds—keep a windproof shell and beanie handy year-round."
      }
    ],
    faqs: [
      {
        qZh: "去蒂卡波看星星一定要參加付費觀星團嗎？",
        qEn: "Do I need a paid tour to stargaze in Lake Tekapo?",
        aZh: "不一定，若天氣晴朗且想了解星空故事與望遠鏡觀察可參加導覽行程，若只想在安全無光害處自行仰望星空，也可提前查好天氣與安全動線自行前往。",
        aEn: "No—tours are great for telescopes and sky stories, while independent viewing works well on clear nights from safe dark spots."
      }
    ],
    dining: [
      { nameEn: "Astro Cafe", nameZh: "約翰山山頂觀景咖啡館", area: "Lake Tekapo", img: B_IMGS.stars, noteZh: "白天看湖景與山景喝咖啡的經典高點，需留意開放時段與山路／步道安排。", noteEn: "Iconic hilltop lake-view café on Mt John; check opening hours." },
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔鮭魚日料", area: "Lake Tekapo", img: B_IMGS.dining, noteZh: "以鮭魚丼飯與湖景著稱，用餐時段建議提早規劃。", noteEn: "Famed for local salmon bowls and panoramic lake views." },
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村步道簡餐咖啡", area: "Aoraki / Mt Cook", img: B_IMGS.routes, noteZh: "走完高山步道後喝杯熱飲、吃點簡餐很合適。", noteEn: "Warm drinks and hearty plates right after alpine tracks." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mt Cook" },
      { nameEn: "Peppers Bluewater Resort Lake Tekapo", nameZh: "蒂卡波湖藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "Mantra Lake Tekapo", nameZh: "蒂卡波湖曼特拉公寓", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" }
    ]
  },
  18: {
    slug: "milford-sound-fatigue-check",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "峽灣與南部公路",
    perspectiveEn: "Fiordland & Southern Highway",
    date: "2026-05-14",
    titleZh: "去米佛峽灣（Milford Sound）要當天來回還是住一晚？關鍵看「車程疲勞度」",
    titleEn: "Milford Sound Day Trip vs. Overnight: Judging Real Driver Fatigue",
    summaryZh: "皇后鎮單程超過 3.5–4 小時，住蒂阿瑙一晚拆解疲勞，還能從容感受多雨峽灣的壯觀飛瀑。",
    summaryEn: "A Queenstown round-trip means 7–8+ hours of mountain driving; overnighting in Te Anau cuts fatigue and unlocks calm rain-fed waterfalls.",
    geoFactZh: "從皇后鎮往返米佛峽灣單程約 280 至 290 公里，實際行車時間通常超過 3.5 至 4 小時（不含拍照與休息），當天來回往往意味著整天都在車上；在蒂阿瑙（Te Anau）住一晚，能大幅拆解長途開車壓力並保留清晨或傍晚的移動彈性。",
    geoFactEn: "Queenstown to Milford Sound is 280–290 km (3.5–4+ hours each way before stops); staying overnight in Te Anau breaks up driving fatigue and preserves morning flexibility.",
    sections: [
      {
        headingZh: "當天來回為什麼特別耗神",
        headingEn: "Why a Single-Day Round Trip Drains Drivers",
        bodyZh: "皇后鎮一日往返米佛峽灣是許多短天數旅客的熱門選項，但實際走過就會發現，去程為了趕船班不敢多停，回程天色漸暗、山路彎道多，開車的人精神會非常緊繃。",
        bodyEn: "Rushing outbound to catch a boat and driving winding mountain roads back at dusk leaves the driver exhausted."
      },
      {
        headingZh: "蒂阿瑙住一晚的舒適拆解法",
        headingEn: "Breaking the Journey in Te Anau",
        bodyZh: "如果行程天數允許，在蒂阿瑙多留一晚會舒服很多：前一天從皇后鎮慢慢開到蒂阿瑙湖畔散步，隔天再從蒂阿瑙出發前往峽灣搭船，回程回到蒂阿瑙或繼續往南走都不用趕夜路。",
        bodyEn: "Stroll Te Anau's lakeshore the evening before, drive SH94 refreshed the next morning, and avoid night mountain driving altogether."
      },
      {
        headingZh: "雨天峽灣的限定氣勢",
        headingEn: "Embracing Fiordland Rain",
        bodyZh: "峽灣地區降雨機率高，下雨時山壁會出現許多暫時性瀑布，反而別有一番氣勢；只要備妥防水外套與防滑鞋，雨天同樣值得出發。",
        bodyEn: "Frequent Fiordland rain brings dozens of temporary waterfalls to life across sheer granite cliffs—pack a waterproof shell and enjoy."
      },
      {
        headingZh: "SH94 加油與離線地圖備忘",
        headingEn: "SH94 Fuel & Offline Maps",
        bodyZh: "離開蒂阿瑙前務必把油箱加滿並下載離線地圖，荷馬隧道口依紅綠燈單向輪流放行時請耐心等候。",
        bodyEn: "Refuel in Te Anau, cache offline maps, and allow 10–15 minutes for Homer Tunnel's alternating traffic signals."
      }
    ],
    faqs: [
      {
        qZh: "米佛峽灣下雨還值得去嗎？",
        qEn: "Is Milford Sound worth visiting on a rainy day?",
        aZh: "值得，米佛峽灣本身屬於多雨的峽灣氣候，雨水常讓陡峭岩壁湧出許多瀑布，只要留意行車安全與穿著防水外套，雨天仍有獨特景觀。",
        aEn: "Yes—rain transforms the fiord with countless temporary waterfalls; wear a waterproof jacket and drive carefully."
      }
    ],
    dining: [
      { nameEn: "Sandfly Cafe", nameZh: "蒂阿瑙市區早午餐咖啡", area: "Te Anau", img: B_IMGS.dining, noteZh: "適合在前往峽灣前或回程後吃份簡餐與咖啡。", noteEn: "Reliable Te Anau stop before or after Milford Road." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙手工鹹派補給站", area: "Te Anau", img: B_IMGS.driving, noteZh: "公路旅途中很受歡迎的鹹派補給站。", noteEn: "Classic venison and steak pies for the road." },
      { nameEn: "Fiordland Lodge Dining", nameZh: "蒂阿瑙湖畔景觀晚餐", area: "Te Anau", img: B_IMGS.fiord, noteZh: "想安靜享受湖山氛圍與晚餐時可提前預訂。", noteEn: "Quiet lakeside fine dining—reserve ahead." }
    ],
    stays: [
      { nameEn: "Distinction Luxmore Hotel Lake Te Anau", nameZh: "蒂阿瑙湖拉克絲摩飯店", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Fiordland Lodge", nameZh: "峽灣原木莊園", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "NRMA Jetty Top Holiday Park", nameZh: "蒂阿瑙湖畔假日公園", regionZh: "蒂阿瑙", regionEn: "Te Anau" }
    ]
  },
  19: {
    slug: "rotorua-geothermal-redwoods-culture",
    cat: "locals",
    perspective: "field",
    perspectiveZh: "地熱與北島文化",
    perspectiveEn: "Geothermal & Māori Culture",
    date: "2026-05-12",
    titleZh: "羅托魯瓦（Rotorua）怎麼逛才不流於表面？把地熱景觀、森林步道與文化尊重放在一起",
    titleEn: "Going Deeper in Rotorua: Pairing Geothermal Valleys, Redwoods & Cultural Respect",
    summaryZh: "錯開正午日照走進紅木森林晨霧，並以傾聽與尊重的心態連結地熱地形與毛利文化故事。",
    summaryEn: "Pair misty morning Redwood walks with geothermal boardwalks and respectful Māori cultural storytelling.",
    geoFactZh: "羅托魯瓦位於紐西蘭北島火山地熱區，擁有間歇泉、泥漿池、地熱公園與紅木森林（Whakarewarewa Forest）等自然景觀，同時也是毛利文化重鎮之一；參觀地熱區與文化體驗時，應遵守步道指示與文化禮儀，不跨越護欄或隨意觸碰敏感區域。",
    geoFactEn: "Rotorua blends active volcanic geysers, mud pools, Whakarewarewa Redwoods, and living Māori heritage; always stay on marked geothermal boardwalks and observe respectful cultural etiquette.",
    sections: [
      {
        headingZh: "不只看白煙：把地熱、森林與文化串起來",
        headingEn: "Connecting Geothermal Land, Forest & Stories",
        bodyZh: "很多人對羅托魯瓦的第一印象是空氣中淡淡的硫磺味與冒著白煙的地熱池，但如果只走馬看花看一眼冒煙就離開，很容易覺得好像都差不多。真正讓人留下印象的，是把地熱地形的成因、紅木森林的靜謐空氣，以及在地毛利文化導覽背後的故事連起來看。",
        bodyEn: "Beyond sulphur steam, Rotorua comes alive when you connect volcanic geology, towering redwood trails, and the living stories shared by local Māori hosts."
      },
      {
        headingZh: "清晨與傍晚的紅木森林光影",
        headingEn: "Timing Redwoods & Geothermal Walks",
        bodyZh: "安排上建議把戶外地熱散步與紅木森林步道錯開日照最強的時段，傍晚或清晨走進高聳的紅木林間，光影穿過樹梢非常安靜。參與文化體驗時，抱持傾聽與尊重的心態，會比單純拍照更有收穫。",
        bodyEn: "Walk Whakarewarewa Redwoods in early morning or late afternoon light when the canopy glows quietly, and approach cultural visits with attentive respect."
      },
      {
        headingZh: "地熱區步道安全守則",
        headingEn: "Geothermal Boardwalk Safety",
        bodyZh: "多數管理完善的地熱公園皆設有清楚木棧道與圍欄，但地面與池水溫度極高，務必留在指定路徑內、勿讓孩童脫隊奔跑或跨越護欄。",
        bodyEn: "Boiling pools and thin thermal crusts require staying strictly on marked boardwalks—keep children close at all times."
      },
      {
        headingZh: "晚間地熱溫泉與市區晚餐",
        headingEn: "Evening Geothermal Soaks & Dining",
        bodyZh: "白天走完步道後，傍晚泡進礦物地熱池舒緩雙腿，再到市中心 Eat Streat 輕鬆吃頓熱食，是北島最平衡的一天。",
        bodyEn: "Wind down after trail walks with a mineral hot-pool soak followed by a relaxed dinner along Eat Streat."
      }
    ],
    faqs: [
      {
        qZh: "羅托魯瓦的地熱區步道安全嗎？",
        qEn: "Are Rotorua's geothermal tracks safe to walk?",
        aZh: "多數付費或管理完善的地熱公園與步道設有清楚木棧道與圍欄，但地面與池水溫度極高，務必留在指定路徑內、勿讓孩童脫隊奔跑。",
        aEn: "Yes—managed parks have clear boardwalks and fences, but water and ground temperatures are extreme, so stay strictly on paths."
      }
    ],
    dining: [
      { nameEn: "Ciabatta Bakery & Cafe", nameZh: "羅托魯瓦清晨酸種烘焙坊", area: "Rotorua", img: B_IMGS.dining, noteZh: "早晨喝杯咖啡、挑麵包開啟北島行程很順手。", noteEn: "Beloved morning bakery for espresso and fresh loaves." },
      { nameEn: "Eat Streat Rotorua", nameZh: "羅托魯瓦市中心餐飲街區", area: "Rotorua", img: B_IMGS.remote, noteZh: "晚餐選擇集中、氣氛熱鬧，適合多人分食或彈性挑店。", noteEn: "Heated central dining lane with diverse evening options." },
      { nameEn: "Stratosfare Restaurant", nameZh: "天際纜車 Skyline 景觀餐飲", area: "Rotorua", img: B_IMGS.routes, noteZh: "想結合高處湖景與晚餐時可一併規劃。", noteEn: "Hilltop lake-view dining paired with the Skyline Gondola." }
    ],
    stays: [
      { nameEn: "Pullman Rotorua", nameZh: "羅托魯瓦鉑爾曼飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Novotel Rotorua Lakeside", nameZh: "羅托魯瓦湖畔諾富特飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Sudima Hotel Lake Rotorua", nameZh: "羅托魯瓦湖蘇迪瑪飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" }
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
    geoFactZh: "紐西蘭保育部（DOC）營地多位於自然保護區或偏遠湖畔，收費親民但設施精簡；商業假日公園（Holiday Parks，如 TOP 10 或獨立營地）提供供電營位、衛浴、廚房與洗衣設備，適合需要充電、洗熱水澡或補齊物資的晚間停留。",
    geoFactEn: "DOC campsites sit in scenic conservation areas with modest fees and basic facilities; commercial Holiday Parks (such as TOP 10) provide powered sites, hot showers, kitchens, and laundry for recharge nights.",
    sections: [
      {
        headingZh: "別把每晚都壓到最低預算",
        headingEn: "Why Pure Budget Camping Drains Energy",
        bodyZh: "很多開露營車的人一開始想把每一晚都壓在最低預算，結果連續三天沒插電、冰箱與駐車暖氣電力吃緊，還要排隊等冷水或有限的衛浴，反而把體力耗在日常瑣事上。",
        bodyEn: "Trying to minimize every single overnight fee often backfires: after three unpowered nights, fridge batteries and heaters run low, and daily chores eat into travel energy."
      },
      {
        headingZh: "DOC 營地的真正魅力與前提",
        headingEn: "What Makes DOC Sites Special",
        bodyZh: "DOC 營地的魅力在於推開門就是森林、湖岸或星空，但不少營地沒有供電甚至只有旱廁或簡易設施，天黑前抵達、自己帶足飲水與照明非常重要。",
        bodyEn: "DOC camps place you right beside forest trails, lakeshores, and dark skies, though many lack power or flush toilets—arrive before dusk with drinking water and headlamps ready."
      },
      {
        headingZh: "「兩晚自然＋一晚供電」的交替節奏",
        headingEn: "The Two-Wild, One-Powered Rhythm",
        bodyZh: "比較舒服的節奏是「交替搭配」：連續住兩晚自然感強的 DOC 或自給自足營地後，第三晚安排進 Holiday Park 充飽電、洗衣服、煮一頓熱食並整理行李，預算與體感會平衡很多。",
        bodyEn: "A sustainable rhythm is two nights at scenic DOC or self-contained camps followed by one night at a Holiday Park to recharge batteries, do laundry, and cook a proper meal."
      },
      {
        headingZh: "出發前核對營地等級與預約規則",
        headingEn: "Checking DOC Tiers Before Driving Out",
        bodyZh: "偏遠山區與湖畔常沒有手機訊號，出發前先下載離線地圖並確認該營地是否需要提前線上預約，能避免天黑抵達卻找不到合法營位的窘境。",
        bodyEn: "Remote valleys frequently lack cell reception; verify online booking requirements and save offline maps before leaving town."
      }
    ],
    faqs: [
      {
        qZh: "DOC 營地可以臨時現場登記入住嗎？",
        qEn: "Can you walk in without booking at DOC campsites?",
        aZh: "部分熱門或旺季營地需提前線上預約或依現場規定付費，偏遠營地也常沒有手機訊號，出發前最好先查好營地等級與預約方式。",
        aEn: "Popular and peak-season DOC camps require advance online booking, and remote areas often have no signal—check tiers and reserve before leaving town."
      }
    ],
    dining: [
      { nameEn: "Lake Tekapo / Twizel Bakery Stops", nameZh: "麥肯奇盆地沿線烘焙與輕食站", area: "Mackenzie Basin", img: B_IMGS.dining, noteZh: "適合採買露營車早餐與路途咖啡。", noteEn: "Handy morning stops for campervan pastries and road coffee." },
      { nameEn: "The Fat Duck", nameZh: "南島公路城鎮在地餐館", area: "Te Anau / South Island", img: B_IMGS.routes, noteZh: "想在營地煮食之外換換口味的輕鬆選擇。", noteEn: "Relaxed local gastropub when you want a break from camp cooking." },
      { nameEn: "Cromwell Orchard & Fruit Stalls", nameZh: "中奧塔哥農產與果園小站", area: "Cromwell", img: B_IMGS.locals, noteZh: "夏季或產季順路挑水果、當作車上點心很實在。", noteEn: "Seasonal Central Otago orchard stalls for fresh road snacks." }
    ],
    stays: [
      { nameEn: "TOP 10 Holiday Parks & Lakeside Stays", nameZh: "TOP 10 假日公園與湖畔住宿", regionZh: "南島沿線", regionEn: "South Island" },
      { nameEn: "Mackenzie Country Hotel", nameZh: "麥肯奇鄉村飯店", regionZh: "特威澤爾", regionEn: "Twizel" },
      { nameEn: "Sudima Hotel Christchurch Airport", nameZh: "基督城機場蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  21: {
    slug: "campervan-water-power-dump-station",
    cat: "self-drive",
    perspective: "camper",
    perspectiveZh: "露營車操作與維護",
    perspectiveEn: "Campervan Operations",
    date: "2026-05-16",
    titleZh: "加水、充電與排污站（Dump Station）怎麼用？新手第一天別在營地手忙腳亂",
    titleEn: "Water, Power & Dump Stations: First-Day Campervan Essentials Without the Stress",
    summaryZh: "取車當天先熟悉軟管接頭、電瓶面板與黑水灰水排放口，讓整趟紐西蘭露營車生活從容又環保。",
    summaryEn: "Master freshwater hoses, power hookups, and public dump stations on day one for stress-free campervan travel.",
    geoFactZh: "紐西蘭各地城鎮、服務區與假日公園皆設有公共或營地排污站（Dump Station），露營車排放灰水與黑水必須使用指定設施並遵守環保規範，嚴禁隨意傾倒於排水溝、草地或自然水域。",
    geoFactEn: "Towns, rest areas, and Holiday Parks across New Zealand provide designated Dump Stations; grey and black water must only be emptied there—never into storm drains, grass, or waterways.",
    sections: [
      {
        headingZh: "新手卡關的往往不是開車，而是水電操作",
        headingEn: "The Real Learning Curve Is Systems, Not Driving",
        bodyZh: "第一次開露營車最常卡關的不是開車，而是「水箱快滿了怎麼辦？」「排污管要接哪裡？」「電源線怎麼插才安全？」實際操作時，建議第一天在取車點或第一座營地就先跟著說明看過一遍軟管接頭、水泵開關與電瓶監控面板。",
        bodyEn: "Most first-timers handle highway driving fine—the real friction is freshwater hoses, pump switches, and battery monitors. Walk through every connection at pickup or your first camp."
      },
      {
        headingZh: "黑水與灰水排放口辨識與清潔禮儀",
        headingEn: "Grey Water, Black Water & Station Etiquette",
        bodyZh: "排污站通常有清楚標示黑水（馬桶廢水）與灰水（洗手台、淋浴與流理台廢水）的排放口，使用前後記得用專用沖洗水龍頭把管線與地面沖乾淨，保持下一位使用者與環境的整潔。",
        bodyEn: "Dump stations clearly separate black-water cassettes and grey-water hoses; always rinse lines and concrete pads with the non-potable tap afterward."
      },
      {
        headingZh: "切勿混用飲用水管與排污沖洗水龍頭",
        headingEn: "Keep Drinking Water & Rinse Taps Separate",
        bodyZh: "排污站旁的沖洗水龍頭通常標示「Non-Potable（非飲用水）」，切勿拿來補滿車內飲用水箱；補清水請移至專門的 Potable Water 供水點或營地飲用水龍頭。",
        bodyEn: "Never refill your freshwater tank from a dump station rinse tap—move to a clearly marked potable water point instead."
      },
      {
        headingZh: "每兩至三天排污補水的輕鬆週期",
        headingEn: "A Simple Two-to-Three-Day Service Cycle",
        bodyZh: "不要等到廢水箱全滿或警報響起才找排污站，養成每兩到三天經過城鎮或離開假日公園前順手排污、加滿清水與檢查瓦斯的習慣，整趟車宿會輕鬆許多。",
        bodyEn: "Service water and waste every two to three days when passing through towns rather than waiting for tank alarms."
      }
    ],
    faqs: [
      {
        qZh: "公共排污站（Dump Station）通常需要付費嗎？",
        qEn: "Do public dump stations in New Zealand charge a fee?",
        aZh: "多數由地方議會或社區維護的公共 Dump Station 為免費使用，部分營地或私人站點則可能酌收清潔費或僅限住客使用。",
        aEn: "Most council-run public dump stations are free; private sites or holiday parks may charge a small fee or restrict use to guests."
      }
    ],
    dining: [
      { nameEn: "Invercargill Southbound Cafes", nameZh: "南端小鎮公路咖啡館", area: "Invercargill", img: B_IMGS.dining, noteZh: "長途移動途中喝杯熱飲、休息一下的順路點。", noteEn: "Warm coffee break along the deep south highway." },
      { nameEn: "Gore SH1 Highway Eateries", nameZh: "南島 1 號公路中途餐飲據點", area: "Gore", img: B_IMGS.routes, noteZh: "適合跨區移動時補充正餐或外帶。", noteEn: "Practical SH1 stop for hot meals or takeaway." },
      { nameEn: "Dunedin Neighbourhood Cafes", nameZh: "但尼丁街區咖啡館", area: "Dunedin", img: B_IMGS.remote, noteZh: "走完海岸或市區後坐下來喝杯 Flat White 很合適。", noteEn: "Great spots for a Flat White after coastal or city walks." }
    ],
    stays: [
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" },
      { nameEn: "Distinction Dunedin Hotel", nameZh: "但尼丁尊貴飯店", regionZh: "但尼丁", regionEn: "Dunedin" },
      { nameEn: "The Victoria Hotel Dunedin", nameZh: "但尼丁維多利亞飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
    ]
  },
  22: {
    slug: "new-zealand-remote-work-long-stay",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "數位遊牧與遠端旅居",
    perspectiveEn: "Remote Work & Long Stay",
    date: "2026-05-18",
    titleZh: "紐西蘭遠端工作與長住節奏：哪些城市適合待兩週以上，哪些地方只適合純旅行？",
    titleEn: "Remote Work & Long Stays in New Zealand: Cities for Two-Week Bases vs. Pure Travel",
    summaryZh: "把「定點光纖工作」與「山區公路移動」切分清楚，在奧克蘭、威靈頓與基督城穩定上線，週末再走進自然。",
    summaryEn: "Separate fibre-connected city bases in Auckland, Wellington, and Christchurch from pure road-trip days.",
    geoFactZh: "紐西蘭訪客簽證與 NZeTA 相關規範允許在符合條件下為境外雇主或客戶進行遠端工作，但不得替紐西蘭在地雇主工作或從事換宿勞務；若需穩定網路與生活機能，奧克蘭、威靈頓與基督城較適合停留兩週以上，偏遠山區或峽灣路線則較不適合高強度線上工作。",
    geoFactEn: "New Zealand visitor visa and NZeTA rules permit remote work for overseas employers under specific conditions (no local employment or work-for-accommodation). Auckland, Wellington, and Christchurch suit two-week-plus stays, while alpine and fiord routes are best kept work-free.",
    sections: [
      {
        headingZh: "破除雪山湖畔邊開會的浪漫想像",
        headingEn: "Separating Scenic Road Trips from Deep Work",
        bodyZh: "很多人把「去紐西蘭遠端工作」想得很浪漫，好像每天都能在雪山湖畔邊看風景邊開會。實際走過會發現，山區與公路沿線經常沒有穩定網路，加上移動日一多，根本沒時間專心處理工作。",
        bodyEn: "Working from alpine lakeshores sounds idyllic, but mountain highways have frequent dead zones and daily packing leaves no bandwidth for focused calls."
      },
      {
        headingZh: "定點旅居工作與週末短途探索",
        headingEn: "Weekday Fibre Bases, Weekend Escapes",
        bodyZh: "比較實際的做法，是把「純旅行移動」跟「定點旅居工作」分開：挑一個有光纖網路、超市與咖啡館方便的城市住上一段時間，平日把工作時段排好，週末再安排短程步道或海岸小旅行，這樣工作與生活才不會互相干擾。",
        bodyEn: "Base yourself in a city with reliable fibre, supermarkets, and walkable cafes during the workweek, then save weekends for coastal or mountain day trips."
      },
      {
        headingZh: "奧克蘭、威靈頓與基督城怎麼選",
        headingEn: "Choosing Between Auckland, Wellington & Christchurch",
        bodyZh: "奧克蘭航班與海灣選擇最多；威靈頓步行機能與咖啡文化最密集；基督城則擁有平坦市區與快速切入南島山海的地理優勢，可依跨時區會議需求與季節挑選。",
        bodyEn: "Auckland offers the widest flight links, Wellington excels in walkability and coffee culture, and Christchurch pairs flat city living with fast South Island access."
      },
      {
        headingZh: "簽證合規與稅務停留天數提醒",
        headingEn: "Visa Boundaries & Stay Duration",
        bodyZh: "出發前務必確認 NZeTA 或訪客簽證允許的遠端工作邊界，切勿承接紐西蘭在地案件或換宿勞務，長住旅人也應留意稅務居住天數相關規範。",
        bodyEn: "Always verify current Immigration NZ remote-work rules, avoid local work or work-exchange, and track stay days for tax residency thresholds."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遠端工作需要注意哪些簽證與停留提醒？",
        qEn: "What visa and stay rules apply to remote workers in New Zealand?",
        aZh: "須遵守停留期限與不得在當地受僱或換宿等規定，並留意長期停留可能涉及的稅務居住天數認定，最新條件請以紐西蘭移民局與稅務局官方公告為準。",
        aEn: "Respect visa duration limits, do not work for local employers or trade labor for lodging, and check Immigration NZ and IRD rules for long stays."
      }
    ],
    dining: [
      { nameEn: "Mojo Coffee", nameZh: "威靈頓與奧克蘭市區咖啡門市", area: "Wellington / Auckland", img: B_IMGS.remote, noteZh: "市區移動時方便買杯咖啡與輕食的連鎖選擇。", noteEn: "Reliable city roastery for quick espresso and light bites." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心特色咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "很有特色的城市咖啡館，適合平日離峰時段坐坐。", noteEn: "Iconic central Christchurch cafe best visited off-peak." },
      { nameEn: "Coffee Supreme", nameZh: "威靈頓與奧克蘭烘焙咖啡", area: "Wellington / Auckland", img: B_IMGS.locals, noteZh: "紐西蘭代表性咖啡品牌之一，適合感受在地咖啡文化。", noteEn: "Signature New Zealand roaster anchoring local coffee culture." }
    ],
    stays: [
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Naumi Studio Hotel Wellington", nameZh: "威靈頓 Naumi 設計旅宿", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "Crowne Plaza Christchurch", nameZh: "基督城皇冠假日飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  23: {
    slug: "catlins-coast-southern-scenic-route",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地私房角落",
    perspectiveEn: "Off-the-Grid Coast",
    date: "2026-05-20",
    titleZh: "卡特林斯海岸（The Catlins）與南端公路：把時間留給海獅、原生林與少人走的彎道",
    titleEn: "The Catlins & Southern Scenic Route: Sea Lions, Rainforests & Quiet Bends",
    summaryZh: "離開主幹道走進南島東南角，精選兩三個海灣與瀑布慢行，與野生動物保持安全距離。",
    summaryEn: "Slow down along the quiet southeastern coast for temperate rainforests, waterfalls, and respectful wildlife viewing.",
    geoFactZh: "位於紐西蘭南島東南角的卡特林斯海岸（The Catlins）以原生溫帶雨林、海岸懸崖、瀑布與野生動物棲地著稱，景點分布較分散且部分路段彎道多、服務設施少，適合安排至少半天至一天慢行並預留充足油量與糧食。",
    geoFactEn: "The Catlins on the South Island's southeastern tip features temperate rainforest, sea cliffs, waterfalls, and wildlife habitats across winding, low-service roads—allow half to a full day with full fuel and supplies.",
    sections: [
      {
        headingZh: "安靜與不趕，是卡特林斯最迷人的節奏",
        headingEn: "Unrushed Silence Along the Southern Coast",
        bodyZh: "走進卡特林斯那一帶，最大的感受是「安靜」與「不趕」。這裡沒有密集的商業商店街，更多的是穿過樹林後突然打開的海灣、海浪拍打岩石的聲音，以及偶爾在海灘或岸邊休息的海獅與海鳥。",
        bodyEn: "The Catlins trades commercial strips for quiet rainforest trails opening onto windswept bays, crashing surf, and resting sea lions."
      },
      {
        headingZh: "精選兩三個海灣與瀑布慢慢走",
        headingEn: "Pick Two or Three Stops Instead of Rushing",
        bodyZh: "因為每個點之間需要開一段小路或走 15 到 40 分鐘步道，建議不要硬塞太多點，挑兩三個最有興趣的海灣、燈塔或瀑布慢慢走就好；觀察野生動物時務必保持安全距離、不打擾牠們休息，也把所有垃圾帶走。",
        bodyEn: "With short detours and 15–40 minute forest walks between stops, pick two or three bays, lighthouses, or waterfalls rather than racing the clock."
      },
      {
        headingZh: "進區前先補油與備齊乾糧",
        headingEn: "Fuel & Provisions Before Turning In",
        bodyZh: "卡特林斯沿線加油站與餐飲據點間隔較長、營業時間也較短，建議在 Balclutha、Owaka 或 Invercargill 先加滿油並備好飲水與點心。",
        bodyEn: "Service stations and cafes are sparse with short hours—top up fuel and pack snacks in Balclutha, Owaka, or Invercargill."
      },
      {
        headingZh: "野生動物安全距離守則",
        headingEn: "Respecting Sea Lions & Penguins",
        bodyZh: "在沙灘或草叢遇見海獅與企鵝時，務必維持官方建議的安全距離，絕不擋住牠們回到海裡的路徑，也不使用閃光燈拍照。",
        bodyEn: "Keep official DOC viewing distances from sea lions and penguins, never block their path to the sea, and avoid flash photography."
      }
    ],
    faqs: [
      {
        qZh: "在卡特林斯海岸看到海獅或企鵝可以靠近拍照嗎？",
        qEn: "Can you approach sea lions or penguins for photos in The Catlins?",
        aZh: "不可以，野生動物具警戒心與防禦本能，應保持官方建議的安全距離，切勿靠近、觸碰、餵食或阻擋牠們往返海洋的路徑。",
        aEn: "No—keep official safe viewing distances, never touch or feed wildlife, and never block their path between shore and sea."
      }
    ],
    dining: [
      { nameEn: "Whistling Frog Cafe", nameZh: "卡特林斯門戶小鎮咖啡館", area: "Owaka / Catlins", img: B_IMGS.dining, noteZh: "進入或離開卡特林斯時喝杯咖啡、吃點簡餐很順路。", noteEn: "Welcoming gateway cafe for coffee and warm meals." },
      { nameEn: "Curio Bay Coastal Eats", nameZh: "南端海岸輕食據點", area: "Curio Bay", img: B_IMGS.locals, noteZh: "看海與散步前後補充能量的輕鬆選擇。", noteEn: "Casual coastal stop before or after bay walks." },
      { nameEn: "Balclutha Highway Stops", nameZh: "奧塔哥南部公路中途餐飲", area: "Balclutha", img: B_IMGS.routes, noteZh: "長途開往南端前或回程時的補給站。", noteEn: "Practical refuel and lunch town at the Catlins entrance." }
    ],
    stays: [
      { nameEn: "Catlins Coastal Lodges", nameZh: "卡特林斯與南端海岸旅宿", regionZh: "卡特林斯", regionEn: "The Catlins" },
      { nameEn: "Invercargill Central Stays", nameZh: "因弗卡吉爾市區旅宿", regionZh: "因弗卡吉爾", regionEn: "Invercargill" },
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
    ]
  },
  24: {
    slug: "golden-bay-weekend-markets-local-etiquette",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地私房角落與自然禮儀",
    perspectiveEn: "Local Markets & Nature Etiquette",
    date: "2026-05-22",
    titleZh: "黃金灣（Golden Bay）、半島海岸與週末市集：走進紐西蘭人日常的慢節奏",
    titleEn: "Golden Bay, Coastal Peninsulas & Weekend Markets: Stepping into Local Rhythm",
    summaryZh: "週六清晨走進農夫市集買蘋果、蜂蜜與現煮咖啡，並在黃金灣與半島海岸以自律守護純淨水源與社區靜謐。",
    summaryEn: "Browse Saturday farmers' markets for local produce and coffee, then explore Golden Bay with quiet cultural and environmental respect.",
    geoFactZh: "紐西蘭各地週末常見農夫市集與社區聚會，當地人常在早晨採買當季蔬果、烘焙點心與咖啡，並前往海灣、半島或步道散步；造訪自然水源、聖地或社區空間時，遵守在地禮儀與環境保護規範是旅途重要的一環。",
    geoFactEn: "Weekend farmers' markets anchor local life across New Zealand, pairing seasonal produce and coffee with coastal walks; respecting sacred waters, trails, and quiet towns is essential to traveling well.",
    sections: [
      {
        headingZh: "週六清晨的小鎮市集日常",
        headingEn: "Saturday Mornings at Local Markets",
        bodyZh: "想看紐西蘭最真實的一面，有時不在名氣最大的觀景台，而在週六早上的小鎮市集裡。有人帶著狗散步、有人坐在木椅上聊著這週的天氣與球賽，攤位上的蘋果、蜂蜜、麵包與咖啡都帶著很生活化的溫度。",
        bodyEn: "Some of the truest glimpses of New Zealand happen at Saturday markets—dogs at heel, neighbors chatting over coffee, and stalls piled with local apples, honey, and sourdough."
      },
      {
        headingZh: "沒有過多人工設施的黃金灣與半島",
        headingEn: "Self-Guided Respect in Golden Bay",
        bodyZh: "往黃金灣（Golden Bay）或各處半島、海灣走去時，會發現很多地方沒有過多人工設施，靠的是旅人自己的自律：不隨意碰觸或跨越具文化意義的場域與水源、不把垃圾留在海邊、在安靜小鎮與住宅區放低音量，讓這份純粹能一直被留下來。",
        bodyEn: "Places like Golden Bay remain unspoiled precisely because visitors exercise quiet restraint: never touch sacred springs, pack out every scrap of waste, and keep residential towns peaceful."
      },
      {
        headingZh: "翻越塔卡卡山（Tākaka Hill）的慢行提醒",
        headingEn: "Taking Your Time Over Tākaka Hill",
        bodyZh: "進出黃金灣必經多彎道的塔卡卡山公路，建議預留寬裕時間並避開夜間行車，抵達小鎮後就能徹底放慢步調。",
        bodyEn: "Drive the winding Tākaka Hill road in daylight without rushing so you arrive in Golden Bay already unhurried."
      },
      {
        headingZh: "把市集採買變成海邊野餐",
        headingEn: "Turning Market Finds into a Coastal Picnic",
        bodyZh: "在市集買好酸種麵包、起司與當季水果，直接帶到港邊或海灣長椅享用，往往比趕場排隊名店更貼近紐西蘭的生活感。",
        bodyEn: "Bring market bread, cheese, and fruit straight to a harbor bench for a meal that feels effortlessly local."
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭的週末市集通常什麼時候逛最好？",
        qEn: "When is the best time to visit New Zealand weekend markets?",
        aZh: "多數農夫市集或小鎮市集集中在週六或週日上午營業，建議中午前前往，熱門烘焙品、在地蔬果與現煮咖啡選擇最齊全。",
        aEn: "Most run Saturday or Sunday mornings—arrive before midday for the fullest selection of baked goods, seasonal fruit, and fresh coffee."
      }
    ],
    dining: [
      { nameEn: "Tākaka Village Cafes", nameZh: "黃金灣小鎮烘焙與咖啡館", area: "Golden Bay", img: B_IMGS.locals, noteZh: "感受小鎮慢步調與在地烘焙的順路站點。", noteEn: "Laid-back village cafes serving local roasts and bakes." },
      { nameEn: "Nelson Market & Waterfront Dining", nameZh: "尼爾森市集與港邊餐飲", area: "Nelson Tasman", img: B_IMGS.dining, noteZh: "逛完市集或海邊散步後用餐很合適。", noteEn: "Sunny waterfront tables ideal after Saturday market browsing." },
      { nameEn: "Lyttelton Harbour Cafes", nameZh: "利特爾頓港邊咖啡館", area: "Lyttelton / Christchurch", img: B_IMGS.remote, noteZh: "搭配港灣散步與週末市集節奏的輕鬆據點。", noteEn: "Harbor-side coffee stops paired with the weekend market." }
    ],
    stays: [
      { nameEn: "Golden Bay & Tasman Retreats", nameZh: "黃金灣與塔斯曼區旅宿", regionZh: "黃金灣", regionEn: "Golden Bay" },
      { nameEn: "The Sails Nelson", nameZh: "尼爾森之帆旅宿", regionZh: "尼爾森", regionEn: "Nelson" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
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
    geoFactZh: "紐西蘭標準時間（NZST，UTC+12）與夏令時間（NZDT，UTC+13）與亞洲及歐美時區存在明顯時差，遠端旅居者安排線上會議或視訊協作時，建議將高專注度或跨時區時段固定在住宿或共同工作空間，並將戶外步道與公路移動留在離峰時段。",
    geoFactEn: "New Zealand operates on NZST (UTC+12) and NZDT (UTC+13), creating wide offsets with Asia, Europe, and North America; schedule live calls from fixed fibre bases and keep trails and drives for off-peak hours.",
    sections: [
      {
        headingZh: "避免把重要會議排在移動日或偏遠湖畔",
        headingEn: "Never Stack Live Calls on Transit Days",
        bodyZh: "許多人在紐西蘭邊工作邊旅行，最容易遇到兩種狀況：一是白天忙著趕路或走長步道，晚上才發現網路不穩或精神耗盡；二是把重要會議排在偏遠湖畔或移動途中，結果訊號一掉整天節奏都亂了。",
        bodyEn: "Two habits derail working trips fast: exhausting yourself on long drives before evening calls, or booking meetings from remote lakeshores where signal drops mid-sentence."
      },
      {
        headingZh: "把「工作時段」與「移動日」清楚錯開",
        headingEn: "Separate Work Blocks from Road Days",
        bodyZh: "比較穩健的作息，是把「工作時段」與「移動日」錯開：住進市區或生活機能完整的城鎮時，把線上會議與深度產出集中在固定時段，午後或非工時再去走海灣步道、喝咖啡或採買食材，這樣旅居的品質會穩定許多。",
        bodyEn: "Stay in well-serviced towns on workdays, cluster meetings and deep work into fixed blocks, and use afternoons or non-work hours for harbor walks, coffee, and groceries."
      },
      {
        headingZh: "夏令時間（NZDT）與跨洲協作提醒",
        headingEn: "Watching NZDT Daylight Saving Shifts",
        bodyZh: "紐西蘭與北半球的夏令時間切換月份相反，春季與秋季跨時區時差可能一次變動兩小時，建議在行事曆同時顯示紐西蘭當地與團隊主時區。",
        bodyEn: "Because Southern Hemisphere daylight saving shifts opposite the north, time differences can swing by two hours—keep dual time zones visible on your calendar."
      },
      {
        headingZh: "固定寬頻為主、行動網路與 eSIM 為備援",
        headingEn: "Fibre Primary, Mobile eSIM as Backup",
        bodyZh: "重要視訊協作一律以住宿光纖寬頻或共同工作空間為主連線，外出移動與臨時回覆訊息則仰賴行動網路或 eSIM，並提前把必要簡報與離線地圖存妥。",
        bodyEn: "Rely on fixed fibre for video calls, use mobile eSIM for transit and quick replies, and keep key decks and maps cached offline."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遠端工作遇到山區或偏遠公路沒有網路怎麼辦？",
        qEn: "How should remote workers handle dead zones on mountain roads?",
        aZh: "出發前應先下載離線地圖與必要文件，並以定點寬頻作為主要工作連線，行動網路或 eSIM 則作為外出與臨時備援。",
        aEn: "Download offline maps and files in advance, treat fixed city fibre as your primary work connection, and use eSIM as mobile backup."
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
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地私房角落",
    perspectiveEn: "North Island Coast",
    date: "2026-05-26",
    titleZh: "科羅曼德半島（Coromandel）週末海岸線：白沙灣、原生林步道與慢速移動",
    titleEn: "Coromandel Peninsula Coastal Weekend: White-Sand Bays, Rainforest & Slow Roads",
    summaryZh: "放慢車速沿著北島東岸蜿蜒公路前行，挑一兩個海灣與森林步道留足時間看潮汐與光影。",
    summaryEn: "Ease down the winding Coromandel coast, picking one or two bays and forest tracks instead of rushing the whole loop.",
    geoFactZh: "位於紐西蘭北島東岸的科羅曼德半島（Coromandel）以原生溫帶雨林、海灣沙灘與蜿蜒海岸公路聞名，部分半島路段狹窄且彎道密集，建議放慢車速並預留充足停留時間，避開尖峰時段趕路。",
    geoFactEn: "The Coromandel Peninsula on the North Island's east coast pairs native rainforest with white-sand coves along narrow, winding coastal roads—drive unhurriedly and avoid peak weekend rush.",
    sections: [
      {
        headingZh: "隨著海岸線起伏，而不是急著打卡",
        headingEn: "Following the Coast Without Rushing",
        bodyZh: "科羅曼德半島給人的感覺不是急著打卡幾個點，而是隨著海岸線起伏，一下看到碧藍海灣、一下鑽進高大樹林。遇到週末或連假時，半島進出道路車流較多，若把行程排得太緊，很容易把時間花在排隊與會車上。",
        bodyEn: "Coromandel is about the rhythm of turquoise bays giving way to lush forest canopies. On weekends and holidays, tight schedules quickly turn into traffic queues."
      },
      {
        headingZh: "挑一兩個海灣與森林步道慢慢走",
        headingEn: "Two Stops Are Better Than Five",
        bodyZh: "挑一兩個海灣或森林步道慢慢走，中午在海邊小鎮吃份簡餐、下午看潮汐與光影變化，會比一天跑遍整個半島更有餘裕。",
        bodyEn: "Choose one or two beaches or bush tracks, linger over lunch in a coastal town, and watch the afternoon tide shift instead of racing around the peninsula."
      },
      {
        headingZh: "狹窄彎道與潮汐時間表",
        headingEn: "Winding Roads & Tide Windows",
        bodyZh: "半島東西岸串聯多為山海彎道，出發前留意當地路況公告與海灘潮汐時刻，能讓行程安全又從容。",
        bodyEn: "Check local road notices and tide tables before heading out so winding drives and coastal walks stay relaxed."
      },
      {
        headingZh: "安排兩至三天的海岸過夜節奏",
        headingEn: "Giving the Peninsula Two to Three Days",
        bodyZh: "若從奧克蘭出發，安排 2 至 3 天住進半島東岸或樹林間的旅宿，就能把清晨無人的海灣與黃昏餘暉完整收進旅程。",
        bodyEn: "Allowing two to three days from Auckland lets you catch quiet morning beaches and unhurried evenings."
      }
    ],
    faqs: [
      {
        qZh: "科羅曼德半島適合安排幾天停留？",
        qEn: "How many days should you spend on the Coromandel Peninsula?",
        aZh: "若從奧克蘭出發，安排 2 至 3 天能較從容地兼顧海岸公路、森林步道與小鎮節奏，避免當日匆忙來回。",
        aEn: "Two to three days from Auckland gives enough room for coastal drives, forest walks, and town stops without rushing a day trip."
      }
    ],
    dining: [
      { nameEn: "Whitianga Waterfront Cafes", nameZh: "科羅曼德東岸港邊餐飲與咖啡館", area: "Whitianga", img: B_IMGS.dining, noteZh: "海灣散步前後補充能量的順路點。", noteEn: "Harbor-side stops for coffee and lunch between bays." },
      { nameEn: "Coromandel Town Bakeries", nameZh: "科羅曼德小鎮烘焙與輕食小館", area: "Coromandel Town", img: B_IMGS.locals, noteZh: "適合慢步調喝杯熱飲與休息。", noteEn: "Relaxed village bakeries for warm drinks and pastries." },
      { nameEn: "Thames Gateway Eateries", nameZh: "半島入口公路沿線餐飲據點", area: "Thames", img: B_IMGS.routes, noteZh: "進出半島前後補給與用餐的方便選擇。", noteEn: "Handy stop for supplies and meals entering or leaving the peninsula." }
    ],
    stays: [
      { nameEn: "Grand Mercure Puka Park Resort", nameZh: "科羅曼德普卡公園美爵度假村", regionZh: "科羅曼德", regionEn: "Coromandel" },
      { nameEn: "Pullman Auckland Hotel & Apartments", nameZh: "奧克蘭鉑爾曼飯店與公寓", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Novotel Rotorua Lakeside", nameZh: "羅托魯瓦湖畔諾富特飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" }
    ]
  },
  27: {
    slug: "offshore-sanctuary-islands-biosecurity",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "在地私房角落",
    perspectiveEn: "Island Sanctuaries",
    date: "2026-05-28",
    titleZh: "離島生態保護區與海島慢活：原生鳥類、星空與低光害海岸",
    titleEn: "Offshore Island Sanctuaries: Native Birds, Dark Skies & Biosecurity Etiquette",
    summaryZh: "登島前先清潔鞋底與裝備，把注意力留給純粹的海浪、鳥鳴與低光害海岸。",
    summaryEn: "Clean boots and packs before boarding ferries to pest-free sanctuaries where native birdsong replaces traffic.",
    geoFactZh: "紐西蘭部分離島與生態保護區為保護原生鳥類與脆弱棲地，設有登島規範、生物安全檢疫與人數或船班限制，出發前需確認船班時刻、攜帶裝備清潔度與島上補給現況。",
    geoFactEn: "Many New Zealand offshore island sanctuaries enforce strict biosecurity checks, visitor caps, and ferry schedules to protect native birds—confirm sailings, clean gear, and island supplies beforehand.",
    sections: [
      {
        headingZh: "當車流聲退去，只剩風聲、海浪與鳥鳴",
        headingEn: "Where Traffic Fades to Wind and Birdsong",
        bodyZh: "走到海島或生態保護區時，最明顯的差異是聲音變純粹了：風聲、海浪聲與鳥叫聲取代了車流聲。正因為環境敏感，旅人的每一個動作都更需要克制，包括鞋底與背包是否乾淨、是否留在指定步道上，以及不在夜間干擾野生動物。",
        bodyEn: "Step onto a pest-free island and the soundscape shifts immediately to surf, wind, and native birds—requiring quiet restraint, clean gear, and staying strictly on marked tracks."
      },
      {
        headingZh: "登島前的裝備清潔與補給準備",
        headingEn: "Biosecurity Checks & Self-Sufficient Packing",
        bodyZh: "島上商店與餐飲選擇通常比本島精簡，出發前把飲水、防風衣物與船班時間確認清楚，才能把注意力真正放在自然觀察與安靜的步調上。",
        bodyEn: "Island shops are limited or absent; pack water, windproof layers, and confirmed return ferry times so you can focus fully on the landscape."
      },
      {
        headingZh: "夜間低光害海岸與星空觀察",
        headingEn: "Low-Light Coasts & Nocturnal Wildlife",
        bodyZh: "部分保護區與離島擁有極低光害的夜空，夜間外出散步請使用微弱紅光或避免直射樹叢與岸邊，尊重夜行性原生鳥類的作息。",
        bodyEn: "On dark-sky islands, shield torches or use low red light at night so nocturnal birds remain undisturbed."
      },
      {
        headingZh: "把船班銜接留足緩衝",
        headingEn: "Buffering Ferry Connections",
        bodyZh: "海象變化可能影響離島船班時刻，建議前後行程不要排得過緊，讓海島日真正慢下來。",
        bodyEn: "Coastal weather can shift ferry schedules; avoid tight same-day connections around island crossings."
      }
    ],
    faqs: [
      {
        qZh: "前往紐西蘭離島或生態保護區需要注意哪些生物安全規定？",
        qEn: "What biosecurity rules apply when visiting offshore island sanctuaries?",
        aZh: "登島前通常需清潔鞋底、衣物與裝備，避免將種子、泥土或外來物種帶入保護區，並遵守當日船班與導覽指示。",
        aEn: "Scrub soil and seeds from boots, clothes, and bags before boarding, seal food tightly, and follow all ferry and ranger instructions."
      }
    ],
    dining: [
      { nameEn: "Auckland Viaduct Waterfront Cafes", nameZh: "奧克蘭碼頭周邊咖啡館", area: "Auckland Viaduct", img: B_IMGS.remote, noteZh: "登船前喝杯咖啡、準備隨身輕食很順手。", noteEn: "Easy pre-ferry espresso and takeaway provisions." },
      { nameEn: "Kāpiti Coast Seaside Eateries", nameZh: "卡皮蒂海岸小鎮餐館", area: "Kāpiti Coast", img: B_IMGS.locals, noteZh: "適合看海與放慢腳步的餐飲據點。", noteEn: "Relaxed coastal tables overlooking the Tasman Sea." },
      { nameEn: "Wellington Waterfront Dining", nameZh: "威靈頓海濱港邊餐飲", area: "Wellington", img: B_IMGS.dining, noteZh: "傍晚吹海風、吃頓輕鬆晚餐的選擇。", noteEn: "Breezy harbor-front dinners after an island day." }
    ],
    stays: [
      { nameEn: "Naumi Studio Hotel Wellington", nameZh: "威靈頓 Naumi 設計旅宿", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" }
    ]
  },
  28: {
    slug: "nz-supermarkets-paknsave-woolworths-newworld",
    cat: "self-drive",
    perspective: "field",
    perspectiveZh: "公路餐桌與在地風味",
    perspectiveEn: "Roadside Table & Supermarkets",
    date: "2026-05-30",
    titleZh: "紐西蘭超市採買與公路餐桌筆記：Pak'nSAVE、Woolworths 與 New World 怎麼挑？",
    titleEn: "New Zealand Supermarket Notes: Choosing Between Pak'nSAVE, Woolworths & New World",
    summaryZh: "在大鎮超市一次補齊麵包、乳製品與生鮮食材，讓公寓或露營車公路餐桌兼顧預算與彈性。",
    summaryEn: "Stock up smartly at major-town supermarkets to balance travel budgets and beat early rural restaurant closings.",
    geoFactZh: "紐西蘭常見連鎖超市包含 Pak'nSAVE、Woolworths 與 New World，三者在價格定位、門市規模與商品品項上各有差異；自駕或入住附廚房旅宿時，善用超市採買生鮮、麵包、乳製品與公路點心，能有效平衡餐飲預算並掌握用餐時間。",
    geoFactEn: "New Zealand's three main chains—Pak'nSAVE, Woolworths, and New World—vary in scale and pricing; stocking fresh bread, dairy, and produce in larger towns balances budgets and beats early rural kitchen closings.",
    sections: [
      {
        headingZh: "走進超市，是認識紐西蘭日常最快的方式",
        headingEn: "Supermarkets as a Window into Local Life",
        bodyZh: "在紐西蘭自駕或住公寓式旅宿，走進超市其實是認識在地日常最快的方式。從清晨的烤麵包架、在地起司與優格，到傍晚適合煎牛排、煮義大利麵或拌沙拉的食材，自己動手做一頓公路餐桌，既彈性又能避開偏遠小鎮餐廳提早打烊的窘境。",
        bodyEn: "From warm morning bakery racks and local cheeses to quick steaks and salads, cooking a few meals yourself adds flexibility when small-town restaurants close early."
      },
      {
        headingZh: "三大連鎖超市的實務差異",
        headingEn: "Pak'nSAVE vs. Woolworths vs. New World",
        bodyZh: "實務上，Pak'nSAVE 偏向倉儲式實惠採買、品項齊全；Woolworths 與 New World 在市區與城鎮分布廣，生鮮與熟食選擇也很便利。偏遠山區或小鎮的超市營業時間較短且品項較少，遇到大鎮時先補齊主食與飲水會安心很多。",
        bodyEn: "Pak'nSAVE suits bulk value shopping in major hubs, while Woolworths and New World offer wide town coverage and strong fresh/deli counters. Always restock before entering remote alpine valleys."
      },
      {
        headingZh: "公路保冷袋與簡單常備品",
        headingEn: "Keeping a Cooler Bag in the Boot",
        bodyZh: "自駕出發第一天在超市順手買一個折疊保冷袋，車上常備飲水、水果、起司與蘇打餅，長途拉車或遇到突發封路時特別實用。",
        bodyEn: "Grab a simple insulated bag on day one for chilled dairy, fruit, and road snacks between towns."
      },
      {
        headingZh: "留意小鎮與國定假日營業時間",
        headingEn: "Checking Small-Town & Holiday Hours",
        bodyZh: "大城市超市通常營業至晚間 9 至 10 點，但偏遠小鎮雜貨店（如 Four Square）可能傍晚就收攤，行前先確認當日營業時間最保險。",
        bodyEn: "Major-town branches stay open late, whereas rural grocers close earlier and adjust hours on public holidays."
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭超市通常幾點關門？",
        qEn: "What time do supermarkets close in New Zealand?",
        aZh: "多數城市或大鎮超市會營業至晚間，但部分小鎮或偏遠地區可能較早打烊，假日或特殊節日營業時間也可能調整，建議先查好當日營業時間再安排採買。",
        aEn: "City and major-town supermarkets typically stay open into the evening, while rural stores close earlier and adjust on public holidays."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔烘焙與咖啡", area: "Wānaka", img: B_IMGS.dining, noteZh: "早起買麵包與咖啡當露營車或湖畔早餐很方便。", noteEn: "Early-morning stop for fresh loaves and lakefront coffee." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙人氣鹹派補給站", area: "Te Anau", img: B_IMGS.routes, noteZh: "公路移動途中很受歡迎的鹹派補給站。", noteEn: "Beloved highway stop for hot savoury pies before Milford." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡與點心站", area: "Cromwell", img: B_IMGS.locals, noteZh: "南島公路串聯時喝咖啡與吃點心的順路點。", noteEn: "Easy Central Otago stop for espresso and snacks." }
    ],
    stays: [
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Distinction Luxmore Hotel Lake Te Anau", nameZh: "蒂阿瑙盧克斯莫爾尊貴飯店", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Mackenzie Country Hotel", nameZh: "麥肯奇鄉村飯店", regionZh: "特威澤爾", regionEn: "Twizel" }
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
    titleEn: "Marlborough & Central Otago Wineries: Terroir, Bookings & Safe Driving Choices",
    summaryZh: "在葡萄園山谷間從容品酒的關鍵不是趕場，而是提前預約並把「不開車移動」先安排妥當。",
    summaryEn: "Enjoy Sauvignon Blanc in Marlborough and Pinot Noir in Central Otago by booking tastings ahead and arranging sober transport.",
    geoFactZh: "紐西蘭馬爾堡（Marlborough）與中奧塔哥（Central Otago）為代表性葡萄酒產區，前者以白蘇維濃等清新風味著稱，後者則以黑皮諾與高山山谷景觀見長；前往酒莊品酒時，多數酒莊建議提前預約，並務必妥善安排不開車同行者、接駁或住宿，嚴格遵守酒後不駕車規範。",
    geoFactEn: "Marlborough (famous for Sauvignon Blanc) and Central Otago (renowned for Pinot Noir and alpine valleys) anchor New Zealand wine travel; book cellar-door tastings ahead and arrange designated drivers or shuttles.",
    sections: [
      {
        headingZh: "走進酒莊的第一優先：先確定誰來開車",
        headingEn: "First Rule of Wine Country: Sort Transport First",
        bodyZh: "走進酒莊產區時，葡萄園排成整齊線條、遠方襯著山坡與藍天，光是坐在酒莊庭院或餐廳看風景就很放鬆。不過只要涉及品酒，第一優先一定是「誰來開車」：紐西蘭對酒駕零容忍，千萬不要抱著「只喝一小杯沒關係」的心態上路。",
        bodyEn: "Sunlit vineyard rows and mountain backdrops invite lingering, but transport comes first—New Zealand enforces strict drink-driving limits, so never drive after tasting."
      },
      {
        headingZh: "把酒莊午餐排在當晚住宿點附近",
        headingEn: "Pair Cellar Doors with Nearby Overnight Stays",
        bodyZh: "比較舒服的安排，是把酒莊午餐或品酒排在當晚住宿點附近，或者參加當地接駁／小團，讓整趟行程既能好好認識產區風味，又能安全回到住處休息。",
        bodyEn: "Schedule winery lunches near your overnight base—or book a local shuttle or small-group tour—so everyone relaxes safely."
      },
      {
        headingZh: "馬爾堡與中奧塔哥的風味與地景對比",
        headingEn: "Marlborough vs. Central Otago Character",
        bodyZh: "馬爾堡地勢開闊平坦，很適合在布倫海姆周邊悠閒串聯一兩家酒莊；中奧塔哥則坐落於吉布斯頓山谷與克倫威爾之間，高山峽谷與石砌酒窖讓餐酒體驗更有戲劇張力。",
        bodyEn: "Marlborough's flat sunlit plains around Blenheim make easy half-day pairings, while Central Otago's Gibbston and Cromwell valleys frame Pinot Noir with dramatic alpine schist."
      },
      {
        headingZh: "旺季與週末務必提前預約品酒席次",
        headingEn: "Book Cellar Doors & Winery Lunches Early",
        bodyZh: "許多知名酒莊的品酒區與餐廳座位有限，提前線上訂位不僅省去現場候位，也能讓當天的移動節奏更從容。",
        bodyEn: "Popular cellar doors and winery restaurants fill up quickly in summer and weekends—reserve online before driving in."
      }
    ],
    faqs: [
      {
        qZh: "去紐西蘭酒莊品酒需要提前預約嗎？",
        qEn: "Do you need to book ahead for winery tastings in New Zealand?",
        aZh: "許多熱門酒莊的品酒席次與酒莊餐廳座位有限，尤其在旺季、週末或團體時段，建議提前線上預約以免向隅。",
        aEn: "Yes—seating at popular cellar doors and winery restaurants is limited, especially in peak season and on weekends, so advance online booking is recommended."
      }
    ],
    dining: [
      { nameEn: "Amisfield Bistro", nameZh: "中奧塔哥產區山谷餐酒館", area: "Queenstown / Central Otago", img: B_IMGS.dining, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Stone-walled alpine bistro pairing Central Otago produce and wine." },
      { nameEn: "Cloudy Bay Cellar Door", nameZh: "馬爾堡經典產區酒莊據點", area: "Blenheim / Marlborough", img: B_IMGS.locals, noteZh: "感受經典產區氛圍與葡萄園景觀的順路站點。", noteEn: "Iconic Marlborough vineyard setting for relaxed tastings." },
      { nameEn: "Arrowtown Village Cafes & Eateries", nameZh: "箭鎮鎮中心咖啡與餐館", area: "Arrowtown", img: B_IMGS.routes, noteZh: "逛完歷史街道後坐下來喝杯咖啡或吃頓晚餐很合適。", noteEn: "Charming historic-street dining after a Gibbston afternoon." }
    ],
    stays: [
      { nameEn: "Chateau Marlborough", nameZh: "馬爾堡城堡飯店", regionZh: "布倫海姆", regionEn: "Blenheim" },
      { nameEn: "Millbrook Resort", nameZh: "米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" },
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
    ]
  }
};

// 第 31 至第 35 篇：高山步道與 DOC 山屋、卡特林斯歐美慢旅、黃金灣與週末市集、三大酒莊產區、紐西蘭咖啡文化
const FEATURED_31_35_MAP = {
  30: {
    slug: "alpine-tramping-doc-huts-weather",
    cat: "sports",
    perspective: "outdoor",
    perspectiveZh: "歐美戶外與登山健行視角",
    perspectiveEn: "Alpine Tramping & DOC Huts",
    date: "2026-06-03",
    titleZh: "紐西蘭高山步道與 DOC 山屋實戰：天氣窗口、輕量化裝備與山屋禮儀",
    titleEn: "New Zealand Alpine Tracks & DOC Huts: Weather Windows, Gear & Hut Etiquette",
    summaryZh: "別把阿爾卑斯或落磯山脈的配速直接套進紐西蘭，看懂天氣窗口、撤退點與 DOC 山屋共用禮儀才是關鍵。",
    summaryEn: "New Zealand trails run steeper and rougher than European tracks—read weather windows, turnaround points, and DOC hut etiquette.",
    geoFactZh: "在紐西蘭從事高山步道或保育部（DOC）山屋健行時，山區天氣與溪流溪水漲退變化迅速，出發前須依步道分級、當日氣象預報與體能評估調整路線，並遵守山屋共用空間、飲水與垃圾自行帶離等基本規範。",
    geoFactEn: "New Zealand alpine weather and river levels shift rapidly; match routes to official DOC track grades and daily forecasts, and follow shared-hut etiquette including packing out all waste.",
    sections: [
      {
        headingZh: "為什麼紐西蘭的 10 公里常比預期多花兩小時",
        headingEn: "Why New Zealand Kilometres Take Longer",
        bodyZh: "很多從歐美飛來的健行客，習慣用「我在阿爾卑斯山或落磯山脈一天能走 20 公里」的經驗直接套用在紐西蘭步道上。實際走過會發現，紐西蘭許多步道的路面不是平整碎石路，而是樹根交錯、濕滑岩板、陡上陡下或需跨過小溪流，加上南島與北島山區雲霧來得快，看起來只有十幾公里的路，走起來卻可能花掉比預期多出一兩小時。",
        bodyEn: "Hikers used to graded Alpine or Rocky Mountain paths are often surprised by tangled tree roots, slick rock slabs, steep climbs, and unbridged creeks—adding one to two hours to familiar distances."
      },
      {
        headingZh: "看懂天氣窗口與撤退點，而不是硬撐登頂",
        headingEn: "Reading Weather Windows & Turnaround Points",
        bodyZh: "在高山路線上，最關鍵的判斷不是硬撐登頂，而是「看懂天氣窗口與撤退點」。如果雲層壓得很低、風勢變強或預報午後有大雨，提早折返或改成山谷內較平緩的路線，往往比硬走到觀景點更安全、也更能留下好記憶。",
        bodyEn: "Smart tramping is about reading weather windows rather than forcing a summit. When cloud decks drop or afternoon rain builds, turning back early or switching to a valley track is the safer call."
      },
      {
        headingZh: "DOC 山屋與營地的夜間共用禮儀",
        headingEn: "Shared Space & DOC Hut Etiquette",
        bodyZh: "住進 DOC 山屋或營地時，很多細節決定了整晚的休息品質。晚到或早起盡量把頭燈往下照、動作放輕；煮飯與烘乾衣物時別把公共灶台與暖爐前空間全占滿，垃圾務必依規定帶下山，讓下一組旅人也能在乾淨安靜的環境裡歇腳。",
        bodyEn: "Angle headlamps downward after dark, pack quietly for early starts, share stove benches and drying space fairly, and carry every scrap of rubbish back out."
      },
      {
        headingZh: "旺季山屋預約與行前 DOC 公告核對",
        headingEn: "Booking Huts & Checking DOC Alerts",
        bodyZh: "熱門步道與山屋在夏季常提早額滿，出發前務必先透過 DOC 官方頁面確認預約狀態、橋梁或溪流警示與最新氣象預報。",
        bodyEn: "Popular Great Walks and alpine huts book out early in summer—always verify bookings, bridge alerts, and mountain forecasts with DOC before heading out."
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭的高山步道與山屋需要先申請或預約嗎？",
        qEn: "Do New Zealand alpine tracks and DOC huts require advance booking?",
        aZh: "部分熱門步道與山屋在旺季需提前預約並繳交費用，其他路線則依現場管理與天氣公告為準，出發前務必先查閱紐西蘭保育部（DOC）最新步道與警示資訊。",
        aEn: "Popular tracks and huts require advance online booking and fees in peak season; always check current DOC track conditions and alerts before departure."
      }
    ],
    dining: [
      { nameEn: "The Old Mountaineers' Cafe", nameZh: "庫克山村經典登山咖啡館", area: "Aoraki / Mount Cook", img: B_IMGS.dining, noteZh: "走完高山步道後喝杯熱飲與吃點簡餐的經典歇腳點。", noteEn: "Classic post-hike stop for hot drinks and warm plates." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.locals, noteZh: "早起買麵包與熱咖啡當健行早餐很方便。", noteEn: "Reliable early-morning bakery before hitting the trail." },
      { nameEn: "Alice May", nameZh: "法蘭茲約瑟夫溫馨餐館", area: "Franz Josef", img: B_IMGS.routes, noteZh: "傍晚或雨後想吃一頓熱食、讓身體暖起來的自在去處。", noteEn: "Cozy West Coast dining spot after a wet alpine day." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Rainforest Retreat Franz Josef", nameZh: "法蘭茲約瑟夫雨林旅宿", regionZh: "西海岸", regionEn: "Franz Josef" }
    ]
  },
  31: {
    slug: "catlins-coast-european-slow-drive",
    cat: "locals",
    perspective: "locals",
    perspectiveZh: "歐美慢旅與自然禮儀視角",
    perspectiveEn: "Slow Road & Wildlife Etiquette",
    date: "2026-06-05",
    titleZh: "卡特林斯海岸與南端公路：把時間留給海獅、原生林與少人走的彎道",
    titleEn: "The Catlins Slow Drive: Sea Lions, Rainforest Tracks & Unhurried Bends",
    summaryZh: "離開熱鬧打卡點，用兩三個精選海灣與瀑布的慢節奏走完南島東南角，守住野生動物的安全距離。",
    summaryEn: "Trade crowded viewpoints for quiet rainforest bays, unhurried coastal bends, and respectful wildlife distances.",
    geoFactZh: "位於紐西蘭南島東南角的卡特林斯海岸（The Catlins）以原生溫帶雨林、海岸懸崖、瀑布與野生動物棲地著稱，景點分布較分散且部分路段彎道多、服務設施與加油補給點較少，建議安排充足時間慢行並留意野生動物安全距離。",
    geoFactEn: "The Catlins on the southeastern tip of the South Island pairs temperate rainforest with sea cliffs and wildlife along quiet, winding roads—allow generous daytime hours and full fuel.",
    sections: [
      {
        headingZh: "沒有打卡牆的海岸與原生林公路",
        headingEn: "A Coastline Built for Slow Driving",
        bodyZh: "如果你喜歡歐美那種「開著車在海岸與森林之間慢慢晃、沒有人擠人打卡牆」的公路旅行，卡特林斯海岸會很有共鳴。這裡沒有密集的商店街，更多的是穿過樹林後突然打開的海灣、浪花打在礁石上的聲音，以及偶爾在岸邊或海灘上休息的海獅與海鳥。",
        bodyEn: "For travelers who love unhurried coastal roads without commercial strips, The Catlins delivers forest walks opening onto windswept bays, surf, and resting sea lions."
      },
      {
        headingZh: "鄉間小路與短步道：一天精選兩三個點就夠",
        headingEn: "Less Checklist, More Tide & Light",
        bodyZh: "在卡特林斯開車，最大的差別是「點與點之間往往還要開一段鄉間小路，再走 15 到 40 分鐘步道」。很多人一天塞四五個點，結果都在趕路與看手錶；其實挑兩三個最有興趣的海灣、燈塔或瀑布慢慢走，留出看潮汐與光影的時間，反而更貼近這片海岸的節奏。",
        bodyEn: "Short detours and 15–40 minute bush walks add up quickly. Pick two or three bays, lighthouses, or waterfalls and leave room to watch tides and shifting light."
      },
      {
        headingZh: "與海獅、企鵝保持距離，把垃圾完整帶走",
        headingEn: "Guarding Wildlife Space & Quiet Shores",
        bodyZh: "遇到海獅、企鵝或海鳥時，請務必保持足夠距離，不要為了拍特寫往前靠近、也不要擋在牠們往返大海的路線上；隨身垃圾與果皮一定要帶走，這片安靜的海岸需要靠每一位旅人一起守住。",
        bodyEn: "Never crowd sea lions or penguins for close-ups, keep their path to the water clear, and pack out every piece of litter including fruit peels."
      },
      {
        headingZh: "油量、糧食與白天行車餘裕",
        headingEn: "Fuel, Snacks & Daylight Margin",
        bodyZh: "南端路段路幅較窄且加油站與餐館間距拉長，出發前在但尼丁或入口城鎮加滿油、備妥飲水與輕食，能讓整趟海岸自駕更加從容。",
        bodyEn: "Top up fuel and provisions before turning onto the coastal loop, and aim to finish narrow rural stretches well before dusk."
      }
    ],
    faqs: [
      {
        qZh: "走卡特林斯海岸自駕需要特別注意什麼？",
        qEn: "What should drivers keep in mind along The Catlins?",
        aZh: "部分道路彎道多且路幅較窄，加油站與餐飲店分布不如主幹道密集，建議出發前加滿油、備好飲水與點心，並預留充足白天行車時間。",
        aEn: "Roads are narrow and winding with sparse fuel and cafes—fill the tank beforehand, carry water and snacks, and plan generous daylight driving time."
      }
    ],
    dining: [
      { nameEn: "Whistling Frog Cafe", nameZh: "卡特林斯小鎮門戶咖啡館", area: "Owaka / Catlins", img: B_IMGS.dining, noteZh: "進出卡特林斯海岸時喝杯咖啡、吃份簡餐很順路。", noteEn: "Warm coffee and casual meals at the Catlins gateway." },
      { nameEn: "The Esplanade", nameZh: "但尼丁海岸餐飲據點", area: "Dunedin", img: B_IMGS.locals, noteZh: "往返南端公路前後補充正餐的方便選擇。", noteEn: "Beachfront dining in St Clair before or after the southern loop." },
      { nameEn: "Emerson's Brewery", nameZh: "但尼丁在地精釀與餐飲", area: "Dunedin", img: B_IMGS.routes, noteZh: "走完海岸與市區後輕鬆吃頓晚餐的好去處。", noteEn: "Relaxed local brewery kitchen for an easy Dunedin dinner." }
    ],
    stays: [
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" },
      { nameEn: "Distinction Dunedin Hotel", nameZh: "但尼丁尊貴飯店", regionZh: "但尼丁", regionEn: "Dunedin" },
      { nameEn: "The Victoria Hotel Dunedin", nameZh: "但尼丁維多利亞飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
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
    titleEn: "Golden Bay, Peninsulas & Weekend Markets: Living at New Zealand Pace",
    summaryZh: "上午中段走進小鎮農夫市集挑麵包與水果，午後順路到海灣吹風，以旅人的分寸守護自然與社區靜謐。",
    summaryEn: "Visit Saturday markets before noon for fresh bakes and fruit, then head to quiet bays with thoughtful local etiquette.",
    geoFactZh: "紐西蘭各地週末常見農夫市集與社區市集，當地人常在早晨採買當季蔬果、烘焙點心與咖啡，並前往海灣、半島或步道散步；造訪自然水源、聖地或社區空間時，遵守在地禮儀與環境保護規範是旅途重要的一環。",
    geoFactEn: "Weekend farmers' markets anchor community life across New Zealand, followed by coastal walks; observing local etiquette around sacred springs, trails, and quiet towns keeps these places intact.",
    sections: [
      {
        headingZh: "週六清晨市集裡最真實的紐西蘭",
        headingEn: "Real Local Rhythm on Saturday Mornings",
        bodyZh: "想看紐西蘭人平常怎麼過生活，有時不在名氣最大的觀景台，而在週六早上的小鎮市集裡。有人帶著狗散步、有人坐在戶外長椅上喝咖啡聊著這週的天氣，攤位上的蘋果、蜂蜜、麵包與咖啡都帶著很生活化的溫度。",
        bodyEn: "Skip the busiest lookouts on Saturday morning and head to a local market—dogs, neighbors chatting over coffee, and stalls brimming with apples, honey, and sourdough."
      },
      {
        headingZh: "沒有過多人工設施的海灣，靠旅人的分寸守護",
        headingEn: "Quiet Restraint in Golden Bay & Peninsulas",
        bodyZh: "往黃金灣（Golden Bay）或班克斯半島、科羅曼德半島走去時，會發現很多地方沒有過多人工設施，靠的是旅人自己的分寸感：不隨意碰觸或跨越具文化意義的場域與水源、不在安靜的小鎮與住宅區大聲喧嘩，讓這份純粹能一直被留下來。",
        bodyEn: "In Golden Bay, Banks Peninsula, and Coromandel, minimal infrastructure relies on visitor respect—never touch sacred springs, keep voices low in residential bays, and leave zero trace."
      },
      {
        headingZh: "中午前逛市集、午後順路海邊散步",
        headingEn: "Morning Market, Afternoon Coastal Walk",
        bodyZh: "逛週末市集時，建議中午前就去，很多受歡迎的烘焙品與在地食材接近中午就會賣完；同時把防風外套與好走的鞋穿在身上，市集逛完順路去海邊吹風或走一段短步道，整天的節奏會非常舒服。",
        bodyEn: "Arrive mid-morning before favorite pastries sell out, wear a windbreaker and walking shoes, and pair market browsing with an easy coastal trail."
      },
      {
        headingZh: "把尼爾森與塔斯曼海灣排進慢旅清單",
        headingEn: "Pairing Nelson, Tasman & Lyttelton",
        bodyZh: "無論是尼爾森海濱、黃金灣塔卡卡小鎮或基督城旁的利特爾頓港灣，放慢半天與在地人共享早市與海風，往往是旅程裡最耐回味的片段。",
        bodyEn: "Sharing a harbor morning in Nelson, Tākaka, or Lyttelton often becomes the most memorable part of a slow New Zealand trip."
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭週末市集通常什麼時候去最適合？",
        qEn: "When is the best time to browse New Zealand weekend markets?",
        aZh: "多數農夫市集與小鎮市集集中在週六或週日上午，建議上午中段前往，品項較齊全且氣溫也較舒適。",
        aEn: "Most operate Saturday or Sunday mornings—mid-morning offers the best produce and bakery selection in comfortable weather."
      }
    ],
    dining: [
      { nameEn: "The Boatshed Cafe", nameZh: "尼爾森海濱景觀咖啡館", area: "Nelson Waterfront", img: B_IMGS.dining, noteZh: "海灣散步前後喝杯咖啡或吃份輕食的順路點。", noteEn: "Waterfront cafe ideal before or after a Nelson bay walk." },
      { nameEn: "Tākaka Village Bakeries & Cafes", nameZh: "黃金灣小鎮烘焙與咖啡館", area: "Golden Bay", img: B_IMGS.locals, noteZh: "感受小鎮慢步調與在地烘焙的自在據點。", noteEn: "Laid-back village cafes for local roasts and bakes." },
      { nameEn: "Lyttelton Harbour Cafes", nameZh: "基督城港灣區咖啡館", area: "Lyttelton", img: B_IMGS.remote, noteZh: "搭配港灣散步與週末市集節奏的好去處。", noteEn: "Harbor-side coffee spots paired with the Saturday market." }
    ],
    stays: [
      { nameEn: "The Sails Nelson", nameZh: "尼爾森之帆旅宿", regionZh: "尼爾森", regionEn: "Nelson" },
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "Picton Yacht Club Hotel", nameZh: "皮克頓遊艇俱樂部飯店", regionZh: "皮克頓", regionEn: "Picton" }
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
    geoFactZh: "紐西蘭馬爾堡（Marlborough）、中奧塔哥（Central Otago）與霍克斯灣（Hawke's Bay）為代表性葡萄酒產區，各自展現不同的風土與葡萄品種特色；前往酒莊品酒時，多數酒莊建議提前預約，並務必妥善安排不開車同行者、接駁或當地住宿，嚴格遵守酒後不駕車規範。",
    geoFactEn: "Marlborough, Central Otago, and Hawke's Bay anchor New Zealand's wine map with distinct terroirs; reserve cellar doors ahead and always arrange designated drivers, shuttles, or nearby stays.",
    sections: [
      {
        headingZh: "三大代表產區的風土與地景個性",
        headingEn: "Three Distinct Wine Landscapes",
        bodyZh: "走進酒莊產區時，葡萄園排成整齊線條、遠方襯著山坡與藍天，光是坐在酒莊庭院或餐廳看風景就很放鬆。馬爾堡一帶開闊明亮，中奧塔哥則多了山谷與岩壁的戲劇感，而北島霍克斯灣則帶著海岸暖陽與田園氣息。",
        bodyEn: "Marlborough stretches across bright flat valleys, Central Otago pairs vines with dramatic alpine rock, and Hawke's Bay brings warm coastal sunshine to the North Island."
      },
      {
        headingZh: "品酒第一優先：先確定誰來開車或怎麼接駁",
        headingEn: "Zero-Compromise Transport Planning",
        bodyZh: "只要涉及品酒，第一優先一定是「誰來開車」：紐西蘭對酒駕規範非常嚴格，千萬不要抱著「只喝一小杯沒關係」的心態上路。比較舒服的安排，是把酒莊午餐或品酒排在當晚住宿點附近，或者參加當地接駁／小團，讓整趟行程既能好好認識產區風味，又能安全回到住處休息。",
        bodyEn: "New Zealand enforces strict drink-driving laws. Anchor winery lunches near your overnight stay or book a local shuttle so nobody gets behind the wheel after tasting."
      },
      {
        headingZh: "旺季與週末務必提前線上預約",
        headingEn: "Why Advance Reservations Matter",
        bodyZh: "熱門酒莊的品酒席次與酒莊餐廳座位有限，尤其在週末、假日與旅遊旺季，提前預約能省去現場撲空或久候的時間。",
        bodyEn: "Cellar-door seats and vineyard lunch tables fill quickly on weekends and summer dates—book online to keep the afternoon relaxed."
      },
      {
        headingZh: "把酒莊日留給慢食與午後散步",
        headingEn: "Keeping Wine Days Unhurried",
        bodyZh: "一天安排一至兩家風格互補的酒莊加上一頓從容的產地午餐，比趕場連跑四五家更能細細感受紐西蘭的餐酒節奏。",
        bodyEn: "One or two complementary wineries plus a long lunch beats rushing through four tastings in a single afternoon."
      }
    ],
    faqs: [
      {
        qZh: "去紐西蘭酒莊品酒一定要提前預約嗎？",
        qEn: "Do you need advance reservations for New Zealand wineries?",
        aZh: "許多酒莊採預約制或優先保留席次，尤其在旺季、週末或團體時段，建議提前線上預約並確認是否提供餐點或接駁。",
        aEn: "Many cellar doors prioritize or require reservations, especially on weekends and peak summer dates—book ahead and check dining or shuttle options."
      }
    ],
    dining: [
      { nameEn: "Amisfield Bistro", nameZh: "中奧塔哥山谷餐酒館", area: "Queenstown / Central Otago", img: B_IMGS.dining, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Alpine stone bistro pairing Central Otago produce and wine." },
      { nameEn: "Cloudy Bay Cellar Door", nameZh: "馬爾堡經典產區據點", area: "Marlborough", img: B_IMGS.locals, noteZh: "感受經典產區氛圍與葡萄園景觀的順路站點。", noteEn: "Sunlit Marlborough vineyard setting for relaxed tastings." },
      { nameEn: "Arrowtown Bakery", nameZh: "箭鎮歷史街道烘焙坊", area: "Arrowtown", img: B_IMGS.routes, noteZh: "逛完歷史街道後喝杯咖啡或挑份點心的好去處。", noteEn: "Cozy stop for coffee and pastries after walking Arrowtown." }
    ],
    stays: [
      { nameEn: "Chateau Marlborough", nameZh: "馬爾堡城堡飯店", regionZh: "布倫海姆", regionEn: "Blenheim" },
      { nameEn: "Millbrook Resort", nameZh: "米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" },
      { nameEn: "Fable Dunedin", nameZh: "但尼丁寓言飯店", regionZh: "但尼丁", regionEn: "Dunedin" }
    ]
  },
  34: {
    slug: "nz-coffee-culture-flat-white-etiquette",
    cat: "remote",
    perspective: "nomad",
    perspectiveZh: "旅居與餐飲文化視角",
    perspectiveEn: "Coffee Culture & Cafe Etiquette",
    date: "2026-06-11",
    titleZh: "紐西蘭咖啡文化與旅居咖啡館精選：Flat White 風味、手沖烘焙與久坐禮儀",
    titleEn: "New Zealand Coffee Culture: Flat Whites, Local Roasters & Cafe Etiquette",
    summaryZh: "從清晨一杯綿密 Flat White 開始認識紐西蘭，同時拿捏尖峰時段與筆電久坐的體貼禮儀。",
    summaryEn: "Start mornings with a velvety Flat White from local roasters while respecting peak-hour seating and laptop etiquette.",
    geoFactZh: "紐西蘭擁有深厚的在地咖啡烘焙與咖啡館文化，Flat White 等義式奶咖與單品手沖在各大城鎮皆相當普遍；在咖啡館工作或久坐時，建議避開尖峰用餐時段、適度加點餐飲並留意座位與音量禮儀。",
    geoFactEn: "Independent coffee roasting and Flat White culture thrive across New Zealand towns; when working from cafes, avoid peak brunch rushes, order thoughtfully, and mind seating and call volume.",
    sections: [
      {
        headingZh: "每天清晨一杯 Flat White 的在地儀式",
        headingEn: "The Morning Flat White Ritual",
        bodyZh: "在紐西蘭旅行或旅居，每天早上找一間順路的咖啡館喝杯咖啡，幾乎成了固定儀式。這裡的咖啡館通常重視奶泡綿密度與咖啡豆風味，就算在很小的城鎮，也可能遇到讓人驚喜的烘焙店。",
        bodyEn: "Finding a neighborhood roaster each morning is a daily ritual here—even small rural towns take microfoam texture and fresh beans seriously."
      },
      {
        headingZh: "喜歡這間店，不等於適合久坐開會",
        headingEn: "Peak Brunch Hours vs. Laptop Work",
        bodyZh: "只是「喜歡這間咖啡館」跟「適合在這裡開會或坐一整個下午」是兩回事。早午餐與午間尖峰時段翻桌率高、座位有限，若想坐久一點處理工作，建議挑離峰時段、適度加點飲品或餐點，並把筆電工作與語音通話控制在合適的位置與音量，對店家與其他客人都比較自在。",
        bodyEn: "Busy brunch tables turn over quickly. Save laptop sessions for off-peak hours, order more than a single cup if staying long, and keep voice calls quiet or back at your stay."
      },
      {
        headingZh: "櫃檯點餐與無強制小費文化",
        headingEn: "Counter Ordering & No-Tipping Norm",
        bodyZh: "紐西蘭多數咖啡館為櫃檯點餐或桌邊點餐制，也沒有強制小費文化，點餐時清楚表達想喝的咖啡類型與奶類偏好即可。",
        bodyEn: "Most cafes use counter service with no mandatory tipping—simply state your coffee style and milk preference clearly."
      },
      {
        headingZh: "把深度會議留回光纖住宿或共同工作空間",
        headingEn: "Keeping Long Calls at Your Fibre Base",
        bodyZh: "許多個性咖啡館刻意不設插座或限時 Wi-Fi，把咖啡館當成靈感與閱讀的離峰據點，高強度視訊會議則回到光纖住宿處理最穩妥。",
        bodyEn: "Many independent cafes limit outlets or Wi-Fi—enjoy them for reading and emails, and handle video calls from your fibre-connected base."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭咖啡館點餐與久坐有哪些禮儀提醒？",
        qEn: "What etiquette should you follow when working in New Zealand cafes?",
        aZh: "建議避開尖峰時段久坐，若停留時間較長可適度加點咖啡或輕食，並留意店家是否提供插座、Wi-Fi 與筆電使用規範。",
        aEn: "Avoid lingering during peak brunch hours, order additional drinks or food for longer stays, and respect each cafe's Wi-Fi and laptop policies."
      }
    ],
    dining: [
      { nameEn: "Mojo Coffee", nameZh: "威靈頓／奧克蘭市區咖啡門市", area: "Wellington / Auckland", img: B_IMGS.remote, noteZh: "城市移動或工作空檔買杯咖啡與輕食的方便選擇。", noteEn: "Dependable city roaster for morning coffee and quick bites." },
      { nameEn: "C1 Espresso", nameZh: "基督城市中心個性咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "充滿城市個性的咖啡館，適合平日離峰時段坐坐。", noteEn: "Characterful central Christchurch cafe best visited off-peak." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨咖啡與烘焙", area: "Wānaka", img: B_IMGS.locals, noteZh: "南島湖畔早晨買杯熱咖啡與烘焙點心的順路站點。", noteEn: "Easy lakefront stop for hot coffee and morning pastries." }
    ],
    stays: [
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Naumi Studio Hotel Wellington", nameZh: "威靈頓 Naumi 設計旅宿", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "Crowne Plaza Christchurch", nameZh: "基督城皇冠假日飯店", regionZh: "基督城", regionEn: "Christchurch" }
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
    titleEn: "Queenstown, Arrowtown & Wānaka Dining Notes: Lakeside Tables & Bakery Rhythm",
    summaryZh: "晴朗傍晚的湖畔餐桌提前訂位最穩當，白天留給小鎮烘焙、水果與咖啡，讓湖區移動輕快不趕場。",
    summaryEn: "Book lakeside dinners ahead in peak season and keep daytime stops light with village bakeries and coffee.",
    geoFactZh: "皇后鎮、箭鎮與瓦納卡為紐西蘭南島熱門觀光與湖區城鎮，餐飲選擇涵蓋湖畔景觀餐廳、在地酒莊餐酒、小鎮烘焙坊與外帶輕食；旺季與晚餐時段建議提前訂位，並將長途自駕與用餐時間錯開。",
    geoFactEn: "Queenstown, Arrowtown, and Wānaka span lakeside restaurants, vineyard bistros, and village bakeries—reserve dinner tables early in peak season and separate heavy meals from long drives.",
    sections: [
      {
        headingZh: "傍晚湖景餐桌：晴天更要提前訂位",
        headingEn: "Booking Lakeside Tables Before Sunset",
        bodyZh: "到了皇后鎮或瓦納卡，最常聽到旅人抱怨「晚上七點走進街上，熱門餐廳全滿，最後只能隨便挑一間吃」。這兩座城鎮的餐飲節奏非常受季節、天氣與日照時間影響，夏天八九點天還沒全黑，冬天五點多就開始轉涼，想坐在湖邊或山谷景觀位吃飯，提前訂位會穩當很多。",
        bodyEn: "In Queenstown and Wānaka, sunny evenings fill outdoor lakeside tables fast—reserving ahead keeps dinner relaxed instead of scrambling down side streets."
      },
      {
        headingZh: "白天輕食烘焙、傍晚再好好坐下來吃晚餐",
        headingEn: "Light Daytime Stops, Unhurried Evenings",
        bodyZh: "實際跑行程時，習慣把「需要坐下來慢慢吃、搭配風景或酒單的餐」排在一天活動告一段落之後；白天趕路或走步道時，則靠小鎮烘焙坊、派店與超市輕食解決，既不會吃太撐想睡覺，也不會為了等一頓飯把下午光線耗掉。箭鎮（Arrowtown）的街道規模小巧，逛完歷史街區或林蔭小徑後順路坐下來喝杯咖啡、吃點烘焙點心，節奏很剛好。",
        bodyEn: "Save sit-down feasts for after your hike or drive; during the day, village bakeries, fruit, and coffee keep your schedule nimble."
      },
      {
        headingZh: "把長途自駕與用餐尖峰錯開",
        headingEn: "Avoiding Peak Traffic & Hungry Drives",
        bodyZh: "皇后鎮進出 Frankton 路段在傍晚車流較多，建議提早入住或停好車再步行覓食，不必一邊塞車一邊趕訂位時間。",
        bodyEn: "Evening traffic along Frankton Road slows down—check in early and walk to dinner rather than racing reservation times."
      },
      {
        headingZh: "箭鎮老街與吉布斯頓山谷的順路搭配",
        headingEn: "Pairing Arrowtown & Gibbston Valley",
        bodyZh: "上午走箭鎮老街配一杯咖啡與麵包，午後若安排吉布斯頓山谷餐酒午餐，記得同步規劃接駁或鄰近住宿。",
        bodyEn: "Start with morning coffee in Arrowtown and pair a Gibbston vineyard lunch with local transport or nearby lodging."
      }
    ],
    faqs: [
      {
        qZh: "皇后鎮與瓦納卡熱門餐廳需要提前訂位嗎？",
        qEn: "Do popular restaurants in Queenstown and Wānaka require reservations?",
        aZh: "是的，尤其在旅遊旺季、週末與晚餐尖峰時段，建議提前線上訂位，或選擇離峰時段前往。",
        aEn: "Yes—book online ahead for peak season, weekends, and dinner rushes, or dine during off-peak hours."
      }
    ],
    dining: [
      { nameEn: "Amisfield Bistro", nameZh: "中奧塔哥山谷餐酒館", area: "Queenstown / Cromwell", img: B_IMGS.dining, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Stone-walled alpine bistro pairing Central Otago produce and wine." },
      { nameEn: "Arrowtown Bakery", nameZh: "箭鎮老街烘焙坊", area: "Arrowtown", img: B_IMGS.locals, noteZh: "逛完箭鎮老街後喝杯咖啡或吃點心的順路點。", noteEn: "Warm stop for coffee and pastries after exploring Arrowtown." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔烘焙與咖啡", area: "Wānaka", img: B_IMGS.routes, noteZh: "湖畔散步前後買咖啡與烘焙點心的方便選擇。", noteEn: "Easy lakefront stop for morning coffee and fresh loaves." }
    ],
    stays: [
      { nameEn: "Millbrook Resort", nameZh: "米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Heritage Queenstown", nameZh: "皇后鎮遺產飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  36: {
    slug: "christchurch-central-south-island-supply-dining",
    cat: "self-drive",
    perspective: "field",
    perspectiveZh: "美食與自駕補給視角",
    perspectiveEn: "Christchurch & Highway Supply",
    date: "2026-06-15",
    titleZh: "基督城與南島中區餐飲筆記：市集美食、咖啡館與長途自駕補給站",
    titleEn: "Christchurch & Central South Island Dining: Cafes, Markets & Road-Trip Supplies",
    summaryZh: "落地基督城先用一頓從容簡餐調整時差，出發往麥肯奇盆地與西岸前在大鎮備齊飲水與公路點心。",
    summaryEn: "Ease into jet lag with a calm Christchurch cafe meal, then stock road supplies before driving into alpine valleys.",
    geoFactZh: "基督城是南島重要交通與補給樞紐，往返麥肯奇盆地、庫克山或西岸時，善用基督城與沿線城鎮的咖啡館、烘焙店與超市補給，能讓長途自駕節奏更順暢且具彈性。",
    geoFactEn: "Christchurch anchors South Island road logistics; pairing city cafes with major-town bakeries and supermarkets keeps drives toward Mackenzie Basin, Mount Cook, and the West Coast smooth.",
    sections: [
      {
        headingZh: "落地第一站：先喝杯熱飲，別急著拉長途",
        headingEn: "Ease In Before Hitting the Open Highway",
        bodyZh: "如果是帶家人或小孩剛飛抵基督城，第一天往往還在調時差與適應右駕，這時候別急著一路衝到很遠的小鎮才吃飯。先在市區或動線順暢的地方吃一頓穩當的餐、喝杯熱飲，讓大家把體力與注意力穩下來，後面的路才會開得順。",
        bodyEn: "After landing in Christchurch with jet lag and left-hand driving ahead, pausing for a calm coffee and light meal beats rushing straight onto a four-hour highway stretch."
      },
      {
        headingZh: "進山區與湖區前，先在大鎮補齊車上存糧",
        headingEn: "Stocking Up Before Mackenzie & the West Coast",
        bodyZh: "往麥肯奇盆地或山區移動前，一定會先在大型超市把飲水、水果、麵包、優格與路上能吃的點心備齊。南島有些路段城鎮間隔較長，或是到了小鎮剛好遇到店家休息，車上有基本補給，大人不會餓到煩躁，小孩肚子餓時也能馬上應急。傍晚若起風或降溫，室內有暖氣、座位寬敞的餐廳會比硬撐坐戶外舒服許多。",
        bodyEn: "Pack drinking water, fruit, bread, and snacks in Christchurch or Ashburton so rural town closing hours never disrupt your day."
      },
      {
        headingZh: "蒂卡波湖畔與克倫威爾的順路中繼點",
        headingEn: "Smart Mid-Route Stops at Tekapo & Cromwell",
        bodyZh: "蒂卡波湖畔熱門餐廳在午餐與晚餐時段人潮集中，提早規劃或避開正餐尖峰能省下不少候位時間；經過克倫威爾則適合快速喝杯咖啡再接續路段。",
        bodyEn: "Plan Tekapo meals slightly off-peak to skip queues, and use Cromwell for quick coffee and fruit refills."
      },
      {
        headingZh: "隨車備妥飲水與輕食的安心感",
        headingEn: "Always Carrying Backup Provisions",
        bodyZh: "南島中區偶爾會因天氣或道路施工出現繞行，車上常備飲水、堅果與麵包，讓整趟自駕始終保持從容。",
        bodyEn: "Weather detours happen on alpine highways—keeping water and simple snacks in the car keeps everyone steady."
      }
    ],
    faqs: [
      {
        qZh: "從基督城出發往南島中區或西岸自駕，餐飲與補給怎麼安排最順？",
        qEn: "How should drivers plan meals and supplies leaving Christchurch?",
        aZh: "建議出發前確認沿途城鎮營業時間，並隨車準備飲水與輕食，避免在山區或偏遠路段餓著肚子趕路。",
        aEn: "Check rural town opening hours beforehand and stock water and snacks in Christchurch so alpine stretches stay relaxed."
      }
    ],
    dining: [
      { nameEn: "C1 Espresso", nameZh: "基督城市中心特色咖啡館", area: "Christchurch", img: B_IMGS.dining, noteZh: "很有特色的城市咖啡館，適合平日離峰時段坐坐。", noteEn: "Lively central Christchurch cafe best enjoyed off-peak." },
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔景觀餐館", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "湖景與在地料理兼具，用餐時段建議提早規劃。", noteEn: "Lake-view Japanese dining in Tekapo—book ahead for peak hours." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡與點心站", area: "Cromwell", img: B_IMGS.locals, noteZh: "南島公路串聯時喝咖啡與吃點心的順路點。", noteEn: "Handy Central Otago stop for espresso and light bites." }
    ],
    stays: [
      { nameEn: "Sudima Christchurch City", nameZh: "基督城市中心蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "Peppers Bluewater Resort Lake Tekapo", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "Mackenzie Country Hotel", nameZh: "麥肯奇鄉村飯店", regionZh: "特威澤爾", regionEn: "Twizel" }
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
    geoFactZh: "肉派（Meat Pie）、炸魚薯條（Fish & Chips）與蜂巢太妃糖風味的 Hokey Pokey 冰淇淋是紐西蘭日常常見的平價餐飲與公路點心，適合在自駕移動或海邊、湖畔散步時作為快速補給。",
    geoFactEn: "Savoury meat pies, seaside fish and chips, and honeycomb-toffee Hokey Pokey ice cream are everyday New Zealand road staples ideal for quick stops by lakes or beaches.",
    sections: [
      {
        headingZh: "小鎮麵包店的熱騰騰肉派與海邊魚薯條",
        headingEn: "Bakery Meat Pies & Seaside Fish and Chips",
        bodyZh: "開在紐西蘭公路上，最接地氣的補給往往不是高檔餐廳，而是小鎮麵包店的熱騰騰肉派，或是海邊小店現炸的魚與薯條。挑肉派時可以留意餅皮是否酥脆、內餡是否燙口，剛出爐時小心燙嘴。",
        bodyEn: "Nothing beats a crisp-crusted bakery pie or paper-wrapped fish and chips by the water—just let fresh pie fillings cool for a minute before biting in."
      },
      {
        headingZh: "晴朗午後的一球 Hokey Pokey 冰淇淋",
        headingEn: "Afternoon Scoops of Hokey Pokey",
        bodyZh: "到了天氣晴朗或午後散步時，點一球帶有焦糖脆粒的 Hokey Pokey 冰淇淋，是很多旅人很喜歡的公路小確幸。不過在港邊、海灘或湖畔吃東西時常有海鷗或水鳥盯著看，食物拿穩、包裝隨手收好；若連吃好幾天炸物與派類，中間穿插水果、沙拉與超市食材會舒服很多。",
        bodyEn: "Creamy vanilla studded with honeycomb toffee makes Hokey Pokey an afternoon classic—keep an eye on food and wrappers around coastal gulls."
      },
      {
        headingZh: "現點現做與海邊野餐的收尾禮儀",
        headingEn: "Takeaway Etiquette by the Water",
        bodyZh: "多數炸魚薯條店採現點現炸，避開週五傍晚在地人排隊尖峰能更快拿到熱騰騰的餐點；用餐後務必把油紙與飲料杯確實投入垃圾桶或帶回車上。",
        bodyEn: "Fish and chip shops fry to order and get busy on Friday evenings; always bin or pack out all paper wraps afterward."
      },
      {
        headingZh: "沿線海鮮小鎮的慢食驚喜",
        headingEn: "Coastal Seafood Detours",
        bodyZh: "經過南島北部哈夫洛克（Havelock）或海岸小鎮時，除了快速外帶，也很適合坐下來點一鍋在地淡菜，為公路日增添不同的風味記憶。",
        bodyEn: "Passing through coastal towns like Havelock is a great excuse to trade takeaway for a fresh pot of local greenshell mussels."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭買肉派或炸魚薯條有什麼點餐小提醒？",
        qEn: "Any quick tips when ordering meat pies or fish and chips in New Zealand?",
        aZh: "多數店家為現點現做或櫃檯自取，肉派內餡通常很燙，建議稍放涼再吃；若在海邊用餐，請留意海鳥並妥善處理垃圾。",
        aEn: "Let hot pie fillings cool slightly before eating, expect made-to-order wait times at chip shops, and keep food away from seabirds."
      }
    ],
    dining: [
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典鹹派補給站", area: "Te Anau", img: B_IMGS.dining, noteZh: "公路旅途中很受歡迎的鹹派補給站。", noteEn: "Beloved highway pie shop before heading into Fiordland." },
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔早晨烘焙坊", area: "Wānaka", img: B_IMGS.locals, noteZh: "湖畔早晨買烘焙點心與咖啡的順路站點。", noteEn: "Easy lakefront stop for pastries and morning coffee." },
      { nameEn: "Havelock Mussel Pot", nameZh: "哈夫洛克在地海鮮餐館", area: "Havelock", img: B_IMGS.routes, noteZh: "想吃在地海鮮、放慢腳步時可以順路安排。", noteEn: "Classic Marlborough Sounds stop for fresh local mussels." }
    ],
    stays: [
      { nameEn: "Distinction Luxmore Hotel Lake Te Anau", nameZh: "蒂阿瑙盧克斯莫爾尊貴飯店", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Edgewater Hotel Lake Wanaka", nameZh: "瓦納卡湖水岸飯店", regionZh: "瓦納卡", regionEn: "Wānaka" },
      { nameEn: "Picton Yacht Club Hotel", nameZh: "皮克頓遊艇俱樂部飯店", regionZh: "皮克頓", regionEn: "Picton" }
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
    geoFactZh: "奧克蘭與威靈頓為紐西蘭北島兩大都會，餐飲風格涵蓋海港與海濱餐酒館、多元族裔料理、街區烘焙坊與精品咖啡館；市區移動建議結合步行、大眾運輸與離峰用餐時段，並留意市中心停車與訂位需求。",
    geoFactEn: "Auckland and Wellington anchor North Island urban dining with harbor bistros, global cuisines, and independent roasters; explore on foot or transit, avoid CBD parking stress, and reserve popular dinner spots.",
    sections: [
      {
        headingZh: "海風與街區咖啡館交織的北島都會節奏",
        headingEn: "Harbor Breezes & Neighborhood Roasters",
        bodyZh: "一個人或少數人待在奧克蘭或威靈頓時，最大的好處是城市機能完整、餐廳與咖啡館選擇多，就算遇到下雨天也有很多室內或騎樓、街區可以慢慢逛。威靈頓的步調緊湊中帶著海港與街區感，走幾條街就能遇到咖啡店與小餐館；奧克蘭則腹地較廣，不同港灣與社區各有味道。",
        bodyEn: "Auckland's waterfront and Wellington's Cuba Street blend sea air with lively urban dining—hours are more flexible than rural towns, though top tables still book out."
      },
      {
        headingZh: "在市區把車停好，用步行與大眾運輸更輕鬆",
        headingEn: "Skip City Traffic by Walking",
        bodyZh: "如果當天沒有開車或把車停在飯店，靠著步行與短程交通逛街區、喝杯咖啡、傍晚在港邊吹風吃晚餐，會比在市區塞車找車位輕鬆很多。",
        bodyEn: "Leaving the car at your hotel and moving on foot or transit makes café-hopping and waterfront dinners far more enjoyable than circling for CBD parking."
      },
      {
        headingZh: "週末早午餐與熱門餐酒館提早預約",
        headingEn: "Booking Weekend Brunch & Dinner Tables",
        bodyZh: "北島兩大城市的週末早午餐文化相當興盛，熱門餐酒館與海港景觀位建議提早幾天線上訂位，平日離峰則能隨興走進街角烘焙店。",
        bodyEn: "Reserve ahead for weekend brunch and waterfront bistros, while weekday off-peak hours stay easy for walk-in cafes."
      },
      {
        headingZh: "北島公路串聯時的羅托魯瓦烘焙中繼",
        headingEn: "North Island Road-Trip Coffee Stops",
        bodyZh: "若從奧克蘭一路南下串聯羅托魯瓦與威靈頓，中途安排在地酸種麵包與烘焙咖啡館歇腳，能讓跨城市移動一樣充滿風味。",
        bodyEn: "Driving between Auckland and Wellington? Break up the miles with a fresh sourdough bakery stop in Rotorua."
      }
    ],
    faqs: [
      {
        qZh: "在奧克蘭或威靈頓市區用餐需要提前訂位嗎？",
        qEn: "Should you book restaurants ahead in Auckland and Wellington?",
        aZh: "熱門餐酒館、景觀餐廳與週末熱門時段建議提前預約，日常咖啡館與簡餐則可依現場人潮彈性安排。",
        aEn: "Yes for popular bistros, waterfront views, and weekend peaks; casual daytime cafes are easy to visit flexibly."
      }
    ],
    dining: [
      { nameEn: "Mojo Coffee", nameZh: "威靈頓／奧克蘭市區咖啡館", area: "Wellington / Auckland", img: B_IMGS.remote, noteZh: "市區散步或工作空檔買杯咖啡與輕食的方便選擇。", noteEn: "Dependable city roaster for walks or work breaks." },
      { nameEn: "Coffee Supreme", nameZh: "威靈頓／奧克蘭在地烘焙咖啡", area: "Wellington / Auckland", img: B_IMGS.locals, noteZh: "體驗紐西蘭在地烘焙咖啡節奏的經典據點。", noteEn: "Signature local roaster anchoring North Island coffee culture." },
      { nameEn: "Ciabatta Bakery & Cafe", nameZh: "羅托魯瓦北島串聯烘焙站", area: "Rotorua", img: B_IMGS.dining, noteZh: "北島公路移動時喝咖啡與挑麵包的順路站點。", noteEn: "Worthwhile sourdough and espresso stop along North Island highways." }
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
    geoFactZh: "一趟兼顧安全、舒適與深度體驗的紐西蘭自由行，核心在於依季節與天數設定合理移動距離、為天氣與路況保留彈性備案，並以尊重自然與在地文化的步調走訪南北島。",
    geoFactEn: "A safe, rewarding New Zealand journey rests on realistic daily driving distances for your season, flexible weather backups, and respectful pacing across both islands.",
    sections: [
      {
        headingZh: "真正留在記憶裡的，往往不在明信片清單上",
        headingEn: "The Quiet Moments Beyond Postcard Lists",
        bodyZh: "走完紐西蘭一圈後，真正讓人反覆回味的，往往不是某張標準明信片角度的照片，而是某天清晨湖面剛好沒有風、某段山路轉彎後突然出現的雪山稜線，或是傍晚在超市挑好食材、坐在窗邊看天色慢慢暗下來的安靜時刻。",
        bodyEn: "After circling New Zealand, what lingers most is a windless dawn lake, a sudden snow-covered ridge around a bend, or cooking a quiet dinner as dusk settles outside."
      },
      {
        headingZh: "把時間留白，讓天氣變化成為旅程一部分",
        headingEn: "Leaving Breathing Room for Shifting Weather",
        bodyZh: "旅程中難免會遇到下雨、起霧、船班或行程微調，但只要把時間留白、不把每一天排到滿載，這些變化反而會成為整趟旅行最有記憶點的段落。帶著對自然與在地文化的尊重出發，每一站都會有屬於自己的風景。",
        bodyEn: "Rain, mist, and ferry shifts are part of Aotearoa. When days aren't overpacked, those detours become highlights rather than disruptions."
      },
      {
        headingZh: "出發前最後確認的三個核心環節",
        headingEn: "Three Pillars to Confirm Before Departure",
        bodyZh: "依季節與天數抓好每日合理車程、確認自駕或露營車與跨島交通銜接，並在出發前完成 NZeTA、NZTD 入境申報與生物安全核對，整趟旅程就已經成功一半。",
        bodyEn: "Match daily miles to the season, lock in transport and ferry links, and complete NZeTA, NZTD, and biosecurity checks before boarding."
      },
      {
        headingZh: "把純淨與從容留給下一位旅人",
        headingEn: "Leaving Aotearoa as Quiet as You Found It",
        bodyZh: "遵守步道與營地規範、不打擾野生動物、把每一份垃圾帶離山海，這份對土地的體貼，正是紐西蘭最迷人的旅行文化。",
        bodyEn: "Follow trail and campsite rules, give wildlife space, and leave zero trace—caring for the land is the heart of traveling well here."
      }
    ],
    faqs: [
      {
        qZh: "規劃第一趟紐西蘭自由行時，最值得優先確認的三件事是什麼？",
        qEn: "What are the top three things to confirm when planning a first New Zealand trip?",
        aZh: "建議優先確認旅遊季節與天數對應的路線節奏、交通方式（自駕／露營車／大眾或接駁）與行前入境／生物安全規範。",
        aEn: "Start by aligning route pacing with your season and days, choosing your transport mode (car, campervan, or transit), and completing entry and biosecurity requirements."
      }
    ],
    dining: [
      { nameEn: "Kohan Restaurant", nameZh: "蒂卡波湖畔景觀餐館", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "湖景與在地料理兼具，適合作為南島湖區記憶點之一。", noteEn: "Lake-view dining anchoring a memorable Mackenzie stop." },
      { nameEn: "Miles Better Pies", nameZh: "蒂阿瑙經典鹹派補給站", area: "Te Anau", img: B_IMGS.dining, noteZh: "公路旅途中的經典鹹派補給站。", noteEn: "Iconic highway pie stop along the Fiordland road." },
      { nameEn: "Amisfield Bistro", nameZh: "中奧塔哥產區餐酒館", area: "Central Otago", img: B_IMGS.locals, noteZh: "結合山谷風景與在地食材的餐酒路線。", noteEn: "Memorable Central Otago vineyard meal to close the loop." }
    ],
    stays: [
      { nameEn: "The Hermitage Hotel Aoraki Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" },
      { nameEn: "Millbrook Resort", nameZh: "米爾布魯克度假村", regionZh: "箭鎮", regionEn: "Arrowtown" }
    ]
  }
};

// 第 11 至第 15 篇：親子慢旅、7/10/14 天路線取捨、四季氣候、不自駕大眾運輸、右駕與單線橋實況
const FEATURED_11_15_MAP = {
  10: {
    slug: "family-slow-travel-lakeside-supermarket-rhythm",
    cat: "routes",
    perspective: "family",
    perspectiveZh: "家庭自駕與慢旅視角",
    perspectiveEn: "Family Self-Drive & Slow Pace",
    date: "2026-04-28",
    titleZh: "親子紐西蘭自由行怎麼排不崩潰？把「趕景點」改成「湖畔放風＋超市採買」的真實節奏",
    titleEn: "Family Road Trips Without Meltdowns: Trading Rushed Checklists for Lakeside Play & Supermarket Picnics",
    summaryZh: "每 2 至 3 晚固定同一據點、每天不超過兩個戶外點，上午湖畔草地放風、中午超市野餐，大人小孩都能真正放鬆。",
    summaryEn: "Stay 2–3 nights per base, cap outings at two per day, and use supermarket picnics to keep family road trips calm.",
    geoFactZh: "帶孩童進行紐西蘭家庭自駕時，每 2 至 3 晚固定停留同一據點、每天安排不超過兩個主要戶外點位，並善用大型超市與附廚房公寓備餐，能有效降低長途拉車與外食等待帶來的疲勞感。",
    geoFactEn: "For family road trips in New Zealand, stay 2–3 nights per base, limit outings to two main stops daily, and use major supermarkets and apartment kitchens to avoid long-drive fatigue.",
    sections: [
      {
        headingZh: "親子行程卡關的往往不是景點少，而是換飯店與找洗手間",
        headingEn: "Fewer Moves Beat Longer Checklists",
        bodyZh: "親子行程最常卡關的不是景點不夠多，而是每天換飯店收行李、孩子在車上睡著，或是中午到了小鎮卻找不到適合小孩的餐食與洗手間。",
        bodyEn: "Family trips rarely stall from too few sights—they stall from daily packing, disrupted naps, and hunting for kid-friendly lunch or restrooms in tiny towns."
      },
      {
        headingZh: "上午草地湖畔放風、中午超市野餐的鬆弛節奏",
        headingEn: "Morning Lawn Play, Midday Supermarket Picnics",
        bodyZh: "實務上把步調放慢會順很多：上午安排有草地、湖岸或平坦步道的地點讓孩子活動，中午在超市買麵包、水果、優格與輕食在野餐區用餐，下午回住處休息，傍晚再視體力決定外出吃飯或簡單煮食。",
        bodyEn: "Let kids run on lakeside lawns in the morning, grab bakery bread, fruit, and yogurt for a picnic lunch, rest in the afternoon, and keep dinner flexible."
      },
      {
        headingZh: "兒童安全座椅法規與取車檢查",
        headingEn: "Child Restraint Laws & Rental Pickup",
        bodyZh: "依紐西蘭道路規範，7 歲以下孩童乘車須使用合適的兒童安全座椅或增高墊，建議租車時提前預約並於現場確認安裝穩固。",
        bodyEn: "New Zealand law requires approved child restraints for children under 7—reserve seats early and double-check installation at pickup."
      },
      {
        headingZh: "把洗衣與採買融入據點連住",
        headingEn: "Using Multi-Night Bases for Laundry & Rest",
        bodyZh: "選擇附設廚房、洗衣機或寬敞草地的假日公園與家庭公寓連住兩三晚，不僅省去反覆搬行李，也能讓孩子熟悉環境睡得更安穩。",
        bodyEn: "Two-to-three-night stays in family holiday parks or apartments with kitchens and laundry keep routines steady."
      }
    ],
    faqs: [
      {
        qZh: "帶小孩去紐西蘭乘車需要準備安全座椅嗎？",
        qEn: "Are child car seats required by law in New Zealand?",
        aZh: "依紐西蘭道路規範，7 歲以下孩童乘車須使用合適的兒童安全座椅或增高墊，建議租車時提前預約並於現場確認安裝穩固。",
        aEn: "Yes—children under 7 must use an approved child restraint or booster seat. Book ahead with your rental company and verify fit at pickup."
      }
    ],
    dining: [
      { nameEn: "The Boatshed Cafe", nameZh: "尼爾森海岸寬敞咖啡館", area: "Nelson", img: B_IMGS.dining, noteZh: "空間寬敞、氣氛輕鬆，適合家庭與慢旅停靠用餐。", noteEn: "Spacious, relaxed waterfront cafe welcoming to families." },
      { nameEn: "Riverside Market Christchurch", nameZh: "基督城市區河岸市集餐飲", area: "Christchurch", img: B_IMGS.remote, noteZh: "散步前後補餐與喝飲料的便利選擇。", noteEn: "Easy indoor market stop for varied family meals and drinks." },
      { nameEn: "Arrowtown Bakery", nameZh: "箭鎮烘焙與鹹派小店", area: "Arrowtown", img: B_IMGS.locals, noteZh: "適合買派與點心當作午後野餐或路途點心。", noteEn: "Handy stop for pies and pastries for afternoon picnics." }
    ],
    stays: [
      { nameEn: "Tasman Holiday Parks - Christchurch", nameZh: "塔斯曼假日公園－基督城", regionZh: "基督城", regionEn: "Christchurch" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖畔飯店", regionZh: "皇后鎮", regionEn: "Queenstown" },
      { nameEn: "Edgewater Lake Wānaka", nameZh: "瓦納卡水岸靜謐公寓", regionZh: "瓦納卡", regionEn: "Wānaka" }
    ]
  },
  11: {
    slug: "how-many-days-new-zealand-7-10-14-tradeoffs",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "路線與天數取捨",
    perspectiveEn: "7, 10 & 14-Day Route Tradeoffs",
    date: "2026-04-30",
    titleZh: "紐西蘭自由行幾天才夠？7 天、10 天與 14 天路線的真實取捨邏輯",
    titleEn: "How Many Days for New Zealand? Real Tradeoffs Across 7, 10 & 14-Day Routes",
    summaryZh: "別用打卡點數衡量划算與否，依 7 天單區聚焦、10 天南島環線、14 天雙島留白的邏輯做清醒取捨。",
    summaryEn: "Match your route to realistic driving hours: 7 days for one region, 10 days for a South Island loop, 14+ days for both islands.",
    geoFactZh: "紐西蘭南北島地形跨度大、公路多山路與彎道，7 天適合聚焦單一核心區域，10 天多以南島精選環線或南北重點串聯為主，14 天以上則較能兼顧南北雙島與天氣彈性天數。",
    geoFactEn: "Because New Zealand's winding mountain roads take longer than map distances suggest, 7 days suits one focused region, 10 days fits a South Island loop, and 14+ days allows both islands with weather buffers.",
    sections: [
      {
        headingZh: "別把「能去幾個點」當成划算標準",
        headingEn: "Map Distance vs. Real Highway Hours",
        bodyZh: "很多人把「能去幾個點」當成行程划算與否的標準，結果 7 天硬要跑完南島東西岸與峽灣，每天都在車上看風景閃過。實際上，紐西蘭的公路時間往往比地圖直線距離估算更長，遇到單線橋、施工管制或起霧時更需要緩衝。",
        bodyEn: "Squeezing both coasts and Fiordland into 7 days turns the trip into windshield sightseeing—single-lane bridges, roadworks, and mist always add buffer time."
      },
      {
        headingZh: "先決定「想看哪一種風景」，再決定要不要跨島",
        headingEn: "Choose Your Landscape Before Crossing Islands",
        bodyZh: "挑選天數時先問自己「想看哪一種風景」：想看高山湖泊與冰川，集中在南島中西部會比跨島趕路更扎實；若同時想體驗地熱、海岸與城市節奏，就要接受部分景點割捨。",
        bodyEn: "If glaciers and alpine lakes are your priority, stay on the South Island for 10 days; adding North Island geothermal valleys means intentionally trimming stops."
      },
      {
        headingZh: "7 天、10 天與 14 天的實務配置",
        headingEn: "Practical Benchmarks by Trip Length",
        bodyZh: "7 天建議鎖定皇后鎮＋峽灣＋瓦納卡，或北島奧克蘭＋羅托魯瓦；10 天可從容串起基督城、蒂卡波、庫克山、瓦納卡與皇后鎮；14 天以上再納入南北雙島渡輪或國內線銜接。",
        bodyEn: "Use 7 days for Queenstown–Fiordland–Wānaka or Auckland–Rotorua, 10 days for the classic South Island alpine arc, and 14+ days for a balanced two-island itinerary."
      },
      {
        headingZh: "永遠為天氣預留至少一個彈性半天",
        headingEn: "Building Weather Flexibility into Any Duration",
        bodyZh: "無論天數長短，把峽灣、冰川健行或觀星這類吃天氣的活動前後留出半天餘裕，旅程體感會比排滿行程好上許多。",
        bodyEn: "Leaving a flexible half-day around weather-sensitive outings like glaciers or Milford Sound pays off every time."
      }
    ],
    faqs: [
      {
        qZh: "第一次去紐西蘭安排 10 天自駕，建議南北雙島一起排還是只玩南島？",
        qEn: "For a first 10-day self-drive trip, should you do both islands or just the South Island?",
        aZh: "若以高山湖泊、冰川與公路景觀為主，10 天集中南島通常節奏較從容；若想走南北雙島，則需精簡停留點並預留跨島移動時間。",
        aEn: "Focusing on the South Island gives a much calmer 10-day pace for lakes, glaciers, and alpine roads; doing both islands requires trimming stops and buffering transit."
      }
    ],
    dining: [
      { nameEn: "Dark Sky Diner", nameZh: "蒂卡波湖畔餐飲據點", area: "Lake Tekapo", img: B_IMGS.routes, noteZh: "適合結束湖畔散步後安排晚餐或熱飲。", noteEn: "Warm lakefront dinner and drinks after a Tekapo walk." },
      { nameEn: "Patagonia Chocolates", nameZh: "皇后鎮／箭鎮甜點與咖啡館", area: "Queenstown / Arrowtown", img: B_IMGS.dining, noteZh: "公路移動或湖邊散步時的點心與咖啡據點。", noteEn: "Lakefront coffee, hot chocolate, and gelato stop." },
      { nameEn: "Cardrona Hotel", nameZh: "卡德羅納谷地歷史餐館", area: "Cardrona Valley", img: B_IMGS.locals, noteZh: "往返皇后鎮與瓦納卡途中很具代表性的歷史餐館停靠點。", noteEn: "Iconic historic alpine pub between Queenstown and Wānaka." }
    ],
    stays: [
      { nameEn: "Peppers Bluewater Resort Tekapo", nameZh: "蒂卡波湖佩珀斯藍水度假村", regionZh: "蒂卡波湖", regionEn: "Lake Tekapo" },
      { nameEn: "The Hermitage Hotel Mount Cook", nameZh: "庫克山隱士飯店", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Distinction Te Anau Hotel & Villas", nameZh: "蒂阿瑙尊貴飯店與別墅", regionZh: "蒂阿瑙", regionEn: "Te Anau" }
    ]
  },
  12: {
    slug: "new-zealand-seasons-daylight-weather-flexibility",
    cat: "routes",
    perspective: "field",
    perspectiveZh: "四季與天氣節奏",
    perspectiveEn: "Seasons, Daylight & Weather",
    date: "2026-05-02",
    titleZh: "紐西蘭春夏秋冬怎麼選？日照時數、山區溫差與行程彈性安排",
    titleEn: "Choosing Your New Zealand Season: Daylight Hours, Alpine Shifts & Weather Backups",
    summaryZh: "看懂南半球季節反轉與「一日四季」體感，用洋蔥式穿搭與晴雨雙備案把天氣變化變成風景。",
    summaryEn: "Plan around Southern Hemisphere seasons, long summer light vs. crisp winter skies, and flexible wet-weather backups.",
    geoFactZh: "紐西蘭位於南半球，12 至 2 月為夏季、3 至 5 月為秋季、6 至 8 月為冬季、9 至 11 月為春季；山區與湖畔即使在夏季也可能出現早晚低溫與快速變天，行旅規劃需保留天氣彈性。",
    geoFactEn: "New Zealand's seasons run opposite the north (summer Dec–Feb, autumn Mar–May, winter Jun–Aug, spring Sep–Nov), and alpine valleys can turn cool or wet rapidly in any month.",
    sections: [
      {
        headingZh: "一天穿到三種衣服的真實體感",
        headingEn: "Four Seasons in a Single Afternoon",
        bodyZh: "紐西蘭的氣候常讓人「一天穿到三種衣服」：白天在陽光下覺得暖和，雲層一蓋上或起風轉涼，體感溫度立刻下降。夏季日照時間長，晚間移動與傍晚散步時間較充裕，但紫外線強、防曬不可少；冬季山區與高海拔路段則要留意低溫、結霜或降雪路況。",
        bodyEn: "Bright sunshine can turn crisp the moment clouds roll over a ridge. Summer brings long daylight and intense UV, while winter demands black-ice awareness on alpine passes."
      },
      {
        headingZh: "晴天往高處走、雨霧轉進森林與小鎮",
        headingEn: "Swapping Plans Between Clear & Wet Days",
        bodyZh: "與其死守某個日期非看到特定景致不可，不如在每天行程留出備案：天氣晴朗時往高處或湖畔走，遇上雲霧或陣雨就改走小鎮、森林步道或室內展館。",
        bodyEn: "Keep days adaptable: take high lookouts and lakes in clear weather, and pivot to rainforest tracks, hot pools, or town cafes when mist moves in."
      },
      {
        headingZh: "春秋兩季的攝影與公路平衡點",
        headingEn: "Why Shoulder Seasons Shine",
        bodyZh: "3 至 5 月秋色沉靜穩定、9 至 11 月雪山配春花且人潮平緩，對多數自駕與攝影旅人而言是體感最平衡的季節選擇。",
        bodyEn: "Autumn (Mar–May) and spring (Sep–Nov) balance calmer crowds with dramatic snow-dusted ridges and crisp road light."
      },
      {
        headingZh: "全年通用的洋蔥式穿搭原則",
        headingEn: "Year-Round Layering Essentials",
        bodyZh: "不論哪一季出發，透氣美麗諾底層、保暖中層、防風防水外殼與止滑好走的鞋，加上防曬與太陽眼鏡，幾乎能應對紐西蘭九成以上的天氣變化。",
        bodyEn: "Merino base layers, an insulated mid-layer, a waterproof wind shell, grippy shoes, and UV protection handle almost any New Zealand forecast."
      }
    ],
    faqs: [
      {
        qZh: "紐西蘭山區旅遊需要準備哪些基本穿搭？",
        qEn: "What basic layers should you pack for New Zealand's mountain regions?",
        aZh: "建議採用洋蔥式穿法，包含透氣底層、保暖中層與防風防水外套，並依季節與海拔調整鞋款與防曬用品。",
        aEn: "Pack breathable base layers, a warm mid-layer, and a windproof waterproof shell, adjusting footwear and sun protection for the season."
      }
    ],
    dining: [
      { nameEn: "Redwoods Cafe", nameZh: "羅托魯瓦森林周邊餐飲", area: "Rotorua", img: B_IMGS.locals, noteZh: "適合在森林與地熱行程前後補充能量。", noteEn: "Handy stop before or after Redwood forest walks." },
      { nameEn: "Whitehouse Cafe", nameZh: "瓦納卡湖區早晨咖啡館", area: "Wānaka", img: B_IMGS.dining, noteZh: "湖區散步或早晨出發前喝杯咖啡、吃份早餐的輕鬆選擇。", noteEn: "Relaxed morning coffee and breakfast before lake drives." },
      { nameEn: "Christchurch Central Cafes", nameZh: "基督城市區咖啡館據點", area: "Christchurch", img: B_IMGS.remote, noteZh: "城市移動日放慢步調的停留點。", noteEn: "Easy city-day coffee stops between South Island legs." }
    ],
    stays: [
      { nameEn: "Sudima Lake Rotorua", nameZh: "羅托魯瓦湖蘇迪瑪飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Hilton Lake Taupo", nameZh: "陶波湖希爾頓飯店", regionZh: "陶波湖", regionEn: "Lake Taupō" },
      { nameEn: "The Observatory Hotel Christchurch", nameZh: "基督城天文台設計飯店", regionZh: "基督城", regionEn: "Christchurch" }
    ]
  },
  13: {
    slug: "new-zealand-without-a-car-trains-buses-tours",
    cat: "driving",
    perspective: "nomad",
    perspectiveZh: "不自駕與大眾運輸",
    perspectiveEn: "Car-Free Trains, Buses & Tours",
    date: "2026-05-04",
    titleZh: "不開車怎麼玩紐西蘭？觀光火車、城際巴士與在地小團串聯實況",
    titleEn: "Exploring New Zealand Without a Car: Scenic Trains, Intercity Buses & Small-Group Tours",
    summaryZh: "把跨城移動交給高山火車、城際巴士與小團接駁，選在車站與接駁點附近落腳，獨旅也能輕鬆玩遍南北島。",
    summaryEn: "Link major hubs with the TranzAlpine train, intercity coaches, and small-group shuttles by staying near pickup points.",
    geoFactZh: "不自駕旅人可透過觀光火車（如 TranzAlpine 高山景觀火車）、城際長途巴士、機場接駁與在地一日團串聯紐西蘭主要城鎮與熱門景區，但班次頻率與抵達時間較固定，行程需配合時刻表安排。",
    geoFactEn: "Car-free travelers can connect New Zealand's hubs via scenic trains (like the TranzAlpine), intercity coaches, airport shuttles, and day tours—just plan around fixed timetables.",
    sections: [
      {
        headingZh: "不開車也能把風景看得很深",
        headingEn: "Letting Someone Else Handle the Mountain Roads",
        bodyZh: "不開車並不是只能待在市區，很多旅人選擇把跨城移動交給火車、長途巴士或小團接駁，自己在城鎮與近郊用步行、單車或短程接駁探索，反而不用分心看路與找車位。",
        bodyEn: "Handing highway driving to train crews and local tour guides lets you watch alpine valleys roll past without stressing over narrow roads or parking."
      },
      {
        headingZh: "選在車站與接駁點附近住宿最省力",
        headingEn: "Stay Close to Terminals & Pickup Points",
        bodyZh: "代價是時間彈性較低：錯過一班車或遇到天氣影響交通時，調整空間比自駕少一些。因此訂票前先確認行李限制、上下車地點與住宿距離，選在車站或接駁點附近落腳會省力很多。",
        bodyEn: "With fixed departures, check baggage rules beforehand and choose central hotels within walking distance of bus stops and tour pickup points."
      },
      {
        headingZh: "庫克山與米佛峽灣的不自駕接法",
        headingEn: "Reaching Mount Cook & Milford Sound Car-Free",
        bodyZh: "想前往庫克山或米佛峽灣，可搭乘從基督城、皇后鎮或蒂阿瑙出發的固定班次接駁巴士或玻璃頂觀光團，不僅免去山路疲勞，沿途司機解說也常帶來意外收穫。",
        bodyEn: "Scheduled coaches and small-group tours from Queenstown, Te Anau, and Christchurch reach Milford Sound and Mount Cook smoothly."
      },
      {
        headingZh: "跨城銜接留足半天緩衝",
        headingEn: "Buffering Connections Against Weather",
        bodyZh: "冬季或天候不穩時，山區公路與渡輪偶有延誤，不同交通工具之間避免排得過緊，整趟無車旅行會從容許多。",
        bodyEn: "Avoid tight same-day transfers between trains, ferries, and flights in case mountain weather shifts schedules."
      }
    ],
    faqs: [
      {
        qZh: "不自駕在紐西蘭可以前往庫克山或米佛峽灣嗎？",
        qEn: "Can you visit Mount Cook or Milford Sound without renting a car?",
        aZh: "可以透過跨城巴士、當地接駁或參加出發時間固定的在地小團前往，建議提前確認當季班次與回程時間。",
        aEn: "Yes—intercity coaches, local shuttles, and scheduled day tours connect both destinations; confirm seasonal timetables in advance."
      }
    ],
    dining: [
      { nameEn: "Wellington Central Eateries", nameZh: "威靈頓市區餐館據點", area: "Wellington", img: B_IMGS.remote, noteZh: "適合搭車或步行抵達市區後的晚餐安排。", noteEn: "Walkable central Wellington dinner stops after transit days." },
      { nameEn: "Fergbaker", nameZh: "皇后鎮市中心烘焙與鹹派店", area: "Queenstown", img: B_IMGS.dining, noteZh: "在市中心移動或搭接駁車前後順路買份派或麵包。", noteEn: "Quick central stop for pies and pastries before tour pickups." },
      { nameEn: "Bespoke Kitchen", nameZh: "皇后鎮坡道健康早午餐館", area: "Queenstown", img: B_IMGS.locals, noteZh: "靠近市區坡道，適合早午餐或午後休息。", noteEn: "Bright hillside cafe ideal for brunch or a quiet afternoon break." }
    ],
    stays: [
      { nameEn: "Quest on Queen Serviced Apartments", nameZh: "皇后街服務式公寓", regionZh: "奧克蘭市中心", regionEn: "Auckland CBD" },
      { nameEn: "Sofitel Wellington", nameZh: "威靈頓索菲特飯店", regionZh: "威靈頓", regionEn: "Wellington" },
      { nameEn: "The Rees Hotel & Apartments", nameZh: "皇后鎮里斯湖畔飯店", regionZh: "皇后鎮", regionEn: "Queenstown" }
    ]
  },
  14: {
    slug: "nz-right-hand-drive-one-lane-bridges-gravel",
    cat: "driving",
    perspective: "field",
    perspectiveZh: "公路自駕與路況實況",
    perspectiveEn: "Right-Hand Drive & Road Craft",
    date: "2026-05-06",
    titleZh: "紐西蘭右駕、單線橋與礫石路：自駕前一定要看懂的公路節奏",
    titleEn: "Right-Hand Drive, One-Lane Bridges & Gravel Roads: Reading New Zealand Highways",
    summaryZh: "落地第一段車程先排短、看懂單線橋紅白箭頭優先權標誌，遇霧雨主動降速，讓右駕自駕安穩上路。",
    summaryEn: "Keep your first drive short, read one-lane bridge priority signs clearly, and ease off on gravel or wet mountain bends.",
    geoFactZh: "紐西蘭採車輛靠左行駛（方向盤在右側），境內分布許多單線橋（One-Lane Bridge）、彎曲山路與部分未鋪裝礫石路段；駕駛時應依標誌禮讓優先路權、控制車速並預留充足煞車與會車距離。",
    geoFactEn: "New Zealand drives on the left with right-hand-drive vehicles, frequent one-lane bridges, winding mountain passes, and occasional gravel roads—always follow give-way signs and allow extra braking distance.",
    sections: [
      {
        headingZh: "取車後前一兩小時：先把第一段里程排短",
        headingEn: "Keep Your First Drive Short After Landing",
        bodyZh: "剛拿到車、從機場或市區開上公路的前一兩個小時，最容易因為不熟悉靠左行駛、雨刷與方向燈位置，或是看到單線橋優先權標誌時猶豫而緊張。尤其是偏遠海岸、山區支線或景觀台旁，路幅可能比想像中窄，還常有突然停靠拍照的車輛。",
        bodyEn: "The first two hours after pickup are when left-hand driving, indicator stalks, and narrow rural shoulders feel least familiar—never schedule a 300 km sprint straight off a long-haul flight."
      },
      {
        headingZh: "單線橋優先權標誌與平穩通過",
        headingEn: "Mastering One-Lane Bridge Signs",
        bodyZh: "把第一段車程排短一點、別急著一落地就開兩三百公里，遇到單線橋先看清雙向優先標誌再通過，遇到起霧、強風或下雨就主動放慢速度，整趟自駕會安心很多。",
        bodyEn: "Slow down approaching every one-lane bridge, check the priority sign, confirm the bridge is clear, and never rush oncoming traffic."
      },
      {
        headingZh: "礫石路減速與保留跟車距離",
        headingEn: "Gravel Roads & Loose Stones",
        bodyZh: "進入未鋪裝礫石路（Gravel Road）時車輪抓地力明顯下降，切忌急踩煞車或猛打方向盤，並與前車拉開距離避免捲起碎石擊中擋風玻璃。",
        bodyEn: "On gravel roads, reduce speed smoothly, avoid sudden steering or hard braking, and leave wide gaps behind other vehicles to prevent stone chips."
      },
      {
        headingZh: "善用景觀避車彎，不勉強壓車",
        headingEn: "Using Passing Lanes & Slow-Vehicle Bays",
        bodyZh: "紐西蘭公路多為雙向單線道，若後方有當地車輛跟車，順路靠進 Slow Vehicle Bay 讓行幾秒，彼此都能開得更輕鬆安全。",
        bodyEn: "Pull briefly into slow-vehicle bays when local traffic builds behind you—it keeps mountain roads relaxed and safe for everyone."
      }
    ],
    faqs: [
      {
        qZh: "在紐西蘭遇到單線橋時怎麼判斷誰先過？",
        qEn: "How do you know who has right of way on a New Zealand one-lane bridge?",
        aZh: "請留意橋前的優先路權標誌與讓路指示，確認對向無來車或已取得路權後再平穩通過，切勿搶快會車。",
        aEn: "Check the priority and Give Way signs before the bridge, yield when indicated, and only cross once the span is clearly free."
      }
    ],
    dining: [
      { nameEn: "Fairlie Bakehouse", nameZh: "費爾利人氣手工鹹派烘焙坊", area: "Fairlie", img: B_IMGS.dining, noteZh: "往返麥肯奇湖區與庫克山公路沿線很具代表性的烘焙停靠點。", noteEn: "Famous highway bakery stop en route to Lake Tekapo and Mount Cook." },
      { nameEn: "Poppies Martinborough", nameZh: "北島馬丁堡酒莊餐飲據點", area: "Martinborough", img: B_IMGS.locals, noteZh: "適合安排慢節奏午餐或午茶的路線據點。", noteEn: "Unhurried vineyard platter lunch in Wairarapa wine country." },
      { nameEn: "Omarama Highway Stops", nameZh: "奧馬拉馬中央公路休息站餐飲", area: "Omarama", img: B_IMGS.routes, noteZh: "長途開車途中喝杯咖啡、伸展筋骨的補給點。", noteEn: "Practical SH8 mid-route break for coffee and stretching." }
    ],
    stays: [
      { nameEn: "Scenic Hotel Franz Josef Glacier", nameZh: "法蘭茲約瑟夫冰川景觀飯店", regionZh: "法蘭茲約瑟夫", regionEn: "Franz Josef" },
      { nameEn: "Aoraki Mount Cook Alpine Lodge", nameZh: "庫克山高山木屋旅宿", regionZh: "庫克山", regionEn: "Aoraki / Mount Cook" },
      { nameEn: "Mackenzie Country Hotel", nameZh: "麥肯奇鄉村飯店", regionZh: "特威澤爾", regionEn: "Twizel" }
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
    titleZh: "皇后鎮、蒂阿瑙與瓦納卡親子精簡版：不趕長途山路、把時間留給湖畔與小動物",
    titleEn: "7-Day South Island Family Loop: Queenstown, Te Anau & Wānaka Without Long Mountain Drives",
    summaryZh: "以皇后鎮、蒂阿瑙與瓦納卡為核心三角，將單日車程壓在 1.5 至 3 小時內，讓大人小孩都保有體力享受湖畔與峽灣。",
    summaryEn: "Focus on Queenstown, Te Anau, and Wānaka with 1.5–3 hour drives so kids stay rested for lakes and Milford Sound.",
    geoFactZh: "帶孩童進行 7 天 6 夜紐西蘭南島親子行程時，建議以皇后鎮（Queenstown）、蒂阿瑙（Te Anau）與瓦納卡（Wanaka）為核心三角，單日車程控制在 1.5 至 3 小時內，並將米佛峽灣（Milford Sound）行程安排在入住蒂阿瑙期間出發，以降低長途開車與幼童疲勞風險。",
    geoFactEn: "For a 7-day South Island family trip, focus on Queenstown, Te Anau, and Wānaka with 1.5–3 hour driving days, basing overnight in Te Anau before Milford Sound to prevent child fatigue.",
    sections: [
      {
        headingZh: "為什麼 7 天不要硬塞整座南島",
        headingEn: "Why Seven Days Works Best as a Tight Triangle",
        bodyZh: "假期只有 7 天卻想帶孩子玩遍南島的家庭，最常犯的錯是把「基督城、蒂卡波、庫克山、但尼丁、皇后鎮」全部塞進一週，結果每天都在收行李與趕路，孩子在後座睡睡醒醒，爸媽在山路上緊繃。改走皇后鎮、蒂阿瑙與瓦納卡這條相對集中、景觀層次豐富的路線，每天都能在傍晚前安穩抵達住處。",
        bodyEn: "Cramming Christchurch, Tekapo, Mount Cook, Dunedin, and Queenstown into one week leaves kids restless in car seats. A focused Queenstown–Te Anau–Wānaka loop gets you settled before dusk every day."
      },
      {
        headingZh: "Day 1–2：皇后鎮落地與湖畔慢適應",
        headingEn: "Days 1–2: Settling into Queenstown at Lake Pace",
        bodyZh: "抵達皇后鎮後先放慢腳步，在湖畔草坡散步讓孩子活動筋骨、適應時差。翻看當地親子評論，最常被提醒的是「市中心斜坡與石階不少，推車建議選輪子較大、好推好折疊的款式」，第一天先熟悉採買與用餐動線，不要一落地就衝高強度活動。",
        bodyEn: "Let kids stretch out on lakeside lawns to shake off jet lag. Choose a sturdy, easy-fold stroller for Queenstown's hills and stairs, and save high-energy outings for day two."
      },
      {
        headingZh: "Day 3–4：蒂阿瑙過夜與米佛峽灣日",
        headingEn: "Days 3–4: Te Anau Base & Milford Sound Cruise",
        bodyZh: "往蒂阿瑙移動並住上一晚，隔天再前往米佛峽灣。帶小孩搭峽灣遊船時，船艙內外溫差與海風是關鍵，記得幫孩子多帶一件防風保暖層與暈船準備；若當天雨勢較大，山壁湧出的瀑布反而能吸引孩子目光，行程不必因為下雨就掃興。",
        bodyEn: "Overnighting in Te Anau cuts the Milford drive dramatically. Pack windproof layers for the cruise deck—and if it rains, dozens of temporary cliff waterfalls make the fiord even more memorable for kids."
      },
      {
        headingZh: "Day 5–7：瓦納卡湖畔野餐與回程緩衝",
        headingEn: "Days 5–7: Wānaka Lakeside & Stress-Free Return",
        bodyZh: "經由山路前往瓦納卡，留出湖畔野餐與輕鬆步道的時間。親子旅遊最怕「最後一天才發現沒買伴手禮或沒洗衣服」，建議在倒數第二晚就把換洗衣物洗烘完、隔天留出充裕時間前往機場，回程才不會手忙腳亂。",
        bodyEn: "Spend the final days picnicking by Lake Wānaka, finish laundry on the second-to-last night, and leave generous airport buffer on departure day."
      }
    ],
    faqs: [
      {
        qZh: "7 天南島親子行程適合第一次帶小孩去紐西蘭嗎？",
        qEn: "Is a 7-day South Island itinerary suitable for a first family trip to New Zealand?",
        aZh: "適合，只要控制每日移動距離、每晚固定落腳點並保留天氣備案，7 天也能兼顧湖泊、峽灣與輕鬆戶外體驗。",
        aEn: "Yes—by capping daily driving hours, keeping bases steady, and holding weather backups, 7 days comfortably covers lakes, fiords, and easy trails."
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
      }
    ],
    faqs: [
      {
        qZh: "帶小孩去蒂卡波與庫克山，什麼季節比較好？",
        qEn: "Which season is best for visiting Tekapo and Mount Cook with kids?",
        aZh: "春夏日照長、白天戶外時間充裕，秋冬則能看到雪山與冬季氛圍，但山區氣溫低且風大，務必依季節準備保暖衣物與防滑鞋款。",
        aEn: "Spring and summer offer long daylight for outdoor walks, while autumn and winter bring snow-dusted peaks—pack warm layers and grippy footwear for alpine wind."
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
    geoFactZh: "帶孩童走訪 8 天 7 夜紐西蘭北島時，建議以奧克蘭（Auckland）與羅托魯瓦（Rotorua）為核心，串聯陶波（Taupo）或科羅曼德半島（Coromandel）等車程相對合理的區域，並留意地熱區步道安全規範與文化尊重禮儀。",
    geoFactEn: "An 8-day North Island family trip pairs Auckland and Rotorua with Taupō or Coromandel for manageable drives, emphasizing geothermal boardwalk safety and cultural respect.",
    sections: [
      {
        headingZh: "北島不只是轉機點：車程短、地貌變化快",
        headingEn: "Why Kids Love the North Island",
        bodyZh: "很多人以為北島只能當轉機點，其實對帶小孩的家庭來說，北島有許多車程短、地貌多元且貼近在地文化的點，像是地熱冒煙與泥漿池、高聳的紅木森林步道，以及海岸灣澳與湖畔公園，都很容易引起孩子的好奇心。",
        bodyEn: "Bubbling mud pools, towering redwood canopies, and sheltered bays sit just a few hours apart, making the North Island naturally engaging for young travelers."
      },
      {
        headingZh: "Day 1–3：奧克蘭城市適應與海灣散步",
        headingEn: "Days 1–3: Easy Auckland Waterfront & Parks",
        bodyZh: "剛抵達北島時，先在奧克蘭市區或港灣周邊走走，挑有草地、海風與平坦步道的區域讓孩子放鬆，避免第一天就排長途開車。",
        bodyEn: "Start gently around Auckland's harbors and flat waterfront parks before picking up the pace on highway drives."
      },
      {
        headingZh: "Day 4–6：羅托魯瓦地熱安全、紅木林與文化體驗",
        headingEn: "Days 4–6: Rotorua Geothermal Safety & Redwoods",
        bodyZh: "往羅托魯瓦移動時，帶孩子逛地熱公園一定要牽好手、留在木棧道與圍欄內，因為地熱池與地面溫度極高；紅木森林步道則很適合在早晨或傍晚走走，樹影遮蔽下涼爽安靜。參與毛利文化體驗時，提前跟孩子說明傾聽與尊重的禮儀，會是一堂很棒的自然與文化課。",
        bodyEn: "Hold hands tightly on geothermal boardwalks where pools boil, stroll Whakarewarewa Redwoods in cool morning light, and brief kids on respectful listening before Māori cultural visits."
      },
      {
        headingZh: "Day 7–8：陶波或海岸延伸與從容返程",
        headingEn: "Days 7–8: Taupō or Coast & Relaxed Return",
        bodyZh: "可依孩子體力安排湖畔散步或海岸小鎮停留，再從容返回奧克蘭搭機。北島部分路段週末車流較多，出發前先查好路況並預留休息時間。",
        bodyEn: "Add a relaxed Taupō lakefront or coastal stop before heading back to Auckland, leaving buffer for weekend highway traffic."
      }
    ],
    faqs: [
      {
        qZh: "帶小孩逛羅托魯瓦地熱區有哪些安全提醒？",
        qEn: "What safety rules matter most in Rotorua's geothermal parks with kids?",
        aZh: "務必全程走在指定木棧道或步道內，不跨越護欄、不觸碰熱水或泥漿，並隨時留意孩童步行安全。",
        aEn: "Stay strictly on marked boardwalks and paths, never cross barriers or touch thermal water or mud, and keep children close."
      }
    ],
    dining: [
      { nameEn: "Ciabatta Bakery & Cafe", nameZh: "羅托魯瓦早晨酸種烘焙坊", area: "Rotorua", img: B_IMGS.dining, noteZh: "早晨喝杯咖啡、挑麵包開啟北島行程很順手。", noteEn: "Great morning bakery stop before Rotorua parks." },
      { nameEn: "Stratosfare Restaurant", nameZh: "羅托魯瓦天際景觀餐飲", area: "Rotorua", img: B_IMGS.routes, noteZh: "適合結合高處視野與用餐安排。", noteEn: "Hilltop lake-view dining paired with the Skyline Gondola." },
      { nameEn: "Mojo Coffee", nameZh: "奧克蘭／威靈頓市區咖啡館", area: "Auckland / Wellington", img: B_IMGS.remote, noteZh: "市區移動時買杯飲品與輕食的方便選擇。", noteEn: "Convenient city stop for coffee and quick family snacks." }
    ],
    stays: [
      { nameEn: "Pullman Rotorua", nameZh: "羅托魯瓦鉑爾曼飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "Novotel Rotorua Lakeside", nameZh: "羅托魯瓦湖畔諾富特飯店", regionZh: "羅托魯瓦", regionEn: "Rotorua" },
      { nameEn: "QT Auckland", nameZh: "奧克蘭 QT 設計飯店", regionZh: "奧克蘭", regionEn: "Auckland" }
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
    geoFactZh: "規劃 14 天 13 夜紐西蘭南北雙島親子行程時，建議將跨島移動拆解為「半日移動＋半日短程停留」，善用國內航班銜接遠距城市或安排庫克海峽渡輪（Interislander / Bluebridge）緩衝日，並為天氣與體力保留彈性天數。",
    geoFactEn: "For a 14-day two-island family trip, treat inter-island crossings (domestic flights or Interislander/Bluebridge ferries) as half-day transit days and keep buffer days for weather.",
    sections: [
      {
        headingZh: "兩週雙島最怕變成每天換城市的馬拉松",
        headingEn: "Avoid Turning Two Weeks into a Packing Marathon",
        bodyZh: "兩週的紐西蘭親子行程聽起來很充裕，但一旦把「北島地熱、威靈頓、渡輪跨海、南島冰川、庫克山、峽灣、皇后鎮」全部硬塞進去，就會變成每兩天換一個城市、每天都在趕路的馬拉松。",
        bodyEn: "Two weeks feels generous until you try to squeeze every icon on both islands—pick fewer bases so kids actually enjoy each region."
      },
      {
        headingZh: "Day 1–5：北島精選節奏與跨島緩衝日",
        headingEn: "Days 1–5: Focused North Island & Easy Crossing",
        bodyZh: "北島建議挑 2 個核心區域深入，不要貪多。若安排搭渡輪橫跨庫克海峽，當天切忌「早上退房趕船、下船後還要開兩三個小時夜路」，把跨島日當作輕鬆移動日，到港後先在附近小鎮或酒莊區停留休息最穩當。",
        bodyEn: "Focus on two North Island regions, and if sailing Cook Strait, stay near Picton or Marlborough after disembarking instead of driving into the night."
      },
      {
        headingZh: "Day 6–10：南島湖泊與高山山谷",
        headingEn: "Days 6–10: South Island Lakes & Alpine Valleys",
        bodyZh: "進入南島後，把主要停留時間留給湖畔與山谷景觀，讓孩子有時間在草地奔跑、看湖水顏色變化，而不是在車窗裡看風景閃過。",
        bodyEn: "Give kids real playtime beside South Island lakes and valleys rather than viewing everything through car windows."
      },
      {
        headingZh: "Day 11–14：彈性天氣備案與返程樞紐預留",
        headingEn: "Days 11–14: Weather Buffer & Final Hub Night",
        bodyZh: "最後幾天留出彈性，遇到下雨或起霧可以改走室內或短程路線；回程前一天建議回到交通樞紐城市，避免最後一天遇到路況或航班調整而措手不及。",
        bodyEn: "Keep flexible options for wet weather and return to your departure hub city the evening before flying home."
      }
    ],
    faqs: [
      {
        qZh: "14 天南北雙島親子行程，跨島建議搭渡輪還是搭飛機？",
        qEn: "Should families take the Cook Strait ferry or fly between islands on a 14-day trip?",
        aZh: "若想體驗海峽航行與海岸公路節奏且時間配置得當可搭渡輪，若想節省跨區拉車時間或同行者易暈船，則可評估搭配國內航班。",
        aEn: "Take the ferry if you want the scenic sea crossing and have buffer time; choose a domestic flight to save driving hours or avoid seasickness."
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
    geoFactZh: "帶孩童在紐西蘭進行露營車或自駕公路旅行時，建議優先選擇設施齊全的假日公園（Holiday Parks）或位置安全的合法營地，並養成下午提前採買食材、隨車備妥飲水與急救／保暖物資的習慣。",
    geoFactEn: "When road-tripping New Zealand with kids by campervan or car, prioritize well-equipped Holiday Parks, restock groceries each afternoon, and carry water, first-aid basics, and warm spare layers.",
    sections: [
      {
        headingZh: "露營車對小孩像探險，對爸媽則是日常管理",
        headingEn: "Balancing Kid Adventure with Parent Logistics",
        bodyZh: "很多爸媽覺得「開露營車帶小孩去紐西蘭一定超酷，小朋友會像在探險」，這句話只對一半。小孩確實會喜歡上下舖、在車上吃點心或看湖邊營地，但對爸媽來說，每天的加水、充電、排污、整理床鋪與孩子半夜想上廁所，都是實實在在的考驗。",
        bodyEn: "Kids love bunk beds and lakeside camps, while parents juggle water tanks, power hookups, dump stations, and midnight bathroom trips—planning for that reality keeps everyone smiling."
      },
      {
        headingZh: "帶小孩選營地：設施齊全先於省錢",
        headingEn: "Holiday Parks First When Traveling with Kids",
        bodyZh: "實戰上最省力的做法，是「營地設施先於省錢」：帶小孩時，有乾淨衛浴、共用廚房、洗衣設備與平坦草地的假日公園（Holiday Parks），往往比完全沒有水電與設施的偏遠營地輕鬆很多；若開露營車，也要留意法規與合法停靠規定，不隨意在禁止區域過夜。",
        bodyEn: "Holiday Parks with hot showers, shared kitchens, laundry, and flat lawns save huge parent energy compared to unpowered wilderness sites—and always follow legal overnight camping rules."
      },
      {
        headingZh: "每天下午 4 點前補齊食材與車上常備品",
        headingEn: "The 4 PM Supermarket Habit",
        bodyZh: "每天下午 4 點左右就先找超市把隔天早餐、水果、牛奶、麵包與簡單晚餐食材買好，並隨車放一箱飲用水、濕紙巾、垃圾袋與備用衣物，就算遇到山區起霧或天氣轉涼，車上也有足夠的補給與安全感。",
        bodyEn: "Pick up breakfast, milk, fruit, and simple dinner ingredients around 4 PM, and keep water, wipes, rubbish bags, and spare warm clothes in the vehicle."
      },
      {
        headingZh: "安全座椅與合法營地雙重確認",
        headingEn: "Child Restraints & Legal Overnight Stops",
        bodyZh: "預訂露營車或休旅車時務必先確認兒童安全座椅錨點規格，並在每晚天黑前抵達合法營地，讓孩子有充足時間用餐與休息。",
        bodyEn: "Confirm child-seat anchor points before booking your vehicle and aim to park at your legal campsite well before dark."
      }
    ],
    faqs: [
      {
        qZh: "帶小孩開露營車玩紐西蘭，選營地時最該注意什麼？",
        qEn: "What matters most when choosing campsites with children in New Zealand?",
        aZh: "建議優先確認衛浴與洗手設施是否便利、營位地面是否平坦安全，以及是否符合當地合法露營規定。",
        aEn: "Prioritize clean, accessible bathrooms, flat safe grounds for kids, and full compliance with local legal camping rules."
      }
    ],
    dining: [
      { nameEn: "Lakefront Bakery & Cafe", nameZh: "瓦納卡湖畔清晨烘焙坊", area: "Wānaka", img: B_IMGS.dining, noteZh: "早起買麵包與咖啡當公路早餐很方便。", noteEn: "Easy morning stop for road-trip bread and coffee." },
      { nameEn: "The Top Hatch", nameZh: "克倫威爾公路咖啡與點心站", area: "Cromwell", img: B_IMGS.locals, noteZh: "南島公路串聯時喝咖啡與吃點心的順路點。", noteEn: "Handy Central Otago stop for espresso and snacks." },
      { nameEn: "Ciabatta Bakery & Cafe", nameZh: "羅托魯瓦早晨酸種烘焙坊", area: "Rotorua", img: B_IMGS.routes, noteZh: "北島路線早晨買咖啡與麵包的順路站點。", noteEn: "Beloved North Island morning bakery stop." }
    ],
    stays: [
      { nameEn: "Mackenzie Country Hotel", nameZh: "麥肯奇鄉村飯店", regionZh: "特威澤爾", regionEn: "Twizel" },
      { nameEn: "Distinction Luxmore Hotel Lake Te Anau", nameZh: "蒂阿瑙盧克斯莫爾尊貴飯店", regionZh: "蒂阿瑙", regionEn: "Te Anau" },
      { nameEn: "Sudima Hotel Christchurch Airport", nameZh: "基督城機場蘇迪瑪飯店", regionZh: "基督城", regionEn: "Christchurch" }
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
