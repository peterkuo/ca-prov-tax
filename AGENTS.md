# ca-prov-tax 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

## 地區限定與語系例外（(A) 類硬地區限定）

- **地區代碼**：`CA`（`data-region="CA"`），適用加拿大聯邦與 13 省／地區（2026 CRA T4127、Revenu Québec 與各省／領地法定稅率及 CPP/CPP2/QPP/EI/QPIP 規則）。
- **類別歸屬**：依共用規範 `languages.md` 列為 **(A) 硬法規／硬格式地區限定 App**。
- **語系範圍（Beta 期）**：UI 僅提供加拿大英文 `en`（en-CA 拼字與術語）與選用加拿大法文 `fr`（fr-CA），免硬翻 18 語 UI；轉正（移除 `Beta` 標記）前再依 `languages.md` 補齊全 18 語系 UI。
- **公開目錄名稱**：`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並註明 `(CA)`，供 GH 發布員與 `webApps` 公開目錄收錄使用。
- **法規免責聲明**：頁面結果區與「？」說明頁均明確標示「僅供本機試算參考，非正式法律／稅務／薪資意見」及 2026 CRA / Revenu Québec 來源。

## 施工與發布規範

- 每次施工先依共用開工流程檢查規範更新，並依固定順序查本專案 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（必先讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」）、`docs/RIGHTS.md` 與 Git 工作區。
- 開發與 GH 發布分離：本專案僅於本機完成開發、驗收與乾淨 `git commit`；GitHub 建倉、推送、Pages 啟用與 `directory-queue` 投遞交由常駐窗口「GH 發布員」單線執行。
- 修改後執行 `node tools/prepare-preview.mjs`、`node --test tools/verify.mjs`、共用庫 `node ../webapp-kit/tools/stability-lint.mjs ca-prov-tax` 與 `node ../webapp-kit/tools/stability-smoke.mjs ca-prov-tax`。
