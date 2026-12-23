# Stage 2B 草案 2：132 場假選擇分類標籤

- 來源：Stage 2A 分支 head `491c3282ac4eb4e1d354839b067dbc415b9f2985` 本機副本。
- 只做分類，冇刪選項、冇改去向、冇改任何倉庫檔。
- 對應 CSV：`fake-choice-classification.csv`（132 行，包括共用去向、選項文字、主標籤、次標籤、理由、建議方向）。

## 同舊清單對照

- 舊清單 `fake-choice-candidates.csv` 由預覽 `fbadbf4f` 掃出。喺 491c3282 用同一規則重掃，仍然 132 場，scene_id 完全一樣。
- 唯一資料差異：`c12_south` 三個選項喺 Stage 2A 加咗 `setControl`（長沙、桂陽、零陵歸劉備）。三項都加同一組 setControl，所以三項之間仍然係數值、旗標唔同，分類唔受影響。

## 分類準則

每場只得一個主標籤。判斷次序：

1. **過渡收束**：共用去向嗰組選項之間，冇數值、旗標、班底、setControl、政策、戰死判定、分流條件嘅分別；最多只係選項文字或 afterLine 旁白唔同。即係揀邊項都一樣，只係語氣或過場。
2. **既有戰死/ifGone 分流**：共用去向本身係由戰死、人不在、ifGone、鎖定替代、或 `meet`（按出場人物）造成，而且同一情況入面，玩家見到嘅共用選項冇實質分別。如果選項本身寫唔同旗標或數值，就算場內有 ifGone，都歸高價值加戲，並喺次標籤寫「附帶」。
3. **高價值加戲**：共用去向嗰組選項之間，文字以外仲有旗標、數值、班底、setControl、政策、戰死判定或後續反應（例如下一場按呢場寫嘅旗標追加句）嘅分別，值得保留或者之後加戲。

補充：
- 有 `entryCheck` 嘅場（p2_visits、p5_changban、p6_jiangxia、p7_chai、p8_prep、p9_chain）按入場分支入面嘅共用組判斷。
- 一場有幾組共用去向（p10_end）時，只要其中一組有實質分別，就歸高價值加戲，並喺次標籤註明有條件重複項。
- 「建議方向」欄只係參考，**全部未拍板**，唔代表決定刪除或合併任何選項。

## 統計

| 主標籤 | 場數 |
|---|---|
| 高價值加戲 | 124 |
| 既有戰死/ifGone 分流 | 1 |
| 過渡收束 | 7 |
| 合計 | 132 |

說明：按上面準則，「既有戰死/ifGone 分流」只有 **p14_meet** 一場。其他帶 ifGone、戰死判定或 meet 嘅場（例如 p3_charge、p4_flee、p6_levy、p11_split、p12_arrive、p14_order、p16_house），共用選項本身寫唔同旗標或數值，所以歸高價值加戲，次標籤註明附帶戰死／ifGone。如果 Levin 想將「場內有戰死／ifGone 選項」都算入第二類，數目會唔同，呢點要佢定。

- 過渡收束 7 場：p7_tea、pb_downriver、pb_fan_wall、pb_fan_market、pb_quay、pb_salt、pb_cure
- 既有戰死/ifGone 分流 1 場：p14_meet

## 逐場分類

| # | scene_id | 時期 | 共用去向 | 主標籤 | 次標籤 | 理由 | 建議方向（未拍板） |
|---|---|---|---|---|---|---|---|
| 1 | p1_hearts | stage 1 新野起家 | [base] p1_gate ← 選項 1、2 | 高價值加戲 |  | 兩項分別係減稅（army +200、holdStep 2）同請徐庶入班底（got_xushu），班底同準備線唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 2 | p1_army | stage 1 新野起家 | [base] p1_gate ← 選項 1、2、3 | 高價值加戲 |  | 三項數值、旗標、安民政策唔同，守倉項有 guardGranary。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 3 | p1_fan | stage 1 新野起家 | [base] p1_gate ← 選項 1、2 | 高價值加戲 |  | 幫樊城會 setControl 樊城歸劉備同 helped_fan；派趙雲只係偵察，有 fallback。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 4 | p1_gate | stage 1 新野起家 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項數值、旗標（hearts_ready）、安民政策、holdStep 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 5 | p2_visits | stage 2 三顧草廬 | [entryCheck.pass] p2_plan ← 選項 1、2；[entryCheck.fail] p2_other ← 選項 1、2 | 高價值加戲 | 入場分支先收束 | 入場 pass 分支兩項 holdStep 同數值唔同；fail 分支兩項分別請龐統或徐庶入班底。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 6 | p2_revisit | stage 2 三顧草廬 | [base] p2_visits ← 選項 1、2 | 高價值加戲 | 輕微分別 | 一項加安民數值同政策，一項冇效果，只係再敲門。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 7 | p2_plan | stage 2 三顧草廬 | [base] p2_ready ← 選項 1、2 | 高價值加戲 |  | fire_ready 對 grain_first，備戰政策同 holdStep 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 8 | p2_other | stage 2 三顧草廬 | [base] p2_ready ← 選項 1、2 | 高價值加戲 |  | 分別請司馬徽或法正入班底，旗標唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 9 | p2_wild | stage 2 三顧草廬 | [base] p2_ready ← 選項 1、2、3 | 高價值加戲 |  | 分別請李鐵、胡三入班底，或兩個都唔請（left_camp）；wild_path 之後有場景讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 10 | p2_brothers | stage 2 三顧草廬 | [base] p2_ready ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同；looked_back 之後 p16_gate 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 11 | p2_ready | stage 2 三顧草廬 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 放探子、斬探子、問糧道，旗標、數值、備戰政策唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 12 | p3_ambush | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 附帶：追擊項有張飛 ifGone 同戰死判定 | 追擊寫 chased_xiahou、備戰政策；數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 13 | p3_hold | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 附帶：戰死判定 | 夜襲寫 night_raid，有關羽戰死判定；等天光冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 14 | p3_liti | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 附帶：張飛 ifGone、戰死判定 | 追擊寫 chased_xiahou，有張飛戰死判定；收炮冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 15 | p3_rock | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 輕微分別 | 數值唔同，再推一輪寫 rock_twice。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 16 | p3_husan | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 |  | 合圍寫 drunk_pocket，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 17 | p3_brush | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 輕微分別 | 兩項冇旗標，但數值方向唔同（army -200、people +1 對 food +1、army +100）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 18 | p3_charge | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 附帶：張飛 ifGone、戰死判定 | 跟住衝寫 charged_with_fei，有張飛戰死判定；收兵冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 19 | p3_pangtong | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 | 附帶：張飛 ifGone、戰死判定 | 做餌寫 decoy_rear，有張飛戰死判定；收住冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 20 | p3_xushu | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 |  | 夜奪糧車寫 took_grain_cart，food +5；只截前隊冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 21 | p3_fazheng | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 |  | 背後一擊寫 rear_strike，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 22 | p3_sima | stage 3 博望坡 | [base] p3_after ← 選項 1、2 | 高價值加戲 |  | 擂鼓寫 drum_line，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 23 | p3_recruit | stage 3 博望坡 | [base] p3_bowang ← 選項 1、2、3 | 高價值加戲 |  | 分別請龐統、徐庶、法正入班底。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 24 | p3_after | stage 3 博望坡 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項數值唔同；補兵寫 refilled_bowang 同 holdDone。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 25 | p4_flee | stage 4 新野決戰 | [base] p4_xiang ← 選項 1、2 | 高價值加戲 | 附帶：關羽 ifGone、戰死判定 | 開水寫 flooded_baihe，有關羽戰死判定；快馬走冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 26 | p4_stand | stage 4 新野決戰 | [base] p4_xiang ← 選項 1、2 | 高價值加戲 | 附帶：張飛 ifGone | 突圍寫 broke_out；斷後數值唔同，有張飛 ifGone。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 27 | p4_people | stage 4 新野決戰 | [base] p4_xiang ← 選項 1、2 | 高價值加戲 | 附帶：趙雲 ifGone、戰死判定 | 兩項數值唔同，setControl 唔同（斷後多交樊城俾曹操），斷後有趙雲戰死判定。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 28 | p4_xiang | stage 4 新野決戰 | [base] 下一時期開場（next 為空） ← 選項 2、3 | 高價值加戲 |  | 共用兩項分別寫 skipped_xiang、raided_cao_grain，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 29 | p4_refused | stage 4 新野決戰 | [base] 下一時期開場（next 為空） ← 選項 1、3 | 高價值加戲 | 附帶：孔明 ifGone 保留鎖定項 | 共用兩項分別寫 refused_plan、begged_xiang，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 30 | p4_hold_win | stage 4 新野決戰 | [base] p4_held_after ← 選項 2、3 | 高價值加戲 |  | 共用兩項分別寫 saved_granary（guardGranary）、calmed_xinye，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 31 | p4_counter | stage 4 新野決戰 | [base] p4_held_after ← 選項 1、2 | 高價值加戲 |  | 追擊寫 chased_vanguard，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 32 | p4_held_after | stage 4 新野決戰 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項數值唔同，分別寫 repaired_xinye、scouted_cao。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 33 | p5_changban | stage 5 長坂坡／帶城：新野出兵 | [entryCheck.pass] p5_sally ← 選項 1、2、3 | 高價值加戲 | 入場分支先收束 | 入場 pass 分支三項數值唔同，分別寫 sally_xinye、split_xinye_guard。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 34 | p5_zhao | stage 5 長坂坡／帶城：新野出兵 | [base] p5_cross ← 選項 1、2 | 高價值加戲 | 附帶：趙雲 ifGone、戰死判定 | 接應寫 saved_family，有趙雲戰死判定；先走 people -1。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 35 | p5_fei | stage 5 長坂坡／帶城：新野出兵 | [base] p5_cross ← 選項 1、2 | 高價值加戲 | 附帶：張飛 ifGone | 分別寫 fei_shout、broke_bridge，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 36 | p5_self | stage 5 長坂坡／帶城：新野出兵 | [base] p5_cross ← 選項 1、2 | 高價值加戲 | 附帶：關羽 ifGone、戰死判定 | 硬闖寫 forced_cross，有關羽戰死判定；輕裝走冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 37 | p5_sally | stage 5 長坂坡／帶城：新野出兵 | [base] p5_held_join ← 選項 1、2 | 高價值加戲 |  | 打散探路寫 broke_scout；追遠數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 38 | p5_held_join | stage 5 長坂坡／帶城：新野出兵 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項數值唔同，分別寫 held_then_south、garrison_xinye（p6_jiangxia 讀）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 39 | p5_cross | stage 5 長坂坡／帶城：新野出兵 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 | 附帶：關羽 ifGone | 三項數值唔同，會合寫 met_guan。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 40 | p6_from_xinye | stage 6 退守江夏／帶城：帶城南下 | [base] p6_south_meet ← 選項 1、2、3 | 高價值加戲 | 附帶：孔明 ifGone | 三項旗標唔同；留孔明寫 zhuge_rear 並將諸葛亮移出班底。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 41 | p6_south_meet | stage 6 退守江夏／帶城：帶城南下 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（heard_lusu、delayed_south、cities_first）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 42 | p7_city_name | stage 7 舌戰群儒／帶城：以城會孫權 | [base] p7_city_hall ← 選項 1、2 | 高價值加戲 |  | 逐個答寫 won_debate，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 43 | p7_city_hall | stage 7 舌戰群儒／帶城：以城會孫權 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（alliance_sun、borrowed_troops、returned_xinye），引擎會讀 alliance_sun。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 44 | p8_grain_ship | stage 8 柴桑結盟／帶城：兩城結盟 | [base] p8_two_cities ← 選項 1、2 | 高價值加戲 |  | 分別寫 yu_leads、rice_kept，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 45 | p8_two_cities | stage 8 柴桑結盟／帶城：兩城結盟 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（orders_set、watched_wind、xinye_listen）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 46 | p6_jiangxia | stage 6 退守江夏／帶城：帶城南下 | [entryCheck.pass] p6_from_xinye ← 選項 1、2、3 | 高價值加戲 | 入場分支先收束 | 入場 pass 分支三項旗標唔同（seal_xinye、grain_gift、letter_qi）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 47 | p6_qi | stage 6 退守江夏／帶城：帶城南下 | [base] p6_meet ← 選項 1、2、3 | 高價值加戲 | 附帶：孔明 ifGone | 三項數值唔同；留孔明寫 zhuge_rear 並移出班底。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 48 | p6_own | stage 6 退守江夏／帶城：帶城南下 | [base] p6_meet ← 選項 1、2 | 高價值加戲 | 輕微分別 | 兩項冇旗標，但數值方向唔同（安民 people +2 對開倉 army +400、people -1）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 49 | p6_levy | stage 6 退守江夏／帶城：帶城南下 | [base] p6_meet ← 選項 1、2、3 | 高價值加戲 | 附帶：趙雲 ifGone 保留「殘兵自己編隊」 | 三項數值唔同，傾盡徵兵 army +30000、people -6 並寫 levied_hard。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 50 | p6_meet | stage 6 退守江夏／帶城：帶城南下 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（heard_lusu、asked_advisor、refused_lusu）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 51 | p7_chai | stage 7 舌戰群儒／帶城：以城會孫權 | [entryCheck.pass] p7_city_name ← 選項 1、2、3 | 高價值加戲 | 入場分支先收束 | 入場 pass 分支三項旗標唔同（named_xinye、met_quan、xinye_vanguard）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 52 | p7_debate | stage 7 舌戰群儒／帶城：以城會孫權 | [base] p7_tea ← 選項 1、2 | 高價值加戲 |  | 逐個駁寫 won_debate，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 53 | p7_quan | stage 7 舌戰群儒／帶城：以城會孫權 | [base] p7_tea ← 選項 1、2 | 高價值加戲 |  | 激將寫 provoked_quan 同 hardLine，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 54 | p7_yu | stage 7 舌戰群儒／帶城：以城會孫權 | [base] p7_tea ← 選項 1、2 | 高價值加戲 |  | 分別寫 yu_friendly、tested_yu，prestige 方向相反。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 55 | p7_tea | stage 7 舌戰群儒／帶城：以城會孫權 | [base] p7_hall ← 選項 1、2 | 過渡收束 |  | 兩項效果完全相同（people +1），冇旗標，只有語氣分別。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 56 | p7_hall | stage 7 舌戰群儒／帶城：以城會孫權 | [base] 下一時期開場（next 為空） ← 選項 1、2 | 高價值加戲 |  | 共用兩項分別寫 alliance_sun、borrowed_troops，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 57 | sw_open | stage 7.5 東吳獨戰 | [base] sw_watch1 ← 選項 1、3 | 高價值加戲 |  | 共用兩項分別寫 solo_watch、solo_asked_su，後者 prestige -1 並有 afterLine。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 58 | sw_watch1 | stage 7.5 東吳獨戰 | [base] sw_watch2 ← 選項 1、2 | 高價值加戲 | 輕微分別 | 分別寫 watched_only、sent_self_hold_note，後者有 afterLine。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 59 | sw_watch2 | stage 7.5 東吳獨戰 | [base] sw_watch_fork ← 選項 1、2 | 高價值加戲 | 輕微分別 | 分別寫 watched_till_dawn、jiangxia_batten。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 60 | sw_aid1 | stage 7.5 東吳獨戰 | [base] sw_aid2 ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值、afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 61 | sw_aid2 | stage 7.5 東吳獨戰 | [base] sw_aid_fork ← 選項 1、2 | 高價值加戲 |  | 分別寫 aid_feint、aid_held_back，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 62 | sw_win_watch | stage 7.5 東吳獨戰 | [base] p15_ash ← 選項 1、2 | 高價值加戲 |  | 一項寫 wu_won_alone；另一項 prestige -1 寫 congratulated_wu；afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 63 | sw_win_aid | stage 7.5 東吳獨戰 | [base] p15_ash ← 選項 1、2 | 高價值加戲 |  | 旗標組合唔同（wu_won_alone 對 claimed_no_merit），prestige 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 64 | sw_lose_watch | stage 7.5 東吳獨戰 | [base] sw_lose_after ← 選項 1、2 | 高價值加戲 | 輕微分別 | 分別寫 prep_self_hold、probed_after_wu_loss，冇數值分別。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 65 | sw_lose_aid | stage 7.5 東吳獨戰 | [base] sw_lose_after ← 選項 1、2 | 高價值加戲 | 輕微分別 | 分別寫 prep_self_hold、probed_after_wu_loss；打探項 prestige +1。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 66 | p8_prep | stage 8 柴桑結盟／帶城：兩城結盟 | [entryCheck.pass] p8_grain_ship ← 選項 1、2、3 | 高價值加戲 | 入場分支先收束 | 入場 pass 分支三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 67 | p8_water | stage 8 柴桑結盟／帶城：兩城結盟 | [base] p8_eve ← 選項 1、2、3 | 高價值加戲 |  | 三項數值唔同；借大隊 army +40000 寫 mega_levy。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 68 | p8_poach | stage 8 柴桑結盟／帶城：兩城結盟 | [base] p8_eve ← 選項 1、2、3 | 高價值加戲 |  | 分別招張遼、徐晃入班底，或嘲荀攸。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 69 | p8_split | stage 8 柴桑結盟／帶城：兩城結盟 | [base] p8_eve ← 選項 1、2 | 高價值加戲 |  | 分別寫 yu_leads、argued_yu，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 70 | p8_eve | stage 8 柴桑結盟／帶城：兩城結盟 | [base] p8b_order ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 71 | p8b_order | stage 8.5 草船借箭 | [base] p8b_plan 或 p8b_no_zhuge（按孔明是否在營，兩項相同） ← 選項 1、2 | 高價值加戲 | 輕微分別 | 爭一句寫 argued_arrow、prestige -1，有 afterLine。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 72 | p8b_plan | stage 8.5 草船借箭 | [base] p8b_fog ← 選項 1、2 | 高價值加戲 | 輕微分別 | 加派護船寫 boat_escort，army 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 73 | p8b_fog | stage 8.5 草船借箭 | [base] p8b_return ← 選項 1、2 | 高價值加戲 |  | 貪多項有 20% fork 轉 p8b_fail_fog，寫 boat_greedy；數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 74 | p8b_return | stage 8.5 草船借箭 | [base] p9_chain ← 選項 1、2 | 高價值加戲 | 輕微分別 | 一項 prestige +1；另一項寫 modest_fog；afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 75 | p8b_fail_fog | stage 8.5 草船借箭 | [base] av_void ← 選項 1、2 | 高價值加戲 | 輕微分別 | 兩項旗標相同，但「再湊一夜」food -2、army -100。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 76 | p8b_no_zhuge | stage 8.5 草船借箭 | [base] p8b_no_zhuge_result ← 選項 1、2、3 | 高價值加戲 |  | 三項分別寫 forced_fletching、begged_arrows、lied_arrows，下一場 p8b_no_zhuge_result 按呢啲旗標追加句。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 77 | av_beg | stage 8.5 草船借箭 | [base] av_beg_terms ← 選項 1、2 | 高價值加戲 | 輕微分別 | 求情唔叩頭寫 begged_soft、prestige -2。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 78 | p9_chain | stage 9 赤壁佈陣 | [entryCheck.pass] p9_wind ← 選項 1、3 | 高價值加戲 | 入場分支先收束；附帶戰死判定 | 入場 pass 分支共用兩項分別寫 wild_chain（李鐵戰死判定）、plan_fire。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 79 | p9_wind | stage 9 赤壁佈陣 | [base] p9_ready ← 選項 1、2 | 高價值加戲 | 附帶：戰死判定 | 分別寫 east_wind、oil_boats，後者有龐統戰死判定。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 80 | p9_grain | stage 9 赤壁佈陣 | [base] p9_ready ← 選項 1、2 | 高價值加戲 | 附帶：戰死判定 | 分別寫 burned_wulin（setControl 烏林 contested）、stole_grain，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 81 | p9_fake | stage 9 赤壁佈陣 | [base] p9_ready ← 選項 1、2 | 高價值加戲 | 附帶：戰死判定 | 分別寫 fake_letter、almost_caught，後者有法正戰死判定。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 82 | p9_ready | stage 9 赤壁佈陣 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 83 | p10_fire | stage 10 赤壁之戰 | [base] p10_end ← 選項 1、2 | 高價值加戲 | 附帶：戰死判定 | 分別寫 fire_attack、fire_short，p10_end 按呢啲旗標顯示選項。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 84 | p10_melee | stage 10 赤壁之戰 | [base] p10_death ← 選項 2、3 | 高價值加戲 | 附帶：戰死判定 | 共用兩項分別寫 fell_back、died_fighting，數值差好大，後者有關羽戰死判定。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 85 | p10_raid | stage 10 赤壁之戰 | [base] p10_end ← 選項 1、2 | 高價值加戲 | 附帶：戰死判定 | 共用兩項分別寫 raid_success（setControl 烏林歸劉備）、raid_ambushed。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 86 | p10_end | stage 10 赤壁之戰 | [base] p14_order ← 選項 1、5；p15_ash ← 選項 3、7、9；結局 liubei_retreat ← 選項 4、8、10 | 高價值加戲 | 部分組係條件重複項 | 共用去 p14_order 兩項分別寫 claimed_fire、claimed_raid；去 p15_ash 三項數值有少少分別；去結局 liubei_retreat 三項完全相同，只係 needFlags 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 87 | p11_split | stage 11 暗渡漢水 | [base] p11_night ← 選項 1、2、3 | 高價值加戲 | 附帶：張飛不在時三條旗隊頂替 | 三項數值、旗標唔同（lied_to_people、faced_fei）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 88 | p11_night | stage 11 暗渡漢水 | [base] p11_shan ← 選項 1、2、3 | 高價值加戲 | 附帶：趙雲 ifGone、戰死判定 | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 89 | p11_shan | stage 11 暗渡漢水 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 90 | p12_arrive | stage 12 武陵收蠻 | [base] p12_flood ← 選項 1、2、3 | 高價值加戲 | 附帶：關羽、趙雲 ifGone | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 91 | p12_flood | stage 12 武陵收蠻 | [base] p12_oath ← 選項 1、2 | 高價值加戲 |  | 分別寫 saved_wuxi、saved_one_camp，數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 92 | p12_oath | stage 12 武陵收蠻 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項兵力唔同（20000／5000／20000），分別寫 man_army、man_vanguard、named_jiangling。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 93 | p12_oath_cold | stage 12 武陵收蠻 | [base] 下一時期開場（next 為空） ← 選項 1、2、3 | 高價值加戲 |  | 三項兵力、數值、旗標唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 94 | p13_news | stage 13 突襲江陵 | [base] p13_fall ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（warned_zhou、looked_back），looked_back 之後 p16_gate 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 95 | p13_fall | stage 13 突襲江陵 | [base] p13_pincer ← 選項 1、2、3 | 高價值加戲 | 附帶：沙摩柯 ifGone、戰死判定 | 三項旗標唔同，setControl 唔同（燒倉令江陵 contested）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 96 | p13_pincer | stage 13 突襲江陵 | [base] p16_dawn ← 選項 1、2 | 高價值加戲 | 附帶：關羽 ifGone | 共用兩項數值唔同，追殘兵寫 chased_cao_rear。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 97 | p14_order | stage 14 華容道／帶城：帶城追至華容 | [base] p14_pass ← 選項 1、2、3、4 | 高價值加戲 | 附帶：三將 ifGone | 四項寫唔同旗標（sent_guan/fei/yun_huarong、liu_at_huarong），決定華容由邊個出場。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 98 | p14_pass | stage 14 華容道／帶城：帶城追至華容 | [base] p14_meet ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（sealed_pass、let_half、blocked_north），引擎之後會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 99 | p14_meet | stage 14 華容道／帶城：帶城追至華容 | [base] 結局 liubei_huarong_release ← 選項 1、5、8、11；p14_fight ← 選項 2、3、6、7、9、10、12、13 | 既有戰死/ifGone 分流 | 高價值：生擒寫 try_capture | 共用組係同一組決定（放行／截殺／生擒）按 meet 分成關羽、張飛、趙雲、劉備四個版本；同一版本入面截殺同生擒仍有 try_capture 分別。 | 保留現有按出場人物分流（未拍板） |
| 100 | p15_ash | stage 15 江面未收 | [base] p15_sun ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 101 | p15_sun | stage 15 江面未收 | [base] p15_city ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同；self_first 之後 c12_open_hold 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 102 | p15_city | stage 15 江面未收 | [base] p15_fork ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 103 | p16_dawn | stage 16 江陵斷盟 | [base] p16_house ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 104 | p16_house | stage 16 江陵斷盟 | [base] p16_wu ← 選項 1、2、3、4、5、6、7、8、9、10、11、12 | 高價值加戲 | 附帶：按 meet 分情況；張飛 ifGone | 十二項按 meet 分四組情況，各項旗標唔同；ignored_fei、gift_wuxi 之後多場會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 105 | p16_wu | stage 16 江陵斷盟 | [base] p16_gate ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（hold_vs_wu、parley_wu、strike_wu）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 106 | p16_gate | stage 16 江陵斷盟 | [base] 下一時期開場（next 為空） ← 選項 1、2、3、4、5、6、7、8、9、10 | 高價值加戲 | 部分組係條件重複項 | 共用去下一時期嘅各項數值唔同，有 deathRoll；其中兩項文字相同，只係 needFlags 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 107 | pb_downriver | stage 16 江陵斷盟 | [base] pb_winter ← 選項 1、2 | 過渡收束 |  | 兩項冇數值、冇旗標，只係 afterLine 旁白唔同（傷兵營對船塢）。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 108 | pb_reed | stage 16 江陵斷盟 | [base] pb_reed_saved ← 選項 1、2 | 高價值加戲 | 輕微分別 | 兩項都寫 pb_tan_saved，但自己落水 prestige +1，掟繩冇。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 109 | pb_fan_wall | stage 16 江陵斷盟 | [base] pb_fan_market ← 選項 1、2、3 | 過渡收束 |  | 三項效果完全相同（food +3、pb_fan_raid），只係 afterLine 旁白寫法唔同。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 110 | pb_fan_market | stage 16 江陵斷盟 | [base] pb_sail ← 選項 1、2、3 | 過渡收束 |  | 三項冇數值、冇旗標，只係 afterLine 旁白唔同。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 111 | pb_quay | stage 16 江陵斷盟 | [base] pb_salt ← 選項 1、2 | 過渡收束 |  | 兩項冇數值、冇旗標，只係 afterLine 有冇唔同。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 112 | pb_salt | stage 16 江陵斷盟 | [base] pb_cure ← 選項 1、2 | 過渡收束 |  | 共用兩項冇數值、冇旗標，只係 afterLine 旁白唔同。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 113 | pb_cure | stage 16 江陵斷盟 | [base] pb_recruit ← 選項 1、2 | 過渡收束 |  | 共用兩項冇數值、冇旗標，只係 afterLine 旁白唔同。 | 可考慮收束為一項或保留語氣差別（未拍板） |
| 114 | pb_recruit | stage 16 江陵斷盟 | [base] pb_sail ← 選項 1、2、3、4 | 高價值加戲 |  | 四項寫唔同旗標（pb_pu_stays、pb_ling_stays），決定邊個留低。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 115 | pb_sail | stage 16 江陵斷盟 | [base] pb_sail ← 選項 1、2 | 高價值加戲 |  | 兩項分別寫 pb_tan_north、pb_tan_stayed，c18_wei 嘅 nextIf 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 116 | c12_ransom | stage 17 借荊立基／帶城：帶城借荊（行過華容道：第12章） | [base] c12_wei_ash ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同；處決寫 cao_slain。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 117 | c12_south | stage 17 借荊立基／帶城：帶城借荊（行過華容道：第12章） | [base] c12_south_camp ← 選項 1、2、3 | 高價值加戲 |  | 三項數值唔同，分別寫 took_changsha、jingnan_tri、jingnan_letter；後兩者 c12_south_camp 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 118 | c12_borrow_wu | stage 17 借荊立基／帶城：帶城借荊（行過華容道：第12章） | [base] c12_settle ← 選項 1、2 | 高價值加戲 |  | 共用兩項旗標唔同：借地寫 borrowed_jing、debt_to_wu；收回開口寫 borrow_refused、only_hold。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 119 | c12_north | stage 17 借荊立基／帶城：帶城借荊（行過華容道：第12章） | [base] c12_north_camp ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同（peeked_fancheng、peeked_wancheng、north_defectors）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 120 | c13_people | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c13_generals／c13_fei／c13_wuxi／c13_sun（nextIf 條件表完全相同） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 121 | c13_generals | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c13_fei／c13_wuxi／c13_sun（nextIf 條件表完全相同） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、班底唔同（roster_huang、roster_weiyan 等）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 122 | c13_fei | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c13_fei_back ← 選項 1、2 | 高價值加戲 | 輕微分別 | 共用兩項旗標唔同（fei_met_again 對 fei_letter）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 123 | c13_fei_back | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c13_wuxi／c13_sun（nextIf 條件表完全相同） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、班底唔同（fei_returned 對 fei_gate_only）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 124 | c13_wuxi | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c13_sun ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同，之後 c13_layout、c14_open 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 125 | c13_sun | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c13_layout ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、數值唔同（sun_liu_hot、north_window_closed）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 126 | c13_layout | stage 18 荊南佈局／帶城：帶城佈局（行過華容道：第13章） | [base] c14_open ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（layout_stable、layout_rift、layout_hot）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 127 | c14_council | stage 19 入蜀前奏／帶城：帶城西望（行過華容道：第14章） | [base] c14_probe ← 選項 3、4 | 高價值加戲 |  | 共用兩項分別寫 chose_west_look、chose_alone_probe，後者 prestige +1。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 128 | c15_choice | stage 20 東鄰要價／帶城：帶城要價 | [base] c15_zhuge_break 或 c15_settle（引擎按孔明狀態分流，三項相同） ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標、prestige 唔同（c15_yield、sun_liu_hot、c15_north_pause）。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 129 | c15_zhuge_break | stage 20 東鄰要價／帶城：帶城要價 | [base] c15_settle ← 選項 1、2 | 高價值加戲 |  | 不聽孔明寫 c15_refused_zhuge 同 c15Discord，prestige 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 130 | c16_counter | stage 21 半步／帶城：帶城半步 | [base] c16_staff ← 選項 1、2、3 | 高價值加戲 |  | 三項旗標唔同（c16_saw、c16_missed、c16_pulled），c16_settle 會讀。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 131 | c18_wei | stage 24 宛城／帶城：帶城宛城 | [base] c18_wan／c18_change_settle（nextIf 條件表完全相同） ← 選項 1、2 | 高價值加戲 | 輕微分別 | 兩項分別寫 c18_press_wan、c18_cut_wan，afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |
| 132 | c19_sun | stage 26 東邊這一仗／帶城：帶城東仗 | [base] c19_sun_won ← 選項 1、2 | 高價值加戲 | 輕微分別 | 兩項分別寫 c19_press_sun、c19_cut_sun，afterLine 唔同。 | 保留，之後可考慮補專屬人物反應（未拍板） |

## 補充觀察

- `p10_end`：去結局 `liubei_retreat` 嘅三項（第 4、8、10 項）文字、數值、旗標、setControl 完全相同，只係 `needFlags` 唔同（fire_short、raid_ambushed、bitter_fight），屬條件重複項；但同一場去 p14_order、p15_ash 嘅組有分別，所以主標籤係高價值加戲。
- `p16_gate`：第 3、4 項文字完全相同「開一小門放東南殘部入城，再繼續守……」，分別要 `looked_back` 或 `abandoned_people`；其他項有數值、deathRoll 分別。
- `pb_fan_wall` 第三項「圍住外郭……」有 `hideUnlessLiving: 諸葛亮`，孔明唔喺度時只剩兩項；三項效果相同。
- `pb_reed` 兩項都寫 `pb_tan_saved`，但自己落水 prestige +1，所以唔算純過渡。
