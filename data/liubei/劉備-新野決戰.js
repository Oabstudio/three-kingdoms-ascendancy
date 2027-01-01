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
        dialogue: "曹操大軍壓到埋新野出面。有人話燒咗座城先走，有人話送走班街坊先。",
        entryCheck: {
          hasFlags: ["wild_path"],
          pass: {
            character: "劉備",
            title: "火器炸先",
            dialogue: "曹操壓到埋新野。出山嗰個人如果仲喺度，就可以用佢嗰招；你亦可以安排班百姓走先。",
            voice: [
              {
                has: ["李鐵"],
                lacks: ["胡三"],
                character: "李鐵",
                dialogue: "曹操壓到埋新野。李鐵話可以炸開西門先走。"
              },
              {
                has: ["胡三"],
                lacks: ["李鐵"],
                character: "胡三",
                dialogue: "曹操壓到埋新野。胡三話可以喺西門堆滿酒壇，放火再走；你亦可以安排班百姓走先。"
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
              opt("開城門放百姓向安全地方散", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
            ]
          }
        },
        planDialogue: "城出面有幾個人都想出計，得孔明先有燒城呢條計。你揀一個嚟聽。",
        planTitle: "新野用邊個條計",
        planMore: opt("再聽另一個軍師", { prestige: 1 }, "p4_more"),
        planTail: opt("安排班百姓先撤出城", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] }),
        planExtras: [
          opt("優先護送老弱婦孺走", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ],
        plans: [
          {
            need: "諸葛亮",
            character: "諸葛亮",
            title: "新野要放火燒",
            dialogue: "曹操大軍壓到埋新野出面。諸葛亮話可以燒咗座城再走，或者送走班街坊先。",
            choice: opt("燒新野，帶人過河", { army: -900, people: 1, food: -3, prestige: 2 }, "p4_flee", {
              flags: ["burned_xinye"],
              map: { xinye: "cao", fancheng: "cao" }
            })
          },
          {
            need: "龐統",
            character: "龐統",
            title: "窄巷守住險要",
            dialogue: "曹操壓到埋新野。龐統話呢座城唔好燒，啲巷仔咁窄，可以引佢入嚟再夾擊。",
            choice: opt("龐統守險，唔燒城", { army: -200, prestige: 1 }, "p4_pangtong", { flags: ["pang_xinye"] })
          },
          {
            need: "徐庶",
            character: "徐庶",
            title: "搬走啲糧先",
            dialogue: "曹操壓到埋新野。徐庶話啲米緊要過座城。",
            choice: opt("徐庶搬糧，城可以後算", { food: 2, army: -200, people: 1 }, "p4_xushu", { flags: ["xu_xinye"] })
          },
          {
            need: "法正",
            character: "法正",
            title: "走暗路出城",
            dialogue: "曹操壓到埋新野。法正話正門唔好硬碰硬。呢條計有兩個做法：行暗路出城唔放火，或者閂埋城門死守。",
            choice: opt("法正帶你行小路", { army: -200, prestige: 1 }, "p4_fazheng", { flags: ["fa_xinye"] })
          },
          {
            need: "司馬徽",
            character: "司馬徽",
            title: "收起啲火守城",
            dialogue: "曹操壓到埋新野。水鏡話放火會燒返自己街坊。收起啲火把，先再諗守唔守得住。",
            choice: opt("水鏡叫你收火", { people: 2, food: -1 }, "p4_sima", { flags: ["sima_xinye"] })
          }
        ],
        choices: [
          opt("燒新野，帶人過河", { army: -900, people: 1, food: -3, prestige: 2 }, "p4_flee", { flags: ["burned_xinye"], map: { xinye: "cao", fancheng: "cao" } }),
          opt("唔理軍需住，帶百姓走先", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_more",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "另一個計",
        dialogue: "前面兩個講完喇，仲有人想講新野點算。",
        planSource: "p4_fire",
        planOffset: 2,
        planDialogue: "仲有人想出計。你揀一個。",
        planTitle: "另一個計",
        planMore: opt("再聽下一個", { prestige: 1 }, "p4_more2"),
        planExtras: [
          opt("叫前隊開路，送百姓離開戰圈", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ],
        choices: [
          opt("趁夜色秘密轉移城入面啲人", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_more2",
        stage: 4,
        year: 208,
        character: "劉備",
        title: "最後一個計",
        dialogue: "最後嗰個仲未講新野應該點算。",
        planSource: "p4_fire",
        planOffset: 4,
        planExtras: [
          opt("收隊掩護，保住啲百姓條命要緊", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ],
        choices: [
          opt("分批帶百姓撤走，唔好困死喺城度", { army: -400, people: 3, food: -2, prestige: 2 }, "p4_people", { flags: ["led_people"] })
        ]
      },
{
        id: "p4_pangtong",
        stage: 4,
        year: 208,
        character: "龐統",
        title: "窄巷守險",
        dialogue: "龐統話新野唔好燒，啲巷仔咁窄，引曹軍入嚟再夾擊，或者頂到佢哋自己退返去。",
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
        dialogue: "徐庶話啲米緊要過座城。你搬走啲糧，啲人可以跟住走，亦可以搬完再頂一陣先。",
        choices: [
          opt("帶糧離開，屋唔燒", { food: 5, army: -300, people: 2 }, "p4_xiang", {
            flags: ["xu_leave"],
            map: { xinye: "cao", fancheng: "cao" }
          }),
          opt("搬完糧，再頂一陣先走。", { army: -500, food: 7, people: 2 }, "p4_xiang", {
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
        dialogue: "正門唔好硬碰硬。我有兩條計：一條係走暗路出城，唔放火；另一條係閂埋城門死守，將啲糧同人收返入城，等曹軍斷糧。兩條都係我諗出嚟嘅。守唔守得住，就要睇你喺城入面做咗幾多準備。",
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
        dialogue: "水鏡話放火會燒返自己街坊，收起啲火把。你可以安排啲人走先。",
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
            dialogue: "關羽已經戰死咗，白河得返啲殘兵。上游就算有水，但已經冇人守住水閘。你可以快馬走佬，亦可以拆咗個渡口擋一擋。"
          }
        },
        dialogue: "關羽守住白河。上游有水，可以決堤淹浸啲追兵；你亦可以快馬走佬，唔好再回頭。",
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
            dialogue: "張飛已經戰死咗，巷口換咗班殘兵頂住。座城守唔住，你要揀突圍走，定係留一隊人喺後面斷後？"
          }
        },
        dialogue: "張飛喺巷口頂住。座城守唔住，你要揀突圍走，定係留一隊人喺後面斷後？",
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
        dialogue: "班街坊拖男帶女跟住你。行慢啲就護到佢哋，行快啲就要分兵斷後。新野城已經保唔住喇。",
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
        dialogue: "襄陽城門閂實咗，劉琮已經投降曹操。你可以去嗌門、繞住座城走，或者打劫一隊曹軍糧草先走。",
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
        dialogue: "嗌到半夜，城樓上面先至有人應你。劉琮已經降曹，道門唔會開。十萬百姓坐喺城出面，火把照住一張張面孔。營帳入面冇孔明，冇人敢另外諗條路出嚟。你可以帶住啲百姓照舊向當陽走，或者再求多一次。",
        voice: [
          {
            has: ["諸葛亮"],
            character: "諸葛亮",
            dialogue: "嗌到半夜，城樓先應你：劉琮降咗曹，道門唔會開。十萬百姓困喺城外，孔明急急腳拉你埋一邊，話再向東南走實畀曹騎追到。你點決定？"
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
        dialogue: "城牆頂得住，曹軍前鋒衝咗三次都攻唔入座城。新野仲係你嘅，街坊未走，糧倉都仲喺度。你可以揀反擊、守住個糧倉，或者上城牆安撫街坊。",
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
            dialogue: "張飛已經戰死咗。你自己帶人衝出城門，曹軍前鋒亂咗一陣，後面啲大軍未跟得切。你可以追一小段路，或者收兵返入城。"
          }
        },
        dialogue: "張飛帶人衝出城門，曹軍前鋒亂咗一陣，後面啲大軍未跟得切。你可以追一小段路，或者收兵返入城。",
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
        dialogue: "曹操大軍未散，但新野今晚仲著住燈。你可以修補城防、分發糧草，或者派人去探吓曹軍下一步點行。下一場仗你由城入面出擊，唔使帶住班街坊逃去長坂。",
        choices: [
          opt("補城牆，等下一輪", { army: 200, people: 1, food: -2 }, null, { flags: ["repaired_xinye"] }),
          opt("開倉分糧，街坊先穩", { people: 2, food: -3, prestige: 1 }, null),
          opt("派人探曹軍下一程", { army: -100, prestige: 1 }, null, { flags: ["scouted_cao"] })
        ]
      },
wake("die_xinye_guan", 4, 208, "關羽白河戰死", "白河水閘一開，關羽就冇再上返岸，營帳入面靜咗好耐。", "p4_xiang", "紅晒眼要報仇，先打返一輪", "暫緩出兵，先喺營入面辦妥後事"),
wake("die_xinye_fei", 4, 208, "張飛巷戰戰死", "張飛留喺新野巷口斷後，再冇人見過佢行出城。", "p4_xiang", "班將士頂唔順，即刻還拖", "將佢副甲收好，先讓佢安息"),
wake("die_xinye_zhao", 4, 208, "趙雲斷後戰死", "趙雲分兵斷後，連塊盾都碎埋，人冇跟住大隊。", "p4_xiang", "冇咗子龍衝陣，唯有換個穩陣打法", "營中點香，先送佢最後一程"),
wake("die_lei_xinye", 4, 208, "李鐵火雷戰死", "火雷炸開西門，李鐵企得太近，冇再行得出新野。", "p4_xiang", "少咗匠人，逼住改打法", "趁夜色靜靜收殮，穩住營內軍心"),
wake("die_hu_xinye", 4, 208, "胡三守城戰死", "道城牆守唔住，胡三留喺最後嗰排，冇再跟住大隊。", "p4_xiang", "少咗奇人，逼住改打法", "搵班舊部幫佢執好遺物，先安葬"),
wake("die_hu_hold", 4, 208, "胡三守城戰死", "胡三留喺城牆上面，亂陣頂完一輪，人就冇再落返城，新野仲係你嘅。", "p4_hold_win", "少咗奇人，逼住改打法", "叫全軍靜一靜，送走呢位兄弟"),
wake("die_lei_hold", 4, 208, "李鐵守城戰死", "李鐵留喺城牆上面，火器頂完一輪，人就冇再落返城，新野仲係你嘅。", "p4_hold_win", "少咗匠人，逼住改打法", "暫緩出兵，先喺營入面辦妥後事")
  ]);
})();
