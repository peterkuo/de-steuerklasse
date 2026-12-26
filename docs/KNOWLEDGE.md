# de-steuerklasse 專案知識庫

> 最後壓縮日期：2026-12-26
> 本檔為 `de-steuerklasse` 專案專屬知識（純標準 Markdown、隨專案 Git 保存）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓德國已婚／伴侶在選稅級（`III/V` vs `IV/IV` vs `IV/IV mit Faktor`）時，不必把薪資交給任何伺服器，1 秒內看懂「當月實領現金差多少」與「隔年報稅要補還是退多少」。

### 🏛️ 不可動憲法原則
- **地區分類**：(A) 硬法規地區限定（`DE`），所有試算 100% 在本機執行，不得上傳任何薪資或家庭資料。
- **明確免責**：介面結果區與「？」說明頁必標註「僅供本機試算參考，非正式稅務／法律意見」及計算依據年度（2026）。
- **視覺品味**：遵守 `TASTE.md` 無印極簡工具美學、等寬數字防抖動、無廉價 emoji、單手好按（≥44px）。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-26`：地區代碼 `DE`（(A) 類硬地區限定、`data-region="DE"`），Beta 期內文 UI 僅做目標國母語（`de`）＋英文（`en`），`tools/directory-names.json` 填齊 18 語系簡短名稱供公關批次收錄；標記為 `v001 · Beta`。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-26`｜為何三種稅級的「全年總淨所得」幾乎完全相同｜德國夫妻採共同申報（Zusammenveranlagung）時，最終年稅額一律按 Splittingtarif（§ 32a Abs. 5 EStG）結算；稅級只改變「每月預扣稅額（Lohnsteuer）」，因此 `III/V` 每月少扣常導致隔年補稅（Nachzahlung），`IV/IV` 常多扣導致退稅（Erstattung），`IV/IV mit Faktor` 則在每月就按 Splitting 比例扣繳。
- `2026-12-26`｜Beta 期語言豁免與驗收腳本調整｜因 `locales.js` 依 (A) 類 Beta 條款僅含 `de` 與 `en`，`tools/verify.mjs` 改為驗證 `de`/`en` 完整性與他語回退 `en`，而 `tools/directory-names.json` 維持全 18 語系驗證。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-26`｜將純稅務引擎抽為獨立 `tax.js`｜`offline.mjs` 會自動內聯非系統腳本，`tax.js` 同時支援瀏覽器與 Node 單元／不變量測試（`verify.mjs` + `state-test.mjs`），確保 `IV/IV`、`III/V` 與 `IV+Faktor` 數學一致性。

### 🚫 故意不做／已否決方案
- `2026-12-26`｜暫不納入 Steuerklasse VI 兼職、公司車（Dienstwagen）與個人抵扣（Freibeträge）｜守住 80/20 首屏極簡，避免表單膨脹成報稅軟體。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
