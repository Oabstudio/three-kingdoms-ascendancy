# Stage 2B 草案 1：58 場單選項合併影響清單

- 來源：Stage 2A 分支 `cursor/batch2a-engine-preview` head `491c3282ac4eb4e1d354839b067dbc415b9f2985`（本機副本 `/tmp/s2a2/three-kingdoms-ascendancy-491c3282ac4eb4e1d354839b067dbc415b9f2985`；`preview.html` 指向內容提交 `ab4345888630aa28c1303ce6710f3321fe0d521d`，兩份副本只差 `preview.html` 嘅 base 指向同 `?v=play43/play44` 版本字串，引擎同資料一致）。
- 只做分析，冇改任何倉庫、分支、引擎、資料或章號，冇 push、冇開分支、冇開 PR。
- 對應 CSV：`single-option-merge-impact.csv`（58 行，包括剔除嘅 5 場，另有「列入範圍」欄）。

## 數目

| 項目 | 場數 |
|---|---|
| 舊清單單選項 | 58 |
| 其中 pass:true | 42 |
| 其中手動掣（冇 pass） | 16 |
| Levin 指定剔除 | 5（c18_canon_open、c18_shu 係 pass:true；c18_canon_settle、p4_more、p4_more2 係手動掣） |
| **剔除後實際剩** | **53** |
| 其中 pass:true | **40** |
| 其中手動掣 | **13** |

即係重點要睇嘅 pass:true 場係 **40 場**，唔係 42 場。

## 同舊清單對照（fbadbf4f → 491c3282）

- 用同一套掃描規則喺 491c3282 重掃：主線剛好 1 項、非結局、冇 entryCheck 換選項，仍然係 58 場，scene_id 同舊清單完全一樣；pass:true 仍然 42 場。
- 251 場事件入面，只有 `c12_south` 資料有改（三個選項加咗 `setControl` 長沙、桂陽、零陵歸劉備），佢係假選擇候選，唔係單選項。
- Stage 2A 引擎改動（隱藏陣亡替代、die_* 自動續行、廢盟後斷聯盟回頭、讀檔補城）冇令任何單選項場多出或少咗選項。

## 「合併」點樣理解

- 計劃書 v2 寫「合併純過場入下一場開場」。
- 而家引擎已經對 `pass:true` 場做咗一半：入場時 `maybeAutoPass` 自動揀唯一選項，`absorbPassDialogue` 將呢場正文（包括 append、voice、whenGone 之後嘅版本）放入 `passLead`，貼喺下一場正文前面。所以 pass 場嘅正文、選項效果、旗標、afterLine 結果句，而家已經照行，只係唔使撳。
- 因此今次講嘅「併入」，係指**結構上刪走呢場節點**，將佢嘅正文同效果搬去前面嗰個選項或者下一場。以下逐場判斷刪走節點會唔會影響旗標、條件、演出。
- 「合併後正文長度」：pass 場係由該場開始，經自動過場停喺第一個要玩家揀嘅場時，畫面正文嘅字數（多個狀態取範圍），即係而家玩家實際見到嘅長度。手動掣場而家唔會併，寫「若併入」嘅估算（本場＋空行＋下一場）。長度用 node 載入引擎讀檔到該場再讀畫面文字計，屬輔助量度。

## 判斷準則

- **可安全合併**：冇旗標、數值、setControl 效果要搬（或者冇效果）；下一場只有呢場一個來源；唔係時期開場；冇結局續行或引擎按 id 處理；冇 nextIf。
- **有影響**：有以上任何一項，要喺合併時另外處理，否則旗標、去向、入場提示或演出會變。逐場寫明影響乜。
- 演出方面要留意：pass 場正常遊玩時唔會停低顯示，背景、立繪、標題本身已經唔會出現，玩家只見到下一場；但讀檔停喺 pass 場時，引擎 `resumeRun` 唔會自動過場（只對 die_* 會），舊檔可能停喺呢啲場，刪節點會令呢類舊檔對唔上。

## 結論統計（剔除後 40 場 pass:true）

- 可安全合併：5 場 —— pb_winter、pb_fan_road、c15_price、c16_staff、c19_three
- 有影響：35 場
- 要再睇：0 場（資料足以判斷；但以上全部未拍板）
- 手動掣 13 場：全部標「暫不改」，只列出影響。

## 共通影響（所有 pass 場都適用）

1. **回合數**：每個自動過場都會 `turnCount + 1`，畫面偵錯欄顯示回合。刪節點會令回合數少一。
2. **historyIds**：自動過場會記住呢場 id。而家只有 sw_open、sw_watch1、p15_ash、p11_night 會被 historyIds 檢查，單選項場冇被檢查，但刪節點後舊記錄會有唔存在嘅 id。
3. **軍餉插播**：兵力 ≥ 80000 而且未處理過時，每次揀選項後可能插 `crisis_pay`，插播背景沿用剛才嗰場。刪節點會令插播出現位置同背景來源改變。
4. **舊存檔**：停喺被刪場嘅舊檔會讀唔到（「上一鋪嘅劇情對唔上」）。
5. **連鎖 pass**：下一場本身係 pass 時，正文會一層層疊上去，合併後可能好長，例如 c12_north_camp 之後連過到 c13_people，畫面正文約 507–556 字。

## 一、pass:true 場（40 場）

| 原序號 | scene_id | pass | 列入範圍 | 去向 | 唯一選項效果 | 場景入場相關 | 下一場其他來源 | 背景（本場→下一場） | 跨 stage | 本場正文長度 | 合併後正文長度 | 結論 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 | sw_lose_after | 是 | 列入 | p15_ash | 旗標 wu_lost_chibi、prep_self_hold；afterLine「江東先折。我守江夏。未完嘅仗，我唔當完場。」 | setHere、whenGone 主講人不在時換詞 | p15_ash 其他來源：sw_win_watch、sw_win_aid、av_retreat、p10_end | jiangxia → p15_ash:jiangxia | p15_ash st15 | 65/71 | 160–189（落點 p15_ash） | 有影響：選項寫 wu_lost_chibi、prep_self_hold（wu_lost_chibi 引擎同 UI 會讀）；有 afterLine 結果句；p15_ash 亦由 sw_win_watch、sw_win_aid、av_retreat、p10_end 入，併入文字要按來源顯示；由 stage 7.5 跨去 stage 15，章節提示喺呢場之後先轉。 |
| 6 | p8b_no_zhuge_result | 是 | 列入 | av_void | 旗標 arrow_fail、arrows_short | append 追加句 | av_void 其他來源：p8b_fail_fog | chibi → av_void:chaisang | 否 | 65 | 186（落點 av_void） | 有影響：選項寫 arrow_fail、arrows_short；av_void 亦由 p8b_fail_fog 入，併入文字要按來源顯示；背景由赤壁轉柴桑（而家 pass 自動過，玩家見唔到赤壁背景；若舊檔停喺呢場就見得到）。 |
| 7 | av_follow | 是 | 列入 | p9_chain | 數值 army-200、prestige-1；旗標 followed_fireship、alliance_void、degraded_ally；afterLine「名可以無。船，我跟。」 | append 追加句、whenGone 主講人不在時換詞 | p9_chain 其他來源：p8b_return、av_beg_terms、av_solo_gate | chaisang → p9_chain:chibi | p9_chain st9 | 87/140 | 137（落點 p9_chain） | 有影響：選項寫 followed_fireship、alliance_void、degraded_ally，army -200、prestige -1，有 afterLine；p9_chain 亦由 p8b_return、av_beg_terms、av_solo_gate 入，文字要按來源顯示；跨 stage 8.5→9，係兩期之間，可能抽插曲（stage 8 有 ins8_boat、ins8_rite），刪走呢場會令插曲判斷改變；p9_chain 有 needsAdvisor 判斷。 |
| 8 | pb_winter | 是 | 列入 | pb_reed | afterLine「下游冇船。冇船，唔等於冇人記得呢座城。」 | append 追加句 | pb_reed 其他來源：冇 | jiangling → pb_reed:jiangling | 否 | 54 | 147（落點 pb_reed） | 可安全合併：冇旗標數值效果；pb_reed 只由呢場入；背景同為江陵。要保留 afterLine 結果句。注意 pb_winter 正文有按旗標追加句。 |
| 9 | pb_reed_saved | 是 | 列入 | pb_choice | 冇 | 冇 | pb_choice 其他來源：pb_reed | jiangling → pb_choice:jiangling | 否 | 113 | 148–160（落點 pb_choice） | 有影響：冇旗標效果，但 pb_choice 亦可以由 pb_reed 第三項「由得佢喺江上浮沉」直接入，費櫪獲救段唔可以無條件併入 pb_choice。 |
| 10 | pb_fan_road | 是 | 列入 | pb_fan_wall | 冇 | append 追加句 | pb_fan_wall 其他來源：冇 | xinye → pb_fan_wall:fancheng | 否 | 62 | 99–104（落點 pb_fan_wall） | 可安全合併：冇旗標數值效果；pb_fan_wall 只由呢場入。背景由新野轉樊城，但 pass 自動過場時玩家本身見唔到新野背景。 |
| 12 | c12_open_win | 是 | 列入 | c12_ransom／c12_wei_ash／c12_footing（nextIf） | 旗標 c12_saw_win；afterLine「勝係一時。立基先要有說法。」；nextIf 分流 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文、whenGone 主講人不在時換詞；引擎入場 noteJingnanEdict | c12_ransom 其他來源：冇；c12_wei_ash 其他來源：c12_ransom；c12_footing 其他來源：c12_wei_ash、c12_open_hold、c12_open_broke、c12_open_rift | jiangxia → c12_ransom:jiangxia、c12_wei_ash:jiangxia、c12_footing:jiangxia | 否 | 20/86 | 163–336（落點 c12_footing、c12_ransom） | 有影響：stage 17 時期開場；華容四個可續結局（CONTINUE_ENDINGS）會跳入呢場；入場有 noteJingnanEdict（曹操被斬／被擒嘅天下大事提示）；選項寫 c12_saw_win、有 afterLine；nextIf 按 cao_caught／cao_slain 分三個去向。 |
| 13 | c12_wei_ash | 是 | 列入 | c12_footing | 旗標 wei_pi_rise、north_window；afterLine「魏王席誰坐，北邊自己爭。我要先問：腳踏邊處。」 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文 | c12_footing 其他來源：c12_open_win、c12_open_hold、c12_open_broke、c12_open_rift | jiangxia → c12_footing:jiangxia | 否 | 119 | 273–313（落點 c12_footing） | 有影響：寫 wei_pi_rise、north_window，north_window 之後 c12_footing、c15_choice 會讀；有 afterLine；c12_footing 有多個來源。 |
| 14 | c12_open_hold | 是 | 列入 | c12_footing | 旗標 c12_from_stalemate | setHere、append 追加句、voice 按班底換講者／正文 | c12_footing 其他來源：c12_open_win、c12_wei_ash、c12_open_broke、c12_open_rift | jiangxia → c12_footing:jiangxia | 否 | 109 | 285–322（落點 c12_footing） | 有影響：四個江面未收可續結局（CONTINUE_ENDINGS）會跳入呢場；寫 c12_from_stalemate，c12_footing、c12_borrow_wu 會讀；c12_footing 有多個來源。 |
| 15 | c12_open_broke | 是 | 列入 | c12_footing | 旗標 c12_from_broke；afterLine「盟可以無。腳下不能空。」 | setHere、append 追加句 | c12_footing 其他來源：c12_open_win、c12_wei_ash、c12_open_hold、c12_open_rift | jiangling → c12_footing:jiangxia | 否 | 104 | 275–302（落點 c12_footing） | 有影響：寫 c12_from_broke，之後大量場景同 hereIf 會讀；有 afterLine；c12_footing 有多個來源；背景江陵，c12_footing 係江夏。 |
| 16 | c12_open_rift | 是 | 列入 | c12_footing | 旗標 c12_from_rift | setHere、append 追加句、voice 按班底換講者／正文 | c12_footing 其他來源：c12_open_win、c12_wei_ash、c12_open_hold、c12_open_broke | jiangling → c12_footing:jiangxia | 否 | 103 | 257–284（落點 c12_footing） | 有影響：寫 c12_from_rift，之後大量場景同 hereIf 會讀；c12_footing 有多個來源；背景江陵，c12_footing 係江夏。 |
| 17 | c12_south_camp | 是 | 列入 | c12_settle | 旗標 jingnan_base；afterLine「長沙、桂陽、零陵到手。人同鄰未穩，下一章再理。」 | setHere、append 追加句 | c12_settle 其他來源：c12_hold_city、c12_borrow_wu、c12_north_camp | changsha → c12_settle:jiangxia | 否 | 104 | 464–517（落點 c13_people） | 有影響：寫 jingnan_base（之後大量場景讀，引擎 syncOccupiedLands 亦讀）；有 afterLine；下一場 c12_settle 亦係 pass，會連過 c13_open 直到 c13_people；背景長沙，c12_settle 係江夏。 |
| 18 | c12_hold_city | 是 | 列入 | c12_settle | 旗標 only_hold | hereIf 按旗標定所在、append 追加句 | c12_settle 其他來源：c12_south_camp、c12_borrow_wu、c12_north_camp | jiangxia → c12_settle:jiangxia | 否 | 98 | 448–497（落點 c13_people） | 有影響：寫 only_hold，c12_borrow_wu、c12_settle、c13_open 會讀；下一場 c12_settle 亦係 pass，連過到 c13_people。 |
| 19 | c12_north_camp | 是 | 列入 | c12_settle | 旗標 north_peek_done；afterLine「只是試探。樊城、宛城都未佔領，人撤回帳裡。」 | hereIf 按旗標定所在 | c12_settle 其他來源：c12_south_camp、c12_hold_city、c12_borrow_wu | fancheng → c12_settle:jiangxia | 否 | 143 | 507–556（落點 c13_people） | 有影響：寫 north_peek_done，之後多場讀；有 afterLine；背景樊城（peeked_wancheng 時宛城），c12_settle 係江夏；連過到 c13_people。 |
| 20 | c12_settle | 是 | 列入 | c13_open | afterLine「地有了說法。下一程，理人。」 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文 | c13_open 其他來源：冇 | jiangxia → c13_open:guiyang | c13_open st18 | 124 | 309–358（落點 c13_people） | 有影響：冇旗標，但有 afterLine；下一場 c13_open 係 stage 18 時期開場（pass），跨 stage 17→18；正文會連埋 c13_open 一齊併入 c13_people。 |
| 21 | c13_open | 是 | 列入 | c13_people | 旗標 c13_begun；afterLine「地在人手裡，才叫地。」 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文 | c13_people 其他來源：冇 | guiyang → c13_people:guiyang | 否 | 95 | 183–210（落點 c13_people） | 有影響：stage 18 時期開場；寫 c13_begun；有 afterLine；c13_people 只由呢場入。 |
| 22 | c14_open | 是 | 列入 | c14_council | 旗標 c14_begun；afterLine「先問荊。荊若答得出口，再問峽。」 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文 | c14_council 其他來源：冇 | lingling → c14_council:lingling | 否 | 109 | 230–274（落點 c14_council） | 有影響：stage 19 時期開場；寫 c14_begun；有 afterLine；c14_council 只由呢場入。 |
| 23 | c14_probe | 是 | 列入 | c14_threshold | 旗標 shu_prelude_seen；afterLine「門的形狀，我見到了。鑰，未索。」 | setHere、append 追加句、voice 按班底換講者／正文 | c14_threshold 其他來源：c14_wu_pause | linjiang → c14_threshold:lingling | 否 | 90 | 187–206（落點 c14_threshold） | 有影響：寫 shu_prelude_seen（c16_west 讀）；有 afterLine；c14_threshold 亦由 c14_wu_pause 入；背景臨江，c14_threshold 零陵。 |
| 24 | c15_open | 是 | 列入 | c15_price／c15_rumor（nextIf） | nextIf 分流 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文 | c15_price 其他來源：c15_rumor；c15_rumor 其他來源：冇 | lingling → c15_price:lingling、c15_rumor:lingling | 否 | 62 | 176–213（落點 c15_choice） | 有影響：stage 20 時期開場；入蜀前奏十個可續結局（CONTINUE_ENDINGS）會跳入呢場；nextIf 按孔明狀態分去 c15_rumor 或 c15_price，兩個都係 pass，會連過到 c15_choice。 |
| 25 | c15_rumor | 是 | 列入 | c15_price | 旗標 c15_rumor_seen | hereIf 按旗標定所在 | c15_price 其他來源：c15_open | lingling → c15_price:lingling | 否 | 69 | 183–201（落點 c15_choice） | 有影響：寫 c15_rumor_seen，引擎 routeAPremises（A 路孔明轉投吳判斷）會讀；下一場 c15_price 亦係 pass，連過到 c15_choice。 |
| 26 | c15_price | 是 | 列入 | c15_choice | 冇 | hereIf 按旗標定所在、append 追加句 | c15_choice 其他來源：冇 | lingling → c15_choice:lingling | 否 | 43 | 112–130（落點 c15_choice） | 可安全合併：冇旗標數值效果；c15_choice 只由呢場入；背景同為零陵。留意 c15_choice 入場會寫 c15_east_split（引擎 noteC15Markers），合併時要保留。 |
| 27 | c16_open | 是 | 列入 | c16_axis | 冇 | hereIf 按旗標定所在、append 追加句 | c16_axis 其他來源：冇 | lingling → c16_axis:lingling | 否 | 73 | 119–170（落點 c16_axis） | 有影響：stage 21 時期開場；東鄰要價三個可續結局（CONTINUE_ENDINGS）會跳入呢場；c16_axis 只由呢場入。 |
| 28 | c16_north | 是 | 列入 | c16_staff／c16_counter（nextIf） | nextIf 分流 | setHere、hereIf 按旗標定所在、append 追加句 | c16_staff 其他來源：c16_west、c16_keep、c16_counter；c16_counter 其他來源：c16_west、c16_keep | fancheng → c16_staff:lingling、c16_counter:lingling | 否 | 86 | 147–195（落點 c16_counter、c16_settle） | 有影響：冇旗標，但 nextIf 按 zhuge_to_wu 分去 c16_staff（pass）或 c16_counter；背景樊城／宛城，下一場零陵。 |
| 29 | c16_west | 是 | 列入 | c16_staff／c16_counter（nextIf） | nextIf 分流 | setHere、append 追加句 | c16_staff 其他來源：c16_north、c16_keep、c16_counter；c16_counter 其他來源：c16_north、c16_keep | linjiang → c16_staff:lingling、c16_counter:lingling | 否 | 79 | 140–188（落點 c16_counter、c16_settle） | 有影響：冇旗標，但 nextIf 按 zhuge_to_wu 分流；背景臨江，下一場零陵。 |
| 30 | c16_keep | 是 | 列入 | c16_staff／c16_counter（nextIf） | nextIf 分流 | hereIf 按旗標定所在、append 追加句 | c16_staff 其他來源：c16_north、c16_west、c16_counter；c16_counter 其他來源：c16_north、c16_west | lingling → c16_staff:lingling、c16_counter:lingling | 否 | 51 | 112–160（落點 c16_counter、c16_settle） | 有影響：冇旗標，但 nextIf 按 zhuge_to_wu 分流；兩個下一場都有多個來源，文字要按來源顯示。 |
| 31 | c16_staff | 是 | 列入 | c16_settle | 冇 | hereIf 按旗標定所在、append 追加句 | c16_settle 其他來源：冇 | lingling → c16_settle:lingling | 否 | 19 | 59（落點 c16_settle） | 可安全合併：冇旗標數值效果；c16_settle 只由呢場入；背景同為零陵。 |
| 33 | c17_open | 是 | 列入 | c17_doors | 冇 | hereIf 按旗標定所在、append 追加句 | c17_doors 其他來源：冇 | lingling → c17_doors:lingling | 否 | 70 | 97–99（落點 c17_doors） | 有影響：stage 22 時期開場；本身 dialogue 係空，正文全部靠 append 按旗標生成；c17_doors 只由呢場入。 |
| 34 | c17_west | 是 | 列入 | c17_fork | 冇 | setHere、append 追加句 | c17_fork 其他來源：c17_north、c17_east、c17_stay | linjiang → c17_fork:lingling | 否 | 41 | 61–82（落點 c17_fork） | 有影響：冇旗標效果，但 c17_fork 由 c17_west／north／east／stay 四場入，各場正文唔同，併入文字一定要按來源顯示；背景臨江，c17_fork 零陵。 |
| 35 | c17_north | 是 | 列入 | c17_fork | 冇 | setHere、append 追加句 | c17_fork 其他來源：c17_west、c17_east、c17_stay | fancheng → c17_fork:lingling | 否 | 40 | 60–81（落點 c17_fork） | 有影響：同 c17_west，c17_fork 多來源；背景樊城，c17_fork 零陵。 |
| 36 | c17_east | 是 | 列入 | c17_fork | 冇 | hereIf 按旗標定所在、append 追加句 | c17_fork 其他來源：c17_west、c17_north、c17_stay | lingling → c17_fork:lingling | 否 | 33 | 53–73（落點 c17_fork） | 有影響：同 c17_west，c17_fork 多來源；背景同為零陵。 |
| 37 | c17_stay | 是 | 列入 | c17_fork | 冇 | hereIf 按旗標定所在、append 追加句 | c17_fork 其他來源：c17_west、c17_north、c17_east | lingling → c17_fork:lingling | 否 | 25 | 45（落點 c17_fork） | 有影響：同 c17_west，c17_fork 多來源；背景同為零陵。 |
| 43 | c18_change_open | 是 | 列入 | c18_wei | 冇 | setHere、append 追加句 | c18_wei 其他來源：冇 | wancheng → c18_wei:wancheng | 否 | 41 | 83–85（落點 c18_wei） | 有影響：stage 24 時期開場；c18_wei 只由呢場入；冇旗標效果。 |
| 44 | c18_wan | 是 | 列入 | c18_change_settle | 冇 | setHere、append 追加句 | c18_change_settle 其他來源：c18_wei | wancheng → c18_change_settle:wancheng | 否 | 88 | 137（落點 c18_change_settle） | 有影響：冇旗標效果，但 c18_change_settle 亦可以由 c18_wei 直接入，費櫪小門段唔可以無條件併入。 |
| 46 | c19_canon_open | 是 | 列入 | c19_three | 冇 | hereIf 按旗標定所在、append 追加句 | c19_three 其他來源：冇 | lingling → c19_three:lingling | 否 | 45 | 160–161（落點 c19_canon_settle） | 有影響：stage 25 時期開場；下一場 c19_three 亦係 pass，連過 c19_lose_jing 到 c19_canon_settle。 |
| 47 | c19_three | 是 | 列入 | c19_lose_jing | 冇 | hereIf 按旗標定所在、append 追加句、voice 按班底換講者／正文 | c19_lose_jing 其他來源：冇 | lingling → c19_lose_jing:lingling | 否 | 46 | 113–114（落點 c19_canon_settle） | 可安全合併：冇旗標數值效果；c19_lose_jing 只由呢場入；背景同為零陵。但下一場 c19_lose_jing 係 pass，會連埋一齊。 |
| 48 | c19_lose_jing | 是 | 列入 | c19_canon_settle | 旗標 lost_jingzhou；setControl jiangling→sun | hereIf 按旗標定所在、append 追加句 | c19_canon_settle 其他來源：冇 | lingling → c19_canon_settle:lingling | 否 | 46 | 66（落點 c19_canon_settle） | 有影響：選項寫 lost_jingzhou，setControl 江陵歸孫；冇佔領提示（唔係歸劉備），但地圖會變。 |
| 50 | c19_change_open | 是 | 列入 | c19_sun | 冇 | append 追加句、voice 按班底換講者／正文 | c19_sun 其他來源：冇 | lingling → c19_sun:lingling | 否 | 37 | 51（落點 c19_sun） | 有影響：stage 26 時期開場；c19_sun 只由呢場入；冇旗標效果。 |
| 51 | c19_sun_won | 是 | 列入 | c19_change_settle／c19_zhuge_wu（nextIf） | nextIf 分流 | 冇 | c19_change_settle 其他來源：c19_zhuge_wu；c19_zhuge_wu 其他來源：冇 | lingling → c19_change_settle:lingling、c19_zhuge_wu:lingling | 否 | 19 | 69–132（落點 c19_change_settle） | 有影響：冇旗標，但 nextIf 按 zhuge_to_wu 等分去 c19_zhuge_wu（pass）或 c19_change_settle。 |
| 52 | c19_zhuge_wu | 是 | 列入 | c19_change_settle | 冇 | append 追加句、voice 按班底換講者／正文 | c19_change_settle 其他來源：c19_sun_won | lingling → c19_change_settle:lingling | 否 | 22 | 72–112（落點 c19_change_settle） | 有影響：冇旗標效果，但 c19_change_settle 亦可以由 c19_sun_won 直接入，文字要按來源顯示。 |
| 58 | c20_change_open | 是 | 列入 | c20_unify | 冇 | append 追加句 | c20_unify 其他來源：冇 | lingling → c20_unify:lingling | 否 | 39 | 74–100（落點 c20_unify） | 有影響：stage 28 時期開場；下一場 c20_unify 係結局確認掣。 |

## 二、手動掣場（13 場，暫不改）

| 原序號 | scene_id | pass | 列入範圍 | 去向 | 唯一選項效果 | 場景入場相關 | 下一場其他來源 | 背景（本場→下一場） | 跨 stage | 本場正文長度 | 合併後正文長度 | 結論 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 3 | p4_xushu | 否（手動掣） | 暫不改（手動掣） | p4_xiang | 數值 food+5、army-300、people+2；旗標 xu_leave；setControl xinye→cao、fancheng→cao | 冇 | p4_xiang 其他來源：p4_pangtong、p4_fazheng、p4_flee、p4_stand、p4_people、die_xinye_guan、die_xinye_fei、die_xinye_zhao、die_lei_xinye、die_hu_xinye | xinye → p4_xiang:xiangyang | 否 | 36 | 而家唔併（手動）；若併入約 36+2+43≈81 | 暫不改。手動掣；選項寫 xu_leave、數值，並 setControl 將新野、樊城交曹操（實測新野出「城池失守」提示）。下一場 p4_xiang 亦由其他路線入，正文唔可以無條件併入。 |
| 4 | p4_sima | 否（手動掣） | 暫不改（手動掣） | p4_people | 數值 army-300、people+3、food-1；旗標 led_people | 冇 | p4_people 其他來源：p4_fire、p4_more、p4_more2、p4_pangtong | xinye → p4_people:xinye | 否 | 29 | 而家唔併（手動）；若併入約 29+2+40≈71 | 暫不改。手動掣；選項寫 led_people 同數值。下一場 p4_people 有多個來源。 |
| 11 | pb_stay | 否（手動掣） | 暫不改（手動掣） | pb_sail | 冇 | 冇 | pb_sail 其他來源：pb_fan_market、pb_salt、pb_cure、pb_recruit、pb_sail | jiangling → pb_sail:jiangling | 否 | 29 | 而家唔併（手動）；若併入約 29+2+73≈104 | 暫不改。手動掣；冇旗標效果。呢場係「邊度都唔去，守住江陵」路線嘅停留場面，本身有停留意思（t316u 保留 pb_stay）。下一場 pb_sail 有多個來源。 |
| 32 | c16_settle | 否（手動掣） | 暫不改（手動掣） | c17_open | 冇 | hereIf 按旗標定所在、voice 按班底換講者／正文 | c17_open 其他來源：冇 | lingling → c17_open:lingling | c17_open st22 | 38 | 而家唔併（手動）；若併入約 38+2+?≈40 | 暫不改。手動掣，章末收束；下一場 c17_open 係 stage 22 時期開場（pass），撳完會自動再過到 c17_doors。 |
| 38 | c17_canon | 否（手動掣） | 暫不改（手動掣） | c18_canon_open | 冇 | hereIf 按旗標定所在、append 追加句 | c18_canon_open 其他來源：冇 | lingling → c18_canon_open:linjiang | c18_canon_open st23 | 17 | 而家唔併（手動）；若併入約 17+2+?≈19 | 暫不改。手動掣；去 c18_canon_open（入川暫停段）。 |
| 39 | c17_change | 否（手動掣） | 暫不改（手動掣） | c18_change_open | 冇 | hereIf 按旗標定所在、append 追加句 | c18_change_open 其他來源：冇 | lingling → c18_change_open:wancheng | c18_change_open st24 | 40 | 而家唔併（手動）；若併入約 40+2+?≈42 | 暫不改。手動掣；去 c18_change_open（stage 24 開場，pass）。 |
| 45 | c18_change_settle | 否（手動掣） | 暫不改（手動掣） | c19_change_open | 旗標 took_wancheng；setControl wancheng→liubei | setHere、append 追加句、voice 按班底換講者／正文 | c19_change_open 其他來源：冇 | wancheng → c19_change_open:lingling | c19_change_open st26 | 47 | 而家唔併（手動）；若併入約 47+2+?≈49 | 暫不改。手動掣；選項寫 took_wancheng 並 setControl 宛城歸劉備，有佔領提示。 |
| 49 | c19_canon_settle | 否（手動掣） | 暫不改（手動掣） | c20_canon_open | 冇 | hereIf 按旗標定所在 | c20_canon_open 其他來源：冇 | lingling → c20_canon_open:lingling | c20_canon_open st27 | 18 | 而家唔併（手動）；若併入約 18+2+69≈89 | 暫不改。手動掣，章末收束。 |
| 53 | c19_change_settle | 否（手動掣） | 暫不改（手動掣） | c20_change_open | 冇 | append 追加句 | c20_change_open 其他來源：冇 | lingling → c20_change_open:lingling | c20_change_open st28 | 48 | 而家唔併（手動）；若併入約 48+2+?≈50 | 暫不改。手動掣，章末收束；下一場 c20_change_open（pass）。 |
| 54 | c20_canon_open | 否（手動掣） | 暫不改（手動掣） | c20_wu_march | 冇 | append 追加句 | c20_wu_march 其他來源：冇 | lingling → c20_wu_march:lingling | 否 | 69 | 而家唔併（手動）；若併入約 69+2+46≈117 | 暫不改。手動掣；stage 27 時期開場。 |
| 55 | c20_wu_march | 否（手動掣） | 暫不改（手動掣） | c20_wu_fail | 冇 | append 追加句 | c20_wu_fail 其他來源：冇 | lingling → c20_wu_fail:lingling | 否 | 46 | 而家唔併（手動）；若併入約 46+2+35≈83 | 暫不改。手動掣。 |
| 56 | c20_wu_fail | 否（手動掣） | 暫不改（手動掣） | c20_retreat | 冇 | append 追加句 | c20_retreat 其他來源：冇 | lingling → c20_retreat:lingling | 否 | 35 | 而家唔併（手動）；若併入約 35+2+50≈87 | 暫不改。手動掣。 |
| 57 | c20_retreat | 否（手動掣） | 暫不改（手動掣） | c20_death | 冇 | append 追加句 | c20_death 其他來源：冇 | lingling → c20_death:lingling | 否 | 50 | 而家唔併（手動）；若併入約 50+2+51≈103 | 暫不改。手動掣；下一場 c20_death 係結局確認。 |

## 三、剔除場（5 場，只列出）

| 原序號 | scene_id | pass | 原因 |
|---|---|---|---|
| 1 | p4_more | 否（手動掣） | Levin 指定剔除（軍師之計續頁） |
| 2 | p4_more2 | 否（手動掣） | Levin 指定剔除（軍師之計續頁） |
| 40 | c18_canon_open | 是 | Levin 指定剔除（入川暫停） |
| 41 | c18_shu | 是 | Levin 指定剔除（入川暫停） |
| 42 | c18_canon_settle | 否（手動掣） | Levin 指定剔除（入川暫停） |

## 補充觀察

- `p4_more`、`p4_more2` 雖然喺舊清單，但實測（讀檔）畫面唔止一個掣：會按已聽嘅計補「按已聽嘅計行事，唔再等」，全武將時 p4_more 仲有「徐庶搬糧，城可以後算」「法正帶你行小路」。本身已剔除，只作記錄。
- `c17_open` 嘅 dialogue 係空字串，正文全部由 append 按旗標生成；合併時要連 append 一齊搬。
- `c18_shu`（剔除，入川暫停）選項寫 `took_yizhou` 同 setControl 成都、巴郡、臨江，屬佔領效果，唔可以漏。
