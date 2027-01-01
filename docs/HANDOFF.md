# ca-prov-tax 接手紀錄

> **狀態**：`v004` 已完成 **T3-LOW 法規修復＋`calculator-kit v1.2`（`1.1.0-shell`）全面升級**，通過 8/8 硬防線與獨立唯讀評審團 2.2 驗收。

## 發布與地區標記摘要

- **地區分類**：**(A) 類硬法規／硬格式地區限定**
- **公開清單屬性**：`data-region="CA"`
- **遠端儲存庫**：`https://github.com/peterkuo/ca-prov-tax`（`main` 分支，GitHub Pages：`https://peterkuo.github.io/ca-prov-tax/`）
- **公開清單 18 語名稱**：保留完整 18 語於 `tools/directory-names.json`（均含 `(CA)` 地區標註，通過 `validateDirectoryNames` 檢核）。
- **測試設定檔**：[tools/test-profile.json](../tools/test-profile.json)（`status: confirmed`，`checkedVersion: v004`）。
- **法規規格書**：[docs/LAW-SPEC.md](./LAW-SPEC.md)（`R0-VERIFIED`，2026 CRA 聯邦 14.0% 最低稅率、BPA C$16,452–C$14,829 遞減與 13 省／領地稅表）。

## v004 核心升級與修復項目

- **T3-LOW 法規差異清零**：將舊版 `tax-engine.js` 混入受薪就業抵免／CPP/EI 稅額抵免之毛薪模型，升級為單一真相 `tools/calculator-kit/descriptor.json` 整數分（`HALF_UP`）引擎，純以 `taxableIncomeCad` 計算 2026 CRA 聯邦淨所得稅（`netFedTaxCad` 精準對齊 `LAW-SPEC.md` 全部 5 組基準點），同時保留全加拿大 13 省／領地稅表、安省附加稅與 OHP、魁北克 16.5% 聯邦減免、曼省／育空 BPA 遞減與可選 2026 CPP/QPP/CPP2/EI/QPIP 年度上限。
- **鎖定黃金外殼 `v1.1.0-shell`**：整合 `calc-shell.js`、`calc-kit.js`、`calc-descriptor.js`、`calc.js`、三語（`en` / `fr` / `zh-TW`）介面、V2 Opt-In 儲存防護、手動複製回退盒、CSV 公式注入防護與 SHA-256 CSP 離線單檔 `offline.html`。
- **34 組獨立手算 Oracle**：`tools/oracles/compact.json` 展開為 `tools/oracles/index.json` 與 `tools/r230-probes.json`，涵蓋 `LAW-SPEC.md` 5 案、5 聯邦級距、BPA 遞減懸崖、安省 Surtax/OHP、魁省減免與 QPIP、曼省／育空 BPA 遞減、全 13 省領地與薪資封頂邊界。

## 歷次發布紀錄

- `v001` (2026-12-26)：初版 Beta 上線 GitHub Pages 並投遞 `webApps`。
- `v002` (2026-12-27)：補齊 R105/R154 CSS 防護。
- `v003` (2027-01-01)：`?` 說明視窗新增 Share 按鈕。
- `v004` (2027-01-01)：T3-LOW 法規差異修復＋`calculator-kit v1.2`（`1.1.0-shell`）升級＋34 Oracles＋8/8 硬防線＋Jury 2.2。
