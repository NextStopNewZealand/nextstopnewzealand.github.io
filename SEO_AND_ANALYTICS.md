# SEO 與流量追蹤維護

## 更新旅誌

文章資料在 `js/blog-40-data.js`，靜態頁模板在
`templates/article.html.tpl`。更新文章資料、文章照片、模板或閱讀器後，用 Node.js 產生並檢查靜態頁。

```sh
node scripts/build-articles.mjs
node scripts/build-articles.mjs --check
```

將產生的 `article-*.html`、舊網址轉址頁 `article.html` 和 `sitemap.xml` 一起提交。GitHub Pages 可直接發佈這些 HTML。文章的 sitemap 日期取自文章資料，其他頁面的日期保留於 sitemap。

舊 `article.html?slug=…` 網址用 JavaScript 轉到新文章網址。Google 建議在主機支援時使用 HTTP 永久轉址，這裡沿用 GitHub Pages 的靜態部署。舊網址的其餘查詢參數及錨點會保留。無法配對的 slug 會前往由 GitHub Pages 自訂 404 頁面處理的不存在路徑。

## 上線後的檢查

1. 在 Google Search Console 提交 `https://nextstopnewzealand.github.io/sitemap.xml`。用「網址審查」測試幾篇新文章，確認可以抓取，並在收錄後核對 Google 選用的 canonical。Google 重新處理舊連結及新網址需要時間。
2. 用 Tag Assistant 或 GA4 DebugView 檢查同意後的單次 `page_view`，資料串流為 `G-JPW8BRRC2R`。文章頁的 `page_title` 應為該篇標題。
3. 同意後點擊一個聯盟連結，確認 GA4 收到 `affiliate_click`，以及 `affiliate_partner` 和 `link_domain`。需要依夥伴或網域篩選報表時，可把這些參數註冊為事件範圍的自訂維度。網站已透過現有 Google tag 送出該事件，無需在 GTM 加裝一組相同事件。
4. 用全新視窗測試拒絕與撤回。同意前不載入 GTM、GetYourGuide 或 Travelpayouts 分析腳本。採用這項設定後，GA4 的流量只涵蓋允許選用追蹤的訪客。
