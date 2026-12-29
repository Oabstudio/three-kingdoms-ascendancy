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
            dialogue: "探子返嚟報信，話曹操已經佔咗江陵，大軍順住水流向東落，同周瑜喺赤壁對峙緊。東南嗰邊有敗兵話，曹軍騎兵喺當陽衝散咗你嗰隊街坊，張飛喺橋頭大喝頂住，人未死，但十萬人散剩幾千。佢哋去江夏嗰陣，你冇同佢講明真相，你依家先知。"
          },
          {
            hasFlags: ["fei_decoy"],
            dialogue: "探子返嚟報信，話曹操已經佔咗江陵，大軍順住水流向東落，同周瑜喺赤壁對峙緊。東南嗰邊有敗兵話，曹軍騎兵喺當陽衝散咗你交出去嗰隊街坊，張飛喺橋頭大喝頂住，人未死，但十萬人散到七零八落，而你唔喺度。"
          },
          {
            dialogue: "探子返嚟報信，話旗隊引到曹操一陣，跟住即刻畀騎兵衝散，街坊走唔切。江陵依家做咗曹操糧倉，大軍已經去咗赤壁同周瑜對峙，城入面剩低啲人唔多。"
          }
        ],
        dialogue: "探子返嚟報信，話曹操已經佔咗江陵，大軍順住水流向東落，同周瑜喺赤壁對峙緊。你引開主力嗰隊人，依家得返啲敗仗消息。",
        append: [
          { hasFlags: ["chibi_wu_won_offscreen"], text: "離線軍情已經早一步送到：東吳打贏咗赤壁，而你唔喺嗰批船上面。" }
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
            dialogue: "沙摩柯已經戰死咗。江陵城頭啲燈火好疏落，曹軍主力喺赤壁，城入面多數係傷兵同文職官員，糧倉未搬得走。你自己帶人殺入去。"
          }
        },
        dialogue: "沙摩柯帶住山寨兵由樹林殺出嚟。江陵城頭啲燈火好疏落，曹軍主力喺赤壁，城入面多數係傷兵同文職官員。糧倉、官印、船隻都仲喺度。呢座城係荊州心臟，你一入去，東吳就唔會當你係嚟幫拖。",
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
        dialogue: "東邊夜空紅咗一截，周瑜啲火船黐實曹操啲連環船，但你唔喺船上面。曹操知道江陵失守、糧路斷咗，軍心即刻散晒，同東吳一齊畀人夾住。天都未光，東吳使者已經趕到，話你半路搶走佢哋用命換返嚟座城，孫劉聯盟就喺呢座城門出面斷咗。",
        append: [
          { hasFlags: ["chibi_wu_won_offscreen"], text: "江上面嗰場仗，離線軍情一早報過係東吳打贏。今日喺城門出面反面，佢哋帶住大勝嘅氣勢過嚟。" }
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
wake("die_jiangling_guan", 13, 208, "關羽追擊戰死", "關羽追擊曹操敗兵，人留咗喺條路度，冇再返到江陵。", "p16_dawn", "兄弟火滾，即刻殺出去反撲", "暫時低調收殮，免得士氣再跌"),
wake("die_shamoke", 13, 208, "沙摩柯攀城戰死", "沙摩柯爬上江陵城頭，道門開咗，但人就冇再落返嚟，山寨兵仲喺城入面。", "p13_pincer", "少咗首領，逼住改打法", "搵班舊部幫佢執好遺物，先安葬")
  ]);
})();
