/**
 * NEXT STOP: NEW ZEALAND — Unified Site-Wide Header & Live Traffic/Weather Alert Panel
 * 全站共用單一 Header 模組：統一 9 項導航、Logo 排版、繁中/EN 雙語切換、深綠主按鈕與即時路況天氣面板。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  const SAVED_KEY = "nsnz_saved_items_v1";

  // Centralized New Zealand Partner Short Links (Strictly isolated from Iceland)
  window.GYG_PARTNER_ID = "0P5GPUI";
  window.buildGygSearchUrl = function (keyword, specificUrl) {
    if (specificUrl && typeof specificUrl === "string" && /^https:\/\//i.test(specificUrl.trim())) {
      return specificUrl.trim();
    }
    const clean = String(keyword || "New Zealand").replace(/<[^>]+>/g, "").trim();
    const q = !clean || /new zealand/i.test(clean) ? (clean || "New Zealand") : `${clean} New Zealand`;
    return `https://www.getyourguide.com/s/?q=${encodeURIComponent(q)}&partner_id=0P5GPUI&utm_medium=online_publisher`;
  };

  window.NSNZ_PARTNER_LINKS = {
    booking: "https://booking.tpk.lu/lxERA9sG",
    trip: "https://trip.tpk.lu/5lJiJcRC",
    expedia: "https://expedia.tpk.lu/wUUxd1BI",
    getyourguide: window.buildGygSearchUrl("New Zealand"),
    airalo: "https://airalo.tpk.lu/6vcPZlFF",
    saily: "https://saily.tpk.lu/u9oYyzqx",
    yesim: "https://yesim.tpk.lu/avP6PK4b",
    // 預留欄位：日後取得紐西蘭專屬 Klook 短連結後填入此處即可全站自動切換
    klookUrl: "https://klook.tpk.lu/3Ih3N5Fl",
    agoda: "https://agoda.tpk.lu/q5oL9cYJ",
    // 飯店無個別專屬連結時之 Trip.com 統一備援短連結
    hotelTripFallback: "https://trip.tpk.lu/bOWMb12T",
    // 預留欄位：Motorhome Republic 申請通過前先以 Expedia 紐西蘭專案短連結過渡
    motorhomeRepublicUrl: "https://expedia.tpk.lu/wUUxd1BI"
  };

  window.sanitizeHotelUrl = function (rawUrl) {
    const str = String(rawUrl || "").trim();
    if (!str || str === "#") return "";
    try {
      const u = new URL(str);
      ["checkin", "checkout", "checkIn", "checkOut"].forEach((k) => u.searchParams.delete(k));
      return u.toString();
    } catch (_) {
      return str.replace(/([?&])(checkin|checkout|checkIn|checkOut)=[^&]*/gi, "$1").replace(/[?&]+$/, "");
    }
  };

  window.resolveHotelTripUrl = function (hotelOrUrl) {
    const fallback = (window.NSNZ_PARTNER_LINKS && window.NSNZ_PARTNER_LINKS.hotelTripFallback) || "https://trip.tpk.lu/bOWMb12T";
    const blockedEsimPattern = /(esim|RTRN16G6|CiMpUGPJ|airalo|saily|yesim|keyword=%E7%B4%90%E8%A5%BF%E8%98%ADesim)/i;
    let candidate = "";
    if (typeof hotelOrUrl === "string") {
      candidate = hotelOrUrl.trim();
    } else if (hotelOrUrl && typeof hotelOrUrl === "object") {
      candidate = (
        hotelOrUrl.tripDetailUrl ||
        hotelOrUrl.customTripUrl ||
        hotelOrUrl.tripUrl ||
        hotelOrUrl.tpTripUrl ||
        ""
      ).trim();
    }
    if (!candidate || candidate === "#" || blockedEsimPattern.test(candidate)) {
      return fallback;
    }
    return window.sanitizeHotelUrl(candidate) || fallback;
  };

  window.NSNZ_FLIGHTS_CONFIG = {
    tripAsiaZh: window.NSNZ_PARTNER_LINKS.trip,
    tripAsiaEn: window.NSNZ_PARTNER_LINKS.trip,
    tripWestEn: window.NSNZ_PARTNER_LINKS.trip,
    expediaEn: window.NSNZ_PARTNER_LINKS.expedia
  };

  window.resolveFlightPartnerUrl = function (provider, region, lang) {
    const cfg = window.NSNZ_FLIGHTS_CONFIG || {};
    const links = window.NSNZ_PARTNER_LINKS || {};
    const isZh = lang === "zh";
    const pick = (custom, fallback) => {
      const clean = (custom || "").trim();
      if (clean && /^https?:\/\//i.test(clean) && !/iceland/i.test(clean)) return clean;
      return fallback;
    };
    if (provider === "trip") {
      if (region === "asia") {
        return isZh ? pick(cfg.tripAsiaZh, links.trip) : pick(cfg.tripAsiaEn, links.trip);
      }
      return pick(cfg.tripWestEn, links.trip);
    }
    if (provider === "expedia") {
      return pick(cfg.expediaEn, links.expedia);
    }
    return links.trip;
  };

  window.stripBookingDates = function (rawUrl) {
    const clean = String(rawUrl || "").trim();
    if (!clean || !/^https?:\/\//i.test(clean)) return "";
    try {
      const u = new URL(clean);
      const dateKeys = [
        "checkin",
        "checkout",
        "checkin_year",
        "checkin_month",
        "checkin_monthday",
        "checkout_year",
        "checkout_month",
        "checkout_monthday"
      ];
      Array.from(u.searchParams.keys()).forEach((k) => {
        if (dateKeys.includes(k.toLowerCase())) {
          u.searchParams.delete(k);
        }
      });
      return u.toString();
    } catch {
      return clean.replace(/([?&])(check_?in|check_?out|checkin_year|checkin_month|checkin_monthday|checkout_year|checkout_month|checkout_monthday)=[^&]*/gi, "$1").replace(/[?&]+$/, "");
    }
  };

  function buildHotelQuery(nameEn, regionEn) {
    const parts = [];
    const n = String(nameEn || "").trim();
    const r = String(regionEn || "").trim();
    if (n) parts.push(n);
    if (r && !n.toLowerCase().includes(r.toLowerCase())) parts.push(r);
    const joined = parts.join(" ").trim();
    if (!joined) return "";
    return /new zealand/i.test(joined) ? joined : `${joined} New Zealand`;
  }

  // 集中管理 16 家精選紐西蘭飯店無日期專屬網址對照表（全站自動匹配）
  window.HOTEL_AFFILIATE_MAP = {
    "peppers bluewater resort": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      tripDetailUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "the hermitage hotel": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "aoraki mount cook alpine lodge": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "mt cook lodge": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "mantra lake tekapo": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "grand suites lake tekapo": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "room with lake and mountain views": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "the rees hotel": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "edgewater": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "millbrook resort": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "the observatory hotel christchurch": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "distinction te anau": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "scenic hotel franz josef": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "quest on queen": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "sudima lake rotorua": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "hilton lake taupo": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "one o one cabins": {
      tripUrl: "",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "eagles nest": {
      tripUrl: "",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "solitaire lodge": {
      tripUrl: "",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "viaduct basin entertainment area": {
      tripUrl: "",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "holiday inn queenstown remarkables park": {
      tripUrl: "",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "avalon": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG",
      referenceBookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "tasman holiday parks - christchurch": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG",
      referenceBookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "tasman holiday parks - ohiwa": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "woodhouse mountain lodge": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "tasman holiday parks - coromandel": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "tasman holiday parks - miranda": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "tasman holiday parks picton": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "cosy palm beach cottage": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "intercontinental auckland": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "the carlin boutique hotel": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    },
    "bond estate luxury accommodation": {
      tripUrl: "https://trip.tpk.lu/5lJiJcRC",
      bookingUrl: "https://booking.tpk.lu/lxERA9sG"
    }
  };

  window.lookupHotelAffiliate = function (nameEn) {
    const clean = String(nameEn || "").toLowerCase().replace(/ā/g, "a").replace(/ō/g, "o").replace(/ū/g, "u").trim();
    if (!clean || !window.HOTEL_AFFILIATE_MAP) return null;
    for (const key of Object.keys(window.HOTEL_AFFILIATE_MAP)) {
      if (clean.includes(key)) return window.HOTEL_AFFILIATE_MAP[key];
    }
    return null;
  };

  const NZ_BOOKING_AID = "818288";
  const NZ_BOOKING_LABEL =
    "affnetcj-11916287_pub-5108952_site-101922000_pname-Go+Travel+Un+Limited_clkid-c133a92446c140039b684f5df-801416_cjevent-af62d526f21311f1824402d70a82b839";
  const NZ_TRIP_ALLIANCE = "1094387";
  const NZ_TRIP_SID = "2209817";

  window.resolveHotelBookingUrl = function (hotelOrUrl, nameEnArg, regionEnArg) {
    const links = window.NSNZ_PARTNER_LINKS || {};
    let customUrl = "";
    let name = nameEnArg || "";
    let region = regionEnArg || "";
    if (hotelOrUrl && typeof hotelOrUrl === "object") {
      customUrl = hotelOrUrl.bookingUrl || hotelOrUrl.tpBookingUrl || hotelOrUrl.customBookingUrl || "";
      name = name || hotelOrUrl.nameEn || hotelOrUrl.nameZh || "";
      region = region || hotelOrUrl.regionEn || hotelOrUrl.townEn || "";
    } else {
      customUrl = String(hotelOrUrl || "").trim();
    }
    if (name) {
      const ss = encodeURIComponent(`${name}${region ? ", " + region : ""}, New Zealand`);
      const isEn = typeof document !== "undefined" && document.documentElement && document.documentElement.lang === "en";
      const bkLang = isEn ? "en-us" : "zh-tw";
      return `https://www.booking.com/searchresults.${bkLang}.html?ss=${ss}&aid=${NZ_BOOKING_AID}&label=${NZ_BOOKING_LABEL}&lang=${bkLang}&sb=1&src_elem=sb&src=index&group_adults=2&no_rooms=1&group_children=0`;
    }
    if (customUrl && /^https?:\/\/booking\.tpk\.lu\//i.test(customUrl) && !/iceland/i.test(customUrl)) {
      return customUrl;
    }
    return links.booking || "https://booking.tpk.lu/lxERA9sG";
  };

  window.resolveHotelTripUrl = function (hotelOrUrl, nameEnArg, regionEnArg) {
    const links = window.NSNZ_PARTNER_LINKS || {};
    let customUrl = "";
    let name = nameEnArg || "";
    let region = regionEnArg || "";
    if (hotelOrUrl && typeof hotelOrUrl === "object") {
      customUrl = hotelOrUrl.tripUrl || hotelOrUrl.tpTripUrl || hotelOrUrl.customTripUrl || "";
      name = name || hotelOrUrl.nameEn || hotelOrUrl.nameZh || "";
      region = region || hotelOrUrl.regionEn || hotelOrUrl.townEn || "";
    } else {
      customUrl = String(hotelOrUrl || "").trim();
    }
    if (name) {
      const kw = encodeURIComponent(name);
      return `https://www.trip.com/hotels/list?locale=en-XX&curr=NZD&keyword=${kw}&searchWord=${kw}&allianceid=${NZ_TRIP_ALLIANCE}&SID=${NZ_TRIP_SID}&trip_sub1=nsnz_stay`;
    }
    if (
      customUrl &&
      /^https?:\/\/trip\.tpk\.lu\//i.test(customUrl) &&
      !/iceland|RTRN16G6|CiMpUGPJ|esim/i.test(customUrl)
    ) {
      return customUrl;
    }
    return links.hotelTripFallback || "https://trip.tpk.lu/bOWMb12T";
  };

  window.resolveAffiliateUrl = function (platform, customUrl) {
    const links = window.NSNZ_PARTNER_LINKS || {};
    const clean = (customUrl || "").trim();
    if (clean && /^https?:\/\/[^/]*tpk\.lu\//i.test(clean) && !/iceland/i.test(clean)) {
      return clean;
    }
    switch (platform) {
      case "booking":
        return links.booking || "https://booking.tpk.lu/lxERA9sG";
      case "trip_hotel":
        return window.resolveHotelTripUrl(clean);
      case "trip_esim":
        return "https://trip.tpk.lu/CiMpUGPJ";
      case "trip_car":
      case "trip":
      case "discovercars":
      case "motorhome":
        return links.trip || "https://trip.tpk.lu/5lJiJcRC";
      case "klook_esim":
        return "https://klook.tpk.lu/3Ih3N5Fl";
      case "klook":
        return (links.klookUrl && links.klookUrl.trim()) || "https://klook.tpk.lu/3Ih3N5Fl";
      case "expedia":
        return links.expedia || "https://expedia.tpk.lu/wUUxd1BI";
      case "gyg":
      case "getyourguide":
      case "viator":
      case "kkday":
        return links.getyourguide || "https://getyourguide.tpk.lu/6HupJNot";
      case "airalo":
        return links.airalo || "https://airalo.tpk.lu/6vcPZlFF";
      case "saily":
        return links.saily || "https://saily.tpk.lu/u9oYyzqx";
      case "yesim":
        return links.yesim || "https://yesim.tpk.lu/avP6PK4b";
      default:
        return links.trip || "https://trip.tpk.lu/5lJiJcRC";
    }
  };

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function loadSavedItems() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function saveSavedItems(items) {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }

  function heartSvg(isSaved) {
    return `<svg class="w-4 h-4 ${isSaved ? "fill-[#141514] text-[#141514]" : "fill-none text-[#141514]"}" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>`;
  }

  function updateSavedBadgeAndDrawer() {
    const items = loadSavedItems();
    const badge = document.getElementById("global-saved-count");
    if (badge) {
      badge.textContent = String(items.length);
      badge.classList.toggle("hidden", items.length === 0);
    }
    const listWrap = document.getElementById("global-saved-drawer-list");
    const isZh = getLang() === "zh";
    if (listWrap) {
      if (items.length === 0) {
        listWrap.innerHTML = `<p class="text-xs text-[#5E6260] py-10 text-center">${
          isZh ? "尚未收藏任何景點、咖啡館或旅宿。" : "No saved places, cafés, or stays yet."
        }</p>`;
      } else {
        listWrap.innerHTML = items
          .map((it) => {
            const safeDefaultImg = encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/West Coast Glaciers &/banner.jpg");
            let thumb = it.img || "";
            if (!thumb) {
              const liveBtn = document.querySelector(`button[data-nsnz-fav-id="${it.id}"]`);
              const liveImg = liveBtn && (liveBtn.parentElement?.querySelector("img") || liveBtn.closest("article, figure, li, .group, div")?.querySelector("img"));
              if (liveImg) thumb = liveImg.getAttribute("src") || liveImg.currentSrc || "";
            }
            if (!thumb) {
              const catText = `${it.categoryZh || ""} ${it.categoryEn || ""} ${it.titleZh || ""} ${it.titleEn || ""}`.toLowerCase();
              if (/極光|星空|夜|aurora|star|night|溫泉|sauna|hot|pool|聚會|身心靈/.test(catText)) {
                thumb = encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/Aurora Australis in New/banner.jpg");
              } else if (/飯店|旅宿|hotel|lodge|stay|resort|咖啡|餐|酒|cafe|coffee|dining/.test(catText)) {
                thumb = encodeURI("紐西蘭照片/FIELD JOURNAL & BLOG/10-Day South Island/banner.jpg");
              } else {
                thumb = safeDefaultImg;
              }
            }
            const mapQ = encodeURIComponent(`${it.titleEn || it.titleZh || "New Zealand"} New Zealand`);
            const mapHref = `https://www.google.com/maps/search/?api=1&query=${mapQ}`;
            return `
            <div class="py-5 border-b border-[#E2E4E3] flex items-stretch gap-5 group">
              <a href="${it.pageUrl || "./index.html"}" class="w-32 h-24 sm:w-36 sm:h-28 shrink-0 overflow-hidden bg-[#F5F6F5] border border-[#E2E4E3] rounded-none block">
                <img src="${thumb}" onerror="this.onerror=null;this.src='${safeDefaultImg}'" alt="${escapeAttr(it.titleEn || it.titleZh)}" class="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 rounded-none" loading="lazy" />
              </a>
              <div class="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6260] mb-1.5">${isZh ? it.categoryZh : it.categoryEn}</p>
                  <a href="${it.pageUrl || "./index.html"}" class="font-serif-editorial text-lg sm:text-xl font-semibold text-[#141514] hover:underline underline-offset-4 block leading-snug">
                    ${isZh ? it.titleZh : it.titleEn}
                  </a>
                </div>
                <div class="mt-3 pt-2 flex items-center gap-5">
                  <a href="${mapHref}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F4C5C] hover:text-[#141514] underline underline-offset-4 whitespace-nowrap inline-flex items-center shrink-0">MAP</a>
                  <button type="button" data-nsnz-remove-saved="${escapeAttr(it.id)}" class="text-xs text-[#5E6260] hover:text-[#141514] underline underline-offset-4 shrink-0 cursor-pointer">
                    ${isZh ? "移除" : "Remove"}
                  </button>
                </div>
              </div>
            </div>`;
          })
          .join("");
      }
    }
  }

  function syncAllFavButtons() {
    const isZh = getLang() === "zh";
    const items = loadSavedItems();
    const savedSet = new Set(items.map((x) => x.id));
    document.querySelectorAll("button[data-nsnz-fav-id]").forEach((btn) => {
      const id = btn.getAttribute("data-nsnz-fav-id");
      const isSaved = savedSet.has(id);
      btn.setAttribute("aria-pressed", String(isSaved));
      btn.setAttribute("aria-label", isSaved ? (isZh ? "取消收藏" : "Saved") : isZh ? "加入收藏" : "Save");
      btn.setAttribute("title", isSaved ? (isZh ? "取消收藏" : "Saved") : isZh ? "加入收藏" : "Save");
      btn.innerHTML = heartSvg(isSaved);
    });
  }

  window.NSNZ_SAVED = {
    getAll: loadSavedItems,
    has(id) {
      return loadSavedItems().some((x) => x.id === id);
    },
    toggle(item) {
      if (!item || !item.id) return false;
      const items = loadSavedItems();
      const idx = items.findIndex((x) => x.id === item.id);
      let savedNow = false;
      if (idx >= 0) {
        items.splice(idx, 1);
      } else {
        items.unshift(item);
        savedNow = true;
      }
      saveSavedItems(items);
      syncAllFavButtons();
      updateSavedBadgeAndDrawer();
      document.dispatchEvent(new CustomEvent("nsnz:savedchange", { detail: { items } }));
      return savedNow;
    },
    buttonHtml(item) {
      const isZh = getLang() === "zh";
      const isSaved = this.has(item.id);
      const label = isSaved ? (isZh ? "取消收藏" : "Saved") : isZh ? "加入收藏" : "Save";
      return `<button type="button" data-nsnz-fav-id="${escapeAttr(item.id)}" data-fav-zh="${escapeAttr(item.titleZh)}" data-fav-en="${escapeAttr(item.titleEn || item.titleZh)}" data-fav-cat-zh="${escapeAttr(item.categoryZh || "精選")}" data-fav-cat-en="${escapeAttr(item.categoryEn || "Featured")}" data-fav-url="${escapeAttr(item.pageUrl || window.location.pathname)}" data-fav-img="${escapeAttr(item.img || "")}" aria-pressed="${isSaved}" aria-label="${label}" title="${label}" class="absolute top-3 right-3 z-10 w-8 h-8 rounded-none bg-white/90 hover:bg-white border border-[#141514]/25 flex items-center justify-center transition-colors cursor-pointer">${heartSvg(isSaved)}</button>`;
    }
  };

  function ensureSavedDrawer() {
    if (document.getElementById("global-saved-drawer")) return;
    const isZh = getLang() === "zh";
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="global-saved-drawer" class="fixed inset-0 z-50 hidden">
        <div id="global-saved-backdrop" class="absolute inset-0 bg-[#141514]/45"></div>
        <aside class="absolute right-0 top-0 bottom-0 w-full max-w-xl bg-[#FFFFFF] border-l border-[#E2E4E3] flex flex-col rounded-none shadow-2xl">
          <div class="px-7 py-6 border-b border-[#E2E4E3] flex items-center justify-between">
            <h2 id="global-saved-drawer-title" class="font-serif-editorial text-2xl font-semibold text-[#141514] tracking-[0.04em]">${
              isZh ? "我的收藏" : "Saved Places"
            }</h2>
            <button id="global-saved-close" type="button" class="text-xs font-medium tracking-[0.14em] uppercase text-[#5E6260] hover:text-[#141514] cursor-pointer">${
              isZh ? "關閉" : "Close"
            }</button>
          </div>
          <div id="global-saved-drawer-list" class="flex-1 overflow-y-auto px-7 py-3"></div>
        </aside>
      </div>`
    );

    const drawer = document.getElementById("global-saved-drawer");
    const closeDrawer = () => drawer && drawer.classList.add("hidden");
    const closeBtn = document.getElementById("global-saved-close");
    const backdrop = document.getElementById("global-saved-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
  }

  function bindGlobalSavedEvents() {
    document.addEventListener("click", (e) => {
      const favBtn = e.target.closest("button[data-nsnz-fav-id]");
      if (favBtn) {
        e.preventDefault();
        e.stopPropagation();
        const explicitImg = favBtn.getAttribute("data-fav-img") || "";
        const cardImg = favBtn.parentElement?.querySelector("img") || favBtn.closest("article, figure, li, .group, div")?.querySelector("img");
        const resolvedImg = explicitImg || (cardImg ? cardImg.getAttribute("src") || cardImg.currentSrc || "" : "");
        window.NSNZ_SAVED.toggle({
          id: favBtn.getAttribute("data-nsnz-fav-id"),
          titleZh: favBtn.getAttribute("data-fav-zh") || "",
          titleEn: favBtn.getAttribute("data-fav-en") || "",
          categoryZh: favBtn.getAttribute("data-fav-cat-zh") || "",
          categoryEn: favBtn.getAttribute("data-fav-cat-en") || "",
          pageUrl: favBtn.getAttribute("data-fav-url") || "./index.html",
          img: resolvedImg
        });
        return;
      }

      const rmBtn = e.target.closest("button[data-nsnz-remove-saved]");
      if (rmBtn) {
        const id = rmBtn.getAttribute("data-nsnz-remove-saved");
        window.NSNZ_SAVED.toggle({ id });
        return;
      }

      const openBtn = e.target.closest("#global-saved-trigger");
      if (openBtn) {
        ensureSavedDrawer();
        updateSavedBadgeAndDrawer();
        const drawer = document.getElementById("global-saved-drawer");
        const titleEl = document.getElementById("global-saved-drawer-title");
        const closeBtn = document.getElementById("global-saved-close");
        const isZh = getLang() === "zh";
        if (titleEl) titleEl.textContent = isZh ? "我的收藏" : "Saved Places";
        if (closeBtn) closeBtn.textContent = isZh ? "關閉" : "Close";
        if (drawer) drawer.classList.remove("hidden");
      }
    });
  }

  const NAV_ITEMS = [
    { file: "index.html", href: "./index.html", zh: "首頁", en: "Home" },
    { file: "expeditions.html", href: "./expeditions.html", zh: "奇景體驗", en: "Expeditions" },
    { file: "journeys.html", href: "./journeys.html", zh: "路線旅宿", en: "Routes & Stays" },
    { file: "self-drive.html", href: "./self-drive.html", zh: "公路自駕", en: "Self-Drive" },
    { file: "sports.html", href: "./sports.html", zh: "運動賽事", en: "Sports" },
    { file: "locals-corners.html", href: "./locals-corners.html", zh: "在地角落", en: "Locals" },
    { file: "remote-stay.html", href: "./remote-stay.html", zh: "遠端旅居", en: "Remote Stay" },
    { file: "pre-trip.html", href: "./pre-trip.html", zh: "簽證行前", en: "Pre-Trip" },
    { file: "journal.html", href: "./journal.html", zh: "blog", en: "blog", ariaZh: "部落格", ariaEn: "Blog" }
  ];

  function getCurrentFile() {
    const seg = window.location.pathname.split("/").pop();
    return seg && seg.endsWith(".html") ? seg : "index.html";
  }

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || "zh";
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const lang = getLang();
    const isZh = lang === "zh";
    const currentFile = getCurrentFile();

    const desktopLinks = NAV_ITEMS.map((item) => {
      const isActive = item.file === currentFile;
      const aria = item.ariaZh ? ` aria-label="${isZh ? item.ariaZh : item.ariaEn}"` : "";
      return `<a href="${item.href}"${aria} class="whitespace-nowrap transition-colors ${
        isActive
          ? "text-[#141514] font-semibold border-b border-[#141514] pb-0.5"
          : "text-[#5C6661] hover:text-[#141514]"
      }">${isZh ? item.zh : item.en}</a>`;
    }).join("");

    const mobileLinks = NAV_ITEMS.map((item) => {
      const isActive = item.file === currentFile;
      const aria = item.ariaZh ? ` aria-label="${isZh ? item.ariaZh : item.ariaEn}"` : "";
      return `<a href="${item.href}"${aria} class="block px-3 py-2 text-sm ${
        isActive ? "bg-[#F8F9F8] text-[#141514] font-semibold" : "text-[#5C6661] hover:bg-[#F8F9F8]"
      }">${isZh ? item.zh : item.en}</a>`;
    }).join("");

    mount.innerHTML = `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7E6]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">

        <!-- Left: Logo Container + Brand Name (Matched to Next Stop Brand Series) -->
        <a href="./index.html" class="flex items-center gap-3 shrink-0 group" aria-label="NEXT STOP: NEW ZEALAND Home">
          <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
            <img src="./assets/nz-logo.png" alt="Next Stop: New Zealand glacial peak icon" class="w-full h-full object-contain scale-125" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />
            <svg class="hidden w-5 h-5 text-[#A3B8AE]" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M4 23L12.5 10.5L18.5 18.5L22 14L28 23H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="22.5" cy="8.5" r="1.8" fill="currentColor"/>
            </svg>
          </div>
          <div class="font-sans text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.22em] text-[#141514] leading-[1.35] whitespace-nowrap group-hover:text-[#5E6260] transition-colors">
            <span class="block">NEXT STOP:</span>
            <span class="block">NEW ZEALAND</span>
          </div>
        </a>

        <!-- Center: 8 Unified Nav Items (Single-Line, Whitespace-Nowrap) -->
        <nav class="hidden xl:flex items-center gap-5 text-[12.5px] font-medium tracking-[0.05em]" aria-label="Global Navigation">
          ${desktopLinks}
        </nav>

        <!-- Right: Traffic/Weather Alert Icon + Lang Switcher + Deep Green CTA -->
        <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <!-- Compact Traffic & Weather Alert Icon Button -->
          <button id="global-alert-trigger" type="button" class="relative p-2 rounded-full bg-[#F8F9F8] hover:bg-[#EBF0EE] border border-[#E5E7E6] text-[#141514] transition-colors cursor-pointer" title="${isZh ? "即時公路與山區天氣面板" : "Live Road & Weather Alerts"}" aria-label="${isZh ? "即時公路與山區天氣面板" : "Live Road & Weather Alerts"}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <span class="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white"></span>
          </button>

          <!-- Language Switcher -->
          <div class="flex items-center gap-1 text-xs tracking-wide" role="group" aria-label="Language Switcher">
            <button type="button" data-lang-btn="zh" class="px-1 py-0.5 cursor-pointer transition-colors ${isZh ? "text-[#141514] font-semibold" : "text-slate-400 hover:text-[#141514]"}" aria-pressed="${isZh}">繁中</button>
            <span class="text-[#D1D5D3] select-none">|</span>
            <button type="button" data-lang-btn="en" class="px-1 py-0.5 cursor-pointer transition-colors ${!isZh ? "text-[#141514] font-semibold" : "text-slate-400 hover:text-[#141514]"}" aria-pressed="${!isZh}">EN</button>
          </div>

          <!-- Minimalist Saved Favorites Drawer Trigger -->
          <button id="global-saved-trigger" type="button" class="relative p-2 bg-[#F5F6F5] hover:bg-[#E2E4E3] border border-[#E2E4E3] rounded-none text-[#141514] transition-colors inline-flex items-center justify-center cursor-pointer" title="${isZh ? "我的收藏" : "Saved Places"}" aria-label="${isZh ? "我的收藏" : "Saved Places"}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <span id="global-saved-count" class="hidden absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 bg-[#141514] text-white text-[9px] font-semibold flex items-center justify-center rounded-none">0</span>
          </button>

          <!-- Minimalist Traveler Notes Icon Link -->
          <a href="./traveler-notes.html" class="p-2 bg-[#F5F6F5] hover:bg-[#E2E4E3] border border-[#E2E4E3] text-[#141514] transition-colors inline-flex items-center justify-center" title="${isZh ? "旅人留言紀錄" : "Traveler Notes"}" aria-label="${isZh ? "旅人留言紀錄" : "Traveler Notes"}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
          </a>

          <!-- Minimalist Hotel Icon Link -> Aotearoa 50 Selected Stays -->
          <a href="./hotels-50.html" class="p-2 bg-[#141514] hover:bg-[#2B2D2B] text-white transition-colors inline-flex items-center justify-center" title="${isZh ? "紐西蘭住宿" : "New Zealand Stays"}" aria-label="${isZh ? "紐西蘭住宿" : "New Zealand Stays"}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
            </svg>
          </a>

          <!-- Mobile / Tablet Menu Button -->
          <button id="global-mobile-btn" type="button" class="xl:hidden p-2 text-[#111815] hover:bg-[#F8F9F8] cursor-pointer" aria-expanded="false" aria-label="Toggle Menu">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>

      <!-- Mobile / Tablet Dropdown Menu -->
      <nav id="global-mobile-nav" class="hidden xl:hidden border-t border-[#E5E7E6] bg-white px-4 py-4 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        ${mobileLinks}
      </nav>
    </header>`;

    bindHeaderEvents();
  }

  function renderAlertPanelContent() {
    const hwWrap = document.getElementById("global-alert-highways");
    const wxWrap = document.getElementById("global-alert-weather");
    const updatedEl = document.getElementById("global-alert-updated");
    const titleEl = document.getElementById("global-alert-title");
    const closeEl = document.getElementById("global-alert-close");
    const refreshEl = document.getElementById("global-alert-refresh");
    const hwHeadingEl = document.getElementById("global-alert-hw-heading");
    const wxHeadingEl = document.getElementById("global-alert-wx-heading");
    const errorEl = document.getElementById("global-alert-error");

    const isZh = getLang() === "zh";
    if (titleEl) titleEl.textContent = isZh ? "即時公路與山區天氣面板" : "Live Highway & Mountain Weather";
    if (closeEl) closeEl.textContent = isZh ? "關閉面板" : "Close";
    if (hwHeadingEl) hwHeadingEl.textContent = isZh ? "Waka Kotahi NZTA 重點高山隘口與即時路況" : "Waka Kotahi NZTA Key Alpine Passes";
    if (wxHeadingEl) wxHeadingEl.textContent = isZh ? "重點城鎮與山區即時天氣（Open-Meteo）" : "Live Town & Mountain Weather (Open-Meteo)";

    const st = window.ALERTS_STATE;
    if (!st) return;

    if (refreshEl) {
      refreshEl.textContent = st.loading ? (isZh ? "更新中..." : "Updating...") : isZh ? "立即更新" : "Refresh Now";
      refreshEl.disabled = st.loading;
    }

    if (updatedEl) {
      updatedEl.textContent = st.lastUpdatedText
        ? `${isZh ? "最後更新：" : "Last updated: "}${st.lastUpdatedText}`
        : isZh
          ? "正在同步紐西蘭即時氣象..."
          : "Syncing live New Zealand weather...";
    }

    if (errorEl) {
      if (st.error) {
        errorEl.classList.remove("hidden");
        errorEl.innerHTML = isZh
          ? `暫時無法取得即時資料，請參考 <a href="https://www.journeys.nzta.govt.nz/highway-conditions" target="_blank" rel="noopener noreferrer" class="underline font-semibold">NZTA 官方即時路況</a> 與 <a href="https://www.metservice.com/" target="_blank" rel="noopener noreferrer" class="underline font-semibold">MetService 官方氣象</a>。`
          : `Unable to fetch live data right now. Please check <a href="https://www.journeys.nzta.govt.nz/highway-conditions" target="_blank" rel="noopener noreferrer" class="underline font-semibold">NZTA Live Road Conditions</a> and <a href="https://www.metservice.com/" target="_blank" rel="noopener noreferrer" class="underline font-semibold">MetService</a>.`;
      } else {
        errorEl.classList.add("hidden");
      }
    }

    if (hwWrap) {
      hwWrap.innerHTML = st.highways
        .map((h) => {
          const badgeClass = h.status === "advisory" ? "bg-[#3A2E1B] text-[#F4E6C8]" : "bg-[#141514] text-white";
          return `
          <article class="border-t border-[#E2E4E3] pt-4 pb-5">
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div class="sm:col-span-4 h-[105px] bg-[#F5F6F5] relative overflow-hidden">
                <img src="${h.camImg}" alt="${isZh ? h.nameZh : h.nameEn}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" />
                <span class="absolute bottom-0 left-0 px-2 py-0.5 bg-[#141514]/90 text-white text-[10px] tracking-wider">${h.code}</span>
              </div>
              <div class="sm:col-span-8 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="font-semibold text-sm text-[#141514]">${isZh ? h.nameZh : h.nameEn}</h4>
                  <span class="px-2 py-0.5 text-[10px] font-semibold tracking-wider shrink-0 ${badgeClass}">${isZh ? h.statusZh : h.statusEn}</span>
                </div>
                <p class="text-xs text-[#5E6260] leading-relaxed">${isZh ? h.eventZh : h.eventEn}</p>
                <p class="text-xs text-[#141514]/85 leading-relaxed">${isZh ? h.impactZh : h.impactEn}</p>
                <div class="pt-1">
                  <a href="${h.nztaUrl}" target="_blank" rel="noopener noreferrer" class="editorial-link text-[11px] font-medium text-[#141514]">
                    ${isZh ? "NZTA 即時路況與攝影機" : "NZTA Live Status & Cameras"}
                  </a>
                </div>
              </div>
            </div>
          </article>`;
        })
        .join("");
    }

    if (wxWrap) {
      wxWrap.innerHTML = st.weather
        .map(
          (w) => `
          <div class="pt-3.5 pb-4 border-t border-[#E2E4E3]">
            <div class="flex items-baseline justify-between mb-1">
              <span class="text-xs font-semibold text-[#141514]">${isZh ? w.cityZh : w.cityEn}</span>
              <span class="font-serif-editorial text-xl font-semibold text-[#141514]">${w.temp}</span>
            </div>
            <p class="text-[11px] text-[#5E6260] leading-relaxed">${isZh ? w.condZh : w.condEn} ・ ${isZh ? "陣風" : "Gust"} ${w.wind} ・ ${isZh ? "雲量" : "Cloud"} ${w.cloud} ・ ${isZh ? "降雨" : "Rain"} ${w.precip}</p>
          </div>`
        )
        .join("");
    }
  }

  function ensureAlertDrawer() {
    if (document.getElementById("global-alert-drawer")) return;
    const div = document.createElement("div");
    div.id = "global-alert-drawer";
    div.className = "hidden fixed inset-0 z-50 flex justify-end";
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.innerHTML = `
      <div id="global-alert-backdrop" class="absolute inset-0 bg-[#131A18]/65 backdrop-blur-sm"></div>
      <aside class="relative z-10 w-full max-w-xl bg-[#FFFFFF] h-full overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-7">
        <div class="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E4E3]">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514]">LIVE ALERTS / NZTA &amp; METSERVICE</p>
            <h2 id="global-alert-title" class="font-serif-editorial text-2xl font-semibold text-[#141514] mt-1">即時公路與山區天氣面板</h2>
            <p id="global-alert-updated" class="text-[11px] text-[#5E6260] mt-1"></p>
          </div>
          <div class="flex items-center gap-4 shrink-0">
            <button id="global-alert-refresh" type="button" class="editorial-link text-xs font-semibold text-[#141514] cursor-pointer">立即更新</button>
            <button id="global-alert-close" type="button" class="editorial-link text-xs font-semibold text-[#5E6260] cursor-pointer">關閉面板</button>
          </div>
        </div>
        <div id="global-alert-error" class="hidden p-3.5 bg-[#F5F6F5] border-l-2 border-[#141514] text-xs text-[#141514] leading-relaxed"></div>
        <div>
          <h3 id="global-alert-hw-heading" class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-3">Waka Kotahi NZTA 重點高山隘口與即時路況</h3>
          <div id="global-alert-highways"></div>
        </div>
        <div>
          <h3 id="global-alert-wx-heading" class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141514] mb-3">重點城鎮與山區即時天氣</h3>
          <div id="global-alert-weather" class="grid grid-cols-1 sm:grid-cols-2 gap-x-8"></div>
        </div>
      </aside>`;
    document.body.appendChild(div);

    const close = () => {
      div.classList.add("hidden");
      document.body.style.overflow = "";
    };
    document.getElementById("global-alert-backdrop").addEventListener("click", close);
    document.getElementById("global-alert-close").addEventListener("click", close);
    document.getElementById("global-alert-refresh").addEventListener("click", () => {
      if (typeof window.refreshLiveAlerts === "function") window.refreshLiveAlerts();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !div.classList.contains("hidden")) close();
    });
    document.addEventListener("nsnz:alertsupdate", renderAlertPanelContent);
  }

  function bindHeaderEvents() {
    const mobileBtn = document.getElementById("global-mobile-btn");
    const mobileNav = document.getElementById("global-mobile-nav");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", () => {
        const isHidden = mobileNav.classList.toggle("hidden");
        mobileBtn.setAttribute("aria-expanded", String(!isHidden));
      });
    }

    const alertTrigger = document.getElementById("global-alert-trigger");
    if (alertTrigger) {
      alertTrigger.addEventListener("click", () => {
        ensureAlertDrawer();
        renderAlertPanelContent();
        const drawer = document.getElementById("global-alert-drawer");
        if (drawer) {
          drawer.classList.remove("hidden");
          document.body.style.overflow = "hidden";
        }
      });
    }

    document.querySelectorAll("#site-header [data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-lang-btn") || "zh";
        localStorage.setItem(STORAGE_KEY, target);
        renderHeader();
        renderFooter();
        renderAlertPanelContent();
        document.dispatchEvent(new CustomEvent("nsnz:langchange", { detail: { lang: target } }));
      });
    });
  }

  const BRAND_PARTNERS = [
    { name: "Trip.com", trackingUrl: "https://trip.tpk.lu/5lJiJcRC", fallbackUrl: "https://trip.tpk.lu/5lJiJcRC" },
    { name: "Booking.com", trackingUrl: "https://booking.tpk.lu/lxERA9sG", fallbackUrl: "https://booking.tpk.lu/lxERA9sG" },
    { name: "Expedia", trackingUrl: "https://expedia.tpk.lu/wUUxd1BI", fallbackUrl: "https://expedia.tpk.lu/wUUxd1BI" },
    { name: "GetYourGuide", trackingUrl: "https://getyourguide.tpk.lu/6HupJNot", fallbackUrl: "https://getyourguide.tpk.lu/6HupJNot" },
    { name: "Agoda", trackingUrl: "https://agoda.tpk.lu/q5oL9cYJ", fallbackUrl: "https://agoda.tpk.lu/q5oL9cYJ" },
    { name: "KKday", trackingUrl: "", fallbackUrl: "https://getyourguide.tpk.lu/6HupJNot" },
    { name: "Klook", trackingUrl: "https://klook.tpk.lu/3Ih3N5Fl", fallbackUrl: "https://klook.tpk.lu/3Ih3N5Fl" },
    { name: "Viator", trackingUrl: "", fallbackUrl: "https://www.viator.com/New-Zealand/d35-ttd" },
    { name: "Airalo", trackingUrl: "https://airalo.tpk.lu/6vcPZlFF", fallbackUrl: "https://airalo.tpk.lu/6vcPZlFF" },
    { name: "Saily", trackingUrl: "https://saily.tpk.lu/u9oYyzqx", fallbackUrl: "https://saily.tpk.lu/u9oYyzqx" },
    { name: "Yesim", trackingUrl: "https://yesim.tpk.lu/avP6PK4b", fallbackUrl: "https://yesim.tpk.lu/avP6PK4b" }
  ];
  window.NSNZ_BRAND_PARTNERS = BRAND_PARTNERS;

  window.NSNZ_SOCIAL_CONFIG = {
    instagramUrl: ""
  };

  function renderFooter() {
    const lang = getLang();
    const isEn = lang === "en";
    const copy = isEn
      ? {
          about:
            "Discovering Aotearoa begins with how deeply you feel the wind and light—an editorial travel brand of routes, roads, stays, and notes for your next stop.",
          col1Title: "EXPLORE & ROUTES",
          col2Title: "FEATURES & PRACTICAL",
          col3Title: "EDITORIAL & CONNECT",
          copyright: "© 2026 NEXT STOP: NEW ZEALAND. All rights reserved."
        }
      : {
          about:
            "發現 Aotearoa 的美麗，在於用心感受每一陣風與山光；以旅誌的溫度記錄路線、自駕、旅宿與行前，陪你走向下一站。",
          col1Title: "探索與路線",
          col2Title: "專題與實用資訊",
          col3Title: "聯繫我們",
          copyright: "© 2026 下一站，紐西蘭（NEXT STOP: NEW ZEALAND）. All rights reserved."
        };

    const col1Items = NAV_ITEMS.slice(0, 4);
    const col2Items = NAV_ITEMS.slice(4);

    const renderList = (items) =>
      items
        .map((item) => {
          const label = isEn ? item.en : item.zh;
          return `<li><a href="./${item.href}" class="hover:text-white transition-colors">${label}</a></li>`;
        })
        .join("");

    const partnerLinksHtml = (window.NSNZ_BRAND_PARTNERS || BRAND_PARTNERS)
      .map((p) => {
        const href = p.trackingUrl && p.trackingUrl.trim() ? p.trackingUrl.trim() : p.fallbackUrl;
        return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="text-[#F5F6F5]/75 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap">${p.name}</a>`;
      })
      .join("");

    const footerHtml = `
      <footer id="site-footer" class="bg-[#111211] text-[#F5F6F5]/80 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div class="lg:col-span-4 space-y-4">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center">
                  <img src="./assets/nz-logo.png" alt="Next Stop: New Zealand glacial peak icon" class="w-full h-full object-contain scale-125" />
                </div>
                <div class="font-sans text-base sm:text-[17px] font-semibold uppercase tracking-[0.22em] text-[#FFFFFF] leading-[1.35] whitespace-nowrap">
                  <span class="block">NEXT STOP:</span>
                  <span class="block">NEW ZEALAND</span>
                </div>
              </div>
              <p class="text-sm font-medium text-[#FFFFFF]/95 leading-relaxed">
                Definitive Aotearoa Field &amp; Self-Drive Authority.
              </p>
              <p class="text-xs text-[#A1A6A3] tracking-[0.06em] leading-relaxed">
                ${isEn ? "Step into the Southern Hemisphere's glaciers, fiords, and dark skies." : "走到南半球純淨之境，踏入冰川、峽灣與星空"}
              </p>
              <p class="text-xs tracking-[0.14em] text-[#8CC8E8] pt-1">
                Auckland &bull; Queenstown &bull; Wānaka &bull; Tekapo
              </p>
            </div>

            <div class="lg:col-span-3 space-y-3">
              <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A6A3]">${copy.col1Title}</h3>
              <ul class="space-y-2.5 text-xs">
                ${renderList(col1Items)}
              </ul>
            </div>

            <div class="lg:col-span-3 space-y-3">
              <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A6A3]">${copy.col2Title}</h3>
              <ul class="space-y-2.5 text-xs">
                ${renderList(col2Items)}
              </ul>
            </div>

            <div class="lg:col-span-2 space-y-3">
              <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A6A3]">${copy.col3Title}</h3>
              <ul class="space-y-2.5 text-xs text-[#F5F6F5]/70">
                <li class="whitespace-nowrap"><a href="mailto:himydream.studio0220@gmail.com" class="hover:text-white transition-colors">himydream.studio0220@gmail.com</a></li>
                <li class="whitespace-nowrap"><a href="./collaborations.html" class="hover:text-white transition-colors whitespace-nowrap inline-flex items-center shrink-0">${lang === "zh" ? "邀約合作" : "Collaborations"}</a></li>
                <li class="whitespace-nowrap">${
                  window.NSNZ_SOCIAL_CONFIG && window.NSNZ_SOCIAL_CONFIG.instagramUrl
                    ? `<a href="${window.NSNZ_SOCIAL_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Instagram</a>`
                    : `<span>Instagram</span>`
                }</li>
              </ul>
            </div>
          </div>

          <div class="py-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A6A3] shrink-0">${
              isEn ? "Brand Partnerships" : "品牌合作"
            }</h3>
            <nav aria-label="${isEn ? "Brand Partnerships" : "品牌合作"}" class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              ${partnerLinksHtml}
            </nav>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-[#F5F6F5]/60">
            <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
              <p class="shrink-0">${copy.copyright}</p>
              <a href="./legal.html" class="text-[#F5F6F5]/75 hover:text-white underline underline-offset-4 transition-colors">${
                isEn ? "Privacy & Terms" : "隱私權與使用條款"
              }</a>
            </div>
          </div>
        </div>
      </footer>`;

    const existing = document.getElementById("site-footer") || document.querySelector("body > footer");
    if (existing) {
      existing.outerHTML = footerHtml;
    } else {
      document.body.insertAdjacentHTML("beforeend", footerHtml);
    }
  }

  const PAGE_SEO_MAP = {
    "index.html": {
      type: "WebSite",
      zhTitle: "下一站，紐西蘭 | NEXT STOP: NEW ZEALAND",
      enTitle: "NEXT STOP: NEW ZEALAND",
      zhDesc: "發現 Aotearoa 的美麗，在於用心感受每一陣風與山光；以旅誌的溫度記錄路線、自駕、旅宿與行前，陪你走向下一站。",
      enDesc: "Discovering Aotearoa begins with how deeply you feel the wind and light—an editorial travel brand of routes, roads, stays, and notes for your next stop."
    },
    "expeditions.html": {
      type: "ItemList",
      zhTitle: "紐西蘭景點與戶外體驗 EXPEDITIONS｜下一站，紐西蘭",
      enTitle: "Expeditions & Field Experiences in New Zealand | NEXT STOP: NEW ZEALAND",
      zhDesc: "精選 45 項紐西蘭南北島代表性冰川、峽灣、暗空觀星、高山步道與毛利文化體驗，附四項現場天氣與體力備忘。",
      enDesc: "45 curated North and South Island New Zealand experiences spanning glaciers, fiords, dark-sky stargazing, alpine tracks, and Māori culture."
    },
    "journeys.html": {
      type: "TouristTrip",
      zhTitle: "四季月曆、行程路線與精選旅宿｜下一站，紐西蘭",
      enTitle: "Seasons, Multi-Day Routes & Selected Stays | NEXT STOP: NEW ZEALAND",
      zhDesc: "完整紐西蘭四季與 1 至 12 月氣候實況、情侶／親子／獨旅／經典環線逐日行程，以及紐西蘭特有山湖旅宿選集。",
      enDesc: "Month-by-month New Zealand climate notes, four day-by-day signature itineraries (couples, family, solo, grand loop), and signature alpine sanctuaries."
    },
    "self-drive.html": {
      type: "Article",
      zhTitle: "紐西蘭公路自駕手冊 SELF-DRIVE｜下一站，紐西蘭",
      enTitle: "New Zealand Self-Drive & Licence Manual | NEXT STOP: NEW ZEALAND",
      zhDesc: "紐西蘭靠左行駛守則、警察臨檢與測速照相、停車與自助加油實務，以及歐美、亞洲與東南亞各國駕照與國際駕照（IDP）核對專區。",
      enDesc: "Practical New Zealand self-drive manual covering left-side rules, speed cameras, parking, pay-at-pump fuel, and regional licence & IDP requirements."
    },
    "sports.html": {
      type: "Article",
      zhTitle: "紐西蘭高爾夫、自行車與運動賽事行旅｜下一站，紐西蘭",
      enTitle: "Golf, Cycling & Endurance Sports Travel in NZ | NEXT STOP: NEW ZEALAND",
      zhDesc: "紐西蘭百大海岸高爾夫球場、國家單車道、國際耐力賽事、運動旅人精選住宿，以及球具單車航空托運與機場大件包車筆記。",
      enDesc: "New Zealand championship golf courses, Great Rides cycle trails, endurance races, athlete-friendly stays, and oversized gear transfer notes."
    },
    "locals-corners.html": {
      type: "Article",
      zhTitle: "當地人日常會去的角落 LOCALS' CORNERS｜下一站，紐西蘭",
      enTitle: "Locals' Corners & Quiet Rhythms in NZ | NEXT STOP: NEW ZEALAND",
      zhDesc: "遠離熱門觀光動線，走進紐西蘭人週末清晨市集、少人海灣、卡特林斯海岸與無圍籬原生林保護區。",
      enDesc: "Step off tourist circuits into New Zealand weekend village markets, quiet peninsulas, the Catlins coast, and predator-free native bush sanctuaries."
    },
    "remote-stay.html": {
      type: "Article",
      zhTitle: "紐西蘭遠端旅居與慢活日常 REMOTE STAY｜下一站，紐西蘭",
      enTitle: "Remote Stay & Slow Living in New Zealand | NEXT STOP: NEW ZEALAND",
      zhDesc: "紐西蘭落地 eSIM 行動網路、訪客簽證海外遠端工作規範、長住公寓飯店、12 間旅居咖啡店與 8 間社群身心靈空間筆記。",
      enDesc: "New Zealand remote-living notes covering instant eSIM connectivity, visitor remote-work boundaries, long-stay apartments, 12 work-friendly cafés, and wellbeing studios."
    },
    "pre-trip.html": {
      type: "FAQPage",
      zhTitle: "紐西蘭簽證規範與行前準備手冊 PRE-TRIP｜下一站，紐西蘭",
      enTitle: "New Zealand Visas & Pre-Departure Manual | NEXT STOP: NEW ZEALAND",
      zhDesc: "整理 NZeTA、訪客簽證、海外遠端工作與親子陪讀簽證官方入口，以及護照、NZTD 申報與海關生物安全核對清單。",
      enDesc: "Official New Zealand visa pathways (NZeTA, Visitor, Remote Work, Student Guardian), NZTD arrival declaration, and biosecurity packing checklist."
    },
    "hotels-50.html": {
      type: "ItemList",
      zhTitle: "紐西蘭住宿｜下一站，紐西蘭",
      enTitle: "New Zealand Stays | NEXT STOP: NEW ZEALAND",
      zhDesc: "精選紐西蘭北島 20 家與南島 30 家代表性海崖莊園、湖畔木屋、城市設計旅店與親子家庭公寓名錄。",
      enDesc: "Curated directory of 50 standout North and South Island New Zealand hotels, alpine lodges, design stays, and family retreats."
    },
    "journal.html": {
      type: "Blog",
      zhTitle: "紐西蘭深度現場旅誌 BLOG｜下一站，紐西蘭",
      enTitle: "New Zealand Field Journal & Blog | NEXT STOP: NEW ZEALAND",
      zhDesc: "收錄紐西蘭南北島季節實況、自駕取捨、步道觀察與在地慢旅專題文章。",
      enDesc: "Editorial field essays on New Zealand seasons, self-drive pacing, alpine tracks, and slow travel."
    },
    "legal.html": {
      type: "WebPage",
      zhTitle: "隱私權政策、智慧財產權與網站使用條款｜下一站，紐西蘭",
      enTitle: "Privacy Policy, Copyright & Terms of Use | NEXT STOP: NEW ZEALAND",
      zhDesc: "下一站，紐西蘭（NEXT STOP: NEW ZEALAND）隱私權政策、著作權與禁止未經授權爬蟲聲明、圖片權利通報機制與網站使用條款。",
      enDesc: "Privacy Policy, intellectual property and anti-scraping statement, image takedown notice, and Terms of Use for Next Stop: New Zealand."
    },
    "traveler-notes.html": {
      type: "CollectionPage",
      zhTitle: "旅人留言紀錄 TRAVELER NOTES｜下一站，紐西蘭",
      enTitle: "Traveler Notes & Photos | NEXT STOP: NEW ZEALAND",
      zhDesc: "來自世界各地旅人的紐西蘭現場筆記與零圓角實景照片分享，支援依國家國旗篩選與發布旅途紀錄。",
      enDesc: "Real field notes and photography shared by travellers across Aotearoa New Zealand, filterable by country."
    }
  };

  function syncSeoAndGeo() {
    const lang = getLang();
    const isZh = lang === "zh";
    const file = getCurrentFile();
    if (document.getElementById("article-reader-root")) return;
    const meta = PAGE_SEO_MAP[file] || PAGE_SEO_MAP["index.html"];

    document.documentElement.lang = isZh ? "zh-Hant" : "en";
    document.title = isZh ? meta.zhTitle : meta.enTitle;

    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement("meta");
      descEl.setAttribute("name", "description");
      document.head.appendChild(descEl);
    }
    descEl.setAttribute("content", isZh ? meta.zhDesc : meta.enDesc);

    const brandDesc = isZh
      ? PAGE_SEO_MAP["index.html"].zhDesc
      : PAGE_SEO_MAP["index.html"].enDesc;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": meta.type,
          name: isZh ? meta.zhTitle : meta.enTitle,
          description: isZh ? meta.zhDesc : meta.enDesc,
          inLanguage: isZh ? "zh-Hant" : "en",
          url: window.location.href,
          about: {
            "@type": "Country",
            name: "New Zealand",
            alternateName: "Aotearoa"
          }
        },
        {
          "@type": "Organization",
          name: isZh ? "下一站，紐西蘭" : "NEXT STOP: NEW ZEALAND",
          alternateName: isZh ? "NEXT STOP: NEW ZEALAND" : "下一站，紐西蘭",
          description: brandDesc,
          email: "himydream.studio0220@gmail.com"
        }
      ]
    };

    let ldScript = document.getElementById("nsnz-jsonld");
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.id = "nsnz-jsonld";
      ldScript.type = "application/ld+json";
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(jsonLd);
  }

  // Site-wide GetYourGuide Deep-Link Upgrader (partner_id=0P5GPUI) across ALL pages:
  // Expeditions, Journeys, Self-Drive, Sports, Locals' Corners, Home & Blog
  function upgradeGygLinksInDom(root) {
    const scope = root || document;
    scope.querySelectorAll('a[href*="getyourguide.tpk.lu/6HupJNot"]').forEach((a) => {
      const rawText = (a.textContent || "").replace(/GetYourGuide/gi, "").trim();
      let kw = rawText && rawText.length >= 2 && !/^(tours|book|explore|體驗|行程|預訂|查看)$/i.test(rawText) ? rawText : "";
      if (!kw) {
        const card = a.closest("article, section, li, tr, div.border");
        const heading = card && card.querySelector("h2, h3, h4");
        if (heading) kw = (heading.textContent || "").trim();
      }
      a.href = window.buildGygSearchUrl(kw || "New Zealand");
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    function applyDataEnTranslations() {
      const isEn = getLang() === "en";
      document.querySelectorAll("[data-en]").forEach((el) => {
        if (!el.hasAttribute("data-zh-orig")) {
          el.setAttribute("data-zh-orig", el.textContent);
        }
        el.textContent = isEn ? el.getAttribute("data-en") : el.getAttribute("data-zh-orig");
      });
      document.querySelectorAll("[data-en-html]").forEach((el) => {
        if (!el.hasAttribute("data-zh-orig-html")) {
          el.setAttribute("data-zh-orig-html", el.innerHTML);
        }
        el.innerHTML = isEn ? el.getAttribute("data-en-html") : el.getAttribute("data-zh-orig-html");
      });
    }

    renderFooter();
    syncSeoAndGeo();
    applyDataEnTranslations();
    bindGlobalSavedEvents();
    updateSavedBadgeAndDrawer();
    upgradeGygLinksInDom(document);
    let gygTimer = null;
    const obs = new MutationObserver(() => {
      if (gygTimer) clearTimeout(gygTimer);
      gygTimer = setTimeout(() => upgradeGygLinksInDom(document), 120);
    });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("nsnz:langchange", () => {
      renderFooter();
      syncSeoAndGeo();
      applyDataEnTranslations();
      syncAllFavButtons();
      updateSavedBadgeAndDrawer();
      setTimeout(() => upgradeGygLinksInDom(document), 80);
    });
  });
})();
