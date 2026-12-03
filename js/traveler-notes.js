/**
 * NEXT STOP: NEW ZEALAND — Traveler Notes Controller
 * 支援國家國旗篩選、本機照片上傳預覽（2MB 檢查）或圖片網址輸入、localStorage 持久化與 JSON-LD 輸出。
 */

(function () {
  const STORAGE_KEY = "nsnz_lang";
  const NOTES_KEY = "nsnz_traveler_notes_v1";
  const MAX_IMG_BYTES = 2 * 1024 * 1024;
  let currentLang = localStorage.getItem(STORAGE_KEY) || "zh";
  let activeCountry = "all";
  let uploadedDataUrl = "";

  function getCountryObj(code) {
    return (window.NOTES_COUNTRIES || []).find((c) => c.code === code) || { code, flag: "🌍", zh: code, en: code };
  }

  function loadUserNotes() {
    try {
      const raw = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function getAllNotes() {
    return [...loadUserNotes(), ...(window.NOTES_SEED || [])];
  }

  function renderCountrySelect() {
    const sel = document.getElementById("note-country-select");
    if (!sel || !window.NOTES_COUNTRIES) return;
    const isZh = currentLang === "zh";
    const prev = sel.value || "US";
    sel.innerHTML = window.NOTES_COUNTRIES.map((c) => {
      const label = c.code === "OTHER" ? `${c.flag} ${isZh ? c.zh : c.en}` : `${c.flag} ${isZh ? c.zh : c.en} (${c.code})`;
      return `<option value="${c.code}">${label}</option>`;
    }).join("");
    sel.value = prev;
  }

  function renderCountryFilters() {
    const wrap = document.getElementById("notes-country-filters");
    if (!wrap || !window.NOTES_COUNTRIES) return;
    const isZh = currentLang === "zh";

    const items = [
      { code: "all", label: isZh ? "全部國家" : "All Countries" },
      ...window.NOTES_COUNTRIES.map((c) => ({ code: c.code, label: `${c.flag} ${isZh ? c.zh : c.en}` }))
    ];

    wrap.innerHTML = items
      .map((item) => {
        const isActive = item.code === activeCountry;
        return `<button type="button" data-ncountry="${item.code}" class="py-1 text-xs tracking-wide transition-colors cursor-pointer border-b-[1.5px] ${
          isActive ? "text-[#141514] font-semibold border-[#141514]" : "text-[#5E6260] hover:text-[#141514] border-transparent"
        }">${item.label}</button>`;
      })
      .join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCountry = btn.getAttribute("data-ncountry");
        renderCountryFilters();
        renderNotesWall();
      });
    });
  }

  function renderNotesWall() {
    const grid = document.getElementById("notes-wall-grid");
    const countEl = document.getElementById("notes-wall-count");
    if (!grid) return;
    const isZh = currentLang === "zh";

    const all = getAllNotes();
    const filtered = all.filter((n) => activeCountry === "all" || n.country === activeCountry);

    if (countEl) {
      countEl.textContent = isZh ? `共 ${filtered.length} 則旅人現場筆記` : `${filtered.length} traveler notes`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="col-span-full py-12 text-center text-sm text-[#5E6260]">${
        isZh ? "目前尚無此國家的留言筆記，歡迎成為第一位分享的旅人。" : "No notes from this country yet — be the first to share your journey."
      }</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((n) => {
        const c = getCountryObj(n.country);
        const month = n.monthZh ? (isZh ? n.monthZh : n.monthEn || n.monthZh) : n.month || "";
        const place = n.placeZh ? (isZh ? n.placeZh : n.placeEn || n.placeZh) : n.place || "";
        const text = n.textZh ? (isZh ? n.textZh : n.textEn || n.textZh) : n.text || "";

        return `
          <article class="pt-6 border-t border-[#E2E4E3] flex flex-col justify-between gap-4">
            <div>
              ${
                n.photo
                  ? `<div class="w-full h-[210px] overflow-hidden bg-[#F5F6F5] mb-4">
                       <img src="${n.photo}" alt="${place} - ${n.author}" class="w-full h-full object-cover object-center rounded-none" loading="lazy" />
                     </div>`
                  : ""
              }
              <div class="flex items-center justify-between gap-2 text-[11px] text-[#5E6260] mb-1.5">
                <span class="font-medium text-[#141514]">${c.flag} ${isZh ? c.zh : c.en}</span>
                <span>${month}</span>
              </div>
              <h3 class="font-serif-editorial text-xl font-semibold text-[#141514] mb-2">${place}</h3>
              <p class="text-xs sm:text-sm text-[#5E6260] leading-relaxed">${text}</p>
            </div>
            <p class="text-[11px] tracking-[0.12em] text-[#5E6260] pt-2">— ${n.author}</p>
          </article>`;
      })
      .join("");

    // Output CollectionPage / Comment JSON-LD
    let ld = document.getElementById("nsnz-notes-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "nsnz-notes-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: isZh ? "旅人留言紀錄 TRAVELER NOTES" : "Traveler Notes — Next Stop: New Zealand",
      mainEntity: all.slice(0, 10).map((n) => ({
        "@type": "Comment",
        author: { "@type": "Person", name: n.author },
        text: n.textZh || n.text || ""
      }))
    });
  }

  function bindForm() {
    const form = document.getElementById("traveler-note-form");
    const fileInput = document.getElementById("note-photo-file");
    const previewWrap = document.getElementById("note-photo-preview-wrap");
    const previewImg = document.getElementById("note-photo-preview");
    const statusEl = document.getElementById("note-form-status");
    if (!form) return;

    if (fileInput) {
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          uploadedDataUrl = "";
          if (previewWrap) previewWrap.classList.add("hidden");
          return;
        }
        if (file.size > MAX_IMG_BYTES) {
          if (statusEl) {
            statusEl.textContent =
              currentLang === "zh" ? "圖片檔案請小於 2MB。" : "Please choose an image smaller than 2MB.";
          }
          fileInput.value = "";
          uploadedDataUrl = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          uploadedDataUrl = String(reader.result || "");
          if (previewImg && previewWrap) {
            previewImg.src = uploadedDataUrl;
            previewWrap.classList.remove("hidden");
          }
          if (statusEl) statusEl.textContent = "";
        };
        reader.readAsDataURL(file);
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = (document.getElementById("note-author")?.value || "").trim();
      const month = (document.getElementById("note-month")?.value || "").trim();
      const place = (document.getElementById("note-place")?.value || "").trim();
      const country = document.getElementById("note-country-select")?.value || "US";
      const text = (document.getElementById("note-body")?.value || "").trim();
      const urlInput = (document.getElementById("note-photo-url")?.value || "").trim();

      if (!author || !place || !text) {
        if (statusEl) {
          statusEl.textContent =
            currentLang === "zh" ? "請填寫暱稱、地點與旅途筆記內容。" : "Please fill in your name, location, and note.";
        }
        return;
      }

      const newNote = {
        id: "user-" + Date.now(),
        country,
        author,
        month: month || (currentLang === "zh" ? "近期造訪" : "Recent visit"),
        place,
        text,
        photo: uploadedDataUrl || (urlInput.startsWith("http") ? urlInput : "")
      };

      const existing = loadUserNotes();
      existing.unshift(newNote);
      try {
        localStorage.setItem(NOTES_KEY, JSON.stringify(existing));
      } catch {
        // storage quota fallback
      }

      form.reset();
      uploadedDataUrl = "";
      if (previewWrap) previewWrap.classList.add("hidden");
      activeCountry = "all";
      renderCountryFilters();
      renderNotesWall();

      if (statusEl) {
        statusEl.textContent =
          currentLang === "zh" ? "已發布您的旅途筆記並保存於本機瀏覽器。" : "Your travel note has been published locally.";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCountrySelect();
    renderCountryFilters();
    renderNotesWall();
    bindForm();

    document.addEventListener("nsnz:langchange", (e) => {
      currentLang = (e.detail && e.detail.lang) || localStorage.getItem(STORAGE_KEY) || "zh";
      renderCountrySelect();
      renderCountryFilters();
      renderNotesWall();
    });
  });
})();
