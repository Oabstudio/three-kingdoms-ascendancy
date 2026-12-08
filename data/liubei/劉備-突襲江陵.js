/* 劉備線・突襲江陵。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p13_news",
        stage: 13,
        year: 208,
        requireFlags: ["west_han"],
        character: "諸葛亮",
        title: "赤壁前夕",
        setHere: "wuling",
        voice: [
          {
            hasFlags: ["lied_to_people", "fei_decoy"],
            dialogue: "探子回嚟。曹操已經佔咗江陵，大軍順流東下，同周瑜喺赤壁對峙。東南有敗卒話：曹軍騎兵喺當陽衝散你嗰隊百姓。張飛喝住橋頭，人未死，十萬人散剩幾千。佢哋去江夏嗰陣，你冇同佢講穿。你而家先知道。"
          },
          {
            hasFlags: ["fei_decoy"],
            dialogue: "探子回嚟。曹操已經佔咗江陵，大軍順流東下，同周瑜喺赤壁對峙。東南有敗卒話：曹軍騎兵喺當陽衝散你交出去嗰隊百姓。張飛喝住橋頭，人未死，但十萬人散得七零八落。你唔喺度。"
          },
          {
            dialogue: "探子回嚟。旗隊引到曹操一陣，隨即被騎兵衝散，百姓走唔切。江陵而家係曹操糧倉，大軍已經去赤壁同周瑜對峙。城裡剩低嘅人唔多。"
          }
        ],
        dialogue: "探子回嚟。曹操已經佔咗江陵，大軍順流東下，同周瑜喺赤壁對峙。你引開主力嗰隊，而家只剩敗訊。",
        append: [
          { hasFlags: ["chibi_wu_won_offscreen"], text: "離線軍情已經先到：東吳打贏咗赤壁。完勝帳在柴桑，你不在那一冊船上。" }
        ],
        choices: [
          opt("由武陵殺出，直取江陵", { army: -500, food: -1 }, "p13_fall", { flags: ["struck_jiangling"] }),
          opt("先送一句畀周瑜：我攻江陵", { army: -400, prestige: -1 }, "p13_fall", { flags: ["struck_jiangling", "warned_zhou"] }),
          opt("想折返東南睇一眼百姓", { people: -2, prestige: -2, army: -200 }, "p13_fall", { flags: ["struck_jiangling", "looked_back"] })
        ]
      },
{
        id: "p13_fall",
        stage: 13,
        year: 208,
        special: "attack",
        character: "沙摩柯",
        title: "江陵空虛",
        setHere: "jiangling",
        whenGone: {
          "沙摩柯": {
            character: "劉備",
            dialogue: "沙摩柯已經戰死。江陵城頭燈火疏。曹軍主力喺赤壁，城裡多係傷兵同文吏。糧倉未搬得走。你自己帶人入去。"
          }
        },
        dialogue: "沙摩柯帶蠻兵由林裡殺出。江陵城頭燈火疏，曹軍主力喺赤壁，城裡多係傷兵同文吏。糧倉、印信、船都仲喺。呢座城係荊州核心，你一入去，東吳就唔會當你係嚟幫手。",
        choices: [
          opt("先奪糧倉，斷曹操嘅米", { food: 8, army: -600, prestige: 1 }, "p13_pincer", {
            flags: ["took_granary"],
            map: { jiangling: "liubei" }
          }),
          opt("沙摩柯攀城，開門", { army: -400, prestige: 2 }, "p13_pincer", {
            flags: ["scaled_wall"],
            need: "沙摩柯",
            map: { jiangling: "liubei" },
            death: { name: "沙摩柯", battle: "攀攻江陵", next: "die_shamoke", chance: 0.15 },
            ifGone: gone("沙摩柯已倒，呢招冇咗", {}, null, { lock: true })
          }),
          opt("燒倉，唔入城", { food: 2, prestige: -2, people: -1 }, "p13_pincer", {
            flags: ["burned_granary"],
            map: { jiangling: "contested" }
          })
        ]
      },
{
        id: "p13_pincer",
        stage: 13,
        year: 208,
        character: "劉備",
        title: "前後夾擊",
        setHere: "jiangling",
        dialogue: "東邊夜空紅咗一截。周瑜嘅火船貼住曹操連環，你唔喺船上。曹操得知江陵失守、糧路斷，軍心即崩，同東吳一齊被夾住。天未光，東吳使者已經趕到，話你半路搶走佢哋用命換嘅城。孫劉聯盟，就喺呢座城門前斷。",
        append: [
          { hasFlags: ["chibi_wu_won_offscreen"], text: "江上那一仗，離線軍情早已報過：東吳打贏。今日城門前翻臉，佢哋帶住完勝嘅帳來。" }
        ],
        choices: [
          opt("佔住江陵，同東吳翻臉", { people: -6, prestige: -8 }, "p16_dawn", {
            flags: ["broke_sun_liu", "held_jiangling"],
            here: "jiangling",
            map: { jiangling: "liubei", wuling: "liubei", chibi: "sun", wulin: "sun" }
          }),
          opt("追曹操殘兵一程再回城", { army: -1200, people: -4, prestige: -6 }, "p16_dawn", {
            flags: ["broke_sun_liu", "held_jiangling", "chased_cao_rear"],
            here: "jiangling",
            map: { jiangling: "liubei", wuling: "liubei", chibi: "sun", wulin: "sun" },
            need: "關羽",
            death: { name: "關羽", battle: "追擊曹操殘兵", next: "die_jiangling_guan", chance: 0.2 },
            ifGone: gone("關羽已倒，呢招冇咗", {}, null, { lock: true })
          }),
          opt("燒完就退回武陵，江陵唔留", { army: 200, people: -4, prestige: -10 }, null, {
            ending: "liubei_empty_hands",
            flags: ["broke_sun_liu", "left_jiangling"],
            here: "wuling",
            map: { jiangling: "cao", wuling: "liubei", chibi: "sun" }
          })
        ]
      },
wake("die_jiangling_guan", 13, 208, "關羽追擊戰死", "關羽追曹操殘兵，人留在路上，再冇返到江陵。", "p16_dawn", "兄弟暴怒，反撲一陣"),
wake("die_shamoke", 13, 208, "沙摩柯攀城戰死", "沙摩柯攀上江陵城頭，門開咗，人就冇再落返嚟。蠻兵仲喺城裡。", "p13_pincer", "少咗首領，逼住改打法")
  ]);
})();
