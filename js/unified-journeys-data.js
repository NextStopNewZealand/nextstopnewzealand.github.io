/**
 * NEXT STOP: NEW ZEALAND — Unified Seasons, Routes & Stays Data
 * -------------------------------------------------------------------------
 * 1. window.JOURNEYS_SEASONS : 四季篩選與氣候穿搭短評
 * 2. window.JOURNEYS_MONTHS  : 1–12 月輕量月曆節氣、日照與氣溫
 * 3. window.JOURNEYS_ROUTES  : 6 條精選多日行旅路線（可與季節連動並篩選沿線旅宿）
 * 4. window.JOURNEYS_STAYS   : 9 間沿線精選旅宿（預留 Travelpayouts 雙平台跳轉連結）
 */

window.JOURNEYS_SEASONS = [
  {
    id: "all",
    zh: "全部季節",
    en: "All Seasons",
    rangeZh: "全年 1–12 月總覽",
    rangeEn: "Year-Round Overview",
    northTemp: "8°C – 25°C",
    southTemp: "-3°C – 23°C",
    rainZh: "北島冬季偏濕；南島西岸峽灣全年多雨，中部與東岸相對乾燥",
    rainEn: "Wetter North Island winters; Fiordland & West Coast stay wet year-round while central & east stay drier",
    daylightZh: "約 9 至 15.5 小時（冬日 17:00 日落、夏日 21:00 日落）",
    daylightEn: "9 to 15.5 hrs daylight (sunset 5:00 PM in winter, 9:00 PM in summer)",
    hazardsZh: "紐西蘭素有「一日四季」特性，山區陣風、夏季極強紫外線，以及 5 至 9 月南島高山隘口（Milford Road、Lindis Pass、Crown Range、Arthur's Pass）黑冰與降雪皆須每日核對路況。",
    hazardsEn: "Four seasons in a day are common: intense UV in summer, sudden alpine gusts, and black ice or snow across Milford Road, Lindis Pass, Crown Range, and Arthur's Pass from May to September.",
    gearZh: "全年必備美麗諾羊毛底層、防風防水外殼、止滑健行鞋、高係數防曬乳與太陽眼鏡；冬季自駕須加備雪鏈與除霧布。",
    gearEn: "Pack merino base layers, a waterproof wind shell, grippy hiking shoes, high-SPF sunscreen, and sunglasses year-round; carry snow chains in winter.",
    rhythmZh: "夏季適合高山長程健行與峽灣，春秋為攝影與公路自駕黃金期，冬季專注南島滑雪、地熱泡湯與暗空觀星；旺季（12–2 月、4 月）旅宿建議提早 3 至 6 個月預訂。",
    rhythmEn: "Summer favours alpine tracks, autumn and spring shine for road trips, and winter pairs skiing with hot springs. Book peak-season stays 3–6 months ahead."
  },
  {
    id: "spring",
    zh: "春（9–11月）",
    en: "Spring (Sep–Nov)",
    rangeZh: "9 至 11 月・春季",
    rangeEn: "Sep – Nov · Spring",
    northTemp: "10°C – 19°C",
    southTemp: "4°C – 17°C",
    rainZh: "北島與西岸陣雨頻繁，中奧塔哥與坎特伯雷漸轉晴朗",
    rainEn: "Passing showers across North Island & West Coast; drier skies in Central Otago & Canterbury",
    daylightZh: "約 11.5 至 14.5 小時（日落 18:15 – 20:30）",
    daylightEn: "11.5 to 14.5 hrs daylight (sunset 6:15 – 8:30 PM)",
    hazardsZh: "春季為紐西蘭西風最強盛的季節，威靈頓與南島平原常有突發陣風；9 至 10 月高海拔隘口（Arthur's Pass、Milford Road）仍偶發晚雪與融雪濕滑。",
    hazardsEn: "Spring brings the strongest westerly gusts across Wellington and southern plains; late snowfalls still occur on Arthur's Pass and Milford Road in Sep–Oct.",
    gearZh: "防風係數高的防水衝鋒衣、輕量羽絨中層、防潑水健行鞋；10 月起紫外線迅速攀升，須配戴墨鏡與防曬。",
    gearEn: "High-windproof rain shell, packable down mid-layer, water-resistant boots, plus UV protection as sun intensity rises from October.",
    rhythmZh: "雪山背景與魯冰花（11 月）、牧場小羊同框的絕佳時節；9 月春分前後仍處<a href=\"./article.html?slug=aurora-australis-new-zealand-viewing-notes\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium transition-colors\">南極光（Aurora Australis）</a>觀測尾段窗口，夜間低溫建議備妥防風保暖層，適合基督城經蒂卡波至瓦納卡的公路慢旅。",
    rhythmEn: "Snow-dusted ridges meet blooming lupins (Nov) and spring lambs with fewer crowds. Around the September equinox, <a href=\"./article.html?slug=aurora-australis-new-zealand-viewing-notes\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium transition-colors\">Aurora Australis</a> remains active—pack warm windproof layers for clear southern nights."
  },
  {
    id: "summer",
    zh: "夏（12–2月）",
    en: "Summer (Dec–Feb)",
    rangeZh: "12 至 2 月・夏季",
    rangeEn: "Dec – Feb · Summer",
    northTemp: "16°C – 26°C",
    southTemp: "10°C – 24°C",
    rainZh: "北島與南島東岸偏乾爽；西岸冰川與米爾福德峽灣仍維持高降雨量",
    rainEn: "Warm and settled in North & East; Fiordland and West Coast glaciers remain reliably rainy",
    daylightZh: "約 14.5 至 15.5 小時（日落約 20:30 – 21:15）",
    daylightEn: "14.5 to 15.5 hrs daylight (sunset 8:30 – 9:15 PM)",
    hazardsZh: "大氣臭氧層較薄導致紫外線指數極高（UV 10+），正午曝曬易曬傷；山區午後偶發雷陣雨與溪水暴漲，走長程步道須留意氣溫驟降。",
    hazardsEn: "Extreme UV index (10+) causes rapid sunburn; watch for sudden alpine squalls and fast-rising streams on backcountry tracks.",
    gearZh: "透氣排汗上衣、SPF50+ 防曬乳、遮陽帽、防蚊液（峽灣防沙蠅 Sandfly），以及一件收進背包的輕薄防雨外套與薄羽絨。",
    gearEn: "Breathable layers, SPF50+ sunscreen, sun hat, sandfly repellent for Fiordland, and a lightweight rain shell for alpine evenings.",
    rhythmZh: "極長日照讓每日自駕與健行時間最充裕，適合大步道（Great Walks）、海灣獨木舟與全線高山公路；12 月底至 1 月底為當地暑假旺季，務必提早半年鎖定旅宿與租車。",
    rhythmEn: "Maximum daylight unlocks Great Walks, kayaking, and long coastal drives. Late Dec through Jan is peak local holidays — reserve stays 6 months ahead."
  },
  {
    id: "autumn",
    zh: "秋（3–5月）",
    en: "Autumn (Mar–May)",
    rangeZh: "3 至 5 月・秋季",
    rangeEn: "Mar – May · Autumn",
    northTemp: "11°C – 21°C",
    southTemp: "3°C – 18°C",
    rainZh: "全年天氣最穩定少雨的季節，僅 5 月下旬北島漸轉多雨",
    rainEn: "Most settled, low-wind skies of the year; North Island rain gradually increases in late May",
    daylightZh: "約 9.5 至 13 小時（日落 17:15 – 19:45）",
    daylightEn: "9.5 to 13 hrs daylight (sunset 5:15 – 7:45 PM)",
    hazardsZh: "4 月下旬起南島清晨河谷易起濃霧與霜凍，5 月初高海拔路段（Crown Range、Lindis Pass）開始出現首波早雪與清晨黑冰（Black Ice）。",
    hazardsEn: "Morning valley fog and frost develop from late April; early snow and morning black ice begin appearing on Crown Range and Lindis Pass in May.",
    gearZh: "美麗諾針織中層、防風保暖外套、保暖襪與舒適健行鞋；清晨自駕留意擋風玻璃除霜。",
    gearEn: "Merino knit mid-layers, windproof insulated jacket, warm socks, and morning windscreen defrosting on southern drives.",
    rhythmZh: "攝影師與自駕旅人公認最迷人的季節：3 月秋分前後即進入<a href=\"./article.html?slug=aurora-australis-new-zealand-viewing-notes\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium transition-colors\">南極光（Aurora Australis）</a>觀測窗口，4 月箭鎮與瓦納卡金黃秋葉最盛、5 月長夜更利於南島暗空與極光守候，夜間觀星務必加穿保暖防風層。",
    rhythmEn: "A favourite for photographers and self-drivers: <a href=\"./article.html?slug=aurora-australis-new-zealand-viewing-notes\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium transition-colors\">Aurora Australis</a> windows open around the March equinox, April brings golden foliage in Arrowtown & Wānaka, and May's longer nights suit dark-sky viewing with warm layers."
  },
  {
    id: "winter",
    zh: "冬（6–8月）",
    en: "Winter (Jun–Aug)",
    rangeZh: "6 至 8 月・冬季",
    rangeEn: "Jun – Aug · Winter",
    northTemp: "7°C – 15°C",
    southTemp: "-3°C – 10°C",
    rainZh: "北島進入全年主要雨季，降雨天數多；南島內陸晴冷少雨、高山降雪豐沛",
    rainEn: "Primary wet season across the North Island; South Island inland stays crisp and bright with heavy alpine snow",
    daylightZh: "約 8.5 至 10 小時（日落約 17:00 – 17:45）",
    daylightEn: "8.5 to 10 hrs daylight (sunset 5:00 – 5:45 PM)",
    hazardsZh: "南島進入正式雪季，Milford Road、Lindis Pass、Crown Range 與 Arthur's Pass 頻繁遭遇暴風雪、雪崩管制與清晨路面黑冰（Black Ice），切忌天黑後趕路。",
    hazardsEn: "Peak alpine snow season: Milford Road, Lindis Pass, Crown Range, and Arthur's Pass face snow closures, avalanche control, and black ice — avoid night driving.",
    gearZh: "高保暖羽絨大衣、防水防風外套、保暖毛帽手套、防滑防水靴；南島租車務必加選雪鏈（Snow Chains）並練習安裝。",
    gearEn: "Warm down coat, waterproof shell, beanie, gloves, insulated waterproof boots, and mandatory snow chains for South Island alpine routes.",
    rhythmZh: "白天滑雪、傍晚泡天然地熱溫泉與夜觀清澈冬季銀河；5 至 7 月為全年黑夜最長、<a href=\"./article.html?slug=aurora-australis-new-zealand-viewing-notes\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium transition-colors\">南極光（Aurora Australis）</a>機率較高的觀測核心期，夜間氣溫常降至零度以下，出門守候極光務必穿戴羽絨、毛帽、手套與保暖靴，並控制每日車程在 3 至 4 小時內。",
    rhythmEn: "Pair skiing with geothermal hot pools and crystal-clear winter Milky Way skies. May–July offers the longest dark nights for <a href=\"./article.html?slug=aurora-australis-new-zealand-viewing-notes\" class=\"underline underline-offset-4 text-[#0F4C5C] hover:text-[#141514] font-medium transition-colors\">Aurora Australis</a>—dress for sub-zero lakefront chills with down, beanie, and gloves, and keep drives under 3–4 hours."
  }
];

window.JOURNEYS_MONTHS = [
  {
    m: 1, season: "summer", zh: "1月", en: "Jan",
    northTemp: "16°C – 25°C", southTemp: "11°C – 23°C",
    rainZh: "北島與東岸晴朗偏乾；西岸與峽灣仍有陣雨", rainEn: "Dry & sunny North/East; periodic West Coast & Fiordland showers",
    daylightZh: "約 15 小時（日落約 21:00）", daylightEn: "Approx. 15 hrs (sunset ~9:00 PM)",
    hazardsZh: "全年紫外線最強（UV 11+），正午極易曬傷；峽灣與西岸沙蠅活躍。", hazardsEn: "Peak UV (11+) causes rapid sunburn; sandflies are active along West Coast & Fiordland.",
    gearZh: "透氣短袖、SPF50+ 防曬、太陽眼鏡、防沙蠅噴霧與一件輕薄防雨外套。", gearEn: "Breathable layers, SPF50+, sunglasses, sandfly repellent, and a light rain shell.",
    rhythmZh: "盛夏海灣、大步道與高山健行全線開放；正值當地暑假最高峰，旅宿與渡輪務必提早半年預訂。", rhythmEn: "All alpine tracks and beaches peak; local summer holidays mean booking stays and ferries 6 months ahead."
  },
  {
    m: 2, season: "summer", zh: "2月", en: "Feb",
    northTemp: "16°C – 26°C", southTemp: "11°C – 24°C",
    rainZh: "全年降雨量最少、氣候最穩定溫暖的月份之一", rainEn: "One of the driest, warmest, and most settled months nationwide",
    daylightZh: "約 14 小時（日落約 20:30）", daylightEn: "Approx. 14 hrs (sunset ~8:30 PM)",
    hazardsZh: "紫外線依舊強烈；部分北島與中奧塔哥內陸偶發乾燥高溫與野外用火管制。", hazardsEn: "UV remains high; dry heat in Central Otago and North Island brings strict fire bans.",
    gearZh: "輕便夏裝、泳衣、高係數防曬、健行鞋，以及山區夜間薄保暖中層。", gearEn: "Summer layers, swimwear, high-SPF sunscreen, hiking shoes, and a light evening fleece.",
    rhythmZh: "避開一月當地連假後體感最舒適，適合南北島全線自駕、峽灣遊船與海灣獨木舟。", rhythmEn: "Ideal balance of peak warmth and calmer roads after January holidays — superb for full-island self-drive."
  },
  {
    m: 3, season: "autumn", zh: "3月", en: "Mar",
    northTemp: "14°C – 23°C", southTemp: "8°C – 20°C",
    rainZh: "全境多數區域晴朗舒爽，西岸水氣略減", rainEn: "Pleasant, settled weather nationwide with easing West Coast rain",
    daylightZh: "約 12.5 小時（日落約 19:45）", daylightEn: "Approx. 12.5 hrs (sunset ~7:45 PM)",
    hazardsZh: "早晚溫差開始拉大，高海拔山區夜間氣溫可降至個位數，健行須備防風衣。", hazardsEn: "Diurnal temperature swings widen; alpine nights drop into single digits.",
    gearZh: "短袖搭美麗諾薄長袖、防風防水外殼與止滑健行鞋。", gearEn: "Tees layered with light merino, windproof rain shell, and trail shoes.",
    rhythmZh: "葡萄園進入採收期，霍克灣與中奧塔哥酒鄉氛圍極佳，且人潮較盛夏緩和許多。", rhythmEn: "Vineyard harvest season shines in Hawke's Bay and Central Otago with noticeably quieter roads."
  },
  {
    m: 4, season: "autumn", zh: "4月", en: "Apr",
    northTemp: "12°C – 20°C", southTemp: "5°C – 17°C",
    rainZh: "秋高氣爽、晴天率高，湖面常呈無風倒影", rainEn: "Crisp, calm autumn days with frequent mirror-still lake reflections",
    daylightZh: "約 11 小時（日落約 18:00，日光節約結束）", daylightEn: "Approx. 11 hrs (sunset ~6:00 PM as daylight saving ends)",
    hazardsZh: "清晨河谷易起濃霧與露水霜凍；復活節連假期間熱門城鎮車流增加。", hazardsEn: "Early morning valley fog and frost; Easter holiday weeks bring busier southern towns.",
    gearZh: "美麗諾長袖、刷毛或輕羽絨中層、防風外套與保暖圍巾。", gearEn: "Merino long sleeves, light down or fleece mid-layer, wind shell, and scarf.",
    rhythmZh: "箭鎮、瓦納卡與庫克山金黃秋色最盛的黃金月份，攝影與慢旅首選，建議提早 3 至 4 個月訂房。", rhythmEn: "Peak golden foliage across Arrowtown, Wānaka, and Mackenzie Country — book 3–4 months ahead."
  },
  {
    m: 5, season: "autumn", zh: "5月", en: "May",
    northTemp: "9°C – 17°C", southTemp: "2°C – 13°C",
    rainZh: "北島漸入多雨期；南島內陸轉冷但晴日仍多", rainEn: "North Island turns showery; South Island inland cools with crisp clear days",
    daylightZh: "約 9.5 小時（日落約 17:15）", daylightEn: "Approx. 9.5 hrs (sunset ~5:15 PM)",
    hazardsZh: "南島高海拔隘口（Crown Range、Lindis Pass、Milford Road）開始出現初雪與清晨黑冰（Black Ice）。", hazardsEn: "First winter snowfalls and morning black ice appear on Crown Range, Lindis Pass, and Milford Road.",
    gearZh: "保暖羽絨外套、防風雨外層、保暖帽與防水鞋，清晨行車留意路面結霜。", gearEn: "Insulated down jacket, waterproof shell, beanie, and frost caution on morning drives.",
    rhythmZh: "全年最靜謐的淡季之一，機票與旅宿選擇寬裕，適合慢速公路與溫泉靜心之旅。", rhythmEn: "One of the quietest shoulder months with relaxed pricing — ideal for slow roads and hot pools."
  },
  {
    m: 6, season: "winter", zh: "6月", en: "Jun",
    northTemp: "7°C – 15°C", southTemp: "-2°C – 10°C",
    rainZh: "北島進入冬季雨季；南島高山開始穩定降雪", rainEn: "North Island winter wet season begins; steady alpine snowfall across South Island",
    daylightZh: "約 9 小時（日落約 17:00，全年最短日照）", daylightEn: "Approx. 9 hrs (sunset ~5:00 PM — shortest days of the year)",
    hazardsZh: "清晨黑冰與山區降雪頻繁，Milford Road 與 Arthur's Pass 偶因雪崩或積雪短暫封閉。", hazardsEn: "Frequent morning black ice and snow; Milford Road and Arthur's Pass may close briefly.",
    gearZh: "厚羽絨大衣、美麗諾保暖內層、毛帽手套、防滑防水靴與租車雪鏈。", gearEn: "Heavy down coat, thermal merino base layers, gloves, waterproof boots, and snow chains.",
    rhythmZh: "南島雪場陸續開板、毛利新年 Matariki 慶典與暗空觀星季展開，適合滑雪搭配羅托魯瓦泡湯。", rhythmEn: "Ski fields open alongside Matariki mid-winter celebrations and crisp dark-sky stargazing."
  },
  {
    m: 7, season: "winter", zh: "7月", en: "Jul",
    northTemp: "7°C – 14°C", southTemp: "-3°C – 9°C",
    rainZh: "北島全年最濕冷月份；南島內陸晴冷乾燥、雪山積雪深厚", rainEn: "Wettest North Island month; South Island inland stays crisp and frosty with deep snow",
    daylightZh: "約 9.2 小時（日落約 17:15）", daylightEn: "Approx. 9.2 hrs (sunset ~5:15 PM)",
    hazardsZh: "冬季暴風雪與黑冰最高峰，Crown Range 與 Lindis Pass 強制攜帶雪鏈，切忌日落後行駛山路。", hazardsEn: "Peak winter storms and black ice; carry chains on Crown Range & Lindis Pass and avoid night driving.",
    gearZh: "全套冬季洋蔥式保暖、防水滑雪或雪地靴、暖暖包與車用除霧除霜工具。", gearEn: "Full winter thermal layering, waterproof snow boots, hand warmers, and windscreen scraper.",
    rhythmZh: "純白雪景與滑雪黃金期；正值紐澳學校冬季假期，皇后鎮與瓦納卡旅宿須提早預訂。", rhythmEn: "Prime snow and skiing season; reserve Queenstown and Wānaka stays early for July school holidays."
  },
  {
    m: 8, season: "winter", zh: "8月", en: "Aug",
    northTemp: "8°C – 15°C", southTemp: "-1°C – 11°C",
    rainZh: "北島仍有冬雨；南島雪場粉雪條件極佳且晴天漸增", rainEn: "Showery North Island; strong South Island snowpack with brightening sunny days",
    daylightZh: "約 10 小時（日落約 17:45）", daylightEn: "Approx. 10 hrs (sunset ~5:45 PM)",
    hazardsZh: "高山隘口仍有降雪與融雪結冰風險，出發前務必查看 Waka Kotahi NZTA 即時路況。", hazardsEn: "Alpine passes still see snow and refreezing; check Waka Kotahi NZTA alerts each morning.",
    gearZh: "防風防水雪衣或羽絨外套、墨鏡（防雪地反光）、保暖帽與雪鏈。", gearEn: "Waterproof insulated jacket, sunglasses for snow glare, beanie, and snow chains.",
    rhythmZh: "冬末粉雪與逐漸拉長的日照，避開七月假期人潮，最適合滑雪搭配湖畔壁爐旅宿。", rhythmEn: "Deep late-winter snow with longer daylight and calmer slopes after July holidays."
  },
  {
    m: 9, season: "spring", zh: "9月", en: "Sep",
    northTemp: "9°C – 16°C", southTemp: "2°C – 14°C",
    rainZh: "全境陣雨與晴天交替迅速，西岸水氣充沛", rainEn: "Fast-changing showers and sunshine; West Coast waterfalls run full",
    daylightZh: "約 11.5 小時（日落約 18:15）", daylightEn: "Approx. 11.5 hrs (sunset ~6:15 PM)",
    hazardsZh: "春季強風開始增強，高山路段（Milford Road、Arthur's Pass）仍偶有晚雪與融雪管制。", hazardsEn: "Spring westerly winds strengthen; late snowfalls still affect Milford Road and Arthur's Pass.",
    gearZh: "高防風防水外殼、輕羽絨中層、防潑水健行鞋與防曬乳。", gearEn: "Windproof rain shell, packable down mid-layer, waterproof shoes, and sunscreen.",
    rhythmZh: "初春牧場小羊、基督城櫻花與南島雪山同框，兼具春遊與春雪體驗。", rhythmEn: "Spring lambs, Christchurch cherry blossoms, and spring skiing all overlap in one month."
  },
  {
    m: 10, season: "spring", zh: "10月", en: "Oct",
    northTemp: "11°C – 18°C", southTemp: "5°C – 16°C",
    rainZh: "北島與東岸漸趨穩定，南島山區午後偶有陣雨", rainEn: "Settling in North & East with passing afternoon alpine showers",
    daylightZh: "約 13 小時（日落約 19:45，日光節約啟動）", daylightEn: "Approx. 13 hrs (sunset ~7:45 PM as daylight saving returns)",
    hazardsZh: "春季陣風與快速變天頻繁，高海拔大步道（如 Milford Track）多於月底才正式開放。", hazardsEn: "Gusty spring fronts shift weather quickly; major alpine Great Walks open late in the month.",
    gearZh: "洋蔥式防風雨穿搭、太陽眼鏡與 SPF50+ 防曬。", gearEn: "Windproof layering, sunglasses, and SPF50+ sunscreen as UV climbs.",
    rhythmZh: "日照大幅拉長而房價仍屬平實，適合全線自駕、賞鯨與北島海岸探索。", rhythmEn: "Longer evenings at shoulder-season rates — superb for self-drive and whale watching."
  },
  {
    m: 11, season: "spring", zh: "11月", en: "Nov",
    northTemp: "13°C – 20°C", southTemp: "7°C – 19°C",
    rainZh: "溫暖舒適、降雨適中，峽灣瀑布水量豐沛壯觀", rainEn: "Mild and pleasant with lush waterfalls across Fiordland",
    daylightZh: "約 14.5 小時（日落約 20:30）", daylightEn: "Approx. 14.5 hrs (sunset ~8:30 PM)",
    hazardsZh: "紫外線已達夏季高強度，正午曝曬須防曬；山區高處仍偶有冷鋒過境。", hazardsEn: "Summer-strength UV arrives; occasional cold snaps still brush high alpine ridges.",
    gearZh: "輕便長短袖混搭、防風防水薄外套、高係數防曬與健行鞋。", gearEn: "Mixed light layers, packable rain shell, high-SPF sunscreen, and trail shoes.",
    rhythmZh: "蒂卡波與瓦納卡湖畔魯冰花季登場，南島公路最夢幻且避開盛夏最高房價，建議提早 3 個月訂房。", rhythmEn: "Lupins bloom across Tekapo and Wānaka before peak summer pricing — book 3 months ahead."
  },
  {
    m: 12, season: "summer", zh: "12月", en: "Dec",
    northTemp: "15°C – 23°C", southTemp: "10°C – 21°C",
    rainZh: "北島與南島東岸晴朗溫暖；西岸與峽灣維持多雨綠意", rainEn: "Warm and bright in North & East; lush rainy greenery along West Coast & Fiordland",
    daylightZh: "約 15.5 小時（日落約 21:00，全年最長日照）", daylightEn: "Approx. 15.5 hrs (sunset ~9:00 PM — longest days of the year)",
    hazardsZh: "紫外線極強（UV 10+）；12 月 25 日聖誕節當天多數商店、餐廳與加油站休息，行前須備妥補給。", hazardsEn: "Extreme UV (10+); most shops and restaurants close on Christmas Day (Dec 25) — stock up ahead.",
    gearZh: "夏裝、泳衣、高係數防曬、防沙蠅噴霧與薄防風外套。", gearEn: "Summer wear, swimwear, SPF50+, sandfly repellent, and a light windbreaker.",
    rhythmZh: "北島海岸綻放紅色聖誕花，極長日照最適合深度公路與高山健行；下旬旺季務必提早半年訂房。", rhythmEn: "Crimson pōhutukawa line northern beaches under 9 PM sunsets — reserve late-Dec stays 6 months ahead."
  }
];

window.JOURNEYS_ROUTE_TABS = [
  { id: "couple", zh: "情侶慢旅", en: "Couples & Romance" },
  { id: "family", zh: "親子同行", en: "Family Travel" },
  { id: "solo", zh: "獨旅探索", en: "Solo Discovery" },
  { id: "classic", zh: "經典環線", en: "Grand Loop" }
];

(function () {
  function d(day, titleZh, titleEn, planZh, planEn, stayName, stayNoteZh, stayNoteEn, extra) {
    const q = encodeURIComponent(`${stayName} New Zealand`);
    return Object.assign(
      {
        day,
        titleZh,
        titleEn,
        planZh,
        planEn,
        stay: {
          name: stayName,
          noteZh: stayNoteZh,
          noteEn: stayNoteEn,
          url: `https://www.booking.com/searchresults.html?ss=${q}&subid=nsnz_route_${day.toLowerCase().replace(/\s+/g, "")}`
        }
      },
      extra || {}
    );
  }

  window.JOURNEYS_ROUTES = [
    {
      id: "couple",
      nightsZh: "8 天 7 夜",
      nightsEn: "8 Days · 7 Nights",
      seasons: ["autumn", "spring", "summer", "winter"],
      titleZh: "情侶慢旅：瓦納卡、箭鎮酒鄉與庫克山星空",
      titleEn: "Couples: Wānaka, Arrowtown Vineyards & Aoraki Stars",
      days: [
        d("Day 1", "皇后鎮至瓦納卡湖畔", "Queenstown to Lake Wānaka", "翻越皇冠山脈抵達瓦納卡湖，傍晚沿湖濱散步看孤獨樹日落。", "Cross Crown Range into Wānaka for a quiet lakefront sunset.", "Edgewater Lake Wānaka", "陽台正對湖濱步道與晨霧。", "Balconies facing the calm lakefront track.", {
          inlineZh: "預約瓦納卡湖畔遊船與日落體驗",
          inlineEn: "Book Wānaka Lake Sunset Cruise",
          inlineUrlZh: "https://www.klook.com/zh-TW/search/result/?query=%E7%93%A6%E7%B4%8D%E5%8D%A1",
          inlineUrlEn: "https://www.getyourguide.com/s/?q=Wanaka+New+Zealand"
        }),
        d("Day 2", "瓦納卡山徑與酒莊午後", "Wānaka Ridge & Winery", "清晨走訪熨斗山步道俯瞰湖景，午後在 Rippon 酒莊品飲黑皮諾。", "Morning Mt Iron walk followed by lakeside pinot noir tasting.", "Edgewater Lake Wānaka", "連住第二晚免搬行李，輕鬆享受慢活。", "Stay a second night without packing."),
        d("Day 3", "瓦納卡至箭鎮與吉布斯頓谷", "Wānaka to Arrowtown", "漫步箭鎮歷史木屋街區，午後搭專車走訪吉布斯頓谷洞穴酒窖。", "Stroll historic Arrowtown and visit Gibbston Valley wine caves.", "Millbrook Resort", "山谷裡的莊園套房與日式湯泉。", "Quiet valley suites with Japanese hot pools."),
        d("Day 4", "皇后鎮蒸汽船與峽谷湯屋", "Queenstown Steamship & Onsen", "搭 TSS 百年蒸汽船渡湖，黃昏泡進俯瞰河谷的雙人雪松湯池。", "Cruise aboard TSS Earnslaw and soak in private canyon hot pools.", "Millbrook Resort", "遠離鎮中心喧鬧的靜謐莊園夜晚。", "Peaceful resort evening away from town crowds."),
        d("Day 5", "箭鎮經林迪斯隘口至庫克山", "Arrowtown to Aoraki", "沿牛奶藍普卡基湖駛入庫克山國家公園，傍晚在雪峰下享用晚餐。", "Drive along turquoise Lake Pukaki into Aoraki for an alpine dinner.", "The Hermitage Hotel Mount Cook", "落地窗毫無遮擋直望庫克山雪峰。", "Floor-to-ceiling views straight onto Aoraki."),
        d("Day 6", "庫克山胡克谷與冰川湖", "Hooker Valley & Tasman Glacier", "清晨漫步胡克谷吊橋步道，午後預約塔斯曼冰川快艇穿梭浮冰。", "Morning Hooker Valley Track with optional Tasman Glacier boat.", "The Hermitage Hotel Mount Cook", "連住雪山景觀房，從容欣賞日照金山。", "Wake directly to sunrise over the summit."),
        d("Day 7", "庫克山至蒂卡波湖觀星", "Aoraki to Lake Tekapo", "造訪好牧羊人教堂與湖畔溫泉，入夜參加約翰山暗空保護區觀星。", "Visit Tekapo's lakeside church, hot pools, and Mt John observatory.", "Peppers Bluewater Resort Tekapo", "步行可達暗空觀星湖岸。", "Steps from the dark-sky lakeshore."),
        d("Day 8", "蒂卡波湖至基督城賦歸", "Tekapo to Christchurch", "途經傑拉爾丁小鎮買手工起司與咖啡，午後從容抵達基督城機場。", "Stop in Geraldine for artisan cheese before flying out of Christchurch.", "The Observatory Hotel Christchurch", "若晚班機或續住一晚，步行可達藝術區。", "Ideal heritage city stay if extending a night.")
      ],
      topStays: [
        { name: "Edgewater Lake Wānaka", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Hermitage%20Hotel%20Mount%20Cook.jpg", noteZh: "瓦納卡湖岸零距離水景公寓，情侶晨間散步首選。", noteEn: "Direct Wānaka lakefront suites ideal for quiet couple mornings.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_top_edgewater_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Edgewater+Lake+Wanaka&subid=nsnz_top_edgewater_booking" },
        { name: "Millbrook Resort", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Millbrook%20Resort.jpg", noteZh: "箭鎮山谷莊園與日式湯泉，鄰近中奧塔哥酒鄉。", noteEn: "Arrowtown alpine estate with Japanese hot pools near wineries.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_top_millbrook_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Millbrook+Resort+Arrowtown&subid=nsnz_top_millbrook_booking" },
        { name: "The Hermitage Hotel Mount Cook", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Hermitage%20Hotel%20Mount%20Cook.jpg", noteZh: "整面落地窗正對庫克山雪峰，南島最具代表性一夜。", noteEn: "Unobstructed glass views onto Aoraki / Mount Cook.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_top_hermitage_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=The+Hermitage+Hotel+Mount+Cook&subid=nsnz_top_hermitage_booking" }
      ]
    },
    {
      id: "family",
      nightsZh: "10 天 9 夜",
      nightsEn: "10 Days · 9 Nights",
      seasons: ["summer", "spring", "autumn"],
      titleZh: "親子同行：羅托魯瓦地熱、陶波湖與南島湖區",
      titleEn: "Family: Rotorua Geothermal, Lake Taupō & Southern Lakes",
      days: [
        d("Day 1", "奧克蘭落地休整", "Auckland Arrival", "機場專車直達市區公寓，下午在海港與水族館輕鬆調整時差。", "Private transfer to city apartments and an easy harbour walk.", "Quest on Queen Serviced Apartments", "雙臥室附廚房與洗衣機，落地最省心。", "Two-bedroom family kitchen and laundry.", {
          inlineZh: "預訂奧克蘭機場專車與海港水族館",
          inlineEn: "Book Auckland Airport Transfer & Aquarium",
          inlineUrlZh: "https://www.klook.com/zh-TW/search/result/?query=%E5%A5%A7%E5%85%8B%E8%98%AD%E6%B0%B4%E6%97%8F%E9%A4%A8",
          inlineUrlEn: "https://www.getyourguide.com/s/?q=Auckland+Sea+Life+Aquarium"
        }),
        d("Day 2", "奧克蘭至哈比屯與羅托魯瓦", "Auckland to Hobbiton & Rotorua", "上午走進哈比屯電影村袋底洞，傍晚抵達羅托魯瓦泡天然地熱池。", "Visit Hobbiton Movie Set before soaking in Rotorua's thermal pools.", "Sudima Lake Rotorua", "館內附地熱恆溫泳池與寬敞家庭房。", "On-site geothermal heated pool for kids."),
        d("Day 3", "愛歌頓牧場與紅木森林吊橋", "Agrodome Farm & Redwoods", "上午看剪羊毛與親手餵草泥馬，下午走平緩的紅木森林樹冠吊橋。", "Morning sheep farm tour and gentle Redwood Treewalk.", "Sudima Lake Rotorua", "連住湖畔免換房，晚餐散步即達。", "Second night lakeside without repacking."),
        d("Day 4", "懷奧塔普地熱與陶波湖", "Wai-O-Tapu & Lake Taupō", "欣賞香檳池與胡卡瀑布急流，午後入住陶波溫泉飯店戲水。", "Stop at Wai-O-Tapu and Huka Falls en route to Taupō.", "Hilton Lake Taupo", "戶外天然地熱泳池深受孩子喜愛。", "Heated thermal outdoor pool and family suites."),
        d("Day 5", "搭國內班機直飛皇后鎮", "Fly Taupō / Auckland to Queenstown", "搭內陸航班飛往南島省去長途拉車，傍晚湖濱草地散步。", "Direct domestic flight south to save driving fatigue.", "Millbrook Resort", "獨棟別墅附開闊安全草地與完整廚房。", "Standalone villas with safe lawns and kitchens."),
        d("Day 6", "皇后鎮天空纜車與滑板車", "Skyline Gondola & Luge", "搭纜車俯瞰瓦卡蒂普湖並暢玩親子滑板車，午後在鎮上吃冰淇淋。", "Scenic gondola and gravity luge tracks overlooking the lake.", "Millbrook Resort", "園區內恆溫泳池與安全單車徑。", "Heated pool and family bike paths on-site."),
        d("Day 7", "百年蒸汽船與華特峰牧場", "TSS Earnslaw & Walter Peak", "搭蒸汽船渡湖看牧羊犬趕羊表演，享用豐盛湖畔燒烤午餐。", "Steamship cruise, sheepdog show, and lakeside farm BBQ.", "Millbrook Resort", "連住三晚像家一樣從容。", "Unhurried third night in the valley."),
        d("Day 8", "皇后鎮至蒂阿瑙螢火蟲洞", "Queenstown to Te Anau Caves", "沿湖岸南下蒂阿瑙，下午搭平底小舟探訪天然藍光螢火蟲洞。", "Scenic drive to Te Anau for the Glowworm Caves boat ride.", "Distinction Te Anau Hotel & Villas", "步行可至湖畔草地與超市補給。", "Walkable lakefront lawns and family villas."),
        d("Day 9", "米爾福德峽灣景觀遊船", "Milford Sound Family Cruise", "搭寬敞平穩遊船近距離看百米瀑布與海豹，傍晚返回蒂阿瑙休息。", "Comfortable fiord cruise past waterfalls and fur seals.", "Distinction Te Anau Hotel & Villas", "早早回房休息準備隔日搭機。", "Restful final night before departure."),
        d("Day 10", "蒂阿瑙至皇后鎮機場賦歸", "Te Anau to Queenstown Airport", "從容北返皇后鎮機場搭機，結束不趕路的親子南北島之旅。", "Easy morning drive back to Queenstown Airport.", "The Rees Hotel Queenstown", "若搭隔日早班機，距機場僅 10 分鐘。", "10 minutes from airport if staying an extra night.")
      ],
      topStays: [
        { name: "Hilton Lake Taupo", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Hilton%20Lake%20Taupo.jpg", noteZh: "天然地熱戶外泳池與寬敞家庭套房，北島親子首選。", noteEn: "Geothermal outdoor pool and generous family suites in Taupō.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_fam_taupo_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Hilton+Lake+Taupo&subid=nsnz_fam_taupo_booking" },
        { name: "Millbrook Resort", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Millbrook%20Resort.jpg", noteZh: "雙臥室別墅附廚房、洗衣機與大片安全草地。", noteEn: "Two-bedroom villas with kitchens, laundry, and safe open lawns.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_fam_millbrook_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Millbrook+Resort+Arrowtown&subid=nsnz_fam_millbrook_booking" },
        { name: "Distinction Te Anau Hotel & Villas", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Distinction%20Te%20Anau%20Hotel%20%26%20Villas.jpg", noteZh: "峽灣門戶湖畔家庭別墅，帶孩子走米爾福德最輕鬆。", noteEn: "Lakeside family villas at Fiordland's doorstep.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_fam_teanau_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Distinction+Te+Anau+Hotel&subid=nsnz_fam_teanau_booking" }
      ]
    },
    {
      id: "solo",
      nightsZh: "7 天 6 夜",
      nightsEn: "7 Days · 6 Nights",
      seasons: ["spring", "summer", "autumn"],
      titleZh: "獨旅探索：基督城、庫克山健行與皇后鎮峽灣",
      titleEn: "Solo: Christchurch, Aoraki Tracks & Queenstown Fiords",
      days: [
        d("Day 1", "基督城藝術區與雅芳河", "Christchurch Arts Precinct", "漫步植物園、獨立咖啡館與 Tūranga 圖書館，展開獨旅節奏。", "Explore Botanic Gardens, specialty coffee, and Tūranga Library.", "The Observatory Hotel Christchurch", "步行可達咖啡館與超市，安全感極佳。", "Walkable heritage design hotel in the Arts Centre.", {
          inlineZh: "預訂基督城雅芳河撐篙與城市電車",
          inlineEn: "Book Christchurch Punting & Tram",
          inlineUrlZh: "https://www.klook.com/zh-TW/search/result/?query=%E5%9F%BA%E7%9D%A3%E5%9F%8E",
          inlineUrlEn: "https://www.getyourguide.com/s/?q=Christchurch+New+Zealand"
        }),
        d("Day 2", "基督城至蒂卡波湖", "Christchurch to Lake Tekapo", "駛入麥肯齊盆地，傍晚獨自散步湖畔等待粉紫晚霞與繁星。", "Drive into Mackenzie Basin for pastel dusk light and stars.", "Peppers Bluewater Resort Tekapo", "安靜面湖房型，夜觀銀河步程即達。", "Quiet lake-view rooms steps from dark skies."),
        d("Day 3", "蒂卡波至庫克山胡克谷步道", "Tekapo to Hooker Valley", "完成三小時胡克谷往返步道，感受冰川湖浮冰的純粹安靜。", "Walk the 3-hour Hooker Valley Track in unhurried solitude.", "The Hermitage Hotel Mount Cook", "步道歸來直接於館內餐廳與雪山大廳休息。", "Seamless trail access and alpine dining."),
        d("Day 4", "庫克山翻越林迪斯隘口至皇后鎮", "Aoraki to Queenstown", "沿山谷公路抵達皇后鎮，傍晚沿湖濱跑道慢跑看日落。", "Cross Lindis Pass to Queenstown for a lakeside evening jog.", "The Rees Hotel Queenstown", "靜謐湖景陽台與藏書室，附市區接駁。", "Quiet lakefront suites with library lounge."),
        d("Day 5", "米爾福德峽灣玻璃頂巴士日遊", "Milford Sound Coach & Cruise", "將長途山路交給專業司機，專心欣賞鏡湖與峽灣瀑布遊船。", "Leave mountain driving to the coach and enjoy the fiord cruise.", "The Rees Hotel Queenstown", "長途日遊歸來直接回到安靜湖畔房。", "Restful return after a full fiord day."),
        d("Day 6", "格萊諾基天堂公路或本洛蒙德步道", "Glenorchy or Ben Lomond", "自由選擇最美湖岸公路自駕，或挑戰俯瞰瓦卡蒂普湖的山徑。", "Choose Glenorchy's scenic lake road or Ben Lomond Saddle.", "The Rees Hotel Queenstown", "連住三晚感受皇后鎮的晨昏變化。", "Third calm night along Lake Wakatipu."),
        d("Day 7", "法蘭克頓湖畔咖啡與賦歸", "Frankton Coffee & Departure", "清晨在百年湖畔木屋喝杯 Flat White，悠閒前往機場搭機。", "Morning flat white at The Boatshed before your flight.", "The Rees Hotel Queenstown", "距皇后鎮機場僅十分鐘車程。", "Ten minutes from Queenstown Airport.")
      ],
      topStays: [
        { name: "The Observatory Hotel Christchurch", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/The%20Observatory%20Hotel%20Christchurch.jpg", noteZh: "基督城哥德式石造設計旅店，獨旅安全便利。", noteEn: "Gothic heritage design hotel ideal for solo arrivals.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_solo_obs_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=The+Observatory+Hotel+Christchurch&subid=nsnz_solo_obs_booking" },
        { name: "Aoraki Mount Cook Alpine Lodge", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Aoraki%20Mount%20Cook%20Alpine%20Lodge.jpg", noteZh: "溫潤木造山屋與雪峰窗景，深受獨行健行者喜愛。", noteEn: "Warm timber lodge with alpine views for solo hikers.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_solo_mtcook_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Aoraki+Mount+Cook+Alpine+Lodge&subid=nsnz_solo_mtcook_booking" },
        { name: "The Rees Hotel Queenstown", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Rees%20Hotel%20Queenstown.jpg", noteZh: "避開喧鬧的湖岸藏書室與陽台，獨處質感極佳。", noteEn: "Quiet lakeside suites and library lounge away from crowds.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_solo_rees_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=The+Rees+Hotel+Queenstown&subid=nsnz_solo_rees_booking" }
      ]
    },
    {
      id: "classic",
      nightsZh: "14 天 13 夜",
      nightsEn: "14 Days · 13 Nights",
      seasons: ["all", "spring", "summer", "autumn", "winter"],
      titleZh: "經典環線：南島冰川、峽灣、雪山與東岸海灣",
      titleEn: "Grand Loop: Glaciers, Fiords, Alpine Passes & East Coast",
      days: [
        d("Day 1", "基督城抵達與市區整裝", "Christchurch Arrival", "取車採買物資，午後在雅芳河與植物園輕鬆展開南島大環線。", "Pick up your car, stock up, and stroll the Botanic Gardens.", "The George Christchurch", "正對海格利公園，停車與出發順暢。", "Facing Hagley Park with easy departure.", {
          inlineZh: "預訂 TranzAlpine 高山火車或南島租車",
          inlineEn: "Explore TranzAlpine & South Island Tours",
          inlineUrlZh: "https://www.klook.com/zh-TW/search/result/?query=%E9%98%BF%E7%91%9F%E9%9A%98%E5%8F%A3",
          inlineUrlEn: "https://www.getyourguide.com/s/?q=Arthurs+Pass+New+Zealand"
        }),
        d("Day 2", "亞瑟隘口至霍基蒂卡", "Arthur's Pass to Hokitika", "翻越 73 號高山公路走訪城堡山與飛瀑，傍晚在西岸看塔斯曼海落日。", "Cross SH73 via Castle Hill to Hokitika's Tasman sunset.", "Beachfront Hotel Hokitika", "緊鄰海灘與玉石小鎮中心。", "Directly on Hokitika's oceanfront."),
        d("Day 3", "霍基蒂卡峽谷至法蘭茲約瑟夫", "Hokitika Gorge to Franz Josef", "探訪乳藍色的霍基蒂卡峽谷，午後抵達溫帶雨林冰川小鎮。", "Walk Hokitika Gorge before arriving in glacier country.", "Te Waonui Forest Retreat", "隱身西岸雨林樹冠中的靜謐莊園。", "Five-star rainforest canopy retreat."),
        d("Day 4", "直升機冰川健行與馬松森湖", "Glacier Heli-Hike & Lake Matheson", "搭直升機降落萬年藍冰健行，黃昏前往馬松森湖等雪峰倒影。", "Heli-hike onto ancient blue ice and walk Lake Matheson.", "Distinction Fox Glacier Te Weheka", "距馬松森湖僅五分鐘車程。", "Five minutes from Lake Matheson's dawn mirror."),
        d("Day 5", "哈斯特隘口至瓦納卡湖", "Haast Pass to Wānaka", "沿 6 號公路穿越雨林瀑布與藍池，傍晚抵達瓦納卡湖畔。", "Drive past waterfalls and Blue Pools into Wānaka.", "Edgewater Lake Wānaka", "環線中段最適合休整的湖畔據點。", "Ideal mid-loop reset on the lakefront."),
        d("Day 6", "瓦納卡慢活休整日", "Wānaka Rest & Trails", "睡到自然醒喝杯咖啡，安排輕鬆湖畔步道或酒莊品飲。", "Unhurried lakefront walk, coffee, and local wine.", "Edgewater Lake Wānaka", "連住第二晚洗衣整裝再出發。", "Second night to recharge mid-circuit."),
        d("Day 7", "瓦納卡翻越皇冠山脈至皇后鎮", "Crown Range to Queenstown", "途經箭鎮老街與吉布斯頓谷，傍晚沿瓦卡蒂普湖畔散步。", "Cross Crown Range via Arrowtown to Queenstown.", "The Rees Hotel Queenstown", "面湖靜謐陽台與私人碼頭。", "Quiet lakefront balconies and jetty."),
        d("Day 8", "格萊諾基天堂公路日遊", "Glenorchy Scenic Drive", "沿湖岸北行至格萊諾基與天堂谷，午後回到皇后鎮品嚐餐酒。", "Drive the scenic lake road to Glenorchy and Paradise.", "The Rees Hotel Queenstown", "連住皇后鎮免搬運行李。", "Second comfortable night by the lake."),
        d("Day 9", "皇后鎮南下至蒂阿瑙", "Queenstown to Te Anau", "沿南阿爾卑斯山麓南下峽灣門戶，傍晚散步蒂阿瑙湖岸。", "Drive south to Te Anau for an easy lakeside evening.", "Fiordland Lodge Te Anau", "原木挑高大廳面向開闊湖景。", "Monumental timber lodge facing the lake."),
        d("Day 10", "米爾福德峽灣全天航行", "Milford Sound Full Day", "清早開進米爾福德公路，搭生態遊船感受百米瀑布與海豹。", "Early start into Milford Sound for a nature cruise.", "Fiordland Lodge Te Anau", "回到溫暖壁爐旁放鬆身心。", "Unwind beside the lodge fireplace."),
        d("Day 11", "卡特林斯海岸至但尼丁", "Catlins Coast to Dunedin", "沿南方景觀公路造訪庫里歐灣石化林與努蓋特角燈塔。", "Trace the Catlins via Curio Bay and Nugget Point.", "Fletcher Lodge Dunedin", "愛德華時期老宅改建的溫潤旅宿。", "Restored Edwardian heritage residence."),
        d("Day 12", "奧塔哥半島野生動物觀察", "Otago Peninsula Wildlife", "走訪沙蠅灣與皇家信天翁保護區，感受南大洋海岸野性。", "Explore Sandfly Bay and the Royal Albatross Centre.", "Fletcher Lodge Dunedin", "連住但尼丁老城品味人文氣息。", "Second night in historic Dunedin."),
        d("Day 13", "但尼丁北上至庫克山與蒂卡波", "Dunedin to Aoraki & Tekapo", "途經摩拉基大圓石進入庫克山，夜晚入住蒂卡波仰望銀河。", "Pass Moeraki Boulders into Aoraki and Tekapo dark skies.", "The Hermitage Hotel Mount Cook", "以正對雪峰的指標性一夜收尾山景。", "Iconic alpine finale facing Aoraki."),
        d("Day 14", "蒂卡波湖返抵基督城賦歸", "Tekapo to Christchurch", "最後一眼好牧羊人教堂湖景，午後從容返回基督城還車搭機。", "Final lake views before returning to Christchurch Airport.", "The Observatory Hotel Christchurch", "若續住一晚，步行可達市中心。", "Walkable city base if extending.")
      ],
      topStays: [
        { name: "Te Waonui Forest Retreat", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Hermitage%20Hotel%20Mount%20Cook.jpg", noteZh: "西岸溫帶雨林樹冠莊園，冰川健行後最療癒。", noteEn: "West Coast rainforest canopy sanctuary near the glaciers.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_cls_tewaonui_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Te+Waonui+Forest+Retreat&subid=nsnz_cls_tewaonui_booking" },
        { name: "Fiordland Lodge Te Anau", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/Fiordland%20Lodge%20Te%20Anau.jpg", noteZh: "巨木樑柱與湖景大廳，進入峽灣最從容的基地。", noteEn: "Monumental timber lodge at Fiordland's gateway.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_cls_fiordland_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=Fiordland+Lodge+Te+Anau&subid=nsnz_cls_fiordland_booking" },
        { name: "The Hermitage Hotel Mount Cook", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Hermitage%20Hotel%20Mount%20Cook.jpg", noteZh: "正對庫克山雪峰，為十四天南島環線畫下高潮。", noteEn: "Direct summit views crowning a 14-day South Island loop.", tripUrl: "https://www.trip.com/hotels/?subid=nsnz_cls_hermitage_trip", bookingUrl: "https://www.booking.com/searchresults.html?ss=The+Hermitage+Hotel+Mount+Cook&subid=nsnz_cls_hermitage_booking" }
      ]
    }
  ];
})();

/* =========================================================================
   SIGNATURE STAYS & SANCTUARIES (紐西蘭特有旅宿與空間選集 — 大版面雜誌專題)
   Travelpayouts 雙平台跳轉欄位（僅供開發維護，前台不顯示任何技術字詞）：
   - tpTripUrl    : 填入 Travelpayouts 產生之 Trip.com 追蹤網址（附 subid）
   - tpBookingUrl : 填入 Travelpayouts 產生之 Booking.com 追蹤網址（附 subid）
   ========================================================================= */
window.JOURNEYS_STAYS = [
  {
    routeId: "couple",
    fitZh: "適合情侶慢旅・攝影旅人",
    fitEn: "Ideal for Couples & Photographers",
    regionZh: "庫克山國家公園・南島",
    regionEn: "Aoraki / Mount Cook · South Island",
    nameZh: "隱士飯店雪山景觀翼",
    nameEn: "The Hermitage Hotel Mount Cook",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Hermitage%20Hotel%20Mount%20Cook.jpg",
    noteZh: "整面落地窗毫無遮擋地正對紐西蘭最高峰奧拉基庫克山。清晨不必驅車即可在房內看見日照金山，午後沿胡克谷步道散步歸來，夜晚抬頭即是純淨暗空銀河。",
    noteEn: "Floor-to-ceiling glass frames Aoraki / Mount Cook directly from bed — watch sunrise gild the summit before walking Hooker Valley, then step outside beneath dark-sky stars.",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_journeys_hermitage_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=The+Hermitage+Hotel+Mount+Cook&subid=nsnz_journeys_hermitage_booking"
  },
  {
    routeId: "family",
    fitZh: "適合親子同行・跨世代家庭",
    fitEn: "Ideal for Families & Multi-Gen Stays",
    regionZh: "箭鎮・皇后鎮山谷",
    regionEn: "Arrowtown · Queenstown Valley",
    nameZh: "米爾布魯克度假莊園",
    nameEn: "Millbrook Resort",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Millbrook%20Resort.jpg",
    noteZh: "座落於卓越山脈腳下的寬廣綠地莊園，獨棟別墅與套房配備完整廚房、壁爐與洗衣設施。園區內設有恆溫泳池、日式湯泉池與安全單車徑，讓大人與孩子各自找到最舒服的節奏。",
    noteEn: "Spread across tranquil alpine fairways beneath the Remarkables, offering spacious villas with full kitchens, fireplaces, heated pools, and safe paths for children.",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_journeys_millbrook_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Millbrook+Resort+Arrowtown&subid=nsnz_journeys_millbrook_booking"
  },
  {
    routeId: "solo",
    fitZh: "適合獨旅探索・長住寫作",
    fitEn: "Ideal for Solo Travellers & Writers",
    regionZh: "皇后鎮・瓦卡蒂普湖岸",
    regionEn: "Queenstown · Lake Wakatipu",
    nameZh: "皇后鎮里斯湖畔飯店",
    nameEn: "The Rees Hotel Queenstown",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/The%20Rees%20Hotel%20Queenstown.jpg",
    noteZh: "刻意與熱鬧鎮中心保持五分鐘距離，換來瓦卡蒂普湖岸最沉靜的陽台與私人碼頭。館內藏書室、酒窖餐桌與湖景套房，特別適合渴望安靜獨處又重視品質的旅人。",
    noteEn: "Set five quiet minutes from downtown along Lake Wakatipu, pairing a calm library lounge and private jetty with refined lake-view suites.",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_journeys_rees_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=The+Rees+Hotel+Queenstown&subid=nsnz_journeys_rees_booking"
  },
  {
    routeId: "classic",
    fitZh: "適合經典環線・自然愛好者",
    fitEn: "Ideal for Grand Loop & Nature Lovers",
    regionZh: "蒂阿瑙・峽灣國家公園門戶",
    regionEn: "Te Anau · Fiordland Gateway",
    nameZh: "峽灣莊園原木旅宿",
    nameEn: "Fiordland Lodge Te Anau",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/Fiordland%20Lodge%20Te%20Anau.jpg",
    noteZh: "以巨型原木樑柱與石造壁爐築起的南島建築代表作，面向開闊的蒂阿瑙湖與遠方雪峰。入住於此能以最從容的步調迎接翌日清晨的米爾福德峽灣公路。",
    noteEn: "Crafted from monumental timber beams and river stone overlooking Lake Te Anau — the finest unhurried staging point before driving into Milford Sound.",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_journeys_fiordland_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Fiordland+Lodge+Te+Anau&subid=nsnz_journeys_fiordland_booking"
  },
  {
    routeId: "couple",
    fitZh: "適合情侶慢旅・靜謐度假",
    fitEn: "Ideal for Couples & Quiet Retreats",
    regionZh: "塔拉威拉湖・羅托魯瓦",
    regionEn: "Lake Tarawera · Rotorua",
    nameZh: "塔拉威拉湖畔靜謐莊園",
    nameEn: "Solitaire Lodge Lake Tarawera",
    img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Routes%20%26%20Stays/Solitaire%20Lodge%20Lake%20Tarawera.jpg",
    noteZh: "隱身北島火山湖半島尖端，被原生灌木林與澄澈湖水三面包圍。清晨划一艘獨木舟探索天然地熱湖岸，夜晚在無光害的湖畔享用地產季節餐桌。",
    noteEn: "Tucked onto a quiet volcanic peninsula surrounded by native bush and clear lake water — kayak to natural hot-water beaches by morning and dine lakeside at dusk.",
    tpTripUrl: "https://www.trip.com/hotels/?subid=nsnz_journeys_solitaire_trip",
    tpBookingUrl: "https://www.booking.com/searchresults.html?ss=Solitaire+Lodge+Lake+Tarawera&subid=nsnz_journeys_solitaire_booking"
  }
];
