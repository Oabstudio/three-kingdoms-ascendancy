/* 劉備線・赤壁佈陣。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  kit.registerEvents([
{
        id: "p9_chain",
        stage: 9,
        year: 208,
        needsAdvisor: true,
        character: "周瑜",
        title: "連環船",
        dialogue: "探子話曹操將啲船用鐵鏈鎖埋一齊，周瑜笑咗笑。你可以決定放火攻、打咗糧草運輸線先，或者派人扮投降。",
        entryCheck: {
          hasFlags: ["wild_path"],
          pass: {
            character: "李鐵",
            title: "鐵鏈唔使等風",
            dialogue: "曹操將啲船用鐵鏈鎖埋一齊。李鐵話土炮可以轟斷條鐵鏈，胡三話醉酒船直接撞過去。你亦可以跟住周瑜等放火攻。",
            choices: [
              opt("土炮打斷鐵索", { army: -300, food: -1, prestige: 2 }, "p9_wind", {
                flags: ["wild_chain"],
                death: { name: "李鐵", battle: "赤壁打斷鐵索", next: "die_lei_chibi", chance: 0.3 }
              }),
              opt("醉船去撞連環", { army: -500, prestige: 1 }, "p9_grain", {
                flags: ["wild_ram"],
                death: { name: "胡三", battle: "赤壁醉船", next: "die_hu_chibi", chance: 0.35 }
              }),
              opt("照周瑜等火攻", { army: -200, food: -2, prestige: 1 }, "p9_wind", { flags: ["plan_fire"] })
            ]
          }
        },
        choices: [
          opt("定火攻，等船貼近", { army: -200, food: -2, prestige: 1 }, "p9_wind", { flags: ["plan_fire"] }),
          opt("先打烏林糧道", { army: -400, food: 2 }, "p9_grain", { flags: ["plan_grain"] }),
          opt("派人過江詐降", { prestige: 1, people: -1 }, "p9_fake", { flags: ["plan_fake"] })
        ]
      },
{
        id: "p9_wind",
        stage: 9,
        year: 208,
        special: "fork",
        character: "劉備",
        title: "東風未到",
        dialogue: "吹西北風對曹操有利。營帳入面冇孔明，冇人敢擔保你等得到東南風。你可以再等吓，或者用油船硬撞過去。",
        voice: [
          {
            has: ["諸葛亮"],
            character: "諸葛亮",
            dialogue: "孔明望住條江，話吹西北風對曹操有利。佢話可以等東南風，亦可以唔等，直接用油船硬撞過去。"
          },
          {
            has: ["龐統"],
            lacks: ["諸葛亮"],
            character: "龐統",
            dialogue: "龐統望住條江，話吹西北風對曹操有利。孔明唔喺度，等風冇人識計，佢話用油船硬撞過去，或者你自己再等吓。"
          },
          {
            has: ["徐庶"],
            lacks: ["諸葛亮", "龐統"],
            character: "徐庶",
            dialogue: "徐庶話吹西北風對曹操有利，你自己揀等吓，定係用油船硬撞過去。"
          }
        ],
        choices: [
          opt("等東南風再放火", { food: -1, prestige: 2 }, "p9_ready", { flags: ["east_wind"] }),
          opt("唔等風，油船硬撞", { army: -500, prestige: 1 }, "p9_ready", {
            flags: ["oil_boats"],
            death: { name: "龐統", battle: "油船硬撞", next: "die_pang_oil", chance: 0.3 }
          })
        ]
      },
{
        id: "p9_grain",
        stage: 9,
        year: 208,
        special: "attack",
        character: "趙雲",
        title: "烏林糧營",
        dialogue: "趙雲望住烏林個糧營，話夜晚去燒可以搞亂曹操，搶啲糧返船就可以填滿你自己個糧倉。",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "趙雲已經戰死咗，烏林個糧營得你自己望住。夜晚去燒可以搞亂曹操，搶啲糧返船就可以填滿你自己個糧倉。"
          }
        },
        choices: [
          opt("夜燒糧營", { army: -300, prestige: 2, food: -1 }, "p9_ready", {
            flags: ["burned_wulin"],
            map: { wulin: "contested" },
            death: { name: "徐晃", battle: "烏林夜燒", next: "die_huang_grain", chance: 0.2 }
          }),
          opt("搶糧返船", { army: -200, food: 6, people: -1 }, "p9_ready", { flags: ["stole_grain"] })
        ]
      },
{
        id: "p9_fake",
        stage: 9,
        year: 208,
        special: "fork",
        character: "劉備",
        title: "詐降過江",
        dialogue: "要派隻細船送假信去曹營。送到過去，連環船就會信多你幾分；送唔穩陣，條友可能返唔到嚟。",
        choices: [
          opt("送假信，約好放火", { prestige: 2, army: -100 }, "p9_ready", { flags: ["fake_letter"] }),
          opt("幾呀被抓，連夜逃返", { army: -400, people: 1, prestige: -1 }, "p9_ready", {
            flags: ["almost_caught"],
            death: { name: "法正", battle: "詐降幾呀被抓", next: "die_fa_fake", chance: 0.4 }
          })
        ]
      },
{
        id: "p9_ready",
        stage: 9,
        year: 208,
        character: "周瑜",
        title: "出發之前",
        setControl: { chibi: "contested" },
        dialogue: "啲船已經解開纜繩，黃蓋可以帶住啲火船，你可以成支軍衝過去突襲，亦可以留一半人守江夏。",
        choices: [
          opt("黃蓋火船先行", { army: -300, food: -2, prestige: 2 }, null, { flags: ["huanggai_leads"] }),
          opt("全軍一齊突襲", { army: -600, prestige: 1 }, null, { flags: ["full_assault"] }),
          opt("留一半守江夏", { army: 200, people: 2, food: -1 }, null, { flags: ["held_jiangxia"] })
        ]
      },
wake("die_pang_oil", 9, 208, "龐統油船戰死", "油船硬撞連環船，龐統隻船著火先，營帳入面少咗一個肯出險計嘅人。", "p9_ready", "少咗軍師，逼住改打法", "搵班舊部幫佢執好遺物，先安葬"),
wake("die_huang_grain", 9, 208, "徐晃夜燒戰死", "徐晃夜晚去燒烏林糧營，火未熄，人已經跌低咗。", "p9_ready", "少咗佢，逼住改打法", "叫全軍靜一靜，送走呢位兄弟"),
wake("die_fa_fake", 9, 208, "法正詐降戰死", "假信送到一半，法正畀人截住，冇再走得甩返你隻船度。", "p9_ready", "少咗軍師，逼住改打法", "暫緩出兵，先喺營入面辦妥後事"),
wake("die_lei_chibi", 9, 208, "李鐵斷索戰死", "土炮轟斷鐵鏈嗰一下，炮身彈返轉頭，李鐵冇再企得起身。", "p9_ready", "少咗匠人，逼住改打法", "將佢副甲收好，先讓佢安息"),
wake("die_hu_chibi", 9, 208, "胡三醉船戰死", "醉酒船撞埋連環船，胡三連人帶埋個葫蘆一齊沉咗落江。", "p9_ready", "少咗奇人，逼住改打法", "營中點香，先送佢最後一程")
  ]);
})();
