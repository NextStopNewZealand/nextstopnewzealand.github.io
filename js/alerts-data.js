/**
 * NEXT STOP: NEW ZEALAND — Live Highway & Mountain Weather Module
 * -------------------------------------------------------------------------
 * 1. 透過 Open-Meteo 即時抓取紐西蘭 4 條重點高山隘口與 6 大城鎮即時氣溫、陣風、雲量與降雨。
 * 2. 支援頁面載入自動抓取、每 15 分鐘定時更新與手動點擊「立即更新」。
 * 3. 時間戳記一律顯示真實抓取時間（Pacific/Auckland NZDT/NZST），不寫死假日期。
 * 4. 預留 NZTA 即時路況擴充接口，若離線或 API 異常則顯示清楚官方備援連結。
 */

(function () {
  const REFRESH_MS = 15 * 60 * 1000;

  const HIGHWAYS_BASE = [
    {
      id: "sh94-milford",
      code: "SH94",
      lat: -44.76,
      lon: 167.98,
      nameZh: "米佛公路（Milford Road / SH94）",
      nameEn: "Milford Road (SH94)",
      camImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
      nztaUrl: "https://www.journeys.nzta.govt.nz/highway-conditions/southland"
    },
    {
      id: "sh8-lindis",
      code: "SH8",
      lat: -44.59,
      lon: 169.64,
      nameZh: "林迪斯隘口（Lindis Pass / SH8）",
      nameEn: "Lindis Pass (SH8)",
      camImg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
      nztaUrl: "https://www.journeys.nzta.govt.nz/highway-conditions/otago"
    },
    {
      id: "crown-range",
      code: "CROWN",
      lat: -44.96,
      lon: 168.93,
      nameZh: "皇冠山脈公路（Crown Range Road）",
      nameEn: "Crown Range Road",
      camImg: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
      nztaUrl: "https://www.journeys.nzta.govt.nz/highway-conditions/otago"
    },
    {
      id: "sh73-arthurs",
      code: "SH73",
      lat: -42.94,
      lon: 171.56,
      nameZh: "阿瑟隘口（Arthur's Pass / SH73）",
      nameEn: "Arthur's Pass (SH73)",
      camImg: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=80",
      nztaUrl: "https://www.journeys.nzta.govt.nz/highway-conditions/canterbury"
    }
  ];

  const TOWNS_BASE = [
    { id: "queenstown", lat: -45.03, lon: 168.66, cityZh: "皇后鎮", cityEn: "Queenstown" },
    { id: "tekapo", lat: -44.0, lon: 170.48, cityZh: "蒂卡波與庫克山", cityEn: "Tekapo & Aoraki" },
    { id: "milford", lat: -44.67, lon: 167.93, cityZh: "米佛峽灣", cityEn: "Milford Sound" },
    { id: "franz-josef", lat: -43.39, lon: 170.18, cityZh: "法蘭茲約瑟夫", cityEn: "Franz Josef" },
    { id: "auckland", lat: -36.85, lon: 174.76, cityZh: "奧克蘭", cityEn: "Auckland" },
    { id: "rotorua", lat: -38.14, lon: 176.25, cityZh: "羅托魯瓦", cityEn: "Rotorua" }
  ];

  function decodeWmo(code) {
    if (code === 0) return { zh: "晴朗無雲", en: "Clear sky" };
    if (code <= 3) return { zh: "多雲時晴", en: "Partly cloudy" };
    if (code === 45 || code === 48) return { zh: "山谷起霧", en: "Foggy" };
    if (code >= 51 && code <= 67) return { zh: "陣雨濕滑", en: "Rain showers" };
    if (code >= 71 && code <= 77) return { zh: "山區降雪", en: "Snowfall" };
    if (code >= 80 && code <= 82) return { zh: "強陣雨", en: "Heavy showers" };
    if (code >= 95) return { zh: "雷雨陣風", en: "Thunderstorm" };
    return { zh: "陰天多雲", en: "Overcast" };
  }

  function formatNzTime(date) {
    try {
      const fmt = new Intl.DateTimeFormat("zh-TW", {
        timeZone: "Pacific/Auckland",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      return `${fmt.format(date)} (NZST/NZDT)`;
    } catch {
      return date.toISOString().slice(0, 16).replace("T", " ") + " UTC";
    }
  }

  function deriveHighwayStatus(cur) {
    const temp = cur.temperature_2m;
    const gusts = cur.wind_gusts_10m;
    const precip = cur.precipitation;
    const code = cur.weather_code;

    if (temp <= 2 || (code >= 71 && code <= 77)) {
      return {
        status: "advisory",
        statusZh: "低溫結冰留意",
        statusEn: "Ice / Snow Watch",
        eventZh: `隘口即時氣溫 ${Math.round(temp)}°C、陣風 ${Math.round(gusts)} km/h，高處路面可能有黑冰或降雪。`,
        eventEn: `Pass temp ${Math.round(temp)}°C, gusts ${Math.round(gusts)} km/h — watch for black ice or snow.`,
        impactZh: "建議減速慢行並備妥雪鏈，出發前請核對 NZTA 官方封路公告。",
        impactEn: "Carry chains, reduce speed, and verify live NZTA closures before departing."
      };
    }
    if (gusts >= 55 || precip >= 3) {
      return {
        status: "advisory",
        statusZh: "強風降雨留意",
        statusEn: "Wind / Rain Advisory",
        eventZh: `隘口陣風達 ${Math.round(gusts)} km/h、降雨 ${precip} mm，露營車與高車身須防側風。`,
        eventEn: `Gusts reaching ${Math.round(gusts)} km/h with ${precip} mm rain — strong crosswinds for high-sided vehicles.`,
        impactZh: "彎道濕滑且能見度起伏，行車請預留額外緩衝時間。",
        impactEn: "Expect wet corners and shifting visibility; allow extra driving time."
      };
    }
    return {
      status: "open",
      statusZh: "通行良好",
      statusEn: "Clear Conditions",
      eventZh: `隘口即時 ${Math.round(temp)}°C、${decodeWmo(code).zh}，陣風 ${Math.round(gusts)} km/h。`,
      eventEn: `Current ${Math.round(temp)}°C, ${decodeWmo(code).en}, gusts ${Math.round(gusts)} km/h.`,
      impactZh: "目前氣象條件平穩，實際施工或管制請同步參考 NZTA 即時路況。",
      impactEn: "Weather is settled; verify roadworks or incidents on NZTA live map."
    };
  }

  window.ALERTS_STATE = {
    loading: false,
    error: false,
    lastUpdatedText: "",
    highways: HIGHWAYS_BASE.map((h) => ({
      ...h,
      status: "open",
      statusZh: "同步中",
      statusEn: "Syncing",
      eventZh: "正在抓取最新高山隘口氣象數據...",
      eventEn: "Fetching live alpine pass weather...",
      impactZh: "請同步參考 Waka Kotahi NZTA 官方路況。",
      impactEn: "Cross-check live incidents on Waka Kotahi NZTA."
    })),
    weather: TOWNS_BASE.map((t) => ({
      ...t,
      temp: "--°C",
      condZh: "同步中",
      condEn: "Syncing",
      wind: "-- km/h",
      cloud: "--%",
      precip: "-- mm"
    }))
  };

  async function fetchLiveAlerts() {
    window.ALERTS_STATE.loading = true;
    window.ALERTS_STATE.error = false;
    document.dispatchEvent(new CustomEvent("nsnz:alertsupdate"));

    const allPoints = [...HIGHWAYS_BASE, ...TOWNS_BASE];
    const lats = allPoints.map((p) => p.lat).join(",");
    const lons = allPoints.map((p) => p.lon).join(",");
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,precipitation,weather_code,cloud_cover,wind_gusts_10m&timezone=Pacific%2FAuckland`;

    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const list = Array.isArray(data) ? data : [data];

      window.ALERTS_STATE.highways = HIGHWAYS_BASE.map((h, idx) => {
        const cur = list[idx] && list[idx].current;
        if (!cur) return h;
        return { ...h, ...deriveHighwayStatus(cur) };
      });

      window.ALERTS_STATE.weather = TOWNS_BASE.map((t, idx) => {
        const cur = list[HIGHWAYS_BASE.length + idx] && list[HIGHWAYS_BASE.length + idx].current;
        if (!cur) return t;
        const wmo = decodeWmo(cur.weather_code);
        return {
          ...t,
          temp: `${Math.round(cur.temperature_2m)}°C`,
          condZh: wmo.zh,
          condEn: wmo.en,
          wind: `${Math.round(cur.wind_gusts_10m)} km/h`,
          cloud: `${Math.round(cur.cloud_cover)}%`,
          precip: `${cur.precipitation} mm`
        };
      });

      window.ALERTS_STATE.lastUpdatedText = formatNzTime(new Date());
      window.ALERTS_STATE.error = false;
    } catch {
      window.ALERTS_STATE.error = true;
    } finally {
      window.ALERTS_STATE.loading = false;
      document.dispatchEvent(new CustomEvent("nsnz:alertsupdate"));
    }
  }

  window.refreshLiveAlerts = fetchLiveAlerts;

  document.addEventListener("DOMContentLoaded", () => {
    fetchLiveAlerts();
    setInterval(fetchLiveAlerts, REFRESH_MS);
  });
})();
