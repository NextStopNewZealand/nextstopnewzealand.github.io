# Affiliate & Link Governance — NEXT STOP: NEW ZEALAND

本文件為「下一站，紐西蘭（NEXT STOP: NEW ZEALAND）」及未來新建旅遊站點的統一連結與品牌規範基準。

## 1. 專案隔離與鎖定連結（紐西蘭專案專用）
- **GetYourGuide（`partner_id=0P5GPUI`）**
  - 共用函式：`window.buildGygSearchUrl(keyword, specificUrl)`
  - 動態深連結：`https://www.getyourguide.com/s/?q=<keyword> New Zealand&partner_id=0P5GPUI&utm_medium=online_publisher`
  - 全站 `<head>` 皆植入 `https://widget.getyourguide.com/dist/pa.umd.production.min.js`（`data-gyg-partner-id="0P5GPUI"`）。
- **Trip.com（`allianceid=1094387`, `SID=2209817`）**
  - 通用行程／交通：`https://trip.tpk.lu/5lJiJcRC`
  - 機場貴賓室：`https://trip.tpk.lu/V5hcHgPF`
  - 塔斯曼冰川湖遊船專屬：`https://trip.tpk.lu/7JR6Agwo`
- **Booking.com（`aid=818288`，無日期參數）**：`https://booking.tpk.lu/lxERA9sG`
- **Expedia（租車／交通）**：`https://expedia.tpk.lu/wUUxd1BI`
- **鎖定網卡／eSIM（嚴禁覆蓋）**
  - Klook eSIM：`https://klook.tpk.lu/3Ih3N5Fl`
  - Trip.com eSIM：`https://trip.tpk.lu/CiMpUGPJ`
  - Airalo：`https://airalo.tpk.lu/6vcPZlFF`
  - Saily：`https://saily.tpk.lu/u9oYyzqx`
  - Yesim：`https://yesim.tpk.lu/avP6PK4b`
- **嚴格隔離**：禁止混入冰島連結（`PPPaQvcZ`、`3CCy5L7C`、`uxKeJN2v`）、`Skyscanner`、空連結 `href="#"` 及任何飯店 `checkin` / `checkout` 日期參數。

## 2. 前台文案與視覺規範
- **禁用商業／技術字眼**：前台不可出現「分潤」、「聯盟行銷」、「返利」、「Travelpayouts」、「Cookie」、「查房價」、「查詢空房」。
- **禁用浮誇詞彙與符號**：禁用「踩雷、避坑、指南、懶人包、攻略、手把手、終極」；不使用任何箭頭或三角形符號。
- **視覺與連結**：全站強制零圓角（`rounded-none`）、純白（`#FFFFFF`）／冰川冷灰（`#F5F6F5`）／玄武岩碳黑（`#141514`），外部連結統一加 `target="_blank" rel="noopener noreferrer"` 與 `whitespace-nowrap inline-flex items-center shrink-0`，支援「繁中 | EN」雙語即時切換。
