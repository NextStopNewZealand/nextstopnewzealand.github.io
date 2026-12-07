/**
 * NEXT STOP: NEW ZEALAND — Aotearoa 50 Selected Stays Data
 * -------------------------------------------------------------------------
 * 完整收錄 50 家分佈於北島（20 家）與南島（30 家）的代表性旅宿名錄。
 * 每筆資料欄位：
 * - id, island ("North" | "South"), regionZh, regionEn, nameZh, nameEn
 * - mood ("couple" | "family" | "solo" | "design" | "scenic")
 * - noteZh, noteEn, image
 * - agodaUrl, bookingUrl（可於 buildStay 統一替換為第三方追蹤網址與 subid）
 */

(function () {
  const PHOTO_POOL = [
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1499955085172-a104c9463ece?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85"
  ];

  // Raw compact entries: [id, island, regionZh, regionEn, nameZh, nameEn, mood, noteZh, noteEn]
  const RAW_50 = [
    // --- NORTH ISLAND (20) ---
    ["hotel-britomart", "North", "奧克蘭", "Auckland", "布里托瑪特飯店", "The Hotel Britomart", "design", "紐西蘭首座五星綠建築設計旅店，步行可達海港渡輪與精品選物街區。", "New Zealand's first 5-Green-Star timber-and-brick design hotel by the harbour."],
    ["park-hyatt-akl", "North", "奧克蘭", "Auckland", "奧克蘭柏悅飯店", "Park Hyatt Auckland", "couple", "坐擁溫亞德碼頭開闊水景與 25 公尺無邊際恆溫泳池。", "Waterfront suites overlooking Wynyard Quarter with a 25m infinity pool."],
    ["cordis-auckland", "North", "奧克蘭", "Auckland", "奧克蘭康得思飯店", "Cordis Auckland", "family", "寬敞連通家庭房與頂樓恆溫泳池，適合跨世代同行落地首晚。", "Generous family suites and rooftop heated pool for an easy Auckland landing."],
    ["quest-on-queen", "North", "奧克蘭", "Auckland", "皇后街服務式公寓", "Quest on Queen Serviced Apartments", "solo", "附設獨立廚房與洗烘衣機，適合獨旅與遠端旅居首月落腳。", "Self-contained city apartments with kitchens and laundry for solo stays."],
    ["delamore-lodge", "North", "激流島", "Waiheke Island", "德拉莫爾海崖莊園", "Delamore Lodge", "couple", "面朝奧懷蒂海灣的地中海風情崖景莊園，附熱帶無邊際泳池。", "Clifftop sanctuary overlooking Owhanake Bay with infinity pool and spa."],
    ["mudbrick-cottages", "North", "激流島", "Waiheke Island", "泥磚酒莊木屋", "Mudbrick Vineyard Cottages", "scenic", "被葡萄園與海景環繞的石造小屋，黃昏直接步行至酒莊餐桌。", "Vineyard-wrapped cottages steps from Waiheke's iconic sunset dining."],
    ["one-o-one-cabins", "North", "威赫克島", "Waiheke Island", "威赫克島 One O One 小木屋", "One O One Cabins, Waiheke Island", "scenic", "坐落於威赫克島靜謐林間與海岸的獨立設計小木屋，適合放慢步調的離島慢旅。", "Quiet boutique cabins tucked among Waiheke Island bush and coast for an unhurried island stay."],
    ["eagles-nest", "North", "島嶼灣", "Bay of Islands", "鷹巢海灣別墅", "Eagles Nest Russell", "couple", "拉塞爾半島私密山脊別墅，享有 360 度群島海景與私人泳池。", "Private ridgeline villas above Russell with sweeping Bay of Islands views."],
    ["puka-park", "North", "科羅曼德", "Coromandel", "帕瓦努伊森林木屋", "Grand Mercure Puka Park Resort", "family", "隱身帕瓦努伊原生樹林裡的獨棟木屋，步行可達平緩沙灘。", "Forest chalets tucked above Pauanui's calm family beach."],
    ["solitaire-lodge", "North", "羅托魯瓦", "Rotorua", "塔拉威拉湖畔莊園", "Solitaire Lodge Lake Tarawera", "scenic", "三面環湖的火山半島靜謐莊園，清晨可划獨木舟探訪野溪溫泉。", "Volcanic-lake peninsula retreat with morning kayak access to hot springs."],
    ["on-the-point", "North", "羅托魯瓦", "Rotorua", "羅托魯瓦湖岸莊園", "On The Point Lake Rotorua", "couple", "歷史莊園坐擁私人湖畔碼頭與森林步道，氛圍低調典雅。", "Heritage lakeside estate with private jetty and tranquil garden walks."],
    ["sudima-rotorua", "North", "羅托魯瓦", "Rotorua", "蘇迪瑪湖畔溫泉飯店", "Sudima Lake Rotorua", "family", "館內附設地熱恆溫泳池與私人湯池，緊鄰紅木森林單車圈。", "On-site geothermal pools right beside Lake Rotorua and Redwood trails."],
    ["huka-lodge", "North", "陶波", "Taupō", "胡卡瀑布河畔莊園", "Huka Lodge Taupō", "couple", "沿懷卡托河翡翠急流而建的紐西蘭百年頂級莊園典範。", "Iconic riverside sanctuary set along the turquoise Waikato River."],
    ["hilton-taupo", "North", "陶波", "Taupō", "陶波希爾頓溫泉飯店", "Hilton Lake Taupo", "family", "天然地熱戶外泳池與寬敞家庭套房，深受親子與鐵人選手喜愛。", "Thermal outdoor pool and spacious family suites minutes from the lake."],
    ["cape-kidnappers", "North", "霍克灣", "Hawke's Bay", "拐子角海崖莊園", "Rosewood Cape Kidnappers", "scenic", "坐落於太平洋牧場海崖之上，結合百大球場與酒鄉餐桌。", "Dramatic Pacific clifftop lodge uniting coastal golf and estate dining."],
    ["viaduct-harbour", "North", "奧克蘭港灣", "Auckland Viaduct", "奧克蘭維亞達克特港灣旅宿", "Viaduct Basin Entertainment Area", "couple", "坐落於奧克蘭維亞達克特海港核心，步行即達海濱餐酒館與渡輪碼頭。", "Right on Auckland's Viaduct Harbour waterfront, steps from dining and ferry piers."],
    ["the-intrepid", "North", "威靈頓", "Wellington", "無畏設計旅店", "The Intrepid Hotel Wellington", "design", "位於 Te Aro 咖啡街區的紅磚精品旅店，特別適合獨旅與設計愛好者。", "Boutique brick design hotel in Te Aro's specialty coffee quarter."],
    ["qt-wellington", "North", "威靈頓", "Wellington", "威靈頓 QT 藝術飯店", "QT Wellington", "solo", "緊鄰蒂帕帕國家博物館與海濱步道，館內充滿當代藝術收藏。", "Art-filled waterfront hotel steps from Te Papa and harbour walks."],
    ["wharekauhau", "North", "懷拉拉帕", "Wairarapa", "帕利瑟灣牧場莊園", "Wharekauhau Country Estate", "scenic", "面向帕利瑟灣黑沙海浪的愛德華風情牧場別墅，極致靜謐。", "Edwardian country estate above Palliser Bay's wild southern coast."],

    // --- SOUTH ISLAND (30) ---
    ["bay-of-many-coves", "South", "馬爾堡峽灣", "Marlborough Sounds", "多灣峽灣水岸度假村", "Bay of Many Coves", "scenic", "須搭船抵達的靜謐海灣木屋，伴隨海豚與原生林鳥鳴醒來。", "Boat-access waterfront sanctuary surrounded by bush and calm sounds."],
    ["hapuku-lodge", "South", "凱庫拉", "Kaikōura", "哈普庫樹屋莊園", "Hapuku Lodge & Tree Houses", "design", "架高於麥蘆卡樹冠十公尺之上的建築樹屋，同時望見雪山與大海。", "Architectural tree houses set 10m above manuka groves between peaks and sea."],
    ["observatory-chc", "South", "基督城", "Christchurch", "基督城天文台設計飯店", "The Observatory Hotel Christchurch", "design", "座落於哥德式石造藝術中心內，每間客房皆有獨立風格。", "Gothic-revival heritage hotel inside the Arts Centre precinct."],
    ["the-george-chc", "South", "基督城", "Christchurch", "基督城喬治精品飯店", "The George Christchurch", "solo", "正對海格利公園與雅芳河，安靜優雅且步行可達市中心。", "Refined boutique hotel facing Hagley Park and the Avon River."],
    ["holiday-inn-qt-remarkables", "South", "皇后鎮・法蘭克頓", "Queenstown · Remarkables Park", "皇后鎮卓越公園假日飯店", "Holiday Inn Queenstown Remarkables Park", "family", "正對卓越山脈雪景、鄰近機場與大型超市，空間寬敞適合親子自駕落地首晚或收尾。", "Facing The Remarkables near the airport and supermarkets—spacious and easy for family road trips."],
    ["annandale-villas", "South", "班克斯半島", "Banks Peninsula", "安南代爾海灣別墅", "Annandale Coastal Villas", "scenic", "隱身火山海灣牧場的建築大獎別墅，徹底遠離觀光人潮。", "Award-winning architectural coastal villas on a private peninsula farm."],
    ["avalon-hotel", "North", "紐西蘭北島", "North Island", "Avalon 精品旅宿", "Avalon Hotel", "couple", "沉靜雅緻的獨立旅宿空間，適合放慢腳步的自駕過夜停留。", "Calm boutique stay suited to unhurried self-drive overnight stops."],
    ["tasman-holiday-parks-christchurch", "South", "基督城", "Christchurch", "塔斯曼假日公園－基督城", "Tasman Holiday Parks - Christchurch", "family", "園區空間寬敞、附設兒童遊戲區與廚房洗衣設施，停車動線平順，深受台灣親子自駕家庭好評。", "Spacious grounds with playgrounds, kitchens, laundry, and easy parking—a standout favorite for Taiwanese families self-driving the South Island."],
    ["tasman-holiday-parks-ohiwa", "North", "豐盛灣・奧希瓦", "Ohiwa · Bay of Plenty", "塔斯曼假日公園－奧希瓦", "Tasman Holiday Parks - Ohiwa", "family", "緊鄰海灣沙灘與溫暖海岸線，適合親子與露營車旅人悠閒連住。", "Right beside Ohiwa's sheltered beach—relaxed coastal base for families and campervans."],
    ["woodhouse-mountain-lodge", "North", "馬塔卡納・沃克沃斯", "Warkworth · Matakana", "伍德豪斯山林莊園", "Woodhouse Mountain Lodge", "scenic", "隱身奧克蘭以北丘陵牧場與原生林間，遠離都會喧囂的靜謐莊園。", "Secluded hillside estate north of Auckland framed by pasture and native bush."],
    ["tasman-holiday-parks-coromandel", "North", "科羅曼德半島", "Coromandel Peninsula", "塔斯曼假日公園－科羅曼德", "Tasman Holiday Parks - Coromandel", "family", "鄰近半島海灣與小鎮補給，兼具獨立木屋與露營車供電營位。", "Well-equipped cabins and powered sites close to Coromandel bays and village supplies."],
    ["tasman-holiday-parks-miranda", "North", "米蘭達・泰晤士海岸", "Miranda · Firth of Thames", "塔斯曼假日公園－米蘭達", "Tasman Holiday Parks - Miranda", "family", "鄰近天然礦物溫泉池與濕地賞鳥步道，進出科羅曼德半島的舒適中繼。", "Near mineral hot pools and coastal bird reserves—an easy stop en route to Coromandel."],
    ["tasman-holiday-parks-picton", "South", "皮克頓", "Picton · Marlborough", "塔斯曼假日公園－皮克頓", "Tasman Holiday Parks Picton", "family", "距離庫克海峽渡輪碼頭僅數分鐘車程，跨島上下船前後最從容的落腳點。", "Minutes from the Cook Strait ferry terminals—ideal before or after crossing between islands."],
    ["cosy-palm-beach-cottage", "North", "威赫克島", "Waiheke Island", "棕櫚灘海景小屋", "Cosy Palm Beach Cottage with Spectacular Seaview", "couple", "俯瞰威赫克島棕櫚灘開闊海景的溫馨獨立小屋，適合情侶與慢旅度假。", "Intimate island cottage overlooking Palm Beach's sweeping bay views."],
    ["intercontinental-auckland", "North", "奧克蘭港灣", "Auckland Waterfront", "奧克蘭洲際飯店", "InterContinental Auckland by IHG", "design", "坐落於 Commercial Bay 港灣第一排，落地窗直望海港與渡輪碼頭，商務與長途落地首選。", "Waterfront flagship at Commercial Bay overlooking Waitematā Harbour and ferry piers."],
    ["the-carlin-boutique-hotel", "South", "皇后鎮", "Queenstown", "卡林精品飯店", "The Carlin Boutique Hotel", "couple", "俯瞰瓦卡蒂普湖與卓越山脈的高質感精品套房，兼具私密露台與管家級款待。", "Elevated boutique suites overlooking Lake Wakatipu and The Remarkables."],
    ["bond-estate-luxury", "South", "南島", "South Island", "邦德莊園奢華旅宿", "BOND ESTATE LUXURY ACCOMMODATION", "scenic", "低密度莊園格局與開闊自然視野，適合追求安靜私密與高質感停留的旅人。", "Private luxury estate accommodation designed for quiet, unhurried stays."]
  ];

  /* =========================================================================
     集中管理合作跳轉連結設定（僅供開發與維運，前台不顯示任何技術字詞）
     - agodaCid / bookingAid : 填入後自動附加至每間飯店的搜尋連結
     - customLinks           : 若特定飯店有專屬深層連結，可依 hotel.id 填入
                               例： "millbrook-resort": { agodaUrl: "...", bookingUrl: "..." }
     ========================================================================= */
  window.HOTELS_50_PARTNER_CONFIG = {
    agodaCid: "",
    bookingAid: "",
    subidPrefix: "nsnz_50_",
    customLinks: {}
  };

  window.HOTELS_50_MOODS = [
    { id: "all", zh: "全部氛圍", en: "All Moods" },
    { id: "couple", zh: "情侶浪漫", en: "Couples" },
    { id: "family", zh: "親子同行", en: "Family" },
    { id: "solo", zh: "獨旅精選", en: "Solo" },
    { id: "design", zh: "建築設計", en: "Design" },
    { id: "scenic", zh: "山湖秘境", en: "Scenic Sanctuary" }
  ];

  window.resolveHotel50Url = function (hotel, platform, lang) {
    const cfg = window.HOTELS_50_PARTNER_CONFIG || {};
    const custom = (cfg.customLinks && cfg.customLinks[hotel.id]) || {};
    if (platform === "trip") {
      const customTrip = custom.tripUrl || hotel.customTripUrl || "";
      if (customTrip && typeof customTrip === "string" && !customTrip.startsWith("#")) {
        return customTrip;
      }
      const tripKw = encodeURIComponent(`${hotel.nameEn} ${hotel.regionEn} New Zealand`);
      return `https://www.trip.com/hotels/list?locale=en-XX&curr=NZD&keyword=${tripKw}&allianceid=1094387&SID=2209817&trip_sub1=stay_${encodeURIComponent(hotel.id || "nz")}`;
    }
    if (platform === "booking") {
      const customBooking = custom.bookingUrl || hotel.customBookingUrl || "";
      if (customBooking && typeof customBooking === "string" && !customBooking.startsWith("#")) {
        return customBooking;
      }
      const ss = encodeURIComponent(`${hotel.nameEn}, ${hotel.regionEn}, New Zealand`);
      const bkLang = lang === "zh" ? "zh-tw" : "en-us";
      const bkLabel = "affnetcj-11916287_pub-5108952_site-101922000_pname-Go+Travel+Un+Limited_clkid-c133a92446c140039b684f5df-801416_cjevent-af62d526f21311f1824402d70a82b839";
      return `https://www.booking.com/searchresults.${bkLang}.html?ss=${ss}&aid=818288&label=${bkLabel}&lang=${bkLang}&sb=1&src_elem=sb&src=index&group_adults=2&no_rooms=1&group_children=0`;
    }

    const direct = custom.agodaUrl || hotel.customAgodaUrl;
    if (direct && typeof direct === "string" && !direct.startsWith("#")) {
      return direct;
    }

    const q = encodeURIComponent(`${hotel.nameEn}, ${hotel.regionEn}, New Zealand`);
    const subid = encodeURIComponent(`${cfg.subidPrefix || "nsnz_50_"}${hotel.id}_${platform}`);
    const localePath = lang === "zh" ? "zh-tw/" : "";
    const cidParam = cfg.agodaCid ? `&cid=${encodeURIComponent(cfg.agodaCid)}` : "";
    return "https://booking.tpk.lu/lxERA9sG";
  };

  window.HOTELS_50 = RAW_50.map((row, idx) => {
    const [id, island, regionZh, regionEn, nameZh, nameEn, mood, noteZh, noteEn] = row;
    const hotel = {
      id,
      island,
      regionZh,
      regionEn,
      nameZh,
      nameEn,
      mood,
      noteZh,
      noteEn,
      image: PHOTO_POOL[idx % PHOTO_POOL.length],
      customAgodaUrl: "",
      customBookingUrl: ""
    };
    hotel.agodaUrl = window.resolveHotel50Url(hotel, "agoda", "zh");
    hotel.bookingUrl = window.resolveHotel50Url(hotel, "booking", "zh");
    return hotel;
  });

  const H50_PHOTOS = {
  "hotel-britomart": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/The%20Hotel%20Britomart.jpg",
  "park-hyatt-akl": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Park%20Hyatt%20Auckland.jpg",
  "cordis-auckland": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Cordis%20Auckland.jpg",
  "quest-on-queen": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Quest%20on%20Queen%20Serviced%20Apartments.jpg",
  "delamore-lodge": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Delamore%20Lodge.jpg",
  "mudbrick-cottages": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Mudbrick%20Vineyard%20Cottages.jpg",
  "one-o-one-cabins": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/One%20O%20One%20Cabins%2C%20Waiheke%20Island.jpg",
  "eagles-nest": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Eagles%20Nest.jpg",
  "puka-park": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Grand%20Mercure%20Puka%20Park%20Resort.jpg",
  "on-the-point": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/On%20The%20Point%20Lake%20Rotorua.jpg",
  "huka-lodge": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Huka%20Lodge%20Taupo%CC%84.jpg",
  "hilton-lake-taupo": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Hilton%20Lake%20Taupo.jpg",
  "hilton-taupo": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Hilton%20Lake%20Taupo.jpg",
  "cape-kidnappers": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Rosewood%20Cape%20Kidnappers.jpg",
  "viaduct-harbour": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Viaduct%20Basin%20Entertainment%20Area.jpg",
  "the-intrepid": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/The%20Intrepid%20Hotel%20Wellington.jpg",
  "qt-wellington": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/QT%20Wellington.jpg",
  "wharekauhau": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Wharekauhau%20Country%20Estate.jpg",
  "bay-of-many-coves": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Bay%20of%20Many%20Coves.jpg",
  "hapuku-lodge": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Hapuku%20Lodge%20%26%20Tree%20Houses.jpg",
  "observatory-chc": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/The%20Observatory%20Hotel%20Christchurch.jpg",
  "the-george-chc": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/The%20George%20Christchurch.jpg",
  "holiday-inn-qt-remarkables": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Holiday%20Inn%20Queenstown%20Remarkables%20Park.jpg",
  "avalon-hotel": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Avalon.jpg",
  "tasman-holiday-parks-christchurch": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Tasman%20Holiday%20Parks%20-%20Christchurch.jpg",
  "tasman-holiday-parks-ohiwa": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Tasman%20Holiday%20Parks%20-%20Ohiwa.jpg",
  "woodhouse-mountain-lodge": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Woodhouse%20Mountain%20Lodge.jpg",
  "tasman-holiday-parks-coromandel": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Tasman%20Holiday.jpg",
  "tasman-holiday-parks-miranda": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Tasman%20Holiday%20Parks%20-%20Miranda.jpg",
  "tasman-holiday-parks-picton": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Tasman%20Holiday%20Parks%20Picto.jpg",
  "cosy-palm-beach-cottage": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/Cosy%20Palm%20Beach%20Cottage%20.jpg",
  "intercontinental-auckland": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/InterContinental%20Auckland%20by%20IHG.jpg",
  "the-carlin-boutique-hotel": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/he%20Carlin%20Boutique%20Hotel.jpg",
  "bond-estate-luxury": "%E7%B4%90%E8%A5%BF%E8%98%AD%E7%85%A7%E7%89%87/hotel/BOND%20ESTATE%20LUXURY%20ACCOMMODATION.jpg"
};
  window.HOTELS_50.forEach((h) => {
    if (H50_PHOTOS[h.id]) h.img = H50_PHOTOS[h.id];
    if (h.id === "tasman-holiday-parks-christchurch") {
      h.taiwanFamilyPick = true;
    }
  });
})();