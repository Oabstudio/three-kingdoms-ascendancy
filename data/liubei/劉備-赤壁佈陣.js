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
        dialogue: "探子話曹操把船用鐵索連住。周瑜笑。你可以定火攻、先打糧道，或者派人詐降。",
        entryCheck: {
          hasFlags: ["wild_path"],
          pass: {
            character: "李鐵",
            title: "鐵索唔使等風",
            dialogue: "曹操把船用鐵索連住。李鐵話土炮可以打斷鐵索，胡三話醉船直接撞過去。你亦可以照周瑜等火攻。",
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
        dialogue: "西北風對住曹操有利。帳裡冇孔明，冇人敢包你等得到東南風。你可以再等，或者用油船硬撞。",
        voice: [
          {
            has: ["諸葛亮"],
            character: "諸葛亮",
            dialogue: "孔明望住江面。西北風對住曹操有利。佢話可以等東南風，亦可以唔等，用油船硬撞。"
          },
          {
            has: ["龐統"],
            lacks: ["諸葛亮"],
            character: "龐統",
            dialogue: "龐統望住江面。西北風對住曹操有利。孔明唔喺，等風冇人算。佢話用油船硬撞，或者你再等。"
          },
          {
            has: ["徐庶"],
            lacks: ["諸葛亮", "龐統"],
            character: "徐庶",
            dialogue: "徐庶話西北風對住曹操有利。就自己揀等或者用油船硬撞。"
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
        dialogue: "趙雲望住烏林糧營。夜燒可以亂曹操，搶糧返船就填得滿你自己嘅倉。",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "趙雲已經倒咗。烏林糧營你自己望住。夜燒可以亂曹操，搶糧返船就填得滿你自己嘅倉。"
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
        dialogue: "一隻小船要送假信去曹營。送得到，連環船就會更信你；送唔穩，個人可能回唔到。",
        choices: [
          opt("送假信，約好放火", { prestige: 2, army: -100 }, "p9_ready", { flags: ["fake_letter"] }),
          opt("幾乎被抓，連夜逃返", { army: -400, people: 1, prestige: -1 }, "p9_ready", {
            flags: ["almost_caught"],
            death: { name: "法正", battle: "詐降幾乎被抓", next: "die_fa_fake", chance: 0.4 }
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
        dialogue: "船已經解纜。黃蓋可以帶火船，你可以全軍突襲，亦可以留一半守江夏。",
        choices: [
          opt("黃蓋火船先行", { army: -300, food: -2, prestige: 2 }, null, { flags: ["huanggai_leads"] }),
          opt("全軍一齊突襲", { army: -600, prestige: 1 }, null, { flags: ["full_assault"] }),
          opt("留一半守江夏", { army: 200, people: 2, food: -1 }, null, { flags: ["held_jiangxia"] })
        ]
      },
wake("die_pang_oil", 9, 208, "龐統油船戰死", "油船硬撞連環，龐統嘅船先著火。帳裡少咗一個肯出險計嘅人。", "p9_ready", "少咗軍師，逼住改打法"),
wake("die_huang_grain", 9, 208, "徐晃夜燒戰死", "徐晃夜燒烏林糧營，火未滅，人先倒。", "p9_ready", "少咗佢，逼住改打法"),
wake("die_fa_fake", 9, 208, "法正詐降戰死", "假信送到一半，法正被截住，再冇逃返你船上。", "p9_ready", "少咗軍師，逼住改打法"),
wake("die_lei_chibi", 9, 208, "李鐵斷索戰死", "土炮打斷鐵索嗰一下，炮身反彈，李鐵冇再企起身。", "p9_ready", "少咗匠人，逼住改打法"),
wake("die_hu_chibi", 9, 208, "胡三醉船戰死", "醉船撞上連環，胡三連人帶葫蘆一齊沉咗落江。", "p9_ready", "少咗奇人，逼住改打法")
  ]);
})();
