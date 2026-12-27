# de-steuerklasse 接手紀錄

## 專案定位與地區屬性
- **產品名稱**：Steuerklasse III/V vs IV/IV（Germany Married Tax Class Comparator）
- **地區分類**：**(A) 硬法規／硬格式地區限定 App**｜ISO 3166-1 alpha-2：**`DE`**｜公開清單標記 `data-region="DE"`。
- **版本狀態**：`v001 · Beta`（依授權批次產線建立與上線，轉正前須先通過 5 角色黑盒假人驗貨並評估補齊 18 語系 UI）。
- **核心賣點**：100% 本機零上傳比較德國已婚伴侶 `IV/IV`、`III/V` 與 `IV/IV mit Faktor (§ 39f EStG)` 的**每月實領現金流**與**年底報稅多退少補**，一眼看穿「III/V 每月多領但年底補稅、IV+Faktor 兼顧當月現金流與零補稅」的真相。

## 施工前查核與適用條件
- 查核日期：2026-12-26
- 已閱讀共用規範：`AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`、`docs/TASTE.md`。
- 裝置策略：全裝置適用（桌機雙欄即時比較、手機單欄大拇指熱區滑桿與分段按鈕），偏文字／數值試算無須硬體感測器，不適用 Siri 捷徑。
- 分享定位（R053）：屬於「帶參數結果試算工具」，分享與複製摘要按鈕配置於主頁結果頂端，參數以 URL `#` 片段編碼，不經伺服器。
- 語系例外：依 (A) 類硬地區限定條款，Beta 期內文 UI 僅做 `de` ＋ `en`（其餘語系回退 `en`），`tools/directory-names.json` 已填齊 18 語系並註記 `(DE)`。

## 預覽編號與本機建置
- 預覽版號：`v001`（頁首顯示 `v001 · Beta by TaiOne`，`version.js` 為 `const RELEASE = 'v001';`）。
- 預覽前執行：`node tools/icons.mjs`（僅圖示變更時）→ `node tools/prepare-preview.mjs`（產生 `offline.html`）。

## 檔案分工與 2026 稅制常數
- `tax.js`：純前端 2026 德國所得稅（§ 32a EStG 2026：`Grundfreibetrag` 12,348 €／24,696 €）、薪資扣繳（§ 39b EStG 2026：`W1STKL5` 14,071 € / `W2STKL5` 34,939 € / `W3STKL5` 222,260 €）、Faktorverfahren（§ 39f EStG：`Y/X` 截尾至小數 3 位）、SolZ 2026（共同申報免稅門檻 40,700 €）、2026 社保上限（`BBG RV/AV` 8,450 € / `BBG KV/PV` 5,812.50 €、平均 `Zusatzbeitrag` 2.9%、`PV` 含無子女加徵 0.6% 與多子女減免及薩克森 +0.5%）。
- `app.js` / `index.html` / `style.css`：無印風格紙感介面、等寬數字防抖動、`localStorage`（`de-steuerklasse.state.v1` / `de-steuerklasse.language`）安全 `try/catch` 包裝、Reset 含 4 秒 Undo Top-Layer Toast。

## 本機預覽、測試與發布指令
```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/state-test.mjs
node ../webapp-kit/tools/stability-lint.mjs de-steuerklasse
node ../webapp-kit/tools/stability-smoke.mjs de-steuerklasse
node tools/preview.mjs
```

## GitHub 儲存庫、Pages 與公開清單狀態
- 儲存庫：`peterkuo/de-steuerklasse`（public，`main` 根目錄 GitHub Pages）
- 正式網址：`https://peterkuo.github.io/de-steuerklasse/`
- Pages 狀態：`built`（`v001` 上線驗證 `index.html`、`version.js`、`offline.html` 皆 HTTP 200，`smoke.mjs --url` PASS）
- 說明：因目前本機 GitHub OAuth Token 含 `repo` 權限但無 `workflow` 權限，初始提交未包含 `.github/workflows/verify.yml`，改由本機完整執行 `verify.mjs`、`state-test.mjs`、`stability-lint.mjs`、`stability-smoke.mjs` 與 Headless CDP E2E 驗收。
- 公開清單投遞：已透過 `publish-app.mjs de-steuerklasse --publish --queue` 原子投遞至 `directory_queue`（`id: 203`、`status: pending`、標記 `(A) DE` / `data-region="DE"` / `Beta`），待 `webApps` 窗口執行 `flush` 合併收錄；`catalog.local` 已登記。

## 已測項目與待確認事項
- **已測項目（2026-12-26）**：
  - `node tools/prepare-preview.mjs`：`Preview v001`（`offline.html` 單檔產生並驗證同步）
  - `node --test tools/verify.mjs`：19/19 PASS
  - `node tools/state-test.mjs`：`PASS state-test: 870 tax & state invariants verified`
  - `node ../webapp-kit/tools/stability-lint.mjs de-steuerklasse`：`0 error(s), 0 warn(s)`
  - `node ../webapp-kit/tools/stability-smoke.mjs de-steuerklasse`：`5/5 gates` PASS
  - Headless Edge CDP 實測：桌機 (`1280x800`) 與手機 (`390x844`) 含展開進階參數零水平溢位、零遮擋、手機按鈕觸控尺寸達標；presets / swap / reset+undo / `localStorage` 重載還原 / URL hash 載入 / `de` 語系切換 / `file://offline.html` 離線單檔操作全數通過，0 `console.error` / `pageerror`。
  - 正式站驗證：`node tools/smoke.mjs --url https://peterkuo.github.io/de-steuerklasse/` PASS（`v001`）。
- **實機待測項目**：iOS Safari / Android Chrome 實體手機加入主畫面圖示名稱與安全區實測。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
