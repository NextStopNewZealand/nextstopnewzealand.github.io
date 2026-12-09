/**
 * NEXT STOP: NEW ZEALAND — 45 Curated Expeditions & Experiences
 * 結構化資料陣列：支援地區與主題雙重篩選，並依語系自動對應中文（Trip.com / KKday）或英文（GetYourGuide / Viator）參考連結。
 */

window.EXPEDITION_FILTERS = {
  regions: [
    { id: "all", zh: "全部地區", en: "All Regions" },
    { id: "mackenzie", zh: "庫克山與麥肯奇", en: "Mt Cook & Mackenzie" },
    { id: "queenstown", zh: "皇后鎮與瓦納卡", en: "Queenstown & Wānaka" },
    { id: "fiordland", zh: "峽灣與西岸冰川", en: "Fiordland & West Coast" },
    { id: "kaikoura", zh: "凱庫拉與南島海岸", en: "Kaikōura & South Coast" },
    { id: "north", zh: "北島地熱與洞穴", en: "North Island Geothermal & Caves" }
  ],
  themes: [
    { id: "all", zh: "全部主題", en: "All Themes" },
    { id: "glacier", zh: "冰川與雪山", en: "Glaciers & Peaks" },
    { id: "fiord", zh: "峽灣與海洋", en: "Fiords & Marine" },
    { id: "stars", zh: "觀星與地熱", en: "Stargazing & Geothermal" },
    { id: "adventure", zh: "極限與戶外", en: "Adventure & Outdoors" },
    { id: "culture", zh: "文化與生態", en: "Culture & Wildlife" }
  ]
};

const IMG = {
  glacier: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=800&q=80",
  fiord: "https://images.unsplash.com/photo-1600208669687-f19af3638cb9?auto=format&fit=crop&w=800&q=80",
  stars: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
  qt: "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=800&q=80",
  lake: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80",
  coast: "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=800&q=80",
  geo: "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?auto=format&fit=crop&w=800&q=80",
  forest: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  road: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80"
};

window.EXPEDITIONS_DATA = [
  // --- 庫克山與麥肯奇 (8) ---
  { id: 1, region: "mackenzie", theme: "glacier", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Aoraki%20Tasman%20Glacier%20Heli-Hike.jpg", durationZh: "3 小時", durationEn: "3 Hours", titleZh: "庫克山塔斯曼冰川直升機健行", titleEn: "Aoraki Tasman Glacier Heli-Hike", noteZh: "飛越塔斯曼冰河谷降落藍冰面，上午場次雲層較少。", noteEn: "Fly over Tasman Valley onto blue ice; morning flights see clearer skies.", urlZh: "#trip-tasman-heli", urlEn: "#gyg-tasman-heli" },
  { id: 2, region: "mackenzie", theme: "glacier", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Tasman%20Glacier%20Lake%20Boat%20Tour.jpg", durationZh: "2.5 小時", durationEn: "2.5 Hours", titleZh: "塔斯曼冰川湖橡皮艇探險", titleEn: "Tasman Glacier Lake Boat Tour", noteZh: "近距離觀察冰川終端崩落的浮冰與冰河岩粉湖水。", noteEn: "Cruise past floating icebergs beneath the receding terminal face.", urlZh: "#trip-tasman-boat", urlEn: "#gyg-tasman-boat" },
  { id: 3, region: "mackenzie", theme: "stars", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Mt%20John%20Observatory%20Stargazing.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "蒂卡波約翰山天文台觀星", titleEn: "Mt John Observatory Stargazing", noteZh: "位於暗空保護區核心，避開滿月前後三天星況最佳。", noteEn: "Heart of Aoraki Dark Sky Reserve; clearest away from full moon.", urlZh: "#kkday-mtjohn", urlEn: "#gyg-mtjohn" },
  { id: 4, region: "mackenzie", theme: "stars", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Tekapo%20Springs%20Star%20Gazing%20%26%20Pools.jpg", durationZh: "1.5 小時", durationEn: "1.5 Hours", titleZh: "蒂卡波湖畔溫泉與星空池", titleEn: "Tekapo Springs Star Gazing & Pools", noteZh: "冬季泡在溫熱池水中仰望南十字星，體感溫差極具特色。", noteEn: "Soak in heated alpine pools under southern constellations.", urlZh: "#trip-tekapo-springs", urlEn: "#viator-tekapo-springs" },
  { id: 5, region: "mackenzie", theme: "glacier", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Southern%20Alps%20Scenic%20Flight%20%26%20Snow%20Landing.jpg", durationZh: "45 分鐘", durationEn: "45 Mins", titleZh: "南阿爾卑斯山全景雪地降落", titleEn: "Southern Alps Scenic Flight & Snow Landing", noteZh: "從普卡基湖起飛俯瞰庫克山主峰與西岸冰原交界。", noteEn: "Soar from Lake Pukaki across Mt Cook and West Coast icefields.", urlZh: "#trip-alps-flight", urlEn: "#gyg-alps-flight" },
  { id: 6, region: "mackenzie", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Hooker%20Valley%20Track%20Guided%20Walk.jpg", durationZh: "3.5 小時", durationEn: "3.5 Hours", titleZh: "胡克谷步道與冰河吊橋健行", titleEn: "Hooker Valley Track Guided Walk", noteZh: "平緩碎石道串聯三座吊橋，午後逆光建議上午出發。", noteEn: "Gentle valley walk across three swing bridges; best in morning light.", urlZh: "#kkday-hooker", urlEn: "#viator-hooker" },
  { id: 7, region: "mackenzie", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/High%20Country%20Alpine%20Salmon%20Visit.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "麥肯奇高地高山鮭魚農場觀察", titleEn: "High Country Alpine Salmon Visit", noteZh: "沿著冰川運河認識高山冷水養殖與普卡基湖水系。", noteEn: "Learn about glacial canal aquaculture along turquoise Lake Pukaki.", urlZh: "#trip-salmon", urlEn: "#gyg-salmon" },
  { id: 8, region: "mackenzie", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Alps%202%20Ocean%20Scenic%20Cycle.jpg", durationZh: "半日", durationEn: "Half Day", titleZh: "阿爾卑斯山單車道（Alps 2 Ocean）", titleEn: "Alps 2 Ocean Scenic Cycle", noteZh: "騎行於普卡基湖畔平緩車道，沿途視野開闊無遮蔽。", noteEn: "Ride wide lakeside trails with uninterrupted Southern Alps views.", urlZh: "#kkday-a2o", urlEn: "#viator-a2o" },

  // --- 皇后鎮與瓦納卡 (10) ---
  { id: 9, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Kawarau%20Bridge%20Bungy%20Jump.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "卡瓦勞大橋高空彈跳發源地", titleEn: "Kawarau Bridge Bungy Jump", noteZh: "世界首座商業高空彈跳據點，可選擇輕觸卡瓦勞河面。", noteEn: "World's first commercial bungy site with optional river water-touch.", urlZh: "#kkday-kawarau", urlEn: "#gyg-kawarau" },
  { id: 10, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Shotover%20River%20Canyon%20Jet%20Boat.jpg", durationZh: "1 小時", durationEn: "1 Hour", titleZh: "沙特歐瓦峽谷噴射快艇", titleEn: "Shotover River Canyon Jet Boat", noteZh: "高速貼近狹窄岩壁與淺灘迴轉，冬季需做好臉部防風。", noteEn: "High-speed spins through narrow canyon walls; dress warm in winter.", urlZh: "#trip-shotover", urlEn: "#gyg-shotover" },
  { id: 11, region: "queenstown", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/TSS%20Earnslaw%20Steamship%20%26%20Walter%20Peak.jpg", durationZh: "3.5 小時", durationEn: "3.5 Hours", titleZh: "TSS 厄恩斯勞號百年蒸汽船與牧場", titleEn: "TSS Earnslaw Steamship & Walter Peak", noteZh: "搭乘燃煤蒸汽船橫渡瓦卡蒂普湖，於瓦爾特峰牧場看剪羊毛。", noteEn: "Cross Lake Wakatipu on a vintage coal-fired steamer to Walter Peak.", urlZh: "#kkday-tss", urlEn: "#viator-tss" },
  { id: 12, region: "queenstown", theme: "stars", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Onsen%20Hot%20Pools%20Canyon%20View.jpg", durationZh: "1 小時", durationEn: "1 Hour", titleZh: "昂森山谷木桶湯屋（Onsen Hot Pools）", titleEn: "Onsen Hot Pools Canyon View", noteZh: "俯瞰沙特歐瓦河谷的半露天杉木池，黃昏場次需提早數月預訂。", noteEn: "Cedar-lined hot pools overlooking Shotover Canyon; sunset fills fast.", urlZh: "#trip-onsen", urlEn: "#gyg-onsen" },
  { id: 13, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Queenstown%20Tandem%20Skydive.jpg", durationZh: "3 小時", durationEn: "3 Hours", titleZh: "皇后鎮高空跳傘（15,000 英尺）", titleEn: "Queenstown Tandem Skydive", noteZh: "從卓越山脈上空俯瞰瓦卡蒂普湖與南阿爾卑斯群峰。", noteEn: "Freefall above Lake Wakatipu and the Remarkables range.", urlZh: "#kkday-skydive-qt", urlEn: "#gyg-skydive-qt" },
  { id: 14, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Glenorchy%20Dart%20River%20Wilderness%20Jet.jpg", durationZh: "半日", durationEn: "Half Day", titleZh: "格萊諾基達特河噴射船與森林步行", titleEn: "Glenorchy Dart River Wilderness Jet", noteZh: "深入阿斯帕林山國家公園河谷，結合噴射船與原始山毛櫸林步行。", noteEn: "Jet boat into Mt Aspiring National Park paired with beech forest walk.", urlZh: "#trip-dart", urlEn: "#viator-dart" },
  { id: 15, region: "queenstown", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Gibbston%20Valley%20Pinot%20Noir%20Wine%20Tour.jpg", durationZh: "5 小時", durationEn: "5 Hours", titleZh: "吉布斯頓山谷黑皮諾酒莊巡禮", titleEn: "Gibbston Valley Pinot Noir Wine Tour", noteZh: "走訪中奧塔哥葡萄園與地下酒窖，認識高緯度涼爽氣候酒款。", noteEn: "Taste Central Otago Pinot Noir across historic valley wine caves.", urlZh: "#kkday-gibbston", urlEn: "#gyg-gibbston" },
  { id: 16, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Skyline%20Gondola%20%26%20Luge%20Rides.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "鮑伯峰纜車與斜坡滑車（Luge）", titleEn: "Skyline Gondola & Luge Rides", noteZh: "傍晚搭纜車上山看瓦卡蒂普湖日落，順道體驗蜿蜒滑車道。", noteEn: "Ride the gondola for sunset views over Queenstown Bay and Luge tracks.", urlZh: "#trip-skyline", urlEn: "#gyg-skyline" },
  { id: 17, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Wa%CC%84naka%20U-Fly%20Scenic%20Flight.jpg", durationZh: "半日", durationEn: "Half Day", titleZh: "瓦納卡雙翼古董機或開飛機體驗", titleEn: "Wānaka U-Fly Scenic Flight", noteZh: "在教練陪同下親自握桿飛越瓦納卡湖與孤獨樹海岸。", noteEn: "Take the controls with an instructor above Lake Wānaka.", urlZh: "#kkday-ufly", urlEn: "#viator-ufly" },
  { id: 18, region: "queenstown", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Roy%27s%20Peak%20Sunrise%20Guided%20Hike.jpg", durationZh: "全日", durationEn: "Full Day", titleZh: "羅伊峰日出與瓦納卡湖岸步道", titleEn: "Roy's Peak Sunrise Guided Hike", noteZh: "陡升 1,200 公尺的經典稜線，冬季山頂常有積雪與強風。", noteEn: "Steep 1,200m alpine ridge climb; carry windproof layers year-round.", urlZh: "#trip-royspeak", urlEn: "#gyg-royspeak" },

  // --- 峽灣與西岸冰川 (10) ---
  { id: 19, region: "fiordland", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Milford%20Sound%20Nature%20Cruise.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "米佛峽灣自然巡航遊船", titleEn: "Milford Sound Nature Cruise", noteZh: "近距離仰望教冠峰、海豹岩與瀑布，上午九點前人潮最少。", noteEn: "Sail beneath Mitre Peak and waterfalls; pre-9 AM departures are quietest.", urlZh: "#kkday-milford-cruise", urlEn: "#gyg-milford-cruise" },
  { id: 20, region: "fiordland", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Milford%20Sound%20Sea%20Kayaking.jpg", durationZh: "4 小時", durationEn: "4 Hours", titleZh: "米佛峽灣海面獨木舟划行", titleEn: "Milford Sound Sea Kayaking", noteZh: "貼近水面滑行於峭壁下方，比大型遊船更能聽見雨林水聲。", noteEn: "Paddle quietly beneath sheer cliffs away from larger cruise wakes.", urlZh: "#trip-milford-kayak", urlEn: "#viator-milford-kayak" },
  { id: 21, region: "fiordland", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Doubtful%20Sound%20Overnight%20Cruise.jpg", durationZh: "2 天 1 夜", durationEn: "Overnight", titleZh: "神奇峽灣過夜遊船（Doubtful Sound）", titleEn: "Doubtful Sound Overnight Cruise", noteZh: "面積為米佛三倍的幽靜峽灣，夜晚熄燈聽瀑布與海豚聲。", noteEn: "Three times larger than Milford; anchor overnight in silent coves.", urlZh: "#kkday-doubtful", urlEn: "#gyg-doubtful" },
  { id: 22, region: "fiordland", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Te%20Anau%20Glowworm%20Caves%20Tour.jpg", durationZh: "2.5 小時", durationEn: "2.5 Hours", titleZh: "蒂阿瑙湖螢火蟲洞搭船探訪", titleEn: "Te Anau Glowworm Caves Tour", noteZh: "搭船橫越蒂阿瑙湖進入石灰岩地下河洞穴，靜觀藍光螢火蟲。", noteEn: "Cross Lake Te Anau by boat into active limestone glowworm caves.", urlZh: "#trip-teanau-caves", urlEn: "#gyg-teanau-caves" },
  { id: 23, region: "fiordland", theme: "glacier", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Franz%20Josef%20Glacier%20Heli-Hike.jpg", durationZh: "4 小時", durationEn: "4 Hours", titleZh: "法蘭茲約瑟夫冰川直升機健行", titleEn: "Franz Josef Glacier Heli-Hike", noteZh: "穿冰爪穿越冰隙與藍冰隧道，西岸降雨率高建議留緩衝日。", noteEn: "Walk ice arches in crampons; allow a weather buffer on the West Coast.", urlZh: "#kkday-franz", urlEn: "#gyg-franz" },
  { id: 24, region: "fiordland", theme: "glacier", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Fox%20Glacier%20Heli-Hike.jpg", durationZh: "4 小時", durationEn: "4 Hours", titleZh: "福斯冰川直升機冰原漫步", titleEn: "Fox Glacier Heli-Hike", noteZh: "鄰近馬瑟森湖倒影步道，適合搭配清晨湖面拍攝行程。", noteEn: "Pairs seamlessly with an early-morning reflection walk at Lake Matheson.", urlZh: "#trip-fox", urlEn: "#viator-fox" },
  { id: 25, region: "fiordland", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Hokitika%20Gorge%20%26%20Pounamu%20Carving.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "霍基蒂卡峽谷與玉石工坊體驗", titleEn: "Hokitika Gorge & Pounamu Carving", noteZh: "看乳藍色峽谷溪水，並在西岸工坊親手打磨紐西蘭玉石。", noteEn: "Visit milky-blue Hokitika Gorge and carve local pounamu greenstone.", urlZh: "#kkday-hokitika", urlEn: "#gyg-hokitika" },
  { id: 26, region: "fiordland", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Milford%20or%20Routeburn%20Day%20Hike.jpg", durationZh: "全日", durationEn: "Full Day", titleZh: "米佛步道或路特本單日精華健行", titleEn: "Milford or Routeburn Day Hike", noteZh: "免搶多日山屋也能走進世界級溫帶雨林與高山鞍部。", noteEn: "Experience Great Walks rainforest and alpine passes on a single day.", urlZh: "#trip-routeburn", urlEn: "#viator-routeburn" },
  { id: 27, region: "fiordland", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Milford%20Sound%20Fly-Cruise-Fly.jpg", durationZh: "1.5 小時", durationEn: "1.5 Hours", titleZh: "米佛峽灣觀光小飛機空中往返", titleEn: "Milford Sound Fly-Cruise-Fly", noteZh: "從皇后鎮直飛峽灣省去八小時來回車程，俯瞰冰河地形。", noteEn: "Fly from Queenstown over alpine peaks to skip the long highway drive.", urlZh: "#kkday-milford-fly", urlEn: "#gyg-milford-fly" },
  { id: 28, region: "fiordland", theme: "stars", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/West%20Coast%20Treetop%20Walk.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "西岸雨林樹冠步道（West Coast Treetop）", titleEn: "West Coast Treetop Walk", noteZh: "走在距地面 20 公尺的鋼構步道上，俯瞰馬希納普阿湖。", noteEn: "Walk 20 meters above ancient rimu rainforest overlooking Lake Mahinapua.", urlZh: "#trip-treetop-wc", urlEn: "#viator-treetop-wc" },

  // --- 凱庫拉與南島海岸 (7) ---
  { id: 29, region: "kaikoura", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Kaiko%CC%84ura%20Whale%20Watch%20Cruise.jpg", durationZh: "3.5 小時", durationEn: "3.5 Hours", titleZh: "凱庫拉抹香鯨出海賞鯨", titleEn: "Kaikōura Whale Watch Cruise", noteZh: "因海底峽谷緊鄰海岸，全年皆有機會近距離觀察抹香鯨。", noteEn: "Deep coastal canyon brings giant sperm whales close year-round.", urlZh: "#kkday-whale", urlEn: "#gyg-whale" },
  { id: 30, region: "kaikoura", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Kaiko%CC%84ura%20Wild%20Dolphin%20Encounter.jpg", durationZh: "3.5 小時", durationEn: "3.5 Hours", titleZh: "凱庫拉野生暗色斑紋海豚共游", titleEn: "Kaikōura Wild Dolphin Encounter", noteZh: "穿著防寒衣在開放海域與成群野生海豚自然互動。", noteEn: "Swim in open ocean alongside pods of wild dusky dolphins.", urlZh: "#trip-dolphin", urlEn: "#viator-dolphin" },
  { id: 31, region: "kaikoura", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Akaroa%20Harbour%20Nature%20Cruise.jpg", durationZh: "半日", durationEn: "Half Day", titleZh: "阿卡羅阿法式港灣與赫氏海豚巡航", titleEn: "Akaroa Harbour Nature Cruise", noteZh: "在死火山口港灣尋找體型最小的稀有赫氏海豚與藍企鵝。", noteEn: "Spot rare Hector's dolphins inside Banks Peninsula's volcanic harbour.", urlZh: "#kkday-akaroa", urlEn: "#gyg-akaroa" },
  { id: 32, region: "kaikoura", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Oamaru%20Blue%20Penguin%20Colony.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "奧瑪魯小藍企鵝歸巢觀察", titleEn: "Oamaru Blue Penguin Colony", noteZh: "黃昏時分在海灣觀察席靜待世界最小企鵝成群上岸。", noteEn: "Watch the world's smallest penguins waddle ashore at dusk.", urlZh: "#trip-oamaru", urlEn: "#viator-oamaru" },
  { id: 33, region: "kaikoura", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Stewart%20Island%20Wild%20Kiwi%20Spotting.jpg", durationZh: "3 小時", durationEn: "3 Hours", titleZh: "斯圖爾特島野生奇異鳥夜尋", titleEn: "Stewart Island Wild Kiwi Spotting", noteZh: "深入紐西蘭第三大島的原始海灘與林間尋找野生奇異鳥。", noteEn: "Search quiet beaches and forest edges for wild southern brown kiwi.", urlZh: "#kkday-kiwi", urlEn: "#gyg-kiwi" },
  { id: 34, region: "kaikoura", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Abel%20Tasman%20Sea%20Kayak%20%26%20Walk.jpg", durationZh: "半日", durationEn: "Half Day", titleZh: "亞伯塔斯曼國家公園黃金海灣獨木舟", titleEn: "Abel Tasman Sea Kayak & Walk", noteZh: "划行於清澈花崗岩海灣與分裂蘋果岩之間，水域平穩溫和。", noteEn: "Paddle calm golden bays past Split Apple Rock and coastal forest.", urlZh: "#trip-abeltasman", urlEn: "#gyg-abeltasman" },
  { id: 35, region: "kaikoura", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/TranzAlpine%20Scenic%20Train%20Journey.jpg", durationZh: "半日", durationEn: "Half Day", titleZh: "高山觀景火車（TranzAlpine）跨島路段", titleEn: "TranzAlpine Scenic Train Journey", noteZh: "從基督城穿越坎特伯雷平原與阿瑟隘口直抵西岸格雷茅斯。", noteEn: "Cross Canterbury Plains and Arthur's Pass on one of the world's great trains.", urlZh: "#kkday-tranzalpine", urlEn: "#viator-tranzalpine" },

  // --- 北島地熱與洞穴 (10) ---
  { id: 36, region: "north", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Waitomo%20Glowworm%20Caves%20Boat%20Ride.jpg", durationZh: "1 小時", durationEn: "1 Hour", titleZh: "懷托摩藍光螢火蟲洞地下船行", titleEn: "Waitomo Glowworm Caves Boat Ride", noteZh: "在完全靜默的地下河仰望數以萬計的紐西蘭特有藍光蟲。", noteEn: "Drift silently along an underground river lit by thousands of glowworms.", urlZh: "#kkday-waitomo", urlEn: "#gyg-waitomo" },
  { id: 37, region: "north", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Waitomo%20Black%20Water%20Rafting.jpg", durationZh: "3 小時", durationEn: "3 Hours", titleZh: "懷托摩黑水漂流（Black Water Rafting）", titleEn: "Waitomo Black Water Rafting", noteZh: "套著橡膠泳圈在石灰岩地下水道漂流並跳下地下小瀑布。", noteEn: "Tube through subterranean limestone rivers beneath glowing ceilings.", urlZh: "#trip-blackwater", urlEn: "#gyg-blackwater" },
  { id: 38, region: "north", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Hobbiton%20Movie%20Set%20Guided%20Tour.jpg", durationZh: "2.5 小時", durationEn: "2.5 Hours", titleZh: "哈比屯電影村（Hobbiton）與袋底洞", titleEn: "Hobbiton Movie Set Guided Tour", noteZh: "走進瑪塔瑪塔翠綠牧場，可實際步入全新開放的袋底洞室內空間。", noteEn: "Wander lush Matamata pastures and step inside Bagshot Row hobbit holes.", urlZh: "#kkday-hobbiton", urlEn: "#gyg-hobbiton" },
  { id: 39, region: "north", theme: "stars", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Wai-O-Tapu%20Thermal%20Wonderland.jpg", durationZh: "2.5 小時", durationEn: "2.5 Hours", titleZh: "羅托魯瓦懷奧塔普地熱公園（香檳池）", titleEn: "Wai-O-Tapu Thermal Wonderland", noteZh: "上午 10:15 可看諾克斯夫人間歇泉，並沿木棧道賞橘綠色香檳池。", noteEn: "See Lady Knox Geyser at 10:15 AM and walk past the vibrant Champagne Pool.", urlZh: "#trip-waiotapu", urlEn: "#viator-waiotapu" },
  { id: 40, region: "north", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Te%20Puia%20Ma%CC%84ori%20Culture%20%26%20Pohutu%20Geyser.jpg", durationZh: "3 小時", durationEn: "3 Hours", titleZh: "蒂普亞（Te Puia）毛利文化與波胡圖間歇泉", titleEn: "Te Puia Māori Culture & Pohutu Geyser", noteZh: "參訪國家級毛利木雕編織學校、奇異鳥保育屋與南半球最大間歇泉。", noteEn: "Visit national Māori carving schools, kiwi house, and Pohutu Geyser.", urlZh: "#kkday-tepuia", urlEn: "#gyg-tepuia" },
  { id: 41, region: "north", theme: "forest" === "forest" ? "adventure" : "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Redwoods%20Treewalk%20Day%20%26%20Nightlights.jpg", durationZh: "1.5 小時", durationEn: "1.5 Hours", titleZh: "羅托魯瓦紅木森林樹頂吊橋（日間與夜燈）", titleEn: "Redwoods Treewalk Day & Nightlights", noteZh: "漫步於百年加州紅杉之間，夜晚點亮設計燈籠氛圍靜謐。", noteEn: "Cross suspension bridges among century-old redwoods; magical after dark.", urlZh: "#trip-redwoods", urlEn: "#gyg-redwoods" },
  { id: 42, region: "north", theme: "stars", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Hell%27s%20Gate%20Geothermal%20Mud%20Bath.jpg", durationZh: "2 小時", durationEn: "2 Hours", titleZh: "地獄之門泥漿溫泉（Hell's Gate）", titleEn: "Hell's Gate Geothermal Mud Bath", noteZh: "體驗紐西蘭唯一地熱泥漿浴與硫磺泉，泡後需保留時間沖洗。", noteEn: "Soak in mineral-rich geothermal mud pools and sulphur spas.", urlZh: "#kkday-hellsgate", urlEn: "#viator-hellsgate" },
  { id: 43, region: "north", theme: "culture", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Waiheke%20Island%20Vineyard%20%26%20Coastal%20Tour.jpg", durationZh: "5 小時", durationEn: "5 Hours", titleZh: "奧克蘭懷赫科島（激流島）酒莊與海岸線", titleEn: "Waiheke Island Vineyard & Coastal Tour", noteZh: "從奧克蘭市區搭渡輪 40 分鐘即達，結合海灣步道與精品酒莊品酒。", noteEn: "40-minute ferry from Auckland to boutique hilltop wineries and coves.", urlZh: "#trip-waiheke", urlEn: "#gyg-waiheke" },
  { id: 44, region: "north", theme: "fiord", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Bay%20of%20Islands%20Hole%20in%20the%20Rock%20Cruise.jpg", durationZh: "4.5 小時", durationEn: "4.5 Hours", titleZh: "島嶼灣（Bay of Islands）石中洞巡航", titleEn: "Bay of Islands Hole in the Rock Cruise", noteZh: "巡航於北島北端 144 座島嶼間，視海況穿越天然海蝕洞。", noteEn: "Cruise among 144 subtropical islands to the iconic Hole in the Rock.", urlZh: "#kkday-boi", urlEn: "#viator-boi" },
  { id: 45, region: "north", theme: "adventure", img: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Tongariro%20Alpine%20Crossing%20Shuttle%20%26%20Hike.jpg", durationZh: "全日", durationEn: "Full Day", titleZh: "湯加里羅越山步道（Alpine Crossing）接駁健行", titleEn: "Tongariro Alpine Crossing Shuttle & Hike", noteZh: "穿越火山口與翡翠湖的單日經典路線，11 至 4 月無雪期最適宜。", noteEn: "Traverse volcanic craters and Emerald Lakes; best snow-free Nov–Apr.", urlZh: "#trip-tongariro", urlEn: "#gyg-tongariro" }
];

/* =========================================================================
   EXPEDITIONS DUAL-PLATFORM LINK RESOLVER (Left: GetYourGuide / Right: KKday)
   - customLinks[id]: { gygUrl, kkdayUrl } 可依單筆 id 覆寫專屬追蹤網址
   - 未填專屬連結時自動依體驗名稱與 New Zealand 組合標準 HTTPS 搜尋備援網址
   ========================================================================= */
window.EXPEDITIONS_PARTNER_CONFIG = {
  subidPrefix: "nsnz_exp_",
  customLinks: {}
};

window.resolveExpeditionUrl = function (item, platform, lang) {
  const cfg = window.EXPEDITIONS_PARTNER_CONFIG || {};
  const custom = (cfg.customLinks && cfg.customLinks[item.id]) || {};
  if (platform === "gyg") {
    const specific = custom.gygSpecificUrl || item.gygSpecificUrl || custom.gygUrl || item.gygUrl;
    if (specific && typeof specific === "string" && specific.startsWith("http")) {
      return specific;
    }
    const kw = item.gygKeyword || item.titleEn || "New Zealand";
    if (typeof window.buildGygSearchUrl === "function") {
      return window.buildGygSearchUrl(kw);
    }
    const qEn = encodeURIComponent(/new zealand/i.test(kw) ? kw : `${kw} New Zealand`);
    return `https://www.getyourguide.com/s/?q=${qEn}&partner_id=0P5GPUI&utm_medium=online_publisher`;
  }
  const direct = custom.kkdayUrl || item.kkdayUrl;
  if (direct && typeof direct === "string" && direct.startsWith("http")) {
    return direct;
  }
  const subid = encodeURIComponent(`${cfg.subidPrefix || "nsnz_exp_"}${item.id}_${platform}`);
  const cleanTitle = String(item.titleEn || "New Zealand").trim();
  const qExp = encodeURIComponent(/new zealand/i.test(cleanTitle) ? cleanTitle : `${cleanTitle} New Zealand`);
  return `https://www.trip.com/things-to-do/list?keyword=${qExp}&allianceid=1094387&SID=2209817&trip_sub1=${subid}`;
};
