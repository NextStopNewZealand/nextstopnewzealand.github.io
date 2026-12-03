/**
 * NEXT STOP: NEW ZEALAND — Traveler Notes Data & Country Flags
 * 支援國家國旗篩選、localStorage 持久化儲存與後端 API 擴充結構。
 */

window.NOTES_COUNTRIES = [
  { code: "US", flag: "🇺🇸", zh: "美國", en: "USA" },
  { code: "GB", flag: "🇬🇧", zh: "英國", en: "UK" },
  { code: "CA", flag: "🇨🇦", zh: "加拿大", en: "Canada" },
  { code: "DE", flag: "🇩🇪", zh: "德國", en: "Germany" },
  { code: "FR", flag: "🇫🇷", zh: "法國", en: "France" },
  { code: "NL", flag: "🇳🇱", zh: "荷蘭", en: "Netherlands" },
  { code: "CH", flag: "🇨🇭", zh: "瑞士", en: "Switzerland" },
  { code: "IT", flag: "🇮🇹", zh: "義大利", en: "Italy" },
  { code: "ES", flag: "🇪🇸", zh: "西班牙", en: "Spain" },
  { code: "SE", flag: "🇸🇪", zh: "瑞典", en: "Sweden" },
  { code: "NO", flag: "🇳🇴", zh: "挪威", en: "Norway" },
  { code: "IE", flag: "🇮🇪", zh: "愛爾蘭", en: "Ireland" },
  { code: "AT", flag: "🇦🇹", zh: "奧地利", en: "Austria" },
  { code: "BE", flag: "🇧🇪", zh: "比利時", en: "Belgium" },
  { code: "DK", flag: "🇩🇰", zh: "丹麥", en: "Denmark" },
  { code: "AU", flag: "🇦🇺", zh: "澳洲", en: "Australia" },
  { code: "NZ", flag: "🇳🇿", zh: "紐西蘭", en: "New Zealand" },
  { code: "JP", flag: "🇯🇵", zh: "日本", en: "Japan" },
  { code: "SG", flag: "🇸🇬", zh: "新加坡", en: "Singapore" },
  { code: "HK", flag: "🇭🇰", zh: "香港", en: "Hong Kong" },
  { code: "KR", flag: "🇰🇷", zh: "韓國", en: "South Korea" },
  { code: "TW", flag: "🇹🇼", zh: "台灣", en: "Taiwan" },
  { code: "MY", flag: "🇲🇾", zh: "馬來西亞", en: "Malaysia" },
  { code: "OTHER", flag: "🌍", zh: "其他國家", en: "Other" }
];

window.NOTES_SEED = [
  {
    id: "seed-1",
    country: "TW",
    author: "Lin H.",
    monthZh: "4 月・秋季",
    monthEn: "April · Autumn",
    placeZh: "箭鎮與瓦納卡湖",
    placeEn: "Arrowtown & Lake Wānaka",
    textZh: "四月中旬箭鎮河岸的白楊木正值全盛金黃，清晨七點幾乎沒有遊覽車，沿著瓦納卡湖濱散步喝杯熱拿鐵是最難忘的片刻。",
    textEn: "Mid-April golden poplars along Arrowtown's river were peak beauty — arriving at 7 AM before tour buses made all the difference.",
    photo: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Hooker%20Valley%20Track%20Guided%20Walk.jpg"
  },
  {
    id: "seed-2",
    country: "SG",
    author: "Marcus T.",
    monthZh: "11 月・春季",
    monthEn: "November · Spring",
    placeZh: "蒂卡波湖與庫克山",
    placeEn: "Lake Tekapo & Aoraki",
    textZh: "湖畔魯冰花剛綻放，庫克山胡克谷步道平緩好走，建議上午九點前出發避開午後雲層，冰川湖面的倒影極為清澈。",
    textEn: "Lupins were blooming beside Tekapo and Hooker Valley was effortless before 9 AM, with crystal-clear mountain reflections.",
    photo: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Mt%20John%20Observatory%20Stargazing.jpg"
  },
  {
    id: "seed-3",
    country: "JP",
    author: "Kenji S.",
    monthZh: "2 月・夏季",
    monthEn: "February · Summer",
    placeZh: "米爾福德峽灣（SH94）",
    placeEn: "Milford Sound (SH94)",
    textZh: "前一天傍晚下了一場雨，隔天清早開進米佛公路時兩側岩壁掛滿數十條臨時瀑布，搭第一班船幾乎包場整個峽灣。",
    textEn: "Overnight rain filled dozens of temporary waterfalls along Milford Road — taking the first morning boat felt completely serene.",
    photo: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Milford%20Sound%20Nature%20Cruise.jpg"
  },
  {
    id: "seed-4",
    country: "AU",
    author: "Claire M.",
    monthZh: "10 月・春季",
    monthEn: "October · Spring",
    placeZh: "班克斯半島・奧凱恩斯灣",
    placeEn: "Okains Bay, Banks Peninsula",
    textZh: "翻過阿卡羅阿東側山路後遇見幾乎無人的寬闊沙灣，山路雖窄但風景純粹，很慶幸把半天留給了在地角落。",
    textEn: "Crossing the ridge past Akaroa led to a wide, empty sandy bay — narrow road, unforgettable quiet.",
    photo: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Locals/Curio%20Bay%20Low%20Tide.jpg"
  },
  {
    id: "seed-5",
    country: "US",
    author: "David R.",
    monthZh: "3 月・秋季",
    monthEn: "March · Autumn",
    placeZh: "羅托魯瓦與陶波湖",
    placeEn: "Rotorua & Lake Taupō",
    textZh: "帶著兩個孩子走紅木森林樹冠吊橋與胡卡瀑布，節奏輕鬆不趕路，晚上泡地熱泳池大人小孩都睡得很好。",
    textEn: "Redwoods Treewalk and Huka Falls kept both kids engaged without long drives; evening geothermal pools were a huge win.",
    photo: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Redwoods%20Treewalk%20Day%20%26%20Nightlights.jpg"
  },
  {
    id: "seed-6",
    country: "HK",
    author: "Winnie C.",
    monthZh: "7 月・冬季",
    monthEn: "July · Winter",
    placeZh: "皇后鎮與林迪斯隘口",
    placeEn: "Queenstown & Lindis Pass",
    textZh: "冬天清晨路面確實有霜，照著網站提醒九點後才出發並確認 NZTA 路況，整段雪山公路開起來安心又壯觀。",
    textEn: "Waited until after 9 AM to avoid morning black ice and checked NZTA — the snow-dusted Lindis Pass drive was breathtaking.",
    photo: "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/Expeditions/Roy%27s%20Peak%20Sunrise%20Guided%20Hike.jpg"
  }
];
