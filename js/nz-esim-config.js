/**
 * NEXT STOP: NEW ZEALAND — Dedicated New Zealand Mobile Connectivity & eSIM Config
 * 獨立於其他國家站點之紐西蘭專用設定檔（最多 3 個分流入口：歐美／國際向 2 個、亞洲向 1 個）。
 * 尚未填入紐西蘭專屬追蹤網址前，自動採用標準 HTTPS 紐西蘭備援網址。
 */

window.NZ_ESIM_CONFIG = {
  region: "New Zealand",
  // 預留欄位：日後取得紐西蘭專屬 Klook eSIM 短連結後填入此處即可全站自動切換
  klookEsimUrl: "https://www.klook.com/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%ADesim&search_scope=main_search",
  sectionTitleEn: "MOBILE CONNECTIVITY & eSIM",
  sectionTitleZh: "行動網路與 eSIM 現場筆記",
  introZh:
    "紐西蘭主要城鎮與高速公路覆蓋 Spark、One NZ 與 2degrees 4G/5G 訊號。出發前完成 eSIM 設定，抵達機場即可即時查詢 NZTA 路況與山區氣象。",
  introEn:
    "Major New Zealand towns and state highways are covered by Spark, One NZ, and 2degrees 4G/5G networks. Setting up an eSIM before departure lets you check NZTA road alerts and mountain weather the moment you land.",
  practicalFacts: [
    {
      num: "01",
      titleZh: "出發前於穩定 Wi-Fi 安裝 eSIM",
      titleEn: "Install eSIM on Stable Wi-Fi Before Departure",
      textZh:
        "建議於起飛前 24 小時內在穩定 Wi-Fi 環境掃描 QR Code 完成安裝，並保留原本門號作為語音與簡訊接收（方便收取刷卡驗證碼）。",
      textEn:
        "Install your eSIM via QR code over stable Wi-Fi within 24 hours before departure, while keeping your home SIM active for SMS banking codes."
    },
    {
      num: "02",
      titleZh: "落地開啟數據漫遊即可連線",
      titleEn: "Enable Data Roaming Upon Arrival",
      textZh:
        "班機降落奧克蘭、基督城或皇后鎮機場後，將行動數據切換至紐西蘭 eSIM 並開啟「數據漫遊（Data Roaming）」，通常 1 至 2 分鐘內即自動連上當地電信網路。",
      textEn:
        "After landing in Auckland, Christchurch, or Queenstown, switch Mobile Data to your New Zealand eSIM and turn on Data Roaming; local network connection usually activates within 1–2 minutes."
    },
    {
      num: "03",
      titleZh: "偏遠山區與峽灣務必下載離線地圖",
      titleEn: "Download Offline Maps for Remote Passes & Fiords",
      textZh:
        "南島米佛公路（SH94）、西海岸雨林與高山隘口仍有長時間無訊號路段，自駕出發前務必先於 Google Maps 下載紐西蘭離線地圖。",
      textEn:
        "Milford Road (SH94), West Coast rainforests, and alpine passes have extended no-signal stretches. Download offline New Zealand maps in Google Maps before driving."
    }
  ],
  portals: [
    {
      id: "nz-esim-trip",
      audience: "asia",
      audienceZh: "亞洲優先入口 · 全球通用",
      audienceEn: "Asia Primary · Global",
      name: "Trip.com eSIM",
      labelZh: "Trip.com 紐西蘭 eSIM",
      labelEn: "Trip.com New Zealand eSIM",
      ctaZh: "查看 Trip.com eSIM",
      ctaEn: "View Trip.com eSIM",
      noteZh: "支援中英文介面與多天數流量方案，一站整合紐西蘭住宿、體驗與行動網路。",
      noteEn: "Bilingual interface and multi-day data plans alongside New Zealand stays and experiences.",
      trackingUrl: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117",
      fallbackUrl: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117"
    },
    {
      id: "nz-esim-klook",
      audience: "asia",
      audienceZh: "亞洲旅客",
      audienceEn: "Asia Travellers",
      name: "Klook eSIM",
      labelZh: "Klook 紐西蘭 eSIM",
      labelEn: "Klook New Zealand eSIM",
      ctaZh: "查看 Klook eSIM",
      ctaEn: "View Klook eSIM",
      noteZh: "繁體中文介面與多元天數選擇，適合台灣、香港與亞洲出發旅人彈性搭配。",
      noteEn: "Traditional Chinese interface and flexible day-pass options for Asia departures.",
      trackingUrl: "https://www.klook.com/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%ADesim&search_scope=main_search",
      fallbackUrl: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117"
    },
    {
      id: "nz-esim-airalo",
      audience: "international",
      audienceZh: "歐美／國際旅客",
      audienceEn: "International · EU & US",
      name: "Airalo",
      labelZh: "Airalo 紐西蘭 eSIM",
      labelEn: "Airalo New Zealand eSIM",
      ctaZh: "查看 Airalo eSIM",
      ctaEn: "View Airalo eSIM",
      noteZh: "支援多國語言介面與彈性流量加購，適合歐美與跨國自駕旅人。",
      noteEn: "Flexible data plans with straightforward app top-ups for international travellers.",
      trackingUrl: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117",
      fallbackUrl: "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117"
    },
    {
      id: "nz-esim-saily",
      audience: "international",
      audienceZh: "歐美／國際旅客",
      audienceEn: "International · EU & US",
      name: "Saily",
      labelZh: "Saily 紐西蘭 eSIM",
      labelEn: "Saily New Zealand eSIM",
      ctaZh: "查看 Saily eSIM",
      ctaEn: "View Saily eSIM",
      noteZh: "由資安團隊打造、安裝流程簡潔，適合重視連線穩定與隱私的歐美及遠端旅人。",
      noteEn: "Streamlined setup with built-in security features suited to international and remote travellers.",
      trackingUrl: "https://www.klook.com/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%ADesim&search_scope=main_search",
      fallbackUrl: "https://www.klook.com/search/result/?query=%E7%B4%90%E8%A5%BF%E8%98%ADesim&search_scope=main_search"
    }
  ]
};

window.resolveNzEsimUrl = function (portal) {
  if (!portal) return "https://tw.trip.com/global-search/searchlist/search/?keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim&from=home&searchClickCode=50c391a67-f9b2-401d-acf0-20426c7f1117";
  if (portal.id === "nz-esim-klook" && window.NZ_ESIM_CONFIG && (window.NZ_ESIM_CONFIG.klookEsimUrl || "").trim()) {
    return window.NZ_ESIM_CONFIG.klookEsimUrl.trim();
  }
  const tracked = (portal.trackingUrl || "").trim();
  return tracked || portal.fallbackUrl;
};
