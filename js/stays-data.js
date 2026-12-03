/**
 * NEXT STOP: NEW ZEALAND — 12 Curated Hotels & Quiet Sanctuaries (Condé Nast / AFAR Editorial)
 * 支援情境篩選 × 地區篩選，每間包含：滿版無圓角主圖、編輯部深度敘述、3 項現場細節（光線、房型、晚餐）與雙語連結。
 */

window.STAYS_FILTERS = {
  scenarios: [
    { id: "all", zh: "全部選輯", en: "All Curations" },
    { id: "honeymoon", zh: "蜜月與雙人浪漫", en: "Honeymoon & Romance" },
    { id: "family", zh: "親子度假與多代同行", en: "Family & Multi-Gen" },
    { id: "sabbatical", zh: "裸辭放空與長住療癒", en: "Slow Stay & Sabbatical" }
  ],
  regions: [
    { id: "all", zh: "全部地區", en: "All Regions" },
    { id: "queenstown", zh: "皇后鎮與瓦納卡", en: "Queenstown & Wānaka" },
    { id: "mackenzie", zh: "庫克山與蒂卡波", en: "Mt Cook & Tekapo" },
    { id: "fiordland", zh: "峽灣與西岸", en: "Fiordland & West Coast" },
    { id: "north", zh: "北島與海灣", en: "North Island & Bays" }
  ]
};

const SIMG = {
  qt: "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=1400&q=80",
  mtc: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1400&q=80",
  tek: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80",
  wnk: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
  fio: "https://images.unsplash.com/photo-1600208669687-f19af3638cb9?auto=format&fit=crop&w=1400&q=80",
  wc: "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=1400&q=80",
  lake: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=80",
  geo: "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=1400&q=80"
};

window.STAYS_DATA = [
  {
    id: 1, cat: "honeymoon", region: "queenstown", img: SIMG.qt,
    regionZh: "皇后鎮 ・ 瓦卡蒂普湖岸", regionEn: "Queenstown ・ Lake Wakatipu",
    tagZh: "蜜月與雙人浪漫", tagEn: "Honeymoon Sanctuary",
    nameZh: "馬塔考瑞湖岸莊園", nameEn: "Matakauri Lodge",
    storyZh: "距離皇后鎮中心僅七分鐘，十二間湖岸套房沿瓦卡蒂普湖弧線展開。整面無框落地窗把卓越山脈拉進房內，傍晚點起雪松壁爐，適合連住兩晚靜享山湖餘暉。",
    storyEn: "Seven minutes from town, twelve suites curve along Lake Wakatipu with frameless views of the Remarkables and cedar fireplaces.",
    lightZh: "日出前二十分鐘山峰染上粉金色，拉開窗簾即可守候。", lightEn: "Peaks blush pale gold twenty minutes before sunrise.",
    roomZh: "Lodge Suite 即享完整湖景與壁爐；追求極致隱私選獨棟 Villa。", roomEn: "Lodge Suites include full lake views; pick a Villa for total seclusion.",
    diningZh: "房價多含主廚晚間套餐，建議安排在無長途車程的那天入住。", diningEn: "Rates typically include chef's tasting dinner; arrive by 5 PM.",
    urlZh: "#stay-1-zh", urlEn: "#stay-1-en"
  },
  {
    id: 2, cat: "honeymoon", region: "queenstown", img: SIMG.lake,
    regionZh: "皇后鎮 ・ 歷史碼頭第一排", regionEn: "Queenstown ・ Historic Pier",
    tagZh: "蜜月與雙人浪漫", tagEn: "Heritage Lakefront",
    nameZh: "艾哈特湖濱精品酒店", nameEn: "Eichardt's Private Hotel",
    storyZh: "座落於 1867 年歷史石造建築內，推開法式陽台門即是瓦卡蒂普湖面與蒸汽船碼頭。空間低調華麗，步行即可走進皇后鎮最好的餐酒館。",
    storyEn: "Set in an 1867 heritage stone building steps from the lakefront pier and Queenstown's finest dining rooms.",
    lightZh: "傍晚夕陽斜照碼頭與湖面，在陽台小酌最為迷人。", lightEn: "Golden late-afternoon sun washes across the pier and bay.",
    roomZh: "僅少數湖景套房，務必指定 Lake View Suite 避開後方街道。", roomEn: "Request a Lake View Suite rather than rear village-facing rooms.",
    diningZh: "樓下 Grille 與 Bar 氛圍極佳，步行五分鐘內餐飲選擇最密集。", diningEn: "The Grille downstairs and central bistros are steps away.",
    urlZh: "#stay-2-zh", urlEn: "#stay-2-en"
  },
  {
    id: 3, cat: "honeymoon", region: "mackenzie", img: SIMG.mtc,
    regionZh: "庫克山國家公園 ・ 山谷核心", regionEn: "Aoraki / Mt Cook National Park",
    tagZh: "蜜月與雙人浪漫", tagEn: "Alpine Peak Sanctuary",
    nameZh: "庫克山隱士高地景觀套房", nameEn: "The Hermitage Alpine Wing",
    storyZh: "當一日遊巴士於下午四點撤離，整個國家公園山谷只剩冰河風聲與逐漸轉紅的雪峰。隔早七點步行五分鐘就能踏上胡克谷吊橋。",
    storyEn: "Once day-trip coaches depart at 4 PM, the entire glacial valley belongs to overnight guests—just five minutes from Hooker Valley.",
    lightZh: "清晨日出庫克山主峰最先受光，傍晚常現粉紫色餘暉。", lightEn: "Aoraki catches first dawn light and rose-purple alpenglow at dusk.",
    roomZh: "高樓層面主峰房型視野無遮蔽，旺季須提前四至六個月確認。", roomEn: "Upper-floor peak-facing rooms sell out 4–6 months ahead.",
    diningZh: "公園內無大型超市，建議先於特威澤爾備妥步道水果與乾糧。", diningEn: "No full supermarket inside the park; stock up in Twizel first.",
    urlZh: "#stay-3-zh", urlEn: "#stay-3-en"
  },
  {
    id: 4, cat: "family", region: "mackenzie", img: SIMG.tek,
    regionZh: "蒂卡波湖 ・ 麥肯奇暗空區", regionEn: "Lake Tekapo ・ Dark Sky Reserve",
    tagZh: "親子度假與多代同行", tagEn: "Family & Multi-Gen",
    nameZh: "蒂卡波湖畔家庭獨立別墅", nameEn: "Peppers Bluewater Lakefront Villas",
    storyZh: "雙臥室與三臥室獨立木屋把全家人需要的客廳、餐桌與完整廚房收進同一個屋簷下。門前是開闊草地與牛奶藍湖水，入夜關燈就能在庭院看南十字星。",
    storyEn: "Two- and three-bedroom lakeside villas with full kitchens and open lawns—step outside after dark for the Southern Cross.",
    lightZh: "午後三點至五點湖水呈現最飽和的牛奶藍色澤。", lightEn: "Glacial water hits its richest turquoise between 3 and 5 PM.",
    roomZh: "優先挑選一樓平面動線與附設洗烘衣機房型，長輩免搬行李。", roomEn: "Choose ground-floor units with laundry for multi-gen ease.",
    diningZh: "鎮上僅有中型 Four Square，建議前一站先補齊兩天份食材。", diningEn: "Stock up in Christchurch or Twizel before arriving in Tekapo.",
    urlZh: "#stay-4-zh", urlEn: "#stay-4-en"
  },
  {
    id: 5, cat: "family", region: "queenstown", img: SIMG.wnk,
    regionZh: "瓦納卡 ・ 湖畔草地第一排", regionEn: "Wānaka ・ Lakefront Lawn",
    tagZh: "親子度假與多代同行", tagEn: "Family Lakefront",
    nameZh: "艾奇沃特瓦納卡湖畔度假村", nameEn: "Edgewater Lake Wānaka",
    storyZh: "唯一坐落在瓦納卡湖岸草地上的寬敞度假村，門前即是平緩單車道與碎石灘，適合孩子自在奔跑、長輩在湖畔長椅喝茶看山。",
    storyEn: "The only resort set directly on Lake Wānaka's grassy shore, linking straight to flat lakeside cycling paths.",
    lightZh: "清晨湖面如鏡，常能看見野鴨與遠方雪峰倒影。", lightEn: "Calm morning waters mirror snow-capped peaks right outside.",
    roomZh: "一樓湖景兩房套房可直接推門走上草坪，空間最從容。", roomEn: "Ground-floor two-bedroom suites open directly onto the lawn.",
    diningZh: "館內餐廳平實穩定，開車五分鐘即可到鎮上 New World 超市。", diningEn: "Reliable on-site dining plus New World supermarket five minutes away.",
    urlZh: "#stay-5-zh", urlEn: "#stay-5-en"
  },
  {
    id: 6, cat: "sabbatical", region: "queenstown", img: SIMG.wnk,
    regionZh: "瓦納卡 ・ 阿爾伯特鎮山谷", regionEn: "Wānaka ・ Albert Town Valley",
    tagZh: "裸辭放空與長住療癒", tagEn: "Slow Stay & Sabbatical",
    nameZh: "瓦納卡山谷石木長住居所", nameEn: "Wānaka Valley Stone & Timber House",
    storyZh: "以當地片岩與原木建成的靜謐居所，沒有飯店大廳的制式感，取而代之的是寬大橡木長桌、壁爐與穩定光纖網路，適合真正停下來一週以上。",
    storyEn: "Schist stone and native timber residence with a wide oak worktable, fireplace, and fast fibre for week-long slow stays.",
    lightZh: "秋冬早晨山谷常飄著薄霧，上午九點半陽光灑進餐桌最迷人。", lightEn: "Morning valley mist clears around 9:30 AM into crisp sun.",
    roomZh: "長住五晚以上務必確認熱泵暖氣與書桌照明高度。", roomEn: "Verify heat-pump heating and desk ergonomics for longer stays.",
    diningZh: "步行可達 Pembroke Patisserie 買晨間可頌與咖啡。", diningEn: "Walk to Pembroke Patisserie for morning pastries and espresso.",
    urlZh: "#stay-6-zh", urlEn: "#stay-6-en"
  },
  {
    id: 7, cat: "honeymoon", region: "fiordland", img: SIMG.fio,
    regionZh: "蒂阿瑙 ・ 峽灣高地湖景", regionEn: "Te Anau ・ Fiordland Ridge",
    tagZh: "蜜月與雙人浪漫", tagEn: "Fiordland Luxury",
    nameZh: "峽灣高地原木莊園", nameEn: "Fiordland Lodge",
    storyZh: "挑高十公尺的原木大廳面向整片蒂阿瑙湖與峽灣山脈，距離米佛公路起點僅數分鐘，是進出峽灣國家公園最具質感的高地居所。",
    storyEn: "Soaring timber lodge overlooking Lake Te Anau and Fiordland peaks—an elevated base for Milford Sound.",
    lightZh: "雨後放晴時湖面常出現雙彩虹與低垂山嵐。", lightEn: "Post-rain clearings paint rainbows and mist across the lake.",
    roomZh: "主棟樓上湖景房視野最開闊，亦可選獨立原木小屋。", roomEn: "Upper lodge rooms offer the widest panorama; cabins add privacy.",
    diningZh: "莊園主廚選用當地鹿肉與峽灣龍蝦，建議訂房時同步預約晚餐。", diningEn: "Reserve the in-house dinner featuring Fiordland venison and crayfish.",
    urlZh: "#stay-7-zh", urlEn: "#stay-7-en"
  },
  {
    id: 8, cat: "honeymoon", region: "fiordland", img: SIMG.wc,
    regionZh: "法蘭茲約瑟夫 ・ 原生雨林區", regionEn: "Franz Josef ・ Native Rainforest",
    tagZh: "蜜月與雙人浪漫", tagEn: "Rainforest Sanctuary",
    nameZh: "特瓦奧努伊雨林靜謐莊園", nameEn: "Te Waonui Forest Retreat",
    storyZh: "藏身於百年溫帶雨林中的五顆星靜謐套房，陽台外即是高聳蕨類與溪流聲。冰川直升機落地後回到林間泡澡，疲憊瞬間歸零。",
    storyEn: "Five-star suites tucked beneath ancient West Coast rainforest canopy—serene recovery after glacier flights.",
    lightZh: "西岸細雨落在蕨類葉面上的漫射綠光格外療癒。", lightEn: "Soft West Coast rain filters green light through ancient ferns.",
    roomZh: "所有房型皆附私人雨林陽台與有機羊毛寢具。", roomEn: "Every suite features a private forest balcony and NZ wool bedding.",
    diningZh: "步行可達小鎮餐館，莊園內餐廳亦提供精緻晚間套餐。", diningEn: "Fine dining on site plus casual town eateries a short walk away.",
    urlZh: "#stay-8-zh", urlEn: "#stay-8-en"
  },
  {
    id: 9, cat: "family", region: "fiordland", img: SIMG.wc,
    regionZh: "法蘭茲約瑟夫 ・ 冰川小鎮", regionEn: "Franz Josef Village",
    tagZh: "親子度假與多代同行", tagEn: "Family Rainforest Cabins",
    nameZh: "西岸雨林家庭獨棟木屋", nameEn: "Rainforest Retreat Family Cabins",
    storyZh: "被綠意包圍的獨棟家庭木屋，附設免費門前車位與簡易廚房。西岸多雨，住在空間寬敞的獨棟屋裡讓全家在下雨天也能自在休息。",
    storyEn: "Standalone family cabins surrounded by ferns with level parking and kitchenettes for cozy rainy West Coast days.",
    lightZh: "清晨樹梢間常有本土鈴鳥（Bellbird）鳴叫。", lightEn: "Wake to native bellbirds singing across the rainforest canopy.",
    roomZh: "選擇兩房 Treehouse 或 Family Villa 空間最寬裕。", roomEn: "Book a two-bedroom Treehouse or Family Villa for extra room.",
    diningZh: "鄰近小鎮超市與精釀餐館，採買與外食皆在步行五分鐘內。", diningEn: "Five-minute walk to village groceries and SnakeBite Brewery.",
    urlZh: "#stay-9-zh", urlEn: "#stay-9-en"
  },
  {
    id: 10, cat: "honeymoon", region: "north", img: SIMG.geo,
    regionZh: "陶波 ・ 懷卡托河岸", regionEn: "Taupō ・ Waikato River",
    tagZh: "蜜月與雙人浪漫", tagEn: "Iconic North Island Lodge",
    nameZh: "胡卡河畔傳奇莊園", nameEn: "Huka Lodge",
    storyZh: "創立於 1924 年的紐西蘭最具代表性河岸莊園，坐落於翡翠綠懷卡托河畔與百年樹林之間，距離胡卡瀑布僅數分鐘，將隱私與待客之道做到極致。",
    storyEn: "Founded in 1924 along the turquoise Waikato River near Huka Falls—New Zealand's benchmark for quiet riverfront hospitality.",
    lightZh: "清晨河面升起薄霧，在河岸露台享用早餐極為靜謐。", lightEn: "Morning mist rises off the emerald river right past your breakfast terrace.",
    roomZh: "二十間河景套房皆面對河岸草坪，隱私度極高。", roomEn: "All twenty suites face the riverfront lawns with complete privacy.",
    diningZh: "全包式餐酒體驗，可在酒窖、河岸亭或壁爐廳自由選擇用餐角落。", diningEn: "All-inclusive dining across private wine cellars and riverside pavilions.",
    urlZh: "#stay-10-zh", urlEn: "#stay-10-en"
  },
  {
    id: 11, cat: "sabbatical", region: "north", img: SIMG.lake,
    regionZh: "島嶼灣 ・ 北島海岸懸崖", regionEn: "Bay of Islands ・ Coastal Cliff",
    tagZh: "裸辭放空與長住療癒", tagEn: "Coastal Cliff Sanctuary",
    nameZh: "考里懸崖海岸莊園", nameEn: "Rosewood Kauri Cliffs",
    storyZh: "占地六千英畝的太平洋懸崖莊園，擁有三座幾乎無人的私密沙灘與原生考里松森林。適合徹底關掉工作通知，在海風與浪聲中重新校準生活。",
    storyEn: "Six thousand acres of Pacific clifftop pasture, three secluded beaches, and ancient kauri forest for a complete reset.",
    lightZh: "午後太平洋海面呈現深邃鈷藍，日落時雲層染成暖橘。", lightEn: "Deep cobalt Pacific waters glow warm amber toward dusk.",
    roomZh: "每間套房皆附寬闊海景門廊與壁爐，空間極為開闊。", roomEn: "Every suite opens onto a deep ocean-view veranda with fireplace.",
    diningZh: "主打北地海鮮與莊園自種蔬果，亦可預約沙灘野餐籃。", diningEn: "Northland seafood and estate produce, plus private beach picnics.",
    urlZh: "#stay-11-zh", urlEn: "#stay-11-en"
  },
  {
    id: 12, cat: "sabbatical", region: "mackenzie", img: SIMG.mtc,
    regionZh: "阿胡里里山谷 ・ 林迪斯隘口旁", regionEn: "Ahuriri Valley ・ Near Lindis Pass",
    tagZh: "裸辭放空與長住療癒", tagEn: "Architectural Valley Retreat",
    nameZh: "林迪斯山谷建築旅宿", nameEn: "The Lindis",
    storyZh: "以波浪狀實木屋頂融入金色草原山谷的當代建築傑作。周邊數十公里無人煙，只有飛蠅釣溪流、荒野騎馬與夜晚觸手可及的南半球星空。",
    storyEn: "An architectural timber roofline rippling seamlessly into the golden Ahuriri Valley—miles from any town, surrounded by silence and stars.",
    lightZh: "黃昏斜陽照亮整片金色草坡，夜晚光害趨近於零。", lightEn: "Low golden sun sweeps the tussock valley before giving way to pristine stars.",
    roomZh: "除了主棟套房，另有三座全鏡面玻璃 Pod 獨立座落於草原中。", roomEn: "Choose between Lodge Suites or three mirrored glass Pods out in the valley.",
    diningZh: "採全包式季節餐桌，主廚依當日高地食材設計每日菜單。", diningEn: "All-inclusive high-country dining crafted fresh each evening.",
    urlZh: "#stay-12-zh", urlEn: "#stay-12-en"
  }
];
