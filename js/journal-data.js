/**
 * NEXT STOP: NEW ZEALAND — 40 High-Search Editorial Journal Articles
 * 8 大主題分類（含全部文章）＋中英雙語標題、摘要與可展開閱讀段落。
 */

window.JOURNAL_CATEGORIES = [
  { id: "all", zh: "全部文章", en: "All Articles" },
  { id: "flights", zh: "出發與轉機貴賓室", en: "Flights & Lounges" },
  { id: "routes", zh: "行程與天數取捨", en: "Routes & Pacing" },
  { id: "driving", zh: "公路自駕與天氣", en: "Self-Drive & Weather" },
  { id: "camper", zh: "露營車與營地", en: "Campervans & Camps" },
  { id: "remote", zh: "遠端旅居慢活", en: "Remote Stay" },
  { id: "locals", zh: "在地角落觀察", en: "Locals' Corners" },
  { id: "dining", zh: "餐飲與米其林筆記", en: "Dining & Michelin" }
];

const JIMG = {
  a: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=900&q=80",
  b: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=900&q=80",
  c: "https://images.unsplash.com/photo-1600208669687-f19af3638cb9?auto=format&fit=crop&w=900&q=80",
  d: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=80",
  e: "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=900&q=80",
  f: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
  g: "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=900&q=80",
  h: "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=900&q=80"
};

window.JOURNAL_ARTICLES = [
  // --- Featured 3 Full Long-Form Articles (Linked with Homepage) ---
  {
    id: 1, featured: true, cat: "routes", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.a,
    titleZh: "南島十天自駕復盤：哪些點值得多留一晚，哪些路段可以果斷跳過",
    titleEn: "10-Day South Island Drive Review: Where to Stay Longer & What to Skip",
    excerptZh: "從基督城出發繞行南島一圈後，回頭檢視每日車程、停留天數與真正讓人想再訪的城鎮。",
    excerptEn: "Looking back after a full Christchurch loop—honest notes on daily drive times, overnight pacing, and towns worth lingering in.",
    sectionsZh: [
      { h: "一、把多餘的過夜天數留給庫克山與蒂阿瑙", p: "實際走完一圈後，最值得連住兩晚的是庫克山谷與蒂阿瑙。庫克山天氣變化極快，兩晚配置可把晴天留給胡克谷步道；蒂阿瑙則是進入米佛峽灣最從容的起點，清晨七點半出發就能避開大型遊覽車。" },
      { h: "二、哪些路段可以果斷簡化", p: "假期只有十天時，不必硬把但尼丁與奧瑪魯全數塞進同一圈。將里程集中在 8 號公路、瓦納卡與 94 號峽灣公路，每天車程壓在 3.5 小時內，反而能遇見更多路邊晨霧與光影。" },
      { h: "三、基督城進、皇后鎮出的時間取捨", p: "落地首晚在基督城調時差，最後從皇后鎮直飛離境省下一整天重複車程，是十天行程中最有感的節奏優化。" }
    ],
    sectionsEn: [
      { h: "1. Give Extra Nights to Mt Cook and Te Anau", p: "Two nights in Mt Cook Valley protect your alpine walks against sudden weather shifts, while basing in Te Anau lets you catch pre-9 AM Milford Sound cruises ahead of tour coaches." },
      { h: "2. What to Trim Without Regret", p: "With ten days, skip cramming Dunedin into the same loop. Focusing on SH8, Wānaka, and SH94 keeps daily drives under 3.5 hours." },
      { h: "3. Smart Open-Jaw Routing", p: "Arrive in Christchurch and depart from Queenstown to avoid repeating a full day's drive north." }
    ]
  },
  {
    id: 2, cat: "driving", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.b,
    titleZh: "在紐西蘭開車遇上起霧與側風那天：我們怎麼調整隔天行程",
    titleEn: "The Day Fog & Crosswinds Hit Our Drive: How We Adjusted the Next Day",
    excerptZh: "面對南阿爾卑斯山區突如其來的濃霧與強側風，如何重新排序步道、冰川與住宿節奏。",
    excerptEn: "When sudden Southern Alps fog and crosswinds rolled in, here is how we reshuffled hikes, glaciers, and driving legs.",
    sectionsZh: [
      { h: "一、林迪斯隘口與普卡基湖畔的現場實況", p: "過了特威澤爾後側風明顯增強，查看 MetService 山區預報發現羅伊峰稜線陣風超過每小時 65 公里，我們決定立刻取消登頂計畫。" },
      { h: "二、把高海拔步道換成湖岸與林間路線", p: "改走瓦納卡湖畔平緩碎石道與鑽石湖低海拔觀景台，樹林天然擋住了大部分側風，下午四點雲開時反而拍到山頭新雪。" },
      { h: "三、每三到四天預留半天彈性緩衝", p: "不要把兩項高度仰賴晴天的活動緊貼在前後兩天，並每天出門前看一眼 NZTA 公路即時路況。" }
    ],
    sectionsEn: [
      { h: "1. Reading Conditions Along Lindis Pass", p: "Crosswinds picked up sharply past Twizel and MetService showed 65 km/h ridge gusts on Roy's Peak, prompting an early pivot." },
      { h: "2. Swapping Exposed Ridges for Sheltered Trails", p: "Lower lakeside tracks and forested viewpoints sheltered us from the wind while afternoon clearing revealed fresh snow." },
      { h: "3. Half-Day Weather Buffers", p: "Avoid stacking two weather-sensitive outings back-to-back and check NZTA updates each morning." }
    ]
  },
  {
    id: 3, cat: "dining", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.c,
    titleZh: "紐西蘭超市與公路餐桌筆記：旅途中最真實的日常補給方式",
    titleEn: "New Zealand Supermarkets & Road-Trip Meals: Everyday Resupply Notes",
    excerptZh: "整理 PAK'nSAVE、Woolworths 與小鎮烘焙坊的採買節奏，在長途公路上吃得簡單又踏實。",
    excerptEn: "Balancing PAK'nSAVE stock-ups, Woolworths stops, and small-town bakeries for simple, grounding meals on the highway.",
    sectionsZh: [
      { h: "一、三大超市的採買分工", p: "剛落地基督城或皇后鎮法蘭克頓區先在 PAK'nSAVE 買齊飲用水與基本乾糧；進入偏遠小鎮後再以 Woolworths 或 Four Square 補充生鮮。" },
      { h: "二、公路小鎮烘焙坊與簡易午餐", p: "鄉間烘焙坊清晨六點半即開門，一顆熱騰騰的鹿肉派配優格與奇異果，在湖邊野餐桌享用最貼近當地節奏。" },
      { h: "三、晚餐自煮與保冷袋準備", p: "首日買一個折疊保冷袋與基本調味料，傍晚十五分鐘即可煎好草飼牛排配烤蔬菜。" }
    ],
    sectionsEn: [
      { h: "1. Dividing Groceries Across Supermarkets", p: "Stock up on basics at PAK'nSAVE in major hubs, then top up fresh produce at Woolworths or local Four Square stores." },
      { h: "2. Small-Town Bakeries for Road Lunches", p: "A warm venison or salmon pie with fruit at a lakeside picnic table beats rushing into crowded tourist cafés." },
      { h: "3. Simple Evening Cooking", p: "A foldable cooler bag and basic seasoning let you cook local grass-fed steak and greens in fifteen minutes." }
    ]
  },

  // --- Flights & Lounges (5) ---
  { id: 4, cat: "flights", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.a, titleZh: "台北、香港與新加坡飛紐西蘭航線與轉機時間比較", titleEn: "Comparing Asia to New Zealand Flight Routes & Layovers", excerptZh: "比較直飛奧克蘭與經雪梨、墨爾本、布里斯本轉機的總耗時與過境海關細節。", excerptEn: "Weighing direct Auckland flights against Australian transit hubs and baggage rules." },
  { id: 5, cat: "flights", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.e, titleZh: "歐美出發飛往南島：洛杉磯、舊金山與溫哥華轉機實況", titleEn: "Flying from North America to New Zealand: Hub Timing Notes", excerptZh: "長程夜班機抵達奧克蘭後的國內線轉乘緩衝時間建議。", excerptEn: "Buffer times needed for Auckland international-to-domestic transfers after long-haul flights." },
  { id: 6, cat: "flights", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.g, titleZh: "奧克蘭機場國際與國內航廈貴賓室實測筆記", titleEn: "Auckland Airport International & Domestic Lounge Notes", excerptZh: "比較 Strata、Air New Zealand 貴賓室淋浴間排隊時段與餐飲品質。", excerptEn: "Shower availability, peak hours, and food quality across Auckland's main lounges." },
  { id: 7, cat: "flights", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.d, titleZh: "紐西蘭國內線手提與托運行李規定觀察（Air NZ 與 Jetstar）", titleEn: "NZ Domestic Baggage Realities: Air New Zealand vs. Jetstar", excerptZh: "國內線隨身 7 公斤秤重嚴格度與臨時加購行李的現場差異。", excerptEn: "How strictly 7 kg carry-on limits are enforced on domestic hops." },
  { id: 8, cat: "flights", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.f, titleZh: "紅眼航班落地基督城第一天：不疲勞的時差調整節奏", titleEn: "Landing in Christchurch on a Red-Eye: A Calm First Day", excerptZh: "為何強烈建議首晚先住市區，別在剛下飛機就直衝三小時山路。", excerptEn: "Why staying night one in Christchurch beats driving three hours jet-lagged." },

  // --- Routes & Pacing (5 more) ---
  { id: 9, cat: "routes", readZh: "7 分鐘閱讀", readEn: "7 min read", img: JIMG.d, titleZh: "紐西蘭南北島季節決策模型：11 月至 4 月怎麼選？", titleEn: "Choosing Your Season: Nov to Apr Across North & South Islands", excerptZh: "從魯冰花期、盛夏日照、箭鎮秋色到高山步道開關時間一次對照。", excerptEn: "Comparing lupin blooms, peak summer daylight, autumn colours, and track openings." },
  { id: 10, cat: "routes", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.c, titleZh: "米佛峽灣該從皇后鎮當天來回，還是住一晚蒂阿瑙？", titleEn: "Milford Sound: Queenstown Day Trip vs. Overnight in Te Anau", excerptZh: "從單程車時、荷馬隧道管制到早班船光線的實際時間軸比較。", excerptEn: "Hour-by-hour comparison of drive fatigue, tunnel queues, and morning cruise light." },
  { id: 11, cat: "routes", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.e, titleZh: "不自駕也能深入南島：InterCity 巴士與 TranzAlpine 火車串聯", titleEn: "Car-Free South Island: Linking InterCity Coaches & TranzAlpine", excerptZh: "實測無車旅人在基督城、蒂卡波、庫克山與皇后鎮之間的班次銜接。", excerptEn: "Practical timetables for exploring major South Island hubs without a rental car." },
  { id: 12, cat: "routes", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.h, titleZh: "北島 5 天值得去嗎？羅托魯瓦、懷托摩與湯加里羅取捨", titleEn: "Is 5 Days in the North Island Worth It? Route Trade-Offs", excerptZh: "針對 14 天雙島旅人分析北島哪些地貌在南島看不到。", excerptEn: "Which volcanic and cultural landscapes make a North Island leg distinct." },
  { id: 13, cat: "routes", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.g, titleZh: "冬季（6 至 9 月）南島行程怎麼排？滑雪與觀星的平衡", titleEn: "Winter (Jun–Sep) South Island Pacing: Ski & Dark Skies", excerptZh: "日照縮短至九小時後的每日車程上限與冬季封路應變。", excerptEn: "Adjusting daily drive limits for shorter winter daylight and alpine snow." },

  // --- Self-Drive & Weather (5 more) ---
  { id: 14, cat: "driving", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.b, titleZh: "第一次右駕不緊張：單線橋、圓環與 8 號公路現場筆記", titleEn: "First-Time Right-Hand Drive: Bridges, Roundabouts & SH8", excerptZh: "整理南島最常見的交通標誌與鄉間讓車禮儀。", excerptEn: "Essential road signs and passing etiquette on South Island highways." },
  { id: 15, cat: "driving", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.d, titleZh: "紐西蘭租車保險怎麼看？擋風玻璃、輪胎與碎石路條款", titleEn: "Reading NZ Rental Insurance: Windscreens, Tyres & Gravel", excerptZh: "比較租車公司零自負額方案與第三方保險的理賠流程差異。", excerptEn: "Comparing zero-excess policies vs. third-party coverage on unsealed roads." },
  { id: 16, cat: "driving", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.c, titleZh: "庫克海峽渡輪（Interislander 與 Bluebridge）車輛登船實況", titleEn: "Cook Strait Ferries: Boarding with a Vehicle", excerptZh: "威靈頓與皮克頓碼頭報到時間、海象搖晃度與租車換車選擇。", excerptEn: "Check-in windows, sea swells, and rental swap options across Cook Strait." },
  { id: 17, cat: "driving", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.e, titleZh: "冬季雪鏈（Snow Chains）什麼時候真的要裝？", titleEn: "Winter Snow Chains: When Passes Actually Require Them", excerptZh: "皇冠山脈、林迪斯隘口與米佛公路的雪鏈強制檢查實況。", excerptEn: "Where alpine passes enforce chain carriage and how to practice fitting them." },
  { id: 18, cat: "driving", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.h, titleZh: "北島電子過路費與鄉間自助加油站操作紀錄", titleEn: "North Island Toll Roads & Unattended Fuel Pumps", excerptZh: "避免忘繳電子過路費罰單，以及 Gull 與 Waitomo 預授權刷卡步驟。", excerptEn: "Paying NZTA tolls online and using pay-at-pump rural stations smoothly." },

  // --- Campervans & Camps (5) ---
  { id: 19, cat: "camper", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.b, titleZh: "紐西蘭露營車綠卡（Green Warrant）固定式馬桶新制解析", titleEn: "New Zealand's Green Warrant Fixed-Toilet Campervan Rules", excerptZh: "看懂合法自由露營門檻，避免誤停受罰。", excerptEn: "What the updated self-contained certification means for Freedom Camping." },
  { id: 20, cat: "camper", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.a, titleZh: "DOC 國家公園營地 vs. 假日公園（Holiday Parks）實住比較", titleEn: "DOC Campsites vs. Holiday Parks: Real-World Comparison", excerptZh: "從湖畔景觀、充電樁、熱水淋浴到家庭廚房設施的取捨。", excerptEn: "Balancing raw lakeside scenery against powered sites and hot showers." },
  { id: 21, cat: "camper", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.d, titleZh: "露營車一定比租汽車住旅館省嗎？旺季實際花費試算", titleEn: "Campervan vs. Car + Motels: Peak-Season Cost Breakdown", excerptZh: "把油資、插電營位費與車價全數攤開後的真實數字。", excerptEn: "Honest math including fuel, powered site fees, and summer hire rates." },
  { id: 22, cat: "camper", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.g, titleZh: "露營車排汙（Dump Station）與冬季車內暖氣操作筆記", titleEn: "Dump Stations & Overnight Heating in a Campervan", excerptZh: "南島營地排汙點分布，以及柴油暖氣與接電暖爐的使用差異。", excerptEn: "Finding dump stations and staying warm overnight on frosty alpine nights." },
  { id: 23, cat: "camper", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.f, titleZh: "白馬山、普卡基湖與瓦納卡周邊最美的五處合法營地", titleEn: "Five Scenic Legal Campsites Around Mt Cook & Wānaka", excerptZh: "清晨拉開車門就能看見雪山與湖面的高評價營地整理。", excerptEn: "Well-placed camps where alpine reflections greet you at dawn." },

  // --- Remote Stay (6) ---
  { id: 24, cat: "remote", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.e, titleZh: "紐西蘭訪客簽證遠端工作規範：出發前必讀的官方原則", titleEn: "Remote Work on a NZ Visitor Visa: Key Official Principles", excerptZh: "整理紐西蘭移民局對海外雇主遠端工作的最新界線說明。", excerptEn: "Understanding Immigration New Zealand's framework for working remotely for overseas employers." },
  { id: 25, cat: "remote", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.a, titleZh: "威靈頓 vs. 基督城：哪一座城市更適合中長期遠端旅居？", titleEn: "Wellington vs. Christchurch for a 1-Month Remote Stay", excerptZh: "從房租、步行便利度、風速氣候到週末戶外距離完整對比。", excerptEn: "Comparing rent, walkability, coffee culture, and weekend trail access." },
  { id: 26, cat: "remote", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.e, titleZh: "皇后鎮與瓦納卡遠端工作實況：旺季租金與安靜工作角落", titleEn: "Working Remotely from Queenstown & Wānaka", excerptZh: "避開暑假尖峰租屋的時段建議，以及湖畔圖書館與共享空間推薦。", excerptEn: "Shoulder-season housing tips and quiet workspaces beside the lakes." },
  { id: 27, cat: "remote", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.b, titleZh: "台灣與紐西蘭 4 至 5 小時時差：高專注度的週間工作節奏", titleEn: "Managing the 4–5 Hour Asia–NZ Time Difference", excerptZh: "上午獨自深耕、下午銜接會議、傍晚走山的一日時間表。", excerptEn: "Deep work in the morning, Asia calls in the afternoon, trails before dusk." },
  { id: 28, cat: "remote", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.g, titleZh: "紐西蘭 UFB 光纖與偏遠山區行動訊號實測觀察", titleEn: "UFB Fibre vs. Rural Mobile Reception Across New Zealand", excerptZh: "哪些城鎮適合開重要視訊會議，哪些峽灣路段幾乎無訊號。", excerptEn: "Where video calls stay rock-solid and where Fiordland drops offline." },
  { id: 29, cat: "remote", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.h, titleZh: "在紐西蘭長住一個月的真實生活開銷拆解", titleEn: "Real Monthly Living Costs for a Slow Stay in New Zealand", excerptZh: "住宿、自煮食材、電費與週末油資的務實預算分配。", excerptEn: "Transparent monthly breakdown of housing, groceries, heating, and weekend fuel." },

  // --- Locals' Corners (6) ---
  { id: 30, cat: "locals", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.g, titleZh: "卡特林斯與庫里歐灣：南島東南岸少人走的溫帶雨林海岸", titleEn: "The Catlins & Curio Bay: Quiet Rainforest Coastline", excerptZh: "退潮時才露面的遠古石化森林與黃眼企鵝歸巢觀察。", excerptEn: "Low-tide petrified forests and yellow-eyed penguins off the main tourist path." },
  { id: 31, cat: "locals", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.a, titleZh: "翻越塔卡卡山進入黃金灣：陶藝工坊、普普泉與長沙灘", titleEn: "Over Takaka Hill to Golden Bay: Springs & Empty Beaches", excerptZh: "走進南島西北端獨立海灣社群，感受最慢的紐西蘭節奏。", excerptEn: "Artisan studios, sacred Te Waikoropupū Springs, and Farewell Spit." },
  { id: 32, cat: "locals", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.f, titleZh: "大堡礁島（Aotea）：奧克蘭外海的離網太陽能暗空海島", titleEn: "Aotea / Great Barrier Island: Off-Grid Dark Sky Sanctuary", excerptZh: "沒有紅綠燈與連鎖超市的原始島嶼生活紀錄。", excerptEn: "Off-grid beaches, forest hot springs, and zero light pollution." },
  { id: 33, cat: "locals", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.c, titleZh: "卡皮蒂島自然保護區：在無天敵森林近距離遇見奇異鳥", titleEn: "Kapiti Island Sanctuary: Walking Among Wild Native Birds", excerptZh: "每日限額登島的生態聖地預約方式與登島守則。", excerptEn: "Permit-limited conservation island off the Wellington coast." },
  { id: 34, cat: "locals", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.h, titleZh: "科羅曼德半島北端：避開熱門沙灘的礫石海灣與森林步道", titleEn: "Northern Coromandel: Quiet Coves Away from Peak Crowds", excerptZh: "當地人夏日露營會去的安靜海灣與海岸碎石路。", excerptEn: "Gravel coastal roads and tranquil bays cherished by local campers." },
  { id: 35, cat: "locals", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.b, titleZh: "週末農夫市集與五金行門口的社區烤香腸文化", titleEn: "Saturday Farmers' Markets & the Kiwi Sausage Sizzle", excerptZh: "走進奧塔哥與納爾遜市集，感受最真實的小鎮日常溫度。", excerptEn: "How weekend markets and community fundraisers anchor small-town life." },

  // --- Dining & Michelin (5 more) ---
  { id: 36, cat: "dining", readZh: "6 分鐘閱讀", readEn: "6 min read", img: JIMG.e, titleZh: "米其林登陸紐西蘭觀察：奧克蘭與皇后鎮的當代產地餐桌", titleEn: "Fine Dining in New Zealand: Auckland & Queenstown Terroir", excerptZh: "從海洋漁獲、高地羊肉到毛利原生香料，認識紐西蘭精緻餐飲脈絡。", excerptEn: "Tracing New Zealand's farm-to-table and coastal fine dining evolution." },
  { id: 37, cat: "dining", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.a, titleZh: "威靈頓與皇后鎮 Flat White 精品咖啡館現場筆記", titleEn: "Flat White Culture: Specialty Coffee Notes in Wellington & South", excerptZh: "為何紐西蘭小鎮街角隨便一間咖啡車都能端出高水準濃縮與奶泡。", excerptEn: "Exploring New Zealand's independent roasteries and morning coffee rituals." },
  { id: 38, cat: "dining", readZh: "5 分鐘閱讀", readEn: "5 min read", img: JIMG.d, titleZh: "中奧塔哥與馬爾堡酒莊品酒筆記：黑皮諾與白蘇維翁產區", titleEn: "Central Otago Pinot Noir & Marlborough Sauvignon Blanc Notes", excerptZh: "不喝酒也能欣賞的葡萄園山谷建築與酒莊午餐體驗。", excerptEn: "Cellar-door rhythms across New Zealand's two flagship wine regions." },
  { id: 39, cat: "dining", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.g, titleZh: "布拉夫生蠔、凱庫拉龍蝦與庫克山高山鮭魚：季節產地地圖", titleEn: "Bluff Oysters, Kaikōura Crayfish & Alpine Salmon Seasons", excerptZh: "標記紐西蘭三大代表海味的最佳品嘗月份與產地攤位。", excerptEn: "When and where to taste New Zealand's iconic seasonal seafood." },
  { id: 40, cat: "dining", readZh: "4 分鐘閱讀", readEn: "4 min read", img: JIMG.b, titleZh: "紐西蘭鄉間鹹派（Pie）巡禮：公路上最溫暖的在地國民美食", titleEn: "The Great NZ Road-Trip Pie: Small-Town Bakery Notes", excerptZh: "從費爾利（Fairlie）到箭鎮，為什麼每個公路旅人都有私藏的鹹派名單。", excerptEn: "From Fairlie Bakehouse to Arrowtown—why bakeries anchor every road trip." }
];
