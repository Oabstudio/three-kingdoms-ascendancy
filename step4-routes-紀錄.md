# 第 4 步紀錄（分支 cursor/step4-routes）

基準：公開 main `a11c545c8738c679108d05a5ed80dadaa87d869a`。
本檔只記呢條分支今次內容。原有整合表 `三國問鼎-整合表-1ebba094-全面修訂版-v4.xlsx` 保留，未刪。
公開版本號等之後公開先對公開站更新。今次唔公開、唔開 PR、唔合入 main。

## 四條路線

| 線 | 入口 | 條件 | 去向 |
| --- | --- | --- | --- |
| C2 五溪山王結盟 | `c13_open` 可選去向 | 廢盟：`c12_from_broke` / `c12_from_rift` / `broke_alliance` / `broke_sun_liu`；缺兵：公開版冇現成旗，只讀 `army < 20000` | 獨立節點 `c2_*`，完結返 `c13_people` |
| C3 臥龍隔江對弈 | `c16_counter` 可選去向 | 只讀已有 `zhuge_to_wu` | 獨立節點 `c3_*`，完結返 `c16_settle`，再走原本門牌 |
| C4 孤城不爭天下 | `c14_hold_end` 可選去向 | 守荊不西，而且冇 `north_peek_done` / `peeked_wancheng` / `peeked_fancheng` | 獨立結局 `liubei_c4_jing_autonomy` |
| C5 劉備歸隱田園 | `c17_stay` 可選去向「印綬放下，歸田」 | 只在三向都不揭之後 | 獨立結局 `liubei_c5_fields`；唔揀就照舊 `c17_fork` |

## 安全細項

- 刪 `c14_open` 穿幫句「入蜀的正文還沒寫。這一章只問你想怎樣。」
- `c13_open`、`c17_stay` 而家有兩個去向，取消 pass 併屏，避免上一場正文重覆出現喺下一場。
- `c13_sun` 補一句短回聲：`pardoned_watch` 而且未經過 `c13_generals`（lacks `roster_huang` / `weiyan_held_back` / `generals_deferred`）
- 唔補 `c15_yield`；聽孔明唔加旗；7 場過渡收束全留
- 唔改 `劉備-華容道.js`、`劉備-取益州.js`；唔寫死 displayChapter
- 唔合併、唔 cherry-pick PR #19、#25、#27、#29

## 快取（只限呢條分支）

新腳本已掛入 `index.html`。改過嘅腳本版本號加一。
