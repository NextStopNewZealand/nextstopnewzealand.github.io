(function () {
  "use strict";

  const key = "nsnz_tracking_consent_v1";
  const layer = window.dataLayer = window.dataLayer || [];
  const gtag = function () { layer.push(arguments); };
  const consent = (allowed) => ({
    analytics_storage: allowed ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("consent", "default", consent(false));

  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  let started = false;

  function loadScript(src, attrs = {}) {
    const script = document.createElement("script");
    script.async = true;
    for (const [name, value] of Object.entries(attrs)) script.setAttribute(name, value);
    script.src = src;
    document.head.appendChild(script);
  }

  function startTracking() {
    if (started || choice !== "allow") return;
    started = true;
    gtag("consent", "update", consent(true));
    layer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    loadScript("https://www.googletagmanager.com/gtm.js?id=GTM-563BPKR9");
    if (document.querySelector('meta[name="nsnz-affiliate-scripts"]')) {
      loadScript("https://widget.getyourguide.com/dist/pa.umd.production.min.js", { "data-gyg-partner-id": "0P5GPUI" });
      loadScript("https://tpembars.com/NjE1NDA2.js?t=615406", { "data-cmp-ab": "2" });
    }
  }

  function clearAnalyticsCookies() {
    const domains = ["", `Domain=${location.hostname};`];
    for (const item of document.cookie.split(";")) {
      const name = item.split("=")[0].trim();
      if (/^_ga(?:_|$)/.test(name)) {
        for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/; ${domain}`;
      }
    }
  }

  function affiliatePartner(url) {
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:") return "";
    if (/^[a-z0-9-]+\.tpk\.lu$/.test(host)) return host.split(".")[0];
    if (/^(?:www\.)?getyourguide\.com$/.test(host) && url.searchParams.get("partner_id") === "0P5GPUI") return "getyourguide";
    if (/^(?:[a-z0-9-]+\.)?trip\.com$/.test(host) && url.searchParams.get("allianceid") === "1094387") return "trip";
    if (/^(?:www\.)?booking\.com$/.test(host) && url.searchParams.get("aid") === "818288") return "booking";
    return "";
  }

  function trackAffiliate(event) {
    if (!started || choice !== "allow" || (event.type === "auxclick" && event.button !== 1)) return;
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    let url;
    try { url = new URL(link.href); } catch (_) { return; }
    const partner = affiliatePartner(url);
    if (!partner) return;
    // Reuse the Google tag initialized by GTM. Do not configure a second page view.
    gtag("event", "affiliate_click", {
      send_to: "G-JPW8BRRC2R",
      affiliate_partner: partner,
      link_domain: url.hostname,
      page_path: location.pathname
    });
  }

  document.addEventListener("click", trackAffiliate, true);
  document.addEventListener("auxclick", trackAffiliate, true);

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.createElement("div");
    root.id = "tracking-preferences";
    root.innerHTML = `
      <button type="button" class="tracking-open" aria-controls="tracking-options" aria-expanded="false"></button>
      <section id="tracking-options" class="tracking-options" aria-labelledby="tracking-heading" hidden>
        <h2 id="tracking-heading"></h2>
        <p class="tracking-description"></p>
        <a href="./legal.html" class="tracking-policy"></a>
        <div class="tracking-actions">
          <button type="button" data-choice="deny"></button>
          <button type="button" data-choice="allow"></button>
        </div>
      </section>`;
    document.body.appendChild(root);
    const open = root.querySelector(".tracking-open");
    const options = root.querySelector(".tracking-options");
    function translate() {
      const en = document.documentElement.lang === "en";
      open.textContent = en ? "Privacy settings" : "隱私設定";
      root.querySelector("h2").textContent = en ? "Optional tracking" : "選用追蹤";
      root.querySelector("p").textContent = en
        ? "With your permission, Google Analytics measures site usage and affiliate partners measure referrals. You can change your choice here at any time."
        : "經您同意後，Google Analytics 會分析網站使用情形，聯盟夥伴也會衡量推薦成效。您可隨時在此變更選擇。";
      root.querySelector("a").textContent = en ? "Privacy policy" : "隱私權政策";
      root.querySelector('[data-choice="deny"]').textContent = en ? "Reject optional tracking" : "拒絕選用追蹤";
      root.querySelector('[data-choice="allow"]').textContent = en ? "Allow optional tracking" : "允許選用追蹤";
    }
    function show(visible) {
      options.hidden = !visible;
      open.setAttribute("aria-expanded", String(visible));
    }
    open.addEventListener("click", () => show(options.hidden));
    root.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !options.hidden) {
        show(false);
        open.focus();
      }
    });
    root.querySelector(".tracking-actions").addEventListener("click", (event) => {
      const next = event.target.dataset.choice;
      if (next !== "allow" && next !== "deny") return;
      choice = next;
      let saved = true;
      try { localStorage.setItem(key, next); } catch (_) { saved = false; }
      show(false);
      open.focus();
      if (next === "allow") {
        startTracking();
      } else {
        gtag("consent", "update", consent(false));
        clearAnalyticsCookies();
        if (started && saved) location.reload();
      }
    });
    show(choice !== "allow" && choice !== "deny");
    document.addEventListener("nsnz:langchange", () => setTimeout(translate, 0));
    setTimeout(() => {
      translate();
      startTracking();
    }, 0);
  });
})();
