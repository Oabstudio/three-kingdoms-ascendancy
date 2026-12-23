# Stage 2B 草案（只做分析，未改玩法）

依據：Levin 2026-12-23 15:45 HKT 確認 Stage 2A 驗收通過，並啟動 Stage 2B 草案。
來源版本：`cursor/batch2a-engine-preview` head `491c3282ac4eb4e1d354839b067dbc415b9f2985`（內容提交 `ab434588`）。

## 檔案

1. `single-option-merge-impact.md` / `.csv`：58 場單選項合併影響清單。剔除 5 場後剩 53 場，其中 pass:true 40 場、手動掣 13 場（手動掣標「暫不改」）。40 場 pass:true 入面：可安全合併 5 場、有影響 35 場。
2. `fake-choice-classification.md` / `.csv`：132 場假選擇分類。高價值加戲 124 場、既有戰死/ifGone 分流 1 場（p14_meet）、過渡收束 7 場。建議方向全部未拍板。
3. `browser-test-record.md` 同 `screenshots/`：用 headless Chrome 實測 die_* 續行、p11_split 頂替、alliance_void 疊加、c12_south 同讀檔補城，四項都通過。聯盟測試第一次擷取有兩個個案截圖唔對應，已重測。
4. `work/`：掃描、分析中間檔同瀏覽器原始記錄，唔係交付正文。

## 同舊清單對照

舊清單由預覽 `fbadbf4f` 掃出。喺 491c3282 重掃，58 場同 132 場 scene_id 都冇變。唯一資料差異係 `c12_south` 三項加咗 setControl。

## 約束

- 冇改任何倉庫、引擎、資料、章號；冇 push、冇開分支、冇開 PR、冇合併。
- 之後如要落分支，由程式員由 `491c3282` 另開新分支處理；唔入 main `208c552a`、唔合入 `fbadbf4f`、唔開 PR；PR #25/#27/#29 維持未合併；南郡四結局與入川檔不動；不寫死 displayChapter。
- 所有合併或刪改建議都等 Levin 拍板先做。
