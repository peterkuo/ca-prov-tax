# ca-prov-tax 接手紀錄

> **狀態**：`v001 · Beta` 本機開發與驗收完成，**待 GH 發布員統一建倉發布**。

## 發布與地區標記摘要（給 GH 發布員）

- **待處理狀態**：**待 GH 發布員統一建倉發布**（本對話嚴守開發與 GH 發布分離原則，未執行 `gh repo create`、`git push`、Pages 啟用或 `publish-app.mjs --publish`）。
- **地區分類**：**(A) 類硬法規／硬格式地區限定**
- **公開清單屬性**：`data-region="CA"`（`Beta` 標籤）
- **目標遠端**：`peterkuo/ca-prov-tax`（公開 Repo、`main` 分支根目錄發布 GitHub Pages，正式網址預期為 `https://peterkuo.github.io/ca-prov-tax/`）
- **公開清單 18 語名稱**：已填齊於 `tools/directory-names.json`（均含 `(CA)` 地區標註，已通過 `validateDirectoryNames` 檢核）。

## 目標與使用情境

- 為加拿大受薪族與求職談薪情境計算 **2026 年聯邦＋13 省／領地稅後實領薪資**，並精確標出 **EI（$68,900）**、**CPP／QPP 第一層（$74,600）**、**CPP2／QPP2 第二層（$74,600–$85,000）** 與魁北克 **QPIP（$103,000）** 各自在第幾次發薪、哪一個月份封頂（Max Out），以及封頂後每次實領增加金額與 12 個月薪資階梯圖。
- 介面語系（Beta 期）：依 `(A)` 類硬地區限定原則僅提供加拿大英文 `en`（en-CA）與加拿大法文 `fr`（fr-CA），並將 `#language` 收折於「？」頂端（R100）。

## 施工前查核與適用條件

- 查核日期：2026-12-26。已讀 `webApp/AGENTS.md`、`webapp-kit/AGENTS.md`、`START.md`、`languages.md`、`publishing.md`、`docs/TASTE.md`、`design.md`、`docs/EFFICIENCY.md`。
- 不適用／暫緩項（Beta）：
  - 完整 18 語系 UI 翻譯（依 `(A)` 類 Beta 規格暫緩，轉正移除 `Beta` 標記前一次補齊）。
  - 5 角色黑盒假人驗貨（Persona QA）：待日後 Beta 轉正式版前執行。
  - 實機 iOS/Android 安裝測試：待 GH 發布員上線 Pages 後進行實機驗收。

## 預覽編號與檔案分工

- 現行版號：`version.js` 維持 `const RELEASE = 'v001';`，頁首與「？」顯示 `v001 · Beta` 與純文字 `by TaiOne`（R042）。
- 檔案分工：
  - `tax-engine.js`：2026 加拿大聯邦＋13 省／領地稅率、ON 附加稅＋Ontario Health Premium、QC 16.5% 聯邦減免＋QPP/QPIP/勞工扣除額、逐期薪資與封頂模擬引擎。
  - `index.html` / `style.css` / `app.js` / `locales.js`：無印風格極簡工具介面、URL Hash 分享（R053/R102）、4 秒 Undo Toast（R098/R099）、安全 `localStorage` 讀寫與全域錯誤自救橫幅。
  - `tools/icons.mjs`：專案專屬漸層階梯圖示（`180/192/512` PNG）。
  - `offline.html`：由 `tools/offline.mjs` 產生，離線單檔完整可用。

## 測試結果與本機清單

- 已執行：
  - `node tools/prepare-preview.mjs`
  - `node --test tools/verify.mjs`（含 2026 稅制與 CPP/CPP2/EI 封頂單元測試）
  - `node ../webapp-kit/tools/stability-lint.mjs ca-prov-tax`
  - `node ../webapp-kit/tools/stability-smoke.mjs ca-prov-tax`
  - `node ../webapp-kit/tools/catalog.mjs --add ca-prov-tax`
- 已知限制：
  - 預設採用 2026 標準基本免稅額（BPA）與受薪族就業免稅額，未包含自訂 TD1 額外減免、工會費或雇主福利自付額；結果區與「？」均已標示免責聲明。
  - 聯邦與省所得稅採用全年平均攤提至各活躍發薪期，讓 EI／CPP 封頂時的實領跳升清晰易懂，並與年終 T1 稅額一致。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T11:38:54.482Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ca-prov-tax（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ca-prov-tax/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ca-prov-tax --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
