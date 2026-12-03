/**
 * NEXT STOP: NEW ZEALAND — On-Road Rules & Regional Licence Data
 * -------------------------------------------------------------------------
 * 1. window.SELF_DRIVE_RULES   : 左駕右駕、臨檢測速、停車規範、自助加油與刷卡實務
 * 2. window.SELF_DRIVE_REGIONS : 歐美／亞洲／東南亞分區與各國駕照、IDP／翻譯與租車流程
 */

window.SELFDRIVE_FLEET_CONFIG = {
  tripCarUrl: "",
  discoverCarsUrl: "",
  campervanTripUrl: "",
  campervanDiscoverUrl: ""
};

window.SELFDRIVE_FLEET_ITEMS = [
  {
    id: "fleet-green-campervan",
    num: "01",
    type: "campervan",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/Certified%20Self-Contained%20Campervan.jpg",
    altZh: "紐西蘭綠標認證自給自足露營車停靠自然營地實景",
    altEn: "Certified self-contained campervan parked in New Zealand",
    titleEn: "Certified Self-Contained Campervan",
    titleZh: "綠標認證自給自足露營車",
    routesZh: "適用路線：南島自然營地環線、DOC 保育部營地與合法自由露營區",
    routesEn: "Best For: South Island nature loops, DOC campsites & legal freedom camping",
    noteZh: "自 2026 年 6 月 7 日起舊藍標全面失效，須具備綠標認證（Green Warrant）與固定式馬桶，方可合法停靠允許自由露營的公有營地。",
    noteEn: "From 7 June 2026, legacy blue stickers are invalid—a Green Warrant with a fixed toilet is required for legal freedom camping on public land."
  },
  {
    id: "fleet-sleepervan",
    num: "02",
    type: "campervan",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/Certified%20Self-Contained%20.jpg",
    altZh: "紐西蘭輕型露營車行駛於開闊山谷公路實景",
    altEn: "Compact sleepervan touring a New Zealand mountain highway",
    titleEn: "Non-Self-Contained Sleepervan",
    titleZh: "輕型露營車（非自給自足車款）",
    routesZh: "適用路線：雙人輕裝環島、半島窄彎支線與城鎮假日公園",
    routesEn: "Best For: 2-person light loops, narrow peninsula roads & Holiday Parks",
    noteZh: "車身靈活好操控、油耗與渡輪費用較低；依法不可自由露營，適合每晚搭配 Holiday Park 或附設公廁之付費營地使用完整衛浴與廚房。",
    noteEn: "Agile to drive with lower fuel and ferry costs; cannot freedom camp—pair nightly with Holiday Parks or paid campsites with full showers and kitchens."
  },
  {
    id: "fleet-awd-suv",
    num: "03",
    type: "car",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/AWD-4WD%20SUV%20-%20Glacier%20%26%20Fjord%20Touring.jpg",
    altZh: "紐西蘭冰川與峽灣四輪驅動休旅車自駕公路實景",
    altEn: "AWD SUV touring New Zealand glacier and fiord highways",
    titleEn: "AWD / 4WD SUV — Glacier & Fjord Touring",
    titleZh: "冰川與峽灣四輪驅動休旅車",
    routesZh: "適用路線：西海岸冰川、庫克山谷、米佛公路（SH94）與長途四人行李",
    routesEn: "Best For: West Coast glaciers, Aoraki, Milford Road (SH94) & full luggage",
    noteZh: "車室寬敞且底盤視野佳，長途山路與雨天行駛穩定度高；取車前請務必確認保單自負額、擋風玻璃與碎石路段保障條款。",
    noteEn: "Spacious cabin and confident wet-weather handling on alpine highways; always verify excess limits, windscreen cover, and gravel-road policy terms."
  },
  {
    id: "fleet-winter-chains",
    num: "04",
    type: "car",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/Certified%20Self-Contained%20Campervan3.jpg",
    altZh: "紐西蘭冬季雪山隘口與雪鏈必備公路實景",
    altEn: "New Zealand winter alpine pass requiring snow chains",
    titleEn: "Winter Tyres & Snow Chains Setup",
    titleZh: "冬季雪季配置：雪胎與雪鏈選配車款",
    routesZh: "適用路線：6 至 9 月皇冠山脈（Crown Range）、林迪斯隘口與滑雪場聯外道路",
    routesEn: "Best For: Jun–Sep Crown Range, Lindis Pass & skifield access roads",
    noteZh: "紐西蘭租車多數標配四季胎、並非每間車行皆提供四輪雪胎；冬季行經高山隘口務必預訂雪鏈，並嚴格遵守現場掛鏈標誌與速限規範。",
    noteEn: "Most NZ rentals fit all-season tyres rather than winter tyres; pre-book snow chains for winter passes and obey all mandatory chain signs and speed limits."
  }
];

window.SELF_DRIVE_INTERLUDES = {
  interlude1: {
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/%E9%A6%96%E9%A0%81/South%20Island%20Glaciers%20%26%20Alpine%20Lakes.jpg",
    altZh: "紐西蘭南島 80 號庫克山景觀公路",
    altEn: "State Highway 80 Mount Cook Scenic Road",
    microZh: "sh80 · mount cook road",
    microEn: "sh80 · mount cook road",
    captionZh: "普卡基湖畔直指庫克山雪峰的筆直公路，放慢車速是最好的風景。",
    captionEn: "Straight along glacial Lake Pukaki toward Aoraki — slowing down is part of the drive."
  },
  interlude2: {
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/sh94%20%C2%B7%20milford%20road1.jpg",
    imgs: [
      "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/sh94%20%C2%B7%20milford%20road1.jpg",
      "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/sh94%20%C2%B7%20milford%20road2.jpg",
      "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Self-Drive/sh94%20%C2%B7%20milford%20road3.jpg"
    ],
    altZh: "米爾福德峽灣高山雨林公路",
    altEn: "Milford Road SH94 Alpine Valley",
    microZh: "sh94 · milford road",
    microEn: "sh94 · milford road",
    captionZh: "穿越鏡湖與荷馬隧道的高山雨林幹道，預留充裕時間欣賞沿途瀑布。",
    captionEn: "Through alpine rainforest and Mirror Lakes — leave generous time for roadside stops."
  }
};

window.SELF_DRIVE_RULES = [
  {
    microZh: "keep left / 靠左行駛",
    microEn: "keep left · right-hand drive",
    titleZh: "左駕與右駕開車守則",
    titleEn: "Left-Side Driving & Right-Hand Drive",
    descZh: "全境靠左行駛、右轉禮讓對向直行車；遇單線橋依路牌優先通行，現場速限牌永遠優先於導航顯示。",
    descEn: "Always keep left, give way to oncoming traffic when turning right, obey one-lane bridge signs, and trust posted speed limits over GPS."
  },
  {
    microZh: "enforcement / 臨檢與測速",
    microEn: "enforcement · speed cameras",
    titleZh: "警察臨檢與測速照相",
    titleEn: "Police Stops & Speed Cameras",
    descZh: "遇警車閃燈請靠邊停妥配合酒測與查驗；固定、區間及未標示移動測速車遍布全境，上路必備駕照正本與 IDP／翻譯件。",
    descEn: "Pull over safely for police checks. Fixed, point-to-point, and unmarked mobile cameras operate nationwide; always carry your licence and IDP."
  },
  {
    microZh: "parking / 停車與過夜",
    microEn: "parking · time zones",
    titleZh: "停車規範與時段標誌",
    titleEn: "Parking Rules & Time Zones",
    descZh: "留意 P15／P60 限時牌與付費時段，黃色虛線與裝卸區嚴禁臨停；露營車僅可於核准營地或綠標自給區過夜。",
    descEn: "Respect P15/P60 limits and paid zones, never stop on broken yellow lines, and overnight campervans only in approved areas."
  },
  {
    microZh: "fuel & cards / 自助加油",
    microEn: "fuel & cards · pay at pump",
    titleZh: "自助加油與刷卡實務",
    titleEn: "Self-Service Fuel & Card Tips",
    descZh: "油價以紐幣分計價（269.9 即 NZD 2.699/L），核對 91／95 或柴油切勿加錯；無人機台常先圈存預授權並須 4 碼 PIN，建議備妥兩張卡。",
    descEn: "Prices show cents per litre (269.9 = NZD 2.699/L). Check petrol vs. diesel carefully; outdoor pumps place a hold and often require a 4-digit PIN."
  }
];

window.SELF_DRIVE_REGIONS = [
  {
    id: "eu_us",
    labelZh: "歐美地區",
    labelEn: "Europe, Americas & AU",
    countries: [
      {
        id: "uk",
        nameZh: "英國",
        nameEn: "United Kingdom",
        docsZh: "有效護照正本、英國實體駕照正本（全英文）、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical UK photocard licence (in English), and primary driver's physical credit card.",
        idpZh: "英國駕照本身即為全英文，無須另備英文翻譯件或 IDP，但開車時須隨身攜帶實體駕照正本。",
        idpEn: "English-language UK licences require no translation or IDP, though the physical card must be carried whenever driving.",
        rentalZh: "核對預約單與主駕駛信用卡（不接受他人代刷押金），取車前繞車錄影紀錄外觀刮痕，還車前於機場附近加滿油並保留收據。",
        rentalEn: "Present booking confirmation and main driver's credit card for the bond hold; photograph bodywork at pickup and refuel before return."
      },
      {
        id: "us_ca",
        nameZh: "美國／加拿大",
        nameEn: "USA & Canada",
        docsZh: "有效護照正本、美加實體駕照正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical US or Canadian driver's licence, and primary driver's credit card.",
        idpZh: "全英文駕照無須翻譯（魁北克法文駕照須附核准英文翻譯件或 IDP）。習慣右行者首日請特別留意靠左行駛與圓環禮讓。",
        idpEn: "English licences need no translation (French-only Quebec licences require an IDP or approved translation). Take extra care keeping left on Day 1.",
        rentalZh: "取車時確認押金預授權額度與保險自負額，確認油種標示（91/95 或柴油）並於滿油狀態歸還。",
        rentalEn: "Confirm deposit pre-authorisation, excess cover, and fuel type at pickup, and return the vehicle full."
      },
      {
        id: "eu_au",
        nameZh: "歐陸／澳洲",
        nameEn: "Continental Europe & Australia",
        docsZh: "有效護照正本、母國實體駕照正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical home licence, and primary driver's credit card.",
        idpZh: "澳洲全英文駕照免翻譯；歐陸非英文駕照（如德、法、義、西等）依法須隨身攜帶有效 IDP 或 NZTA 核准英文翻譯件。",
        idpEn: "Australian English licences need no translation; non-English European licences must be paired with a valid IDP or NZTA-approved translation.",
        rentalZh: "取車時一併出示駕照正本與 IDP／翻譯件核對，仔細檢查擋風玻璃與輪胎狀況，還車時保留最後一次加油收據。",
        rentalEn: "Show both physical licence and IDP/translation at the counter, inspect windscreen and tyres, and keep your final fuel receipt."
      }
    ]
  },
  {
    id: "asia",
    labelZh: "亞洲地區",
    labelEn: "East Asia",
    countries: [
      {
        id: "tw",
        nameZh: "台灣",
        nameEn: "Taiwan",
        docsZh: "有效護照正本、台灣駕照正本、國際駕照（IDP）正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical Taiwan licence, physical International Driving Permit (IDP), and primary driver's credit card.",
        idpZh: "台灣駕照非全英文，依 NZTA 規定必須同時隨身攜帶「台灣駕照正本＋台灣監理所核發之國際駕照（IDP）」（或 NZTA 核准翻譯件），兩者缺一不可。",
        idpEn: "Because Taiwan licences are not in English, NZTA requires carrying both the physical Taiwan licence and an official IDP (or NZTA-approved translation) together.",
        rentalZh: "取車櫃檯會同時查驗護照、台灣正本與 IDP，主駕駛須以本人信用卡刷取押金預授權；取車時錄影存證，還車前加滿油。",
        rentalEn: "Counters verify passport, physical licence, and IDP together; bond must be on the main driver's credit card. Record vehicle condition and return full."
      },
      {
        id: "jp",
        nameZh: "日本",
        nameEn: "Japan",
        docsZh: "有效護照正本、日本駕照正本、國際駕照（IDP）正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical Japanese licence, physical IDP, and primary driver's credit card.",
        idpZh: "日本同為靠左行駛但駕照為日文，須隨身攜帶「日本駕照正本＋日本核發之 1949 日內瓦公約國際駕照（IDP）」或核准英文翻譯件。",
        idpEn: "Japan also drives on the left, but Japanese-language licences must be accompanied by a 1949 Geneva Convention IDP or approved English translation.",
        rentalZh: "確認預約確認書與保險方案，檢查車身與雪鏈配件（冬季），還車前加滿正確油種。",
        rentalEn: "Verify booking details, excess insurance, and winter chains if applicable; refuel with the correct fuel type before return."
      },
      {
        id: "kr",
        nameZh: "韓國",
        nameEn: "South Korea",
        docsZh: "有效護照正本、韓國駕照正本、國際駕照（IDP）正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical Korean licence, physical IDP, and primary driver's credit card.",
        idpZh: "須隨身攜帶韓國駕照正本搭配有效國際駕照（IDP）或核准英文翻譯件；若持韓國新版英文背面駕照，仍建議加帶 IDP 以符合多數租車公司內規。",
        idpEn: "Carry your physical Korean licence with a valid IDP or approved translation; even with bilingual cards, an IDP is strongly recommended by rental counters.",
        rentalZh: "韓國為右行左駕，首日取車後請先於停車場熟悉左行與圓環動線，並完成押金預授權與外觀檢查。",
        rentalEn: "Take a few minutes to adjust to left-side driving and roundabouts after completing bond pre-authorisation and vehicle inspection."
      },
      {
        id: "hk",
        nameZh: "香港",
        nameEn: "Hong Kong",
        docsZh: "有效護照正本、香港正式駕駛執照正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical Hong Kong full driving licence, and primary driver's credit card.",
        idpZh: "香港正式駕駛執照載有中英文資料且同為靠左行駛，多數情況無須翻譯件；惟部分租車公司仍建議加帶國際駕駛許可證（IDP）備查。",
        idpEn: "Hong Kong full licences include English text and share left-side driving; no translation is normally required, though an IDP can be handy.",
        rentalZh: "取車核對主駕駛本人信用卡與預訂編號，確認高速收費路段（Toll Roads）繳費方式與滿油還車條件。",
        rentalEn: "Confirm main driver credit card, toll-road payment handling, and full-to-full fuel policy at pickup."
      }
    ]
  },
  {
    id: "sea",
    labelZh: "東南亞地區",
    labelEn: "Southeast Asia",
    countries: [
      {
        id: "sg",
        nameZh: "新加坡",
        nameEn: "Singapore",
        docsZh: "有效護照正本、新加坡實體駕照正本（全英文）、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical Singapore driving licence (in English), and primary driver's credit card.",
        idpZh: "新加坡駕照為全英文且同為右駕靠左行駛，免附翻譯件或 IDP，開車時須隨身攜帶實體卡片正本。",
        idpEn: "English-language Singapore licences require no translation or IDP and share left-side driving; always carry the physical card.",
        rentalZh: "備妥預約確認單與主駕駛信用卡辦理押金圈存，取車時核對輪胎與擋風玻璃，還車前加滿油。",
        rentalEn: "Complete bond hold on the main driver's credit card, inspect tyres and glass, and return with a full tank."
      },
      {
        id: "my",
        nameZh: "馬來西亞",
        nameEn: "Malaysia",
        docsZh: "有效護照正本、馬來西亞實體駕照正本、國際駕照（IDP）或核准英文翻譯件、主駕駛信用卡。",
        docsEn: "Valid passport, physical Malaysian licence, IDP or approved English translation, and primary driver's credit card.",
        idpZh: "馬來西亞同為靠左行駛，惟部分租車公司對非全英文或電子駕照（e-LMM）要求出示實體卡並加附 IDP，出發前建議備妥實體駕照與 IDP。",
        idpEn: "Carry a physical licence card (not digital-only) alongside an IDP to satisfy both NZTA and local rental company desk policies.",
        rentalZh: "取車櫃檯核對實體證件與押金預授權，建議購買完整零自負額保險以涵蓋碎石路與擋風玻璃風險。",
        rentalEn: "Verify physical documents and bond hold at pickup; consider full excess cover for gravel roads and windscreens."
      },
      {
        id: "th",
        nameZh: "泰國",
        nameEn: "Thailand",
        docsZh: "有效護照正本、泰國實體駕照正本、國際駕照（IDP）正本、主駕駛名下實體信用卡。",
        docsEn: "Valid passport, physical Thai licence, physical IDP, and primary driver's credit card.",
        idpZh: "雖為靠左行駛，仍須隨身攜帶泰國實體駕照正本並搭配有效國際駕照（IDP）或 NZTA 核准英文翻譯件。",
        idpEn: "Carry your physical Thai driving licence together with a valid IDP or NZTA-approved English translation.",
        rentalZh: "核對預約資訊、刷取押金預授權、繞車拍照留存紀錄，還車前加滿油並保留收據。",
        rentalEn: "Verify booking, complete credit card bond hold, photograph bodywork, and refuel before return."
      },
      {
        id: "vn_ph",
        nameZh: "越南／菲律賓",
        nameEn: "Vietnam & Philippines",
        docsZh: "有效護照正本、母國實體駕照正本、國際駕照（IDP）或 NZTA 核准英文翻譯件、主駕駛信用卡。",
        docsEn: "Valid passport, physical home licence, IDP or NZTA-approved translation, and primary driver's credit card.",
        idpZh: "菲律賓英文駕照一般免翻譯，越南駕照則須搭配有效 IDP（1949 公約）或 NZTA 核准英文翻譯件；兩國均為右行，上路請特別留意靠左行駛。",
        idpEn: "English Philippine licences generally need no translation; Vietnamese licences require a valid 1949 IDP or NZTA-approved translation. Adjust carefully to keeping left.",
        rentalZh: "取車前確認租車公司對該國 IDP 接受度，完成押金預授權與外觀錄影，還車時加滿油歸還。",
        rentalEn: "Confirm rental desk IDP acceptance in advance, complete bond hold and inspection, and return full."
      }
    ]
  }
];
