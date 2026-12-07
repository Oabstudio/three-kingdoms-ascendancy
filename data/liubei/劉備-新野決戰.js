/* 劉備線・新野決戰。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  var gone = kit.gone;
  var xinyeHold = kit.xinyeHold;
  kit.registerEvents([
{
        id: "p4_fire",
        stage: 4,
        year: 208,
        needsAdvisor: true,
        character: "劉備",
        title: "新野要燒",
        dialogue: "曹操大軍壓到新野外。有人話燒城再走，有人話先送街坊。",
        entryCheck: {
          hasFlags: ["wild_path"],
          pass: {
            character: "劉備",
            title: "火器先響",
            dialogue: "曹操壓到新野。出山嗰個人如果仲喺，就可以用佢嘅方法。你亦可以先送百姓。",
            voice: [
              {
                has: ["李鐵"],
                lacks: ["胡三"],
                character: "李鐵",
                dialogue: "曹操壓到新野。李鐵話可以炸開西門再走。"
              },
              {
                has: ["胡三"],
                lacks: ["李鐵"],
                character: "胡三",
                dialogue: "曹操壓到新野。胡三話西門可以堆酒壇放火再走。你亦可以先送百姓。"
              }
            ],
            choices: [
              /* 換計例外：火雷換酒壇，唔係叫你自己頂李鐵。 */
              opt("火雷炸開西門再走", { army: -800, food: -2, prestige: 2 }, "p4_flee", {
                flags: ["wild_blast"],
                map: { xinye: "cao", fancheng: "cao" },
                need: "李鐵",
                death: { name: "李鐵", battle: "新野火雷", next: "die_lei_xinye", chance: 0.35 },
                ifGone: gone("西門堆酒壇放火再走", { army: -600, food: -1, prestige: 1 }, "p4_flee", {
                  flags: ["wine_gate"],
                  map: { xinye: "cao", fancheng: "cao" }
                })
              }),
              opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
            ]
          }
        },
        planDialogue: "城下有幾個人都想出計。燒城係孔明先至有。你揀一個聽。",
        planTitle: "新野用邊個嘅計",
        planMore: opt("再聽另一個軍師", { prestige: 1 }, "p4_more"),
        planTail: opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] }),
        planExtras: [
          opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ],
        plans: [
          {
            need: "諸葛亮",
            character: "諸葛亮",
            title: "新野要燒",
            dialogue: "曹操大軍壓到新野外。諸葛亮話可以燒城再走，或者先送街坊。",
            choice: opt("燒新野，帶人過河", { army: -900, people: 1, food: -3, prestige: 2 }, "p4_flee", {
              flags: ["burned_xinye"],
              map: { xinye: "cao", fancheng: "cao" }
            })
          },
          {
            need: "龐統",
            character: "龐統",
            title: "窄巷守險",
            dialogue: "曹操壓到新野。龐統話呢座城唔好燒。巷窄，可以引佢入嚟再夾。",
            choice: opt("龐統守險，唔燒城", { army: -200, prestige: 1 }, "p4_pangtong", { flags: ["pang_xinye"] })
          },
          {
            need: "徐庶",
            character: "徐庶",
            title: "糧先走",
            dialogue: "曹操壓到新野。徐庶話米比城重要。",
            choice: opt("徐庶搬糧，城可以後算", { food: 2, army: -200, people: 1 }, "p4_xushu", { flags: ["xu_xinye"] })
          },
          {
            need: "法正",
            character: "法正",
            title: "小路出城",
            dialogue: "曹操壓到新野。法正話正門唔好硬碰。呢條計有兩條路：小路出城，唔放火；或者閉城堅守。",
            choice: opt("法正帶你行小路", { army: -200, prestige: 1 }, "p4_fazheng", { flags: ["fa_xinye"] })
          },
          {
            need: "司馬徽",
            character: "司馬徽",
            title: "收火守城",
            dialogue: "曹操壓到新野。水鏡話火會燒返街坊。收起火把，再算守唔守。",
            choice: opt("水鏡叫你收火", { people: 2, food: -1 }, "p4_sima", { flags: ["sima_xinye"] })
          }
        ],
        choices: [
          opt("燒新野，帶人過河", { army: -900, people: 1, food: -3, prestige: 2 }, "p4_flee", { flags: ["burned_xinye"], map: { xinye: "cao", fancheng: "cao" } }),
          opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_more",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "另一個計",
        dialogue: "頭兩個講完。仲有人想講新野點算。",
        planSource: "p4_fire",
        planOffset: 2,
        planDialogue: "仲有人想出計。你揀一個。",
        planTitle: "另一個計",
        planMore: opt("再聽下一個", { prestige: 1 }, "p4_more2"),
        planExtras: [
          opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ],
        choices: [
          opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_more2",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "最後一個計",
        dialogue: "最後嗰個仲未講新野點算。",
        planSource: "p4_fire",
        planOffset: 4,
        planExtras: [
          opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ],
        choices: [
          opt("先送百姓出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_pangtong",
        stage: 4,
        year: 208,
        character: "龐統",
        title: "窄巷守險",
        dialogue: "龐統話新野唔好燒。巷窄，引曹軍入嚟再夾，或者守到佢自己退。",
        choices: [
          opt("巷尾撤走，城唔燒", { army: -400, people: 1, food: 1 }, "p4_xiang", {
            flags: ["pang_leave"],
            map: { xinye: "cao", fancheng: "cao" }
          }),
          opt("先把街坊送入巷", { army: -200, people: 3, food: -1 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_xushu",
        stage: 4,
        year: 208,
        character: "徐庶",
        title: "糧先走",
        dialogue: "徐庶話米比城重要。你搬糧，人可以跟住走，亦可以搬完再守一陣。",
        choices: [
          opt("帶糧離開，屋唔燒", { food: 5, army: -300, people: 2 }, "p4_xiang", {
            flags: ["xu_leave"],
            map: { xinye: "cao", fancheng: "cao" }
          })
        ]
      },
{
        id: "p4_fazheng",
        stage: 4,
        year: 208,
        character: "法正",
        title: "小路定守城",
        dialogue: "正門唔好硬碰。我有兩條計。一條係小路出城，唔放火。另一條係閉城堅守，糧同人收進城，等曹軍糧盡。兩條都係我出嘅。守得住，就要睇你喺城裡做咗幾多準備。",
        choices: [
          opt("小路出城，唔燒屋", { army: -200, prestige: 1, people: 1 }, "p4_xiang", {
            flags: ["fa_path"],
            map: { xinye: "cao", fancheng: "cao" }
          }),
          opt("聽法正：閉城堅守，等曹軍糧盡", { army: -300, food: -1, people: 1 }, "p4_stand", {
            flags: ["fa_hold", "tried_hold"],
            hold: xinyeHold,
            afterLine: { who: "法正", text: "四門一關。呢條計，我認。" }
          })
        ]
      },
{
        id: "p4_sima",
        stage: 4,
        year: 208,
        character: "司馬徽",
        title: "收火守城",
        dialogue: "水鏡話火會燒返街坊。收起火把。你可以先送人。",
        choices: [
          opt("送街坊，自己殿後", { army: -300, people: 3, food: -1 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_flee",
        stage: 4,
        year: 208,
        special: "fork",
        character: "關羽",
        title: "白河渡口",
        setControl: { xinye: "cao" },
        whenGone: {
          "關羽": {
            character: "劉備",
            dialogue: "關羽已經戰死，白河只剩殘兵。上游有水，卻再沒有人守閘。你可以快馬走，亦可以拆渡口擋一擋。"
          }
        },
        dialogue: "關羽守住白河。上游有水，可以淹追兵；你亦可以快馬走，唔再回頭。",
        choices: [
          opt("開水淹追兵", { army: -300, prestige: 2, food: -1 }, "p4_xiang", {
            flags: ["flooded_baihe"],
            need: "關羽",
            death: { name: "關羽", battle: "白河水淹", next: "die_xinye_guan", chance: 0.3 },
            ifGone: gone("關羽已倒，呢招冇咗", {}, null, { lock: true })
          }),
          opt("快馬走，唔好戀戰", { army: 200, people: 1 }, "p4_xiang")
        ]
      },
{
        id: "p4_stand",
        stage: 4,
        year: 208,
        special: "attack",
        character: "張飛",
        title: "城裡巷戰",
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "張飛已經戰死。巷口換咗殘兵擋人。城守唔住，你要突圍，定係留一隊斷後。"
          }
        },
        dialogue: "張飛喺巷口擋人。城守唔住，你要突圍，定係留一隊斷後。",
        choices: [
          opt("突圍出西門", { army: -800, prestige: 1 }, "p4_xiang", { flags: ["broke_out"], map: { xinye: "cao" } }),
          opt("留下斷後再走", { army: -1200, people: 1, prestige: 2 }, "p4_xiang", {
            map: { xinye: "cao" },
            need: "張飛",
            death: { name: "張飛", battle: "新野巷戰", next: "die_xinye_fei", chance: 0.35 },
            ifGone: gone("張飛已倒，斷後呢招冇咗", { army: -200, people: 1 }, "p4_xiang", { flags: ["lost_fei_rear"], map: { xinye: "cao" }, lock: true })
          })
        ]
      },
{
        id: "p4_people",
        stage: 4,
        year: 208,
        special: "fork",
        character: "劉備",
        title: "帶街坊走",
        dialogue: "老百姓拖老攜幼跟住你。行慢就護到人，行快就要分兵斷後。新野城已經保唔住。",
        choices: [
          opt("慢行，邊個都唔好丟", { army: -200, people: 2, food: -3, prestige: 2 }, "p4_xiang", { map: { xinye: "cao" } }),
          opt("分兵斷後，大隊先走", { army: -700, people: 1, prestige: 1 }, "p4_xiang", {
            map: { xinye: "cao", fancheng: "cao" },
            need: "趙雲",
            death: { name: "趙雲", battle: "新野斷後", next: "die_xinye_zhao", chance: 0.25 },
            ifGone: gone("趙雲已倒，呢招冇咗", {}, null, { lock: true })
          })
        ]
      },
{
        id: "p4_xiang",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "襄陽城下",
        setHere: "xiangyang",
        setControl: { xiangyang: "cao", xinye: "cao" },
        dialogue: "襄陽城門關住。劉琮已經降曹。你可以叫門、繞城走，或者搶一隊曹軍糧再走。",
        choices: [
          opt("叫門，話你係劉使君", { people: -1, prestige: -1, army: -200 }, "p4_refused", { flags: ["knocked_xiang"] }),
          opt("唔入城，直走當陽", { army: 100, people: 1, food: -2 }, null, { flags: ["skipped_xiang"] }),
          opt("搶一隊曹軍糧再走", { army: -400, food: 6, prestige: 1 }, null, { flags: ["raided_cao_grain"] })
        ]
      },
{
        id: "p4_refused",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "城門不開",
        setHere: "xiangyang",
        dialogue: "叫到半夜，城上先應你。劉琮已經降曹，門唔開。十萬百姓坐喺城外，火把照住一張張面。帳裡冇孔明，冇人敢另出一條路。你可以帶住百姓照舊走當陽，或者再求一次。",
        voice: [
          {
            has: ["諸葛亮"],
            character: "諸葛亮",
            dialogue: "叫到半夜，城上先應你。劉琮已經降曹，門唔開。十萬百姓坐喺城外，火把照住一張張面。孔明拉你去暗處：照舊向東南走，曹操騎兵會喺當陽追上你。佢要你把百姓交俾張飛，旌旗打響，引開主力；你自己帶精騎熄燈，沿漢水支流西走。"
          }
        ],
        choices: [
          opt("帶住百姓，照舊走當陽", { people: 1, food: -1 }, null, { flags: ["refused_plan"] }),
          opt("聽孔明：聲東擊西，暗渡漢水", { people: -2, prestige: -2 }, "p11_split", {
            flags: ["west_han"],
            need: "諸葛亮",
            ifGone: gone("孔明唔喺帳，呢條計冇人講得出", { people: 1, food: -1 }, null, { flags: ["refused_plan"], lock: true })
          }),
          opt("再求一次，話你只借路", { people: -1, prestige: -1 }, null, { flags: ["begged_xiang"] })
        ]
      },
{
        id: "p4_hold_win",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "新野守住",
        setHere: "xinye",
        setControl: { xinye: "liubei" },
        dialogue: "城牆頂住。曹軍前鋒衝咗三次都未入到城。新野仲係你嘅，街坊未走，糧倉都仲喺。你可以反擊、守倉，或者上城安民。",
        choices: [
          opt("反擊曹軍前鋒", { army: -500, prestige: 2 }, "p4_counter", { flags: ["counter_cao"] }),
          opt("守住糧倉，唔俾人搶", { food: 3, army: -200, people: 1 }, "p4_held_after", { flags: ["saved_granary"], guardGranary: true }),
          opt("上城同街坊講：城未破", { people: 3, prestige: 1, food: -1 }, "p4_held_after", { flags: ["calmed_xinye"] })
        ]
      },
{
        id: "p4_counter",
        stage: 4,
        year: 208,
        special: "attack",
        character: "張飛",
        title: "城外反擊",
        setHere: "xinye",
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "張飛已經戰死。你自己帶人衝出城門。曹軍前隊亂咗一截，未有後軍跟上。你可以追一小段，或者收兵回城。"
          }
        },
        dialogue: "張飛帶人衝出城門。曹軍前隊亂咗一截，未有後軍跟上。你可以追一小段，或者收兵回城。",
        choices: [
          opt("追一小段就收", { army: -300, prestige: 2, food: 1 }, "p4_held_after", { flags: ["chased_vanguard"] }),
          opt("收兵，城門即刻關", { army: 100, people: 1 }, "p4_held_after")
        ]
      },
{
        id: "p4_held_after",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "新野未失",
        setHere: "xinye",
        setControl: { xinye: "liubei" },
        dialogue: "曹操大軍未散，但新野今晚仲亮住燈。你可以補城、分糧，或者派人探曹軍下一程。下一仗你由城裡出，唔使帶住街坊逃去長坂。",
        choices: [
          opt("補城牆，等下一輪", { army: 200, people: 1, food: -2 }, null, { flags: ["repaired_xinye"] }),
          opt("開倉分糧，街坊先穩", { people: 2, food: -3, prestige: 1 }, null),
          opt("派人探曹軍下一程", { army: -100, prestige: 1 }, null, { flags: ["scouted_cao"] })
        ]
      },
wake("die_xinye_guan", 4, 208, "關羽白河戰死", "白河水一開，關羽冇再上到岸。營裡先靜咗好耐。", "p4_xiang", "兄弟暴怒，反撲一陣"),
wake("die_xinye_fei", 4, 208, "張飛巷戰戰死", "張飛留喺新野巷口斷後，再冇人見佢出城。", "p4_xiang", "兄弟暴怒，反撲一陣"),
wake("die_xinye_zhao", 4, 208, "趙雲斷後戰死", "趙雲分兵斷後，盾都碎埋，人冇跟住大隊。", "p4_xiang", "少咗子龍，逼住改打法"),
wake("die_lei_xinye", 4, 208, "李鐵火雷戰死", "火雷炸開西門，李鐵企得太近，再冇走出新野。", "p4_xiang", "少咗匠人，逼住改打法"),
wake("die_hu_xinye", 4, 208, "胡三守城戰死", "城牆守唔住。胡三留喺最後一排，再冇跟大隊。", "p4_xiang", "少咗奇人，逼住改打法"),
wake("die_hu_hold", 4, 208, "胡三守城戰死", "胡三留喺城牆上面。亂陣擋完一輪，人就冇再落城。新野仲係你嘅。", "p4_hold_win", "少咗奇人，逼住改打法"),
wake("die_lei_hold", 4, 208, "李鐵守城戰死", "李鐵留喺城牆上面。火器擋完一輪，人就冇再落城。新野仲係你嘅。", "p4_hold_win", "少咗匠人，逼住改打法")
  ]);
})();
