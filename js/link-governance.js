/**
 * NEXT STOP: NEW ZEALAND — Affiliate & Link Governance (Single Source of Truth)
 * Frozen project-isolated link configuration, GetYourGuide 0P5GPUI builder,
 * date-stripping utility for hotel links, and cross-project isolation guard.
 */
(function () {
  "use strict";

  const GYG_PARTNER_ID = "0P5GPUI";

  const LOCKED_ESIM = Object.freeze({
    klook: "https://klook.tpk.lu/3Ih3N5Fl",
    trip: "https://trip.tpk.lu/CiMpUGPJ",
    airalo: "https://airalo.tpk.lu/6vcPZlFF",
    saily: "https://saily.tpk.lu/u9oYyzqx",
    yesim: "https://yesim.tpk.lu/avP6PK4b"
  });

  const PARTNERS = Object.freeze({
    trip: "https://trip.tpk.lu/5lJiJcRC",
    tripAlt: "https://trip.tpk.lu/RTRN16G6",
    tripLounge: "https://trip.tpk.lu/V5hcHgPF",
    tripTasmanBoat: "https://trip.tpk.lu/7JR6Agwo",
    tripHotelFallback: "https://trip.tpk.lu/bOWMb12T",
    booking: "https://booking.tpk.lu/lxERA9sG",
    expedia: "https://expedia.tpk.lu/wUUxd1BI",
    agoda: "https://agoda.tpk.lu/q5oL9cYJ",
    kkday: "https://kkday.tpk.lu/9UxILCXH"
  });

  const BLOCKED_TOKENS = Object.freeze([
    "PPPaQvcZ",
    "3CCy5L7C",
    "uxKeJN2v",
    "skyscanner"
  ]);

  function isSafeProjectUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!/^https:\/\//i.test(trimmed)) return false;
    const low = trimmed.toLowerCase();
    return !BLOCKED_TOKENS.some((tok) => low.includes(tok.toLowerCase()));
  }

  function stripHotelDateParams(url) {
    if (!url || typeof url !== "string") return "";
    try {
      const u = new URL(url);
      ["checkin", "checkout", "checkIn", "checkOut"].forEach((k) => u.searchParams.delete(k));
      return u.toString();
    } catch (_) {
      return url.replace(/([?&])(checkin|checkout|checkIn|checkOut)=[^&]*/gi, "$1").replace(/[?&]+$/, "");
    }
  }

  function buildGygSearchUrl(keyword, specificUrl) {
    if (specificUrl && isSafeProjectUrl(specificUrl)) {
      return specificUrl.trim();
    }
    const clean = String(keyword || "New Zealand").replace(/<[^>]+>/g, "").trim();
    const q = !clean || /new zealand/i.test(clean) ? (clean || "New Zealand") : `${clean} New Zealand`;
    return `https://www.getyourguide.com/s/?q=${encodeURIComponent(q)}&partner_id=${GYG_PARTNER_ID}&utm_medium=online_publisher`;
  }

  function buildTripExperienceUrl(keyword, sub1) {
    const clean = String(keyword || "New Zealand").replace(/<[^>]+>/g, "").trim();
    const q = !clean || /new zealand/i.test(clean) ? (clean || "New Zealand") : `${clean} New Zealand`;
    const sub = encodeURIComponent(sub1 || "nsnz_exp");
    return `https://www.trip.com/things-to-do/list?keyword=${encodeURIComponent(q)}&allianceid=1094387&SID=2209817&trip_sub1=${sub}`;
  }

  window.NSNZ_LINK_GOVERNANCE = Object.freeze({
    project: "new-zealand",
    gygPartnerId: GYG_PARTNER_ID,
    tripAffiliate: Object.freeze({ allianceid: "1094387", sid: "2209817" }),
    bookingAid: "818288",
    lockedEsim: LOCKED_ESIM,
    partners: PARTNERS,
    blockedTokens: BLOCKED_TOKENS,
    isSafeProjectUrl,
    stripHotelDateParams,
    buildGygSearchUrl,
    buildTripExperienceUrl
  });

  if (typeof window.buildGygSearchUrl !== "function") {
    window.buildGygSearchUrl = buildGygSearchUrl;
  }
})();
