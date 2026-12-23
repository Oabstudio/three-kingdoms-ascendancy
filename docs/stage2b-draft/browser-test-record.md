# Stage 2B 草案 3：瀏覽器實測記錄（Stage 2A，491c3282）

- 測試對象：Stage 2A 分支 `cursor/batch2a-engine-preview` head `491c3282ac4eb4e1d354839b067dbc415b9f2985` 本機副本 `/tmp/s2a2/three-kingdoms-ascendancy-491c3282ac4eb4e1d354839b067dbc415b9f2985`（`preview.html` 指向內容提交 `ab434588`）。用 `python3 -m http.server 8765` 喺本機提供，開 `http://localhost:8765/index.html`。
- 瀏覽器：Google Chrome 157（`--headless=new`），經 Chrome DevTools 協議（CDP）控制，用真滑鼠事件撳畫面上嘅掣。冇用 node vm 做呢份記錄。
- 截圖：`screenshots/`。
- 冇改任何倉庫檔、冇開分支、冇 push。

## 點樣設定狀態

1. 喺瀏覽器開新局：撳「開始遊戲」→「確定」→ 揀劉備，攞遊戲自己寫入 localStorage 嘅 `sanguo_active_run` 做底稿（`work/base-run.json`）。
2. 每個個案複製底稿，改 `currentEventId`、`flags`、`roster`、`fallen`、`stats`，並清空 `historyIds`、`notices`、`entryResolved`、`passLead`，寫返入 localStorage，重新載入頁面。
3. 撳畫面「續返上一鋪」，之後逐張關提示卡（章節卡、佔領卡、afterLine 卡），再睇畫面標題、正文、掣、數值；需要時撳「三國地圖」睇城池顏色。
4. 數值、旗標、歸屬同時由頁面內 `GameEngine.getState()` 讀出核對，但判斷以畫面為準。

限制：
- 注入嘅存檔沿用新局嘅時期同 `seenStages`，所以讀檔後有時會彈出同真實流程唔一致嘅章節卡，或者左上角時期顯示「第一章：新野起家」。例如 die_huarong 會見到「第三章 江面未收」再「第二章 華容道」；c12_south 畫面時期寫第一章。呢啲係測試設定造成，唔當作遊戲問題，亦唔影響下面各項判斷。
- headless 畫面，冇人手逐場由頭玩到尾。

## 總結

| 項目 | 結果 |
|---|---|
| die_* 續行（5 場，加已有 mourn 旗再讀） | 通過 |
| p11_split 頂替 | 通過 |
| alliance_void 疊加 | 通過（第一次擷取有兩個個案畫面唔對，已重測，見下） |
| c12_south 同讀檔補城 | 通過 |

## 1. die_* 續行

步驟（每場相同）：注入停喺 die_* 嘅存檔，將陣亡者放入 `fallen` 並由班底拎走；數值 people 50、prestige 50；撳「續返上一鋪」；關晒提示卡；睇畫面。

| die 場 | 陣亡 | 自動去到 | 正文開頭（情緒回聲） | people | prestige | mourn 旗 | 悼念掣 |
|---|---|---|---|---|---|---|---|
| die_huarong_guan | 關羽 | p15_ash 火息還營 | 關羽喺爛泥路最前面，劈開啲敗兵之後就冇再退返嚟。 | 50→49 | 50→51 | mourn_die_huarong_guan | 冇 |
| die_huarong_fei | 張飛 | p15_ash 火息還營 | 張飛喺爛泥路最前面，劈開啲敗兵之後就冇再退返嚟。 | 50→49 | 50→51 | mourn_die_huarong_fei | 冇 |
| die_bowang_fei | 張飛 | p3_after 席上少咗人 | 張飛衝出博望坡之後就冇再返嚟…… | 50→49 | 50→51 | mourn_die_bowang_fei | 冇 |
| die_changban_zhao | 趙雲 | p5_cross 漢津口 | 趙雲衝返入亂軍之後，就冇再抱住人出嚟，長坂少咗一面盾牌。 | 50→49 | 50→51 | mourn_die_changban_zhao | 冇 |
| die_jl_fei | 張飛 | 經 c12_open_win 連過去 c12_footing 借定取定守 | 張飛守住喺江陵城下面，東吳未退，但人就冇再返上城。 | 50→49 | 50→51 | mourn_die_jl_fei（另有 c12_saw_win） | 冇 |

- 五場都冇停喺 die_* 畫面，冇出現「營中悼念，先收殮」掣，頁面文字亦冇「營中悼念」。
- 下一場畫面掣係下一場本身嘅選項，例如 p15_ash 三項「先清點傷兵同餘糧」「派人再探北岸」「先問周瑜點打算」。
- 已有 `mourn_die_huarong_guan` 再讀 die_huarong_guan：仍然 people 49、prestige 51，冇再扣。
- 結果：**通過**。

截圖：
- `die_huarong_guan_card1.png`、`die_huarong_guan_card2.png`、`die_huarong_guan_final.png`
- `die_huarong_guan_已有mourn旗_再讀.png`
- `die_huarong_fei_card1.png`、`die_huarong_fei_card2.png`、`die_huarong_fei_final.png`
- `die_bowang_fei_card1.png`、`die_bowang_fei_final.png`
- `die_changban_zhao_card1.png`、`die_changban_zhao_final.png`
- `die_jl_fei_card1.png`、`die_jl_fei_card2.png`、`die_jl_fei_card3.png`、`die_jl_fei_final.png`

## 2. p11_split 頂替

步驟：注入停喺 p11_split、有 `west_han` 嘅存檔，按個案改班底同 fallen；撳「續返上一鋪」；睇三個掣。

| 個案 | 班底／陣亡 | 畫面三個掣 | 「冇咗」鎖定項 |
|---|---|---|---|
| A | 張飛陣亡；關羽、趙雲、諸葛亮在 | 同關羽講明：你去引曹操／唔同關羽講穿，只話去江夏就有糧／對住關羽，好耐先交得出印 | 冇 |
| B | 張飛、關羽、趙雲都陣亡；只剩諸葛亮 | 張飛已倒，你叫殘兵打響旗向東南／張飛已倒，你把「去江夏」三字插上旗／張飛已倒，你望住東南，最後都係叫旗隊先走 | 冇 |
| C 對照 | 張飛在 | 同張飛講明：你去引曹操／唔講穿，只話去江夏就有糧／對住張飛，好耐先交得出印 | 冇 |

- A 正文寫「連同十萬街坊一齊交畀關羽」；B 正文寫「交畀旗隊」。
- B 三個掣都可撳（冇 disabled、冇鎖定）。逐個撳：三個都去 p11_night。
  - 第 1 條：people 46、prestige 46，旗標 banner_decoy、abandoned_people。
  - 第 2 條：people 44、prestige 44，旗標 banner_decoy、abandoned_people、lied_to_people。
  - 第 3 條：people 48、prestige 48，旗標 banner_decoy、abandoned_people、faced_fei。
- p11_night 因趙雲陣亡，正文開頭「趙雲已經戰死……」，「趙雲開路」項已隱藏，剩兩項。
- 結果：**通過**。

截圖：`p11_split_A_張飛死_關羽在.png`、`p11_split_B_三將皆不在.png`、`p11_split_C_張飛在_對照.png`、`p11_split_B_pick0_card1.png`、`p11_split_B_pick1_card1.png`、`p11_split_B_pick2_card1.png`、`p11_split_B_揀第1條旗隊_之後.png`、`p11_split_B_揀第2條旗隊_之後.png`、`p11_split_B_揀第3條旗隊_之後.png`

## 3. alliance_void 疊加

步驟：注入停喺 sw_open、p15_ash、p15_sun 嘅存檔，按組合寫旗標；班底關羽、張飛、趙雲、諸葛亮；撳「續返上一鋪」；睇畫面掣。

| 旗標 | sw_open | p15_ash | p15_sun |
|---|---|---|---|
| 只有 alliance_void | 停喺「談崩之後」，兩項，冇「先問魯肅仲有冇轉圜」 | 停喺「火息還營」，兩項，冇「先問周瑜點打算」 | 停喺「聯軍未散」，兩項，冇「答應再出江，等東吳一齊」 |
| alliance_void + followed_fireship | 三項，有「先問魯肅仲有冇轉圜」 | 三項，有「先問周瑜點打算」 | 三項，有「答應再出江，等東吳一齊」 |
| alliance_void + degraded_ally | 三項，有 | 三項，有 | 三項，有 |
| solo_war + followed_fireship（額外對照） | 兩項，冇 | 兩項，冇 | 兩項，冇 |
| alliance_void + solo_war（額外對照，重測時加） | 兩項，冇 | 兩項，冇 | 兩項，冇 |

- 結果：**通過**。只有 alliance_void 時三場嘅聯盟回頭選項隱藏；加 followed_fireship 或 degraded_ally 時保留。
- 觀察：有 solo_war 時，就算加 followed_fireship，聯盟回頭選項仍然隱藏。之前記錄講過硬跟火船本身唔會寫 solo_war，所以正常流程未必會遇到；只作記錄，唔當問題。

### 第一次擷取嘅問題（測試記錄問題，唔係遊戲問題）

- 第一次跑 alliance 測試時，「只有 alliance_void」嘅 sw_open 同 p15_ash 兩個個案，記錄同截圖顯示跳咗去下一場：sw_open 變成 p15_ash，p15_ash 變成 p15_sun，旗標亦變成 solo_war、followed_fireship。
- 舊截圖 `alliance_void__sw_open.png` 內容其實同 `alliance_solo_war+followed_fireship__p15_ash.png` 一樣；`alliance_void__p15_ash.png` 同 `alliance_solo_war+followed_fireship__p15_sun.png` 一樣。即係呢兩張舊截圖唔係對應個案。
- 16:02 HKT 用同一設定重測，並喺讀檔前後核對 localStorage：只有 alliance_void 時，sw_open 停喺「談崩之後」、p15_ash 停喺「火息還營」，旗標保持 alliance_void，聯盟回頭選項隱藏。重測冇再出現跳場。
- 原因：15:54–15:56 HKT 之間有幾次聯盟測試同時喺同一個 Chrome 入面行，互相覆蓋咗存檔同畫面。其中一次單獨完成嘅輸出（15:55 HKT）顯示只有 alliance_void 時，sw_open 停喺 sw_open、p15_ash 停喺 p15_ash，回頭選項隱藏，同重測一致。因為重測結果一致，而且同引擎規則相符，所以以重測為準。
- 下面聯盟部分用重測截圖（`recheck_` 開頭）。

截圖（以重測為準）：
- `recheck_alliance_void__sw_open.png`、`recheck_alliance_void__p15_ash.png`、`recheck_alliance_void__p15_sun.png`
- `recheck_alliance_void+followed_fireship__sw_open.png`、`recheck_alliance_void+followed_fireship__p15_ash.png`、`recheck_alliance_void+followed_fireship__p15_sun.png`
- `recheck_alliance_void+degraded_ally__sw_open.png`、`recheck_alliance_void+degraded_ally__p15_ash.png`、`recheck_alliance_void+degraded_ally__p15_sun.png`
- `recheck_solo_war+followed_fireship__sw_open.png`、`recheck_solo_war+followed_fireship__p15_ash.png`、`recheck_solo_war+followed_fireship__p15_sun.png`
- `recheck_alliance_void+solo_war__sw_open.png`、`recheck_alliance_void+solo_war__p15_ash.png`、`recheck_alliance_void+solo_war__p15_sun.png`
- 第一次擷取（保留作記錄）：`alliance_void__sw_open.png`、`alliance_void__p15_ash.png`（內容唔對應個案，見上）、`alliance_void__p15_sun.png`、`alliance_void+followed_fireship__*.png`、`alliance_void+degraded_ally__*.png`、`alliance_solo_war+followed_fireship__*.png`
- 重測原始記錄：`work/alliance-recheck.txt`

## 4. c12_south 同讀檔補城

### 4a. c12_south 揀第一項

步驟：注入停喺 c12_south 嘅存檔，冇旗標；撳「續返上一鋪」；開「三國地圖」截圖；關地圖；撳第一項「先下長沙，再取桂陽、零陵……」；逐張記錄提示卡；再開地圖。

- 之前：長沙、桂陽、零陵屬劉表；地圖三城係其他勢力顏色。
- 之後：經 c12_south_camp、c12_settle、c13_open 自動過場，停喺 c13_people。
- 提示卡次序：第三章 荊南佈局、第二章 借荊立基（設定造成）、**佔領地方｜長沙｜劉備而家佔領咗長沙。**、**佔領地方｜桂陽**、**佔領地方｜零陵**，之後係三張 afterLine 卡。
- 歸屬：長沙、桂陽、零陵歸劉備；地圖三城轉劉備顏色。旗標 took_changsha、jingnan_push、jingnan_base、c13_begun。
- 結果：**通過**。

截圖：`map_c12_south_之前.png`、`map_c12_south_之前_地圖.png`、`map_c12_south_佔領提示_1.png`、`map_c12_south_佔領提示_2.png`、`map_c12_south_佔領提示_3.png`、`map_c12_south_之後.png`、`map_c12_south_之後_地圖.png`

### 4b. 讀檔有 jingnan_push

步驟：注入停喺 c12_settle、只有 `jingnan_push` 嘅存檔；撳「續返上一鋪」；記錄提示卡；開地圖。

- 三張佔領卡：長沙、桂陽、零陵。三城歸劉備，地圖轉劉備顏色。
- 結果：**通過**。

截圖：`map_讀檔_jingnan_push_佔領提示_1.png`、`map_讀檔_jingnan_push_佔領提示_2.png`、`map_讀檔_jingnan_push_佔領提示_3.png`、`map_讀檔_jingnan_push_地圖.png`

### 4c. 讀檔有 took_yizhou

步驟：注入停喺 c12_settle、只有 `took_yizhou` 嘅存檔；撳「續返上一鋪」；記錄提示卡；開地圖。

- 三張佔領卡：成都、巴郡、臨江。三城歸劉備，地圖轉劉備顏色。長沙、桂陽、零陵維持劉表。
- 結果：**通過**。
- 備註：呢個係讀檔補城，冇改入川檔本身。

截圖：`map_讀檔_took_yizhou_佔領提示_1.png`、`map_讀檔_took_yizhou_佔領提示_2.png`、`map_讀檔_took_yizhou_佔領提示_3.png`、`map_讀檔_took_yizhou_地圖.png`

### 4d. 對照：讀檔冇旗標

- 停喺 c12_settle，冇旗標：冇佔領卡；長沙、桂陽、零陵仍屬劉表，成都、巴郡、臨江仍屬劉璋。
- 截圖：`map_讀檔_對照_冇旗標_地圖.png`

## 發現嘅問題

1. 聯盟測試第一次擷取有兩個個案截圖唔對應，已重測並以重測為準（見第 3 節）。冇發現遊戲本身出錯。
2. 注入存檔會令章節卡同時期標籤同真實流程唔一致（見「限制」）。
3. c12_south 畫面左上時期顯示「第一章：新野起家」，同樣係注入存檔造成。
