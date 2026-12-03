/**
 * NEXT STOP: NEW ZEALAND — Locals' Corners & Quiet Rhythms Data
 * -------------------------------------------------------------------------
 * 包含：
 * 1. window.LOCALS_MOBILITY  : 頂部租車與露營車移動方案（含繁中/EN 雙語合作連結欄位）
 * 2. window.LOCALS_FILTERS   : 主題篩選標籤
 * 3. window.LOCALS_CORNERS   : 7 個在地角落章節，每區皆含「親子適合區域短評」與「三家精選住宿」
 *                              （2 家靜謐/歷史特色旅宿 + 1 家標註 isFamilyPick: true 之親子首選）
 *    Travelpayouts 雙平台跳轉欄位（僅供開發維護，前台不顯示任何技術字詞）：
 *    - tpTripUrl    : 填入 Travelpayouts 產生之 Trip.com 追蹤網址（附 subid）
 *    - tpBookingUrl : 填入 Travelpayouts 產生之 Booking.com 追蹤網址（附 subid）
 * 4. window.LOCALS_ETHOS     : 底部四項自然與文化默契
 */

window.LOCALS_MOBILITY = [
  {
    id: "car-suv",
    eyebrowZh: "01 / CAR & SUV RENTAL",
    eyebrowEn: "01 / CAR & SUV RENTAL",
    titleZh: "一般轎車與休旅車租賃",
    titleEn: "Car & SUV Rental",
    descZh: "深入班克斯半島窄彎、奧塔哥海岸支線與小鎮市集時，靈活的休旅車或中型轎車最容易在狹窄山路會車與鎮中心停靠，適合搭配各地精品旅宿與歷史民宿的慢旅節奏。",
    descEn: "Navigating narrow peninsula ridge roads, coastal lanes, and village markets is easiest in a nimble SUV or mid-size car — ideal when pairing day drives with boutique stays.",
    ctaZh: "Trip.com",
    ctaEn: "Trip.com",
    urlZh: "https://trip.tpk.lu/5lJiJcRC",
    urlEn: "https://trip.tpk.lu/5lJiJcRC"
  },
  {
    id: "campervan",
    eyebrowZh: "02 / CAMPERVAN & SELF-CONTAINED",
    eyebrowEn: "02 / CAMPERVAN & SELF-CONTAINED",
    titleZh: "露營車與自由停留移動",
    titleEn: "Campervan & Self-Contained Travel",
    descZh: "若計畫在低光害的卡特林斯海岸、偏遠海灣或鄉間 DOC 營地過夜，配備綠色自給認證（Green Warrant）的露營車能讓您在退潮與日出時刻直接醒在海風裡。",
    descEn: "For dark-sky nights along the Catlins coast or remote rural DOC camps, a Green Warrant self-contained campervan lets you wake right beside the tide and morning birdsong.",
    ctaZh: "Expedia",
    ctaEn: "Expedia",
    urlZh: "https://expedia.tpk.lu/wUUxd1BI",
    urlEn: "https://expedia.tpk.lu/wUUxd1BI"
  },
  {
    id: "local-experiences",
    eyebrowZh: "03 / LOCAL GUIDED EXPERIENCES",
    eyebrowEn: "03 / LOCAL GUIDED EXPERIENCES",
    titleZh: "在地生態與小團體驗",
    titleEn: "Local Guided Experiences",
    descZh: "想深入離島無掠食者保護區、原生雨林或海岸生態觀察時，搭配在地小團與生態導覽能更安全且不打擾棲地。",
    descEn: "Pair remote offshore sanctuaries, native forests, and wildlife bays with small-group local guides.",
    ctaZh: "GetYourGuide",
    ctaEn: "GetYourGuide",
    urlZh: "https://getyourguide.tpk.lu/6HupJNot",
    urlEn: "https://getyourguide.tpk.lu/6HupJNot"
  }
];

window.LOCALS_FILTERS = [
  { id: "all", zh: "全部角落", en: "All Corners" },
  { id: "markets", zh: "週末市集與小鎮日常", en: "Weekend Markets & Town Life" },
  { id: "coasts", zh: "少人走的海岸與半島", en: "Quiet Coasts & Peninsulas" },
  { id: "forests", zh: "原生林與離島靜謐", en: "Native Bush & Offshore Quiet" }
];

window.LOCALS_CORNERS = [
  {
    id: "lyttelton-market",
    cat: "markets",
    regionZh: "坎特伯雷・利特爾頓港",
    regionEn: "Canterbury · Lyttelton Harbour",
    titleZh: "利特爾頓週六農夫市集與港口山坡",
    titleEn: "Lyttelton Saturday Market & Port Hills",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Lyttelton%20Saturday%20Market%20%26%20Port%20Hills.jpg",
    rhythmZh: "週六上午 9:30 至午後，穿過港口隧道走進當地人採買蔬果與喝咖啡的週末起點",
    rhythmEn: "Saturday 9:30 AM into early afternoon — through the tunnel into Christchurch locals' weekly produce and coffee ritual",
    observationZh: "比起基督城核心商圈，利特爾頓保留著依山面港的獨立書店、老唱片行與海港烘焙坊。建議十點前抵達 London Street，買一杯長黑咖啡與現烤酸種麵包，隨後沿著港口階梯步行至山腰觀景台，看渡輪緩緩駛向鑽石港。",
    observationEn: "More lived-in than central Christchurch, Lyttelton gathers independent bookshops, bakeries, and harbourfront stalls along London Street. Arrive before 10 AM for sourdough and a long black, then climb the hillside steps to watch the ferry cross toward Diamond Harbour.",
    etiquetteZh: "自備環保購物袋與隨行杯；市集周邊住宅巷弄狹窄，請將車輛停放於港口外圍公共停車區，不佔用居民車道。",
    etiquetteEn: "Bring reusable bags and a keep-cup; hillside lanes are tight, so park in outer harbour public bays rather than residential driveways.",
    familyAreaZh: "親子適合區域短評：推薦選擇海港對岸的鑽石港（Diamond Harbour）或鄰近的薩姆納海灘（Sumner），地勢較平緩且有開闊沙灘與公園草地，往返週六市集僅需 15 分鐘。",
    familyAreaEn: "Family Area Note: Diamond Harbour across the bay and nearby Sumner offer flat coastal promenades, sandy play areas, and easy 15-minute access to the Saturday market.",
    hotels: [
      {
        nameZh: "基督城天文台設計飯店",
        nameEn: "The Observatory Hotel Christchurch", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/The%20Observatory%20Hotel%20Christchurch.jpg",
        townZh: "基督城藝術中心",
        townEn: "Arts Centre, Christchurch",
        noteZh: "由哥德式石造歷史建築改建，距離利特爾頓港口隧道僅 20 分鐘車程，兼具靜謐書房氛圍與都會便利性。",
        noteEn: "Set inside heritage Gothic stone buildings 20 minutes from the Lyttelton tunnel, pairing quiet library charm with city ease.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_observatory_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=The+Observatory+Hotel+Christchurch&subid=nsnz_locals_observatory_booking"
      },
      {
        nameZh: "海港微風歷史民宿",
        nameEn: "Harbour View Cottage Lyttelton", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Harbour%20View%20Cottage%20Lyttelton.jpg",
        townZh: "利特爾頓港",
        townEn: "Lyttelton Harbour",
        noteZh: "步行可達週六市集與渡輪碼頭，陽台面向火山港灣，早晨能直接聽見海鳥與渡輪鳴笛聲。",
        noteEn: "Walking distance to the Saturday market and ferry wharf, with harbour-facing decks overlooking volcanic hills.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_lyttelton_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Lyttelton+Christchurch&subid=nsnz_locals_lyttelton_booking"
      },
      {
        nameZh: "薩姆納海濱家庭公寓",
        nameEn: "Sumner Re Treat Beachfront Apartments", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Sumner%20Re%20Treat%20Beachfront%20Apartments.jpg",
        townZh: "薩姆納海灘",
        townEn: "Sumner Beach",
        noteZh: "步行 2 分鐘即達平緩沙灘與兒童遊戲場，雙臥室公寓配備完整廚房、洗烘衣機與安全停車位，帶孩子長住極為順手。",
        noteEn: "Two minutes from calm sandy shores and playgrounds, with two-bedroom kitchens, in-unit laundry, and easy parking for families.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_sumner_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Sumner+Beach+Christchurch&subid=nsnz_locals_sumner_booking"
      }
    ]
  },
  {
    id: "matakana-tawharanui",
    cat: "markets",
    regionZh: "北奧克蘭・馬塔卡納與塔瓦拉努伊",
    regionEn: "North Auckland · Matakana & Tāwharanui",
    titleZh: "馬塔卡納河畔市集與無掠食者海灣",
    titleEn: "Matakana Village & Tāwharanui Peninsula",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/North%20Auckland%20.jpg",
    rhythmZh: "週末清晨的河畔市集，午後轉往半島東端安靜沙灘與防掠食者保護區散步",
    rhythmEn: "Early weekend market by the river, followed by a quiet afternoon walk across the peninsula's predator-free beaches",
    observationZh: "距離奧克蘭市區約一小時車程，許多當地家庭會在週六清晨先到馬塔卡納河畔採買起司、橄欖油與當季無花果，中午避開主街人潮，驅車二十分鐘進入塔瓦拉努伊半島。午後海風吹過白色沙丘與原生林道，能近距離聽見鞍背鳥與圖伊鳥鳴叫。",
    observationEn: "An hour north of Auckland, locals start Saturday at the riverside farmers' market for artisan cheeses and figs, then slip twenty minutes east to Tāwharanui Regional Park. Afternoon walks link white sand coves with regenerating coastal forest alive with native birdsong.",
    etiquetteZh: "進入塔瓦拉努伊保護區前請務必確認隨身物品無外來種子或害蟲，園區內全面禁止攜帶寵物並須自行帶走所有垃圾。",
    etiquetteEn: "Check bags and boots for seeds before passing the sanctuary fence; no pets are permitted and all waste must be carried out.",
    familyAreaZh: "親子適合區域短評：歐馬哈海灘（Omaha）與斯內爾斯海灘（Snells Beach）街道平靜、沙質細軟且浪勢溫和，非常適合帶學齡前與國小孩子度過兩日週末。",
    familyAreaEn: "Family Area Note: Omaha and Snells Beach feature quiet cul-de-sacs, gentle surf, and safe cycling paths tailored for young families.",
    hotels: [
      {
        nameZh: "馬塔卡納鄉村莊園",
        nameEn: "Matakana Country Park Lodge", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Lake%20Okareka%20Cottage.jpg",
        townZh: "馬塔卡納村",
        townEn: "Matakana Village",
        noteZh: "被葡萄園與牧場環繞的靜謐莊園，車程 5 分鐘即達河畔市集，適合偏好安靜鄉間夜晚的雙人旅人。",
        noteEn: "Surrounded by vineyards and pasture five minutes from the riverside market, ideal for quiet country evenings.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_matakana_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Matakana+Auckland&subid=nsnz_locals_matakana_booking"
      },
      {
        nameZh: "普洛瑪海灣靜謐旅宿",
        nameEn: "Plume Villas Matakana", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Plume%20Villas%20Matakana.jpg",
        townZh: "馬塔卡納酒莊區",
        townEn: "Matakana Wine Country",
        noteZh: "獨立酒莊別墅擁有開闊草坪與落地窗景，鄰近塔瓦拉努伊半島入口，私密感與設計質感兼具。",
        noteEn: "Standalone vineyard villas with wide lawns and floor-to-ceiling views right along the road to Tāwharanui.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_plume_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Plume+Villas+Matakana&subid=nsnz_locals_plume_booking"
      },
      {
        nameZh: "歐馬哈沙灘別墅旅宿",
        nameEn: "Omaha Beach Holiday Homes", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Omaha%20Beach%20Holiday%20Homes.jpg",
        townZh: "歐馬哈海灘",
        townEn: "Omaha Beach",
        noteZh: "步行可達溫和沙灘與社區網球場，屋內附設全套廚房、洗烘衣機與圍籬庭院，讓孩子在戶外草地自在活動。",
        noteEn: "Steps from gentle surf with full family kitchens, laundry, and fenced grassy decks where kids can play safely.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_omaha_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Omaha+Beach+New+Zealand&subid=nsnz_locals_omaha_booking"
      }
    ]
  },
  {
    id: "otago-peninsula",
    cat: "coasts",
    regionZh: "奧塔哥・但尼丁半島",
    regionEn: "Otago · Dunedin Peninsula",
    titleZh: "沙蠅灣與艾倫斯海灘的午後海風",
    titleEn: "Sandfly Bay & Allans Beach Quiet Coves",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Sandfly%20Bay%20.jpg",
    rhythmZh: "午後三點後的低斜陽光與退潮時段，沿著沙丘步道緩慢下切至開闊南太平洋海灘",
    rhythmEn: "Late afternoon low-angle light and receding tide — descending the steep sand dunes to an open South Pacific shore",
    observationZh: "但尼丁居民想透氣時，常會繞開熱門觀景巴士路線，選擇沿著 Highcliff Road 緩緩開往沙蠅灣或艾倫斯海灘。這裡沒有商店街與咖啡車，只有強勁的南大洋海風、成片海帶與在沙灘上打盹的紐西蘭海獅，讓人真正感受南島東岸的野性尺度。",
    observationEn: "When Dunedin locals want sea air without tour-bus crowds, they follow Highcliff Road out to Sandfly Bay or Allans Beach. There are no cafés or boardwalks — only Southern Ocean wind, kelp beds, and New Zealand sea lions resting along the tide line.",
    etiquetteZh: "與紐西蘭海獅保持至少 10 至 20 公尺距離，切勿站立於海獅與大海之間；傍晚若遇黃眼企鵝返巢，請停留於木造觀測屋內並保持絕對安靜。",
    etiquetteEn: "Keep at least 10–20 metres from sea lions and never stand between them and the ocean; remain inside viewing hides and stay silent when yellow-eyed penguins return at dusk.",
    familyAreaZh: "親子適合區域短評：麥克安德魯灣（Macandrew Bay）與聖克萊爾海灘（St Clair）面向平靜內灣或設有海濱散步道，補給與餐飲選擇充足，適合親子作為探索半島的據點。",
    familyAreaEn: "Family Area Note: Macandrew Bay and St Clair provide calm harbour paths, family cafés, and easy supermarket access as a base for peninsula outings.",
    hotels: [
      {
        nameZh: "拉納克城堡營地莊園",
        nameEn: "Larnach Lodge & Stable Stay", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Bay%20of%20Many%20Coves.jpg",
        townZh: "奧塔哥半島高地",
        townEn: "Otago Peninsula Ridge",
        noteZh: "座落於半島稜線花園之中，黃昏可俯瞰整片奧塔哥海港光影，清晨開車下切沙蠅灣僅需十分鐘。",
        noteEn: "Positioned along the peninsula ridge gardens with sweeping harbour views, ten minutes from Sandfly Bay.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_larnach_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Larnach+Lodge+Dunedin&subid=nsnz_locals_larnach_booking"
      },
      {
        nameZh: "半島海灣靜謐旅宿",
        nameEn: "Fletcher Lodge Dunedin", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Delamore%20Lodge.jpg",
        townZh: "但尼丁港灣",
        townEn: "Dunedin Harbour",
        noteZh: "愛德華時期歷史洋房改建，保有老木作壁爐與安靜書室，呈現南島老城溫潤的居住氣質。",
        noteEn: "Restored Edwardian residence with timber fireplaces and quiet sitting rooms reflecting Dunedin's heritage.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_fletcher_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Fletcher+Lodge+Dunedin&subid=nsnz_locals_fletcher_booking"
      },
      {
        nameZh: "聖克萊爾海濱家庭套房",
        nameEn: "Hotel St Clair Dunedin", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Hotel%20St%20Clair%20Dunedin.jpg",
        townZh: "聖克萊爾海灘",
        townEn: "St Clair Esplanade",
        noteZh: "正對海濱步道與季節性溫水海水泳池，家庭房型寬敞並附簡易廚房與洗衣協助，傍晚散步看海浪極為安心。",
        noteEn: "Right on the flat oceanfront esplanade near the saltwater pool, offering spacious family suites and easy dining.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_stclair_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Hotel+St+Clair+Dunedin&subid=nsnz_locals_stclair_booking"
      }
    ]
  },
  {
    id: "catlins-coast",
    cat: "coasts",
    regionZh: "南地・卡特林斯海岸",
    regionEn: "Southland · The Catlins Coast",
    titleZh: "卡特林斯海岸線與庫里歐灣退潮時分",
    titleEn: "Catlins Coastal Edge & Curio Bay Low Tide",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Curio%20Bay%20Low%20Tide.jpg",
    rhythmZh: "配合每日退潮時刻表與低光害傍晚，在沒有手機訊號的海角放慢所有行程",
    rhythmEn: "Timed to the daily low-tide window and dark-sky dusk, where mobile reception fades and the road slows down",
    observationZh: "位於南島東南角的卡特林斯鮮少出現在緊湊的跨島行程裡，卻是許多紐西蘭人反覆造訪的靜謐海岸。退潮時站在庫里歐灣岩盤上方，能看見一億七千萬年前的侏羅紀石化樹幹；轉進鄰近的波波努伊灣，運氣好時還能望見赫氏矮海豚在浪花間穿梭。",
    observationEn: "Tucked into the South Island's southeastern corner, the Catlins sits outside hurried itineraries. At low tide, Curio Bay reveals a 170-million-year-old petrified forest on the rock shelf, while nearby Porpoise Bay occasionally shelters Hector's dolphins in the surf.",
    etiquetteZh: "石化森林岩盤極為脆弱，請沿指定觀景台遠觀而不踐踏或拾取化石碎塊；海灣區域加油站與補給點稀少，行前請留意油量。",
    etiquetteEn: "Observe the petrified forest from designated platforms without removing fragments; fuel stations are sparse across the Catlins, so top up before entering.",
    familyAreaZh: "親子適合區域短評：奧瓦卡（Owaka）與卡卡角（Kaka Point）是卡特林斯補給最齊全的兩個小鎮，設有超市、簡餐與開闊海灘，帶孩子走訪瀑布與燈塔時最為從容。",
    familyAreaEn: "Family Area Note: Owaka and Kaka Point are the best-supplied coastal villages in the Catlins, offering groceries, calm beaches, and short drives to waterfalls.",
    hotels: [
      {
        nameZh: "庫里歐灣海角木屋",
        nameEn: "Curio Bay Sails Accommodation", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Curio%20Bay%20Sails%20Accommodation.jpg",
        townZh: "庫里歐灣",
        townEn: "Curio Bay",
        noteZh: "步行數分鐘即可抵達石化森林與海豚灣，夜晚幾乎無光害，推門就能仰望清晰銀河。",
        noteEn: "Minutes on foot from the petrified forest and Porpoise Bay, with remarkably dark night skies.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_curiobay_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Curio+Bay+Catlins&subid=nsnz_locals_curiobay_booking"
      },
      {
        nameZh: "莫希納海岸景觀別墅",
        nameEn: "Catlins Mohua Park Eco Cottages", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Catlins%20Mohua%20Park%20Eco%20Cottages.jpg",
        townZh: "卡特林斯森林谷地",
        townEn: "Catlins Forest Valley",
        noteZh: "隱藏在原生森林與牧場之間的獨棟生態木屋，清晨常有鐘鳥與原生鴿停駐在木棧露台前。",
        noteEn: "Secluded eco-cottages tucked into regenerating native bush where bellbirds and kererū visit morning decks.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_mohua_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Catlins+Mohua+Park&subid=nsnz_locals_mohua_booking"
      },
      {
        nameZh: "卡卡角海景家庭小屋",
        nameEn: "Kaka Point Views Family Motels", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Kaka%20Point%20Views%20Family%20Motels.jpg",
        townZh: "卡卡角",
        townEn: "Kaka Point",
        noteZh: "面向平緩海灣並緊鄰兒童遊樂草地，獨立單位附完整廚房、洗衣設備與暖氣，距努蓋特角燈塔僅 10 分鐘車程。",
        noteEn: "Overlooking a sheltered bay beside a village playground, with full family kitchens, laundry, and 10-minute access to Nugget Point.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_kakapoint_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Kaka+Point+Catlins&subid=nsnz_locals_kakapoint_booking"
      }
    ]
  },
  {
    id: "banks-peninsula",
    cat: "coasts",
    regionZh: "坎特伯雷・班克斯半島東側",
    regionEn: "Canterbury · Eastern Banks Peninsula",
    titleZh: "奧凱恩斯灣與勒邦斯灣山谷海岸",
    titleEn: "Okains Bay & Le Bons Bay Valleys",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Okains%20Bay.jpg",
    rhythmZh: "避開阿卡羅阿主街的平日午後，翻越火山稜線進入近乎無人的寬闊沙灣",
    rhythmEn: "A quiet weekday afternoon crossing the volcanic ridgeline past Akaroa into wide, nearly empty eastern bays",
    observationZh: "多數旅人只停留在阿卡羅阿港灣，但翻過 Summit Road 東側的窄彎山路後，會遇見截然不同的班克斯半島。奧凱恩斯灣保留著規模精巧卻極具份量的毛利與早期聚落博物館，沙灘平緩開闊；繼續往南的勒邦斯灣則常只有三兩衝浪客與散步的當地居民。",
    observationEn: "Most visitors stop at Akaroa, yet crossing Summit Road to the eastern bays reveals a quieter Banks Peninsula. Okains Bay holds an extraordinary Māori and colonial museum beside a broad sandy shore, while Le Bons Bay sees only a handful of local surfers and walkers.",
    etiquetteZh: "半島支線山路狹窄且偶有牧群橫越，請放慢車速禮讓當地農用車；尊重奧凱恩斯灣周邊的毛利歷史場域與靜謐社區步調。",
    etiquetteEn: "Peninsula ridge roads are narrow with occasional livestock; yield to local farm vehicles and respect the quiet community atmosphere and Māori heritage sites around Okains Bay.",
    familyAreaZh: "親子適合區域短評：阿卡羅阿外圍平靜港灣與奧凱恩斯灣沙灘坡度極緩，退潮時形成大片淺水沙地，適合孩子戲水、觀察海鳥與認識毛利獨木舟文化。",
    familyAreaEn: "Family Area Note: Calm Akaroa harbour coves and the wide, gently sloping beach at Okains Bay make safe, engaging stops for children.",
    hotels: [
      {
        nameZh: "奧凱恩斯灣山谷木屋",
        nameEn: "Okains Bay Boutique Cottages", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Okains%20Bay.jpg",
        townZh: "奧凱恩斯灣",
        townEn: "Okains Bay",
        noteZh: "坐落於開闊牧場與海灘之間，遠離主幹道車聲，適合渴望徹底安靜閱讀與看海的旅人。",
        noteEn: "Nestled between open valley pasture and the beach, completely removed from main-road traffic.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_okains_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Okains+Bay+Banks+Peninsula&subid=nsnz_locals_okains_booking"
      },
      {
        nameZh: "阿卡羅阿法式歷史旅宿",
        nameEn: "La Rochelle Motel & Heritage Suites", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Wharekauhau%20Country%20Estate.jpg",
        townZh: "阿卡羅阿靜巷",
        townEn: "Akaroa Village",
        noteZh: "保留法式小鎮木構建築比例，步行可至海港碼頭，同時方便當日往返東部奧凱恩斯灣與勒邦斯灣。",
        noteEn: "Classic French-settled village architecture within walking distance of the harbour and an easy drive over the ridge.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_akaroa_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Akaroa+Banks+Peninsula&subid=nsnz_locals_akaroa_booking"
      },
      {
        nameZh: "班克斯半島海港家庭別墅",
        nameEn: "Akaroa Waterfront Motels & Family Suites", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Hapuku%20Lodge%20%26%20Tree%20Houses.jpg",
        townZh: "阿卡羅阿港灣",
        townEn: "Akaroa Waterfront",
        noteZh: "位於平緩海濱旁，雙房家庭套房附全套廚房與洗烘衣機，推開門即可帶孩子沿港灣散步並就近採買生鮮。",
        noteEn: "Flat harbourfront setting with two-bedroom family suites, full kitchens, laundry, and easy walks to village groceries.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_akaroafam_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Akaroa+Waterfront+Motels&subid=nsnz_locals_akaroafam_booking"
      }
    ]
  },
  {
    id: "ulva-island",
    cat: "forests",
    regionZh: "史都華島・烏爾瓦島",
    regionEn: "Rakiura / Stewart Island · Ulva Island",
    titleZh: "烏爾瓦島無圍籬原生林與鳥鳴步道",
    titleEn: "Ulva Island Open Sanctuary & Birdsong",
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=85",
    rhythmZh: "清晨搭水上計程車登島，保留三小時緩步穿梭苔蘚林道與潮間帶海灣",
    rhythmEn: "Morning water-taxi crossing, reserving three unhurried hours along moss-draped podocarp tracks and tidal coves",
    observationZh: "從史都華島黃金灣搭船不到十分鐘，即可踏入這座自 1997 年起完全無外來掠食者的原始小島。因為沒有天敵，稀有的史都華島幾維鳥、南島知更鳥與馬鞍背鳥常在步道旁覓食，走在厚實蕨類與古老芮木樹下，能聽見最接近數百年前紐西蘭原本的森林聲景。",
    observationEn: "Less than ten minutes by water taxi from Golden Bay, this predator-free sanctuary preserves a rare glimpse of pre-human New Zealand. Stewart Island robins, saddlebacks, and occasional daytime kiwi forage beside mossy rimu tracks in near-total stillness.",
    etiquetteZh: "登島前必須徹底刷洗鞋底並檢查背包，杜絕任何鼠類或植物種子帶入；島上無垃圾桶與商店，請將所有隨身物與果皮完整帶回本島。",
    etiquetteEn: "Scrub boots and inspect packs thoroughly before boarding to prevent pests or seeds; there are no bins or shops on the island, so carry everything back with you.",
    familyAreaZh: "親子適合區域短評：史都華島唯一的奧本鎮（Oban）步行尺度小巧安全，鎮上超市與碼頭皆在十分鐘步程內，非常適合帶對自然與鳥類有好奇心的孩子住上兩晚。",
    familyAreaEn: "Family Area Note: Oban village is compact, quiet, and walkable — placing the grocery store, beach, and Ulva Island water taxis within ten minutes.",
    hotels: [
      {
        nameZh: "教堂山景觀精品旅宿",
        nameEn: "Church Hill Boutique Lodge", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Church%20Hill%20Boutique%20Lodge.jpg",
        townZh: "奧本・半月灣",
        townEn: "Oban · Halfmoon Bay",
        noteZh: "位處高點俯瞰半月灣，館內附設口碑極佳的在地海鮮餐桌，結束烏爾瓦島健行後無須再外出覓食。",
        noteEn: "Overlooking Halfmoon Bay with an acclaimed local seafood dining room, ideal after a day on Ulva Island.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_churchhill_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Church+Hill+Boutique+Lodge+Stewart+Island&subid=nsnz_locals_churchhill_booking"
      },
      {
        nameZh: "史都華島靜謐海景莊園",
        nameEn: "Stewart Island Lodge", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Woodhouse%20Mountain%20Lodge.jpg",
        townZh: "奧本鎮山坡",
        townEn: "Oban Hillside",
        noteZh: "被原生灌木花園環繞，清晨在陽台吃早餐時就能看見卡卡鸚鵡與圖伊鳥在樹梢活動。",
        noteEn: "Surrounded by native garden bush where kākā parrots and tūī regularly visit the breakfast deck.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_stewartlodge_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Stewart+Island+Lodge&subid=nsnz_locals_stewartlodge_booking"
      },
      {
        nameZh: "海灣家庭木屋公寓",
        nameEn: "Bay Motel Stewart Island", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Mudbrick%20Vineyard%20Cottages.jpg",
        townZh: "奧本中心",
        townEn: "Central Oban",
        noteZh: "步行 3 分鐘即達渡輪碼頭與超市，獨立家庭套房附完整廚房、洗衣機與寬敞玄關，方便整理雨衣與登山鞋。",
        noteEn: "Three minutes from the ferry and store, offering full family kitchens, laundry, and practical gear-drying space.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_baymotel_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Bay+Motel+Stewart+Island&subid=nsnz_locals_baymotel_booking"
      }
    ]
  },
  {
    id: "whirinaki-forest",
    cat: "forests",
    regionZh: "豐盛灣・菲里納基原生林",
    regionEn: "Bay of Plenty · Whirinaki Te Pua-a-Tāne",
    titleZh: "菲里納基古老羅漢松雨林晨霧步行",
    titleEn: "Whirinaki Ancient Podocarp Forest Walk",
    img: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=85",
    rhythmZh: "雨後清晨或涼爽陰天，走進高逾六十公尺的千年巨木林冠與清澈溪谷",
    rhythmEn: "After-rain mornings or cool overcast days beneath 60-metre millennial podocarps and clear forest streams",
    observationZh: "距離羅托魯瓦約九十分鐘車程的菲里納基，是北島極少數完整保留下來的原始羅漢松低地雨林。不同於人聲鼎沸的商業森林步道，這裡只有層層疊疊的樹蕨、千年白松與偶爾掠過樹梢的藍鴨與卡卡鸚鵡，走一趟兩小時的瀑布環線就能完全沉澱心緒。",
    observationEn: "Ninety minutes southeast of Rotorua, Whirinaki is one of the North Island's finest surviving ancient podocarp forests. Far from busy commercial walkways, towering kahikatea, tree ferns, and rare kākā parrots create a deeply restorative two-hour loop.",
    etiquetteZh: "此森林對當地 Ngāti Whare 部落具深厚精神意義，請嚴格停留於標示步道內，不觸碰或攀爬巨木根系，亦不在溪流中清洗餐具或塗抹防曬下水。",
    etiquetteEn: "This forest holds deep cultural significance for Ngāti Whare; stay strictly on marked tracks, avoid stepping on ancient roots, and keep streams untouched.",
    familyAreaZh: "親子適合區域短評：建議以羅托魯瓦湖東岸（Lake Tarawera / Okere Falls）為住宿基地，兼顧安全平緩的湖岸草地、溫泉與一日輕鬆往返菲里納基雨林。",
    familyAreaEn: "Family Area Note: Base the family along Lake Tarawera or Rotorua's quieter eastern lakeside for safe lawns, hot pools, and an easy day drive to Whirinaki.",
    hotels: [
      {
        nameZh: "塔拉威拉湖畔靜謐莊園",
        nameEn: "Solitaire Lodge Lake Tarawera", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Lake%20Okareka%20Cottage.jpg",
        townZh: "塔拉威拉湖",
        townEn: "Lake Tarawera",
        noteZh: "隱身於火山湖半島尖端，從落地窗望出去即是原生森林與澄澈湖面，是北島最具代表性的靜謐湖畔旅宿之一。",
        noteEn: "Tucked onto a quiet Lake Tarawera peninsula with native forest views and calm volcanic-lake mornings.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_solitaire_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Solitaire+Lodge+Lake+Tarawera&subid=nsnz_locals_solitaire_booking"
      },
      {
        nameZh: "羅托魯瓦森林溫泉旅宿",
        nameEn: "On The Point Lake Rotorua", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/On%20The%20Point%20Lake%20Rotorua.jpg",
        townZh: "羅托魯瓦湖岸",
        townEn: "Lake Rotorua",
        noteZh: "歷史莊園坐擁私人湖畔碼頭與森林步道，結束雨林健行後可回到園區泡湯放鬆。",
        noteEn: "Heritage lakefront estate with private jetty and forested grounds for unwinding after a rainforest walk.",
        isFamilyPick: false,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_onthepoint_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=On+The+Point+Lake+Rotorua&subid=nsnz_locals_onthepoint_booking"
      },
      {
        nameZh: "藍湖畔家庭度假小屋",
        nameEn: "Blue Lake Top 10 Family Cabins & Villas", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Blue%20Lake%20Top%2010%20Family%20Cabins%20%26%20Villas.jpg",
        townZh: "提基塔普藍湖",
        townEn: "Lake Tikitapu (Blue Lake)",
        noteZh: "正對平緩的藍湖沙灘與森林單車道，獨棟家庭別墅附廚房、洗衣間與開闊安全草地，極受當地親子家庭喜愛。",
        noteEn: "Across from calm Blue Lake beaches and forest bike paths, with self-contained family villas, laundry, and open lawns.",
        isFamilyPick: true,
        tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_locals_bluelake_trip",
        tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Lake+Tikitapu+Rotorua&subid=nsnz_locals_bluelake_booking"
      }
    ]
  }
];

window.LOCALS_ETHOS = [
  {
    num: "01",
    titleZh: "把距離留給野生動物",
    titleEn: "Leave Space for Wildlife",
    descZh: "無論在沙灘遇見海獅、傍晚巧遇企鵝，或在森林聽見稀有鳥類，皆請保持安全觀察距離、關閉閃光燈與無人機，讓動物維持原本的覓食與休息節奏。",
    descEn: "Whether encountering sea lions on open sand, penguins at dusk, or forest birds on quiet tracks, maintain respectful distance, disable flash and drones, and let wildlife remain undisturbed."
  },
  {
    num: "02",
    titleZh: "尊重土地、聖地與清澈水源",
    titleEn: "Respect Land, Wāhi Tapu & Waterways",
    descZh: "紐西蘭許多山峰、湖泊與古老森林對毛利原住民而言屬於神聖領域（Wāhi Tapu）。請遵循現場告示，不跨越圍欄、不於高山湖泊或溪流洗滌物品，並確實清潔鞋底防止貝殼杉枯萎病擴散。",
    descEn: "Many peaks, lakes, and forests are sacred (Wāhi Tapu) to tangata whenua. Follow local signage, never wash gear in alpine waterways, and always use footwear cleaning stations to protect native trees."
  },
  {
    num: "03",
    titleZh: "無痕帶走與維持自然聲景",
    titleEn: "Pack Out Everything & Keep Voices Low",
    descZh: "偏遠海灣與離島保護區通常不設垃圾桶。所有包裝、衛生紙與食物殘渣皆請自行帶回城鎮處理；在步道與小鎮清晨放低音量，讓風聲、浪聲與鳥鳴成為主角。",
    descEn: "Remote bays and island sanctuaries rarely provide bins. Carry out all packaging and food scraps, and keep conversation low so wind, surf, and birdsong remain the primary soundscape."
  },
  {
    num: "04",
    titleZh: "配合小鎮與當地社區的真實步調",
    titleEn: "Match the Pace of Local Communities",
    descZh: "進入鄉間單線道路與小鎮市集時，請禮讓農用車輛與當地居民，不隨意拍攝民宅或私人農莊，以旅人的謙遜與好奇心換取最真誠的在地交流。",
    descEn: "Yield to farm vehicles on narrow rural roads, avoid photographing private homes, and approach weekend markets and small towns with unhurried courtesy."
  }
];

// 深度在地生活節奏、GEO 核心事實句與雨天備案補充（合併至 window.LOCALS_CORNERS）
window.LOCALS_DEEP_ENRICHMENT = {
  "lyttelton-market": {
    geoFactZh: "利特爾頓（Lyttelton）位於基督城東南約 20 分鐘車程的火山港灣內，每週六上午 10:00 至 13:00 於 London Street 舉辦農夫市集，全年皆宜，冬季清晨海風偏冷建議加穿防風層。",
    geoFactEn: "Lyttelton sits 20 minutes southeast of central Christchurch inside a volcanic harbour; its Saturday Farmers Market runs 10 AM–1 PM year-round along London Street.",
    localVibeZh: "這裡沒有大型連鎖商場，只有依山而建的獨立書店、老派黑膠唱片行與帶著狗逛市集的基督城居民。當地人來利特爾頓不是為了打卡，而是用一杯長黑咖啡與一袋剛採收的有機蔬果開啟週末。",
    localVibeEn: "Free of chain malls, Lyttelton gathers independent bookshops, record stores, and locals walking dogs through London Street—a genuine Saturday morning ritual rather than a tourist strip.",
    localRhythm: {
      morningZh: "上午 9:30 前穿過港口隧道抵達，先到外圍港口停車場停好車，沿 London Street 挑現烤酸種麵包、蜂蜜與當地烘焙咖啡。",
      morningEn: "Drive through the tunnel before 9:30 AM, park along the outer harbour bays, and pick up sourdough, local honey, and espresso on London Street.",
      afternoonZh: "拎著市集點心搭 8 分鐘渡輪跨港至鑽石港（Diamond Harbour）散步，或沿港口山（Port Hills）緩坡步道遠眺火山口海灣。",
      afternoonEn: "Board the 8-minute ferry to Diamond Harbour for a coastal stroll, or walk a gentle Port Hills ridge track overlooking the crater bay.",
      eveningZh: "回到港邊小酒館或老派咖啡館吃頓輕鬆晚餐，看貨輪燈火與海面暮色慢慢沉下來。",
      eveningEn: "Settle into a harbourside bistro for an unhurried dinner as cargo-port lights reflect across the dusk water.",
      rainPlanZh: "遇雨可轉往基督城藝術中心（Arts Centre）室內市集與展覽空間，或在利特爾頓獨立書店與咖啡館悠閒度過半天。",
      rainPlanEn: "In rain, shift indoors to Christchurch's Arts Centre galleries or linger over coffee in Lyttelton's independent bookshops."
    }
  },
  "matakana-tawharanui": {
    geoFactZh: "馬塔卡納（Matakana）與塔瓦拉努伊（Tāwharanui）位於奧克蘭以北約 60 至 75 分鐘車程，週六上午市集人潮較集中，建議中午前抵達並預留半島海灣散步時間。",
    geoFactEn: "Matakana and Tāwharanui Regional Park lie 60–75 minutes north of Auckland; Saturday markets peak mid-morning, so arrive early before heading to the predator-free peninsula.",
    localVibeZh: "對奧克蘭人而言，馬塔卡納是週末逃離都會車流的生活後花園：河畔市集有現場民謠、無塑環保餐具與小農蔬果，往東開二十分鐘就是白沙海灣與無掠食者原生林。",
    localVibeEn: "Aucklanders treat Matakana as their weekend reset: a zero-waste riverside market with live folk music, just 20 minutes from white-sand surf bays and predator-free bush.",
    localRhythm: {
      morningZh: "週六 9:00 前走進馬塔卡納河畔市集，買杯手沖咖啡配在地起司與當季水果，坐在木棧階梯聽街頭音樂。",
      morningEn: "Arrive at Matakana Village Farmers' Market before 9 AM for pour-over coffee, artisan cheese, and seasonal fruit by the river.",
      afternoonZh: "開車進入塔瓦拉努伊生態半島，在 Anchor Bay 白沙灘散步或走一段森林環道，聽見鞍背鳥與吸蜜鳥的清脆鳴聲。",
      afternoonEn: "Drive out to Tāwharanui Regional Park for a walk along Anchor Bay's white sand or through predator-free coastal bush.",
      eveningZh: "回程順路在奧馬哈海灘（Omaha Beach）或小鎮酒莊看夕陽，避開週日下午往南返回奧克蘭的尖峰車流。",
      eveningEn: "Catch sunset near Omaha Beach or a local cellar door, timing your return south to avoid Sunday afternoon Auckland traffic.",
      rainPlanZh: "若遇海風強勁或陣雨，可改逛馬塔卡納獨立電影院（Matakana Cinemas）、陶藝工作室與酒莊室內品飲空間。",
      rainPlanEn: "On wet days, spend the afternoon at Matakana Cinemas, local ceramic studios, or indoor vineyard tastings."
    }
  },
  "otago-peninsula": {
    geoFactZh: "奧塔哥半島（Otago Peninsula）距但尼丁市中心約 25 至 40 分鐘車程，海岸步道受南太平洋海風影響大，四季皆適合觀察海獅與海鳥，但須嚴守至少 10 至 20 公尺安全距離。",
    geoFactEn: "Otago Peninsula is 25–40 minutes from central Dunedin; windswept coastal tracks host sea lions and seabirds year-round—always keep 10–20 metres back.",
    localVibeZh: "但尼丁當地人最愛在晴朗午後沿著半島高路（Highcliff Road）兜風，把車停在沙蠅灣高處，踩過鬆軟沙丘走進幾乎無人的寬闊海灘，只聽見南太平洋湧浪與風聲。",
    localVibeEn: "Dunedin locals drive Highcliff Road on crisp afternoons, descending the steep dunes of Sandfly Bay into a vast, uncrowded beach where Southern Ocean surf drowns out everything else.",
    localRhythm: {
      morningZh: "上午先在但尼丁市區喝杯 Flat White、買好路途三明治與熱飲，再沿港灣低路緩緩開進半島。",
      morningEn: "Start with a Flat White and takeaway lunch in Dunedin before cruising the harbourside road onto the peninsula.",
      afternoonZh: "走訪沙蠅灣（Sandfly Bay）或艾倫斯海灘（Allans Beach），從木造觀察屋遠望岸邊休息的海獅與翻飛海鳥。",
      afternoonEn: "Walk down to Sandfly Bay or Allans Beach, observing resting sea lions quietly from the wooden viewing hides.",
      eveningZh: "黃昏沿山脊高路返回但尼丁，在 St Clair 海濱看衝浪客收板並吃一頓暖呼呼的海岸晚餐。",
      eveningEn: "Return along Highcliff Road at golden hour and finish with a warm seaside dinner at St Clair Esplanade.",
      rainPlanZh: "遇大雨或強風時沙丘步道濕滑，可改訪半島上的拉納克城堡（Larnach Castle）室內展廳或但尼丁市區奧塔哥博物館。",
      rainPlanEn: "When gale winds hit the dunes, switch to Larnach Castle's indoor rooms or Tūhura Otago Museum in town."
    }
  },
  "catlins-coast": {
    geoFactZh: "卡特林斯海岸（The Catlins）位於南島東南角，連接 Balclutha 與 Invercargill，沿線加油站與餐館間距長、部分為碎石支線，建議安排至少 1 至 2 天並於進區前加滿油。",
    geoFactEn: "The Catlins stretches along the South Island's southeastern tip between Balclutha and Invercargill; services are sparse with gravel side roads, so fuel up early and allow 1–2 days.",
    localVibeZh: "這裡沒有觀光商業街，只有穿過蕨類雨林後突然展開的海灣、退潮時顯露的侏羅紀化石森林，以及把時間徹底放慢的南端公路氣息。",
    localVibeEn: "Zero souvenir strips—just fern-draped rainforest tracks opening onto wild bays, Jurassic petrified forest ledges at low tide, and deeply quiet southern roads.",
    localRhythm: {
      morningZh: "依當日潮汐時刻出發，退潮前後走進庫里歐灣（Curio Bay）岩岸觀察遠古化石樹幹，或到 Cathedral Caves 海岸線散步。",
      morningEn: "Time your morning around low tide to view Curio Bay's petrified forest ledges or walk nearby coastal beaches.",
      afternoonZh: "挑一兩座雨林瀑布（如 Purakaunui Falls 或 McLean Falls）慢走 20 至 40 分鐘，中途在 Owaka 小鎮喝杯熱咖啡。",
      afternoonEn: "Walk 20–40 minutes through native rainforest to Purakaunui or McLean Falls, pausing in Owaka for coffee.",
      eveningZh: "傍晚在納吉特角（Nugget Point）或海灣靜看海浪與海鳥歸巢，夜間享受幾乎零光害的南半球星空。",
      eveningEn: "Watch evening light hit Nugget Point's sea stacks, then step outside after dark for near-zero light pollution.",
      rainPlanZh: "卡特林斯溫帶雨林在細雨中更有層次，穿防水外套改走短程森林瀑布步道，或提早在海景木屋泡茶聽雨。",
      rainPlanEn: "Temperate rainforest glows in drizzle—wear waterproofs for short waterfall walks or unwind early inside a coastal cottage."
    }
  },
  "banks-peninsula": {
    geoFactZh: "班克斯半島（Banks Peninsula）位於基督城以東約 1 至 1.5 小時車程，翻越火山稜線進入奧凱恩斯灣（Okains Bay）與勒邦斯灣（Le Bons Bay）多為窄彎山路，建議白天慢行。",
    geoFactEn: "Banks Peninsula sits 1–1.5 hours east of Christchurch; volcanic ridge roads into Okains Bay and Le Bons Bay are steep and narrow, best driven slowly in daylight.",
    localVibeZh: "多數遊客只停在阿卡羅阿主街，而當地家庭更愛翻過山脊開進幾乎沒有商店的東岸海灣，在開闊沙灘與草地上野餐、看山羊與海風度過安靜的一整天。",
    localVibeEn: "While visitors crowd Akaroa's main strip, Canterbury locals cross the volcanic ridge to quiet eastern bays for uncrowded beaches and lawn picnics.",
    localRhythm: {
      morningZh: "上午沿 Summit Road 火山稜線公路慢行，停在視野開闊的彎道俯瞰多座海灣交錯的海岸線。",
      morningEn: "Cruise the Summit Road ridge in morning light, pausing at pull-outs overlooking layered volcanic bays.",
      afternoonZh: "下切至奧凱恩斯灣參觀在地毛利與殖民歷史博物館，再到開闊沙灘散步或於勒邦斯灣野餐。",
      afternoonEn: "Drop into Okains Bay for its local heritage museum and wide sandy beach, or picnic quietly at Le Bons Bay.",
      eveningZh: "傍晚回到阿卡羅阿港邊吃份炸魚薯條或法式小館晚餐，看平靜海灣染上柔和粉紫色。",
      eveningEn: "Head back to Akaroa harbour at dusk for casual fish and chips or a quiet French-inspired dinner by the water.",
      rainPlanZh: "遇山脊濃霧或降雨時，改走地勢較低的 75 號公路直達阿卡羅阿小鎮，參觀藝廊、起司坊與歷史建築。",
      rainPlanEn: "If ridge fog rolls in, stay on lower SH75 into Akaroa for local galleries, artisan cheesemakers, and cozy cafes."
    }
  },
  "ulva-island": {
    geoFactZh: "烏爾瓦島（Ulva Island）位於史都華島（Stewart Island）帕特森內灣內，須從布拉夫（Bluff）搭渡輪或由因弗卡吉爾搭小飛機抵達半月灣，再轉乘約 10 分鐘水上計程車登島。",
    geoFactEn: "Ulva Island lies inside Paterson Inlet off Stewart Island; reach Oban via Bluff ferry or Invercargill flight, then take a 10-minute water taxi with strict biosecurity checks.",
    localVibeZh: "這座無圍籬開放式保護區沒有咖啡館、沒有車輛，只有千年原生林與不怕人的原生鳥類在腳邊跳躍，是紐西蘭人心中最純粹的「史前森林聲音檔案」。",
    localVibeEn: "No cafes, no roads—just ancient podocarp forest where fearless native birds hop beside your boots, offering a rare glimpse of pre-human New Zealand.",
    localRhythm: {
      morningZh: "登島前確實清潔鞋底與背包，搭早班水上計程車進島，趁人少時靜靜走完原始羅漢松與海岸環狀步道。",
      morningEn: "Scrub boots for biosecurity, catch a morning water taxi, and walk the quiet podocarp forest loops while birdsong peaks.",
      afternoonZh: "在沙灘長椅吃自備輕食、觀察鞍背鳥與紅額鸚鵡，午後搭船返回 Oban 小鎮喝杯熱湯。",
      afternoonEn: "Eat your packed lunch on a sheltered beach bench watching kākā and saddlebacks, then return to Oban for hot soup.",
      eveningZh: "傍晚在半月灣散步，若天氣晴朗可參加在地導覽尋找野生奇異鳥或仰望南島最南端星空。",
      eveningEn: "Stroll Halfmoon Bay at dusk, joining a local evening kiwi-spotting walk or stargazing under southern skies.",
      rainPlanZh: "史都華島天氣多變，穿戴防水透氣雨衣走林間步道反而鳥鳴更活絡；大風停航時可在 Oban 小鎮博物館與港邊酒館歇腳。",
      rainPlanEn: "Light rain keeps forest birds active—pack waterproofs; if wind halts water taxis, visit Oban's Rakiura Museum and harbour pub."
    }
  },
  "whirinaki-forest": {
    geoFactZh: "菲里納基雨林公園（Whirinaki Te Pua-a-Tāne）位於羅托魯瓦東南方約 1.5 小時車程，園內手機訊號極弱，建議出發前下載離線地圖並預留半天至一天步行時間。",
    geoFactEn: "Whirinaki Te Pua-a-Tāne Conservation Park lies 90 minutes southeast of Rotorua with virtually no cell reception—download offline maps and allow half to a full day.",
    localVibeZh: "相比羅托魯瓦市區熱門景點，菲里納基保留著如恐龍時代般的巨型羅漢松與樹蕨峽谷，當地健行者總會在清晨霧氣未散時走進林間，獨享整片會呼吸的古老森林。",
    localVibeEn: "Far quieter than Rotorua's tourist hubs, Whirinaki shelters towering prehistoric podocarps and fern-lined gorges that local trampers visit at dawn.",
    localRhythm: {
      morningZh: "清晨從羅托魯瓦出發，趁薄霧仍停留在樹梢時走進瀑布環道（Waterfall Loop）或峽谷步道。",
      morningEn: "Leave Rotorua early to walk the Waterfall Loop or Canyon Track while morning mist still clings to the giant trees.",
      afternoonZh: "在清澈溪畔野餐休息，細看樹幹上的苔蘚與附生植物，午後不趕路慢慢開回陶波或羅托魯瓦。",
      afternoonEn: "Picnic beside the clear forest river, soak in the mossy canopy, and drive back unhurriedly toward Rotorua or Taupō.",
      eveningZh: "傍晚回到羅托魯瓦泡進天然礦物溫泉舒緩雙腿，用一頓熱騰騰的晚餐收尾。",
      eveningEn: "Unwind back in Rotorua with a mineral hot-pool soak and a warm evening meal.",
      rainPlanZh: "古老雨林在細雨中翠綠深沉，只要無溪水暴漲警報，穿防水外套走短程平緩巨木步道格外靜謐。",
      rainPlanEn: "Rain deepens the emerald glow of the podocarps—unless river alerts are posted, short flat giant-tree walks are magical in waterproofs."
    }
  }
};

if (Array.isArray(window.LOCALS_CORNERS)) {
  window.LOCALS_CORNERS.forEach((corner) => {
    const extra = window.LOCALS_DEEP_ENRICHMENT[corner.id];
    if (extra) {
      Object.assign(corner, extra);
    }
  });
}
