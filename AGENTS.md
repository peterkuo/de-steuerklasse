# de-steuerklasse 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes de-steuerklasse`，核對收件匣和適用範圍。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 和 Git 工作區。
- 編輯或發布前須依 `../webapp-kit/tools/lock.mjs` 取得鎖。
- App 交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`、`node tools/state-test.mjs`、`node ../webapp-kit/tools/stability-lint.mjs de-steuerklasse` 與 `node ../webapp-kit/tools/stability-smoke.mjs de-steuerklasse`。

## 本專案特有需求與地區分類

- **地區分類**：**(A) 硬法規／硬格式地區限定 App**，地區代碼（ISO 3166-1 alpha-2）：`DE`（德國夫妻／伴侶所得稅與薪資扣繳稅級比較：`Steuerklasse III/V vs IV/IV vs IV/IV mit Faktor`）。公開清單須標註 `data-region="DE"`。
- **介面語系豁免（Beta 期）**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，目前（`Beta`）產品內文 UI **僅提供目標國母語（`de`）與英文（`en`）**，其餘瀏覽器語系一律安全回退至 `en`；待未來拍板轉正前再視需要補齊全 18 語系 UI。`tools/directory-names.json` 仍維持完整 18 語系公開顯示名稱並註明 `(DE)`。
- **版本標記**：首版以 `v001 · Beta` 上線（`version.js` 維持 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`）。
- **法規免責**：結果區與「？」說明頁須保留「僅供本機試算參考，非正式稅務／法律意見」及 2026 年度法規常數來源說明。
