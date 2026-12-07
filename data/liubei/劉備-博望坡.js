/* 劉備線・博望坡。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  var instead = kit.instead;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p3_bowang",
        stage: 3,
        year: 208,
        needsAdvisor: true,
        character: "張飛",
        title: "夏侯惇殺到",
        dialogue: "夏侯惇帶兵摸到博望坡。帳裡邊個出計，坡上就點打。你亦可以守住坡口，或者開仗前再拉人。",
        voice: [
          {
            has: ["諸葛亮"],
            character: "諸葛亮",
            dialogue: "夏侯惇殺到博望坡。孔明話坡窄，可以伏。火燒博望係佢嘅計。你亦可以守住坡口，或者開仗前再拉人。"
          },
          {
            has: ["龐統"],
            lacks: ["諸葛亮"],
            character: "龐統",
            dialogue: "夏侯惇殺到博望坡。龐統話呢度唔好放火。"
          },
          {
            has: ["徐庶"],
            lacks: ["諸葛亮"],
            character: "徐庶",
            dialogue: "夏侯惇殺到博望坡。徐庶話新野糧少。夏侯惇嘅糧車先係目標。"
          },
          {
            has: ["法正"],
            lacks: ["諸葛亮"],
            character: "法正",
            dialogue: "夏侯惇殺到博望坡。法正話佢識一條小路，可以摸到背後。"
          },
          {
            has: ["司馬徽"],
            lacks: ["諸葛亮"],
            character: "司馬徽",
            dialogue: "夏侯惇殺到博望坡。水鏡先生唔落場。佢留一句：坡窄，火會燒返自己。收起火把。"
          }
        ],
        entryCheck: {
          hasFlags: ["wild_path"],
          pass: {
            character: "劉備",
            title: "坡上唔跟兵書",
            dialogue: "夏侯惇殺到博望坡。你可以推石頭，或者照張飛嘅說話衝落去殺敵。",
            voice: [
              {
                has: ["李鐵"],
                lacks: ["胡三"],
                character: "李鐵",
                dialogue: "夏侯惇殺到博望坡。李鐵話可以埋土炮同火雷。你亦可以照張飛咁衝。"
              },
              {
                has: ["胡三"],
                lacks: ["李鐵"],
                character: "胡三",
                dialogue: "夏侯惇殺到博望坡。胡三話裝醉引佢入坡。你亦可以照張飛咁衝。"
              }
            ],
            /* 換計例外：人唔在場就換另一條唔靠佢出手嘅計，可以無 lock。唔好用嚟換成「你自己頂」。 */
            choices: [
              opt("埋土炮火雷燒坡", { army: -600, food: -2, prestige: 2 }, "p3_liti", {
                flags: ["wild_cannon"],
                need: "李鐵",
                death: { name: "李鐵", battle: "博望坡埋炮", next: "die_lei_bowang", chance: 0.3 },
                ifGone: gone("坡頂推落石頭燒坡", { army: -500, prestige: 1 }, "p3_rock", { flags: ["rock_fall"] })
              }),
              opt("胡三假醉，引夏侯惇入坡", { army: -400, people: 1, prestige: 2 }, "p3_husan", {
                flags: ["wild_drunk"],
                need: "胡三",
                death: { name: "胡三", battle: "博望坡醉誘", next: "die_hu_bowang", chance: 0.2 },
                ifGone: gone("路口堆乾柴，唔使醉酒", { army: -300, food: -1, prestige: 1 }, "p3_brush", { flags: ["dry_brush"] })
              }),
              opt("照張飛咁衝落去殺敵", { army: -800, prestige: 1 }, "p3_charge", {
                flags: ["ambush_bowang"],
                need: "張飛",
                ifGone: gone("張飛已倒，衝坡呢招冇咗", { army: -200, people: 1 }, "p3_after", { flags: ["lost_fei_charge"], lock: true })
              })
            ]
          }
        },
        planDialogue: "坡上有幾個人都想出計。你揀一個聽，唔好叫遊戲幫你揀。",
        planTitle: "你揀邊個嘅計",
        planMore: opt("再聽另一個軍師", { prestige: 1 }, "p3_more"),
        planTail: opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] }),
        planExtras: [
          opt("守住坡口，唔先出手", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] })
        ],
        plans: [
          {
            need: "諸葛亮",
            character: "諸葛亮",
            title: "火要沿坡走",
            dialogue: "夏侯惇殺到博望坡。諸葛亮把扇一合：「坡頂放火，風會幫你。火燒博望。」",
            choice: opt("設伏燒坡", { army: -700, prestige: 2 }, "p3_ambush", {
              flags: ["ambush_bowang"],
              holdStep: 7,
              policy: { track: "beizhan", delta: 1 },
              policyLabel: "準備・備戰 +1",
              afterLine: { who: "諸葛亮", text: "坡上設伏，呢一步係備戰。" }
            })
          },
          {
            need: "龐統",
            character: "龐統",
            title: "險路分兵",
            dialogue: "夏侯惇殺到博望坡。龐統話坡頂一放火，會燒到自己人。佢要分兵走險路。",
            choice: opt("龐統分兵走險路", { army: -400, prestige: 2 }, "p3_pangtong", { flags: ["pangtong_risk"] })
          },
          {
            need: "徐庶",
            character: "徐庶",
            title: "奪糧唔放火",
            dialogue: "夏侯惇殺到博望坡。徐庶話火會燒到坡下村。佢要夜奪糧車，唔燒坡。",
            choice: opt("徐庶夜奪糧車", { army: -300, food: 2, prestige: 1 }, "p3_xushu", { flags: ["xushu_grain"] })
          },
          {
            need: "法正",
            character: "法正",
            title: "小路夾後",
            dialogue: "夏侯惇殺到博望坡。法正話佢識一條小路，可以摸到背後。",
            choice: opt("法正抄小路夾後", { army: -500, prestige: 2 }, "p3_fazheng", { flags: ["fazheng_path"] })
          },
          {
            need: "司馬徽",
            character: "司馬徽",
            title: "收起火把",
            dialogue: "夏侯惇殺到博望坡。水鏡先生唔落場。佢留一句：坡窄，火會燒返自己。收起火把。",
            choice: opt("水鏡叫你收起火把", { people: 1, food: -1, prestige: 1 }, "p3_sima", { flags: ["sima_quiet"] })
          }
        ],
        choices: [
          opt("設伏燒坡", { army: -700, prestige: 2 }, "p3_ambush", {
            flags: ["ambush_bowang"],
            holdStep: 7,
            policy: { track: "beizhan", delta: 1 },
            policyLabel: "準備・備戰 +1",
            afterLine: { who: "劉備", text: "坡上設伏，呢一步係備戰。" }
          }),
          opt("守住坡口，唔先出手", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] })
        ]
      },
{
        id: "p3_ambush",
        stage: 3,
        year: 208,
        special: "attack",
        character: "張飛",
        title: "火燒博望",
        dialogue: "火沿坡走。夏侯惇嘅前隊亂咗。張飛問你追唔追。追就殺多一陣，收兵就留力畀新野。",
        voice: [
          {
            has: ["諸葛亮"],
            dialogue: "孔明把扇一收，火就沿坡走。夏侯惇嘅前隊亂咗。張飛問你追唔追。追就殺多一陣，收兵就留力畀新野。"
          }
        ],
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "火沿坡走。夏侯惇前隊亂咗。張飛已經倒咗，追唔追你自己決。"
          }
        },
        choices: [
          opt("追出去再打一截", { army: -500, food: 2, prestige: 2 }, "p3_after", {
            holdStep: 8,
            flags: ["chased_xiahou"],
            need: "張飛",
            policy: { track: "beizhan", delta: 1 },
            policyLabel: "準備・備戰 +1",
            afterLine: { who: "張飛", text: "追一截，備戰再進一步。就算唔追，備戰都未必要斷。" },
            death: { name: "張飛", battle: "博望坡追擊", next: "die_bowang_fei", chance: 0.2 },
            ifGone: gone("張飛已倒，追擊呢招冇咗", { army: -200, people: 1 }, "p3_after", { flags: ["lost_fei_charge"], lock: true })
          }),
          opt("收兵，唔好追出坡", { army: 200, people: 1, food: -1 }, "p3_after", {
            afterLine: { who: "張飛", text: "力留給新野。備戰唔因收兵就散。" }
          })
        ]
      },
{
        id: "p3_hold",
        stage: 3,
        year: 208,
        special: "attack",
        character: "關羽",
        title: "坡口死守",
        dialogue: "關羽守住坡口，曹軍撞咗三次都未入。你可以夜襲佢營，或者等到佢自己亂。",
        whenGone: {
          "關羽": {
            character: "劉備",
            dialogue: "關羽已經倒咗。坡口換咗另一隊頂住，曹軍撞咗三次都未入。你可以夜襲，或者等到佢自己亂。"
          }
        },
        choices: [
          opt("夜襲佢後隊", { army: -400, food: 3, prestige: 2 }, "p3_after", {
            flags: ["night_raid"],
            death: { name: "關羽", battle: "博望坡夜襲", next: "die_bowang_guan", chance: 0.25 }
          }),
          opt("等到天光再算", { army: 100, people: 1, food: -2 }, "p3_after")
        ]
      },
{
        id: "p3_liti",
        stage: 3,
        year: 208,
        special: "attack",
        character: "李鐵",
        title: "土炮震坡",
        dialogue: "土炮一響，坡石崩落。夏侯惇前隊亂咗。",
        choices: [
          opt("趁亂追一截", { army: -400, prestige: 2, food: 1 }, "p3_after", {
            flags: ["chased_xiahou"],
            need: "張飛",
            death: { name: "張飛", battle: "博望坡追擊", next: "die_bowang_fei", chance: 0.2 },
            ifGone: gone("張飛已倒，追擊呢招冇咗", { army: -200, people: 1 }, "p3_after", { flags: ["lost_fei_charge"], lock: true })
          }),
          opt("收炮回城", { army: 100, people: 1, food: -1 }, "p3_after")
        ]
      },
{
        id: "p3_rock",
        stage: 3,
        year: 208,
        special: "attack",
        character: "劉備",
        title: "推石堵坡",
        dialogue: "你叫人推落石頭，堵住坡口。",
        choices: [
          opt("推完就守住", { army: -200, people: 1, prestige: 1 }, "p3_after"),
          opt("再推一輪，然後收兵", { army: -300, food: 1 }, "p3_after", { flags: ["rock_twice"] })
        ]
      },
{
        id: "p3_husan",
        stage: 3,
        year: 208,
        special: "attack",
        character: "胡三",
        title: "醉步引敵",
        dialogue: "胡三掛住酒葫蘆走出坡口，腳步浮。夏侯惇以為你軍心散。",
        choices: [
          opt("等佢入坡，兩邊合圍", { army: -400, prestige: 2 }, "p3_after", { flags: ["drunk_pocket"] }),
          opt("叫胡三快退，唔好玩盡", { army: 100, people: 1 }, "p3_after")
        ]
      },
{
        id: "p3_brush",
        stage: 3,
        year: 208,
        special: "attack",
        character: "劉備",
        title: "乾柴堵路",
        dialogue: "你叫人喺路口堆乾柴，只堵路，唔點火。夏侯惇嘅馬要慢下來。",
        choices: [
          opt("堵完就守", { army: -200, people: 1 }, "p3_after"),
          opt("收柴回城", { food: 1, army: 100 }, "p3_after")
        ]
      },
{
        id: "p3_charge",
        stage: 3,
        year: 208,
        special: "attack",
        character: "張飛",
        title: "張飛衝坡",
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "張飛已經戰死。你自己帶人衝落坡。冇人放火，同夏侯惇硬碰。"
          }
        },
        dialogue: "張飛唔等計。佢帶人衝落坡。冇人放火，夏侯惇同你硬碰。",
        choices: [
          opt("跟住衝", { army: -500, prestige: 1 }, "p3_after", {
            flags: ["charged_with_fei"],
            need: "張飛",
            death: { name: "張飛", battle: "博望坡追擊", next: "die_bowang_fei", chance: 0.2 },
            ifGone: gone("張飛已倒，衝坡呢招冇咗", { army: -200, people: 1 }, "p3_after", { flags: ["lost_fei_charge"], lock: true })
          }),
          opt("叫佢收，留力畀新野", { army: 200, people: 1 }, "p3_after")
        ]
      },
{
        id: "p3_pangtong",
        stage: 3,
        year: 208,
        special: "attack",
        character: "龐統",
        title: "險路分兵",
        dialogue: "龐統唔肯放火。佢話夏侯惇性急，你露一隊做餌，另一隊抄坡後。",
        choices: [
          opt("露一隊引佢，另一隊抄後", { army: -400, prestige: 2 }, "p3_after", {
            flags: ["decoy_rear"],
            need: "張飛",
            death: { name: "張飛", battle: "博望坡做餌", next: "die_bowang_fei", chance: 0.2 },
            ifGone: gone("張飛已倒，做餌呢招冇咗", { army: -200, people: 1 }, "p3_after", { flags: ["lost_fei_decoy"], lock: true })
          }),
          opt("兩隊都收住，等佢自己亂", { army: 100, food: 1, people: 1 }, "p3_after")
        ]
      },
{
        id: "p3_xushu",
        stage: 3,
        year: 208,
        special: "attack",
        character: "徐庶",
        title: "奪糧唔放火",
        dialogue: "徐庶指住坡下嘅糧車。佢話新野最缺米。你搶糧，唔搶場面。",
        choices: [
          opt("夜奪糧車", { army: -300, food: 5, prestige: 2 }, "p3_after", { flags: ["took_grain_cart"] }),
          opt("只截前隊，糧車留低", { army: -200, prestige: 1 }, "p3_after")
        ]
      },
{
        id: "p3_fazheng",
        stage: 3,
        year: 208,
        special: "attack",
        character: "法正",
        title: "小路夾後",
        dialogue: "法正帶你行一條唔見得光嘅小路。出到夏侯惇背後，先出手。",
        choices: [
          opt("背後一擊就走", { army: -400, prestige: 2, food: 1 }, "p3_after", { flags: ["rear_strike"] }),
          opt("小路只探，唔交戰", { army: 100, prestige: 1 }, "p3_after")
        ]
      },
{
        id: "p3_sima",
        stage: 3,
        year: 208,
        special: "fork",
        character: "司馬徽",
        title: "收起火把",
        dialogue: "水鏡先生拂袖。坡窄，火會燒返自己人。你收起所有火把，叫關羽守口，用鼓聲嚇散前隊。",
        choices: [
          opt("擂鼓，亂佢前隊", { army: -200, prestige: 2 }, "p3_after", { flags: ["drum_line"] }),
          opt("熄火把，等到天光", { people: 2, food: -2, army: 100 }, "p3_after")
        ]
      },
{
        id: "p3_recruit",
        stage: 3,
        year: 208,
        special: "recruit",
        character: "劉備",
        title: "開仗前補人",
        dialogue: "博望未開打，帳外仲有人肯見你。人若已喺營，可以叫佢點一次兵。",
        introduce: ["龐統", "徐庶", "法正"],
        choices: [
          opt("請龐統入帳", { prestige: 2 }, "p3_bowang", {
            recruit: "龐統",
            add: ["龐統"],
            flags: ["got_pangtong"],
            fallback: instead("龐統已喺營，改用佢嘅伏路", { army: 200, prestige: 1 }, ["pangtong_ready"])
          }),
          opt("請徐庶入帳", { people: 1, prestige: 1 }, "p3_bowang", {
            recruit: "徐庶",
            add: ["徐庶"],
            flags: ["got_xushu"],
            fallback: instead("徐庶已喺營，改請佢點兵", { army: 400, food: 2 }, ["xushu_ready"])
          }),
          opt("請法正入帳", { food: 2, prestige: 1 }, "p3_bowang", {
            recruit: "法正",
            add: ["法正"],
            flags: ["got_fazheng"],
            fallback: instead("法正已喺營，改走佢講嘅小路", { food: 3, army: 200 }, ["fazheng_ready"])
          })
        ]
      },
{
        id: "p3_after",
        stage: 3,
        year: 208,
        character: "劉備",
        title: "博望之後",
        dialogue: "博望坡打完一場。曹操唔會停。補兵、安撫坡下、把糧搬入城，三樣任一，都算整軍。下一場要點行，先有本錢。",
        voice: [
          {
            has: ["諸葛亮"],
            dialogue: "博望坡打完一場。孔明話曹操唔會停。補兵、安撫、搬糧，三樣揀一樣，整軍呢一格就齊。下一場要點行，先有本錢。"
          }
        ],
        grief: {
          mourning: {
            title: "營裡少咗個人",
            dialogue: "博望坡打完，席上有個位空咗。你食唔落飯。補兵、安民、搬糧都仲要做，但把聲已經低咗。"
          },
          broken: {
            title: "你想衝返去",
            dialogue: "兩個兄弟都冇喺席。你握刀握到白。有人拉你，話新野仲要人。你可以咬實牙關，或者由得怒火帶住你。"
          }
        },
        choices: [
          opt("補兵，把缺額填返", { army: 700, people: -1, food: -2 }, null, {
            flags: ["refilled_bowang"],
            holdStep: 9,
            holdDone: true,
            policy: { track: "zhengjun", done: true },
            policyLabel: "準備・整軍完成",
            afterLine: { who: "劉備", text: "缺額填返，整軍呢一格齊。" }
          }),
          opt("安撫坡下村", { people: 2, prestige: 1, food: -1 }, null, {
            policy: { track: "zhengjun", done: true },
            policyLabel: "準備・整軍完成",
            afterLine: { who: "劉備", text: "坡下安住，整軍呢一格齊。" }
          }),
          opt("把糧搬入城", { food: 5, army: 100 }, null, {
            policy: { track: "zhengjun", done: true },
            policyLabel: "準備・整軍完成",
            afterLine: { who: "劉備", text: "糧入城，整軍呢一格齊。" }
          })
        ]
      },
{
        id: "p3_more",
        stage: 3,
        year: 208,
        character: "劉備",
        title: "另一個計",
        dialogue: "頭兩個講完。仲有人想出計，你再揀。",
        planSource: "p3_bowang",
        planOffset: 2,
        planDialogue: "仲有人想出計。你揀一個，然後先開打。",
        planTitle: "另一個計",
        planMore: opt("再聽下一個", { prestige: 1 }, "p3_more2"),
        planExtras: [
          opt("守住坡口，唔先出手", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] })
        ],
        choices: [
          opt("守住坡口，唔先出手", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] })
        ]
      },
{
        id: "p3_more2",
        stage: 3,
        year: 208,
        character: "劉備",
        title: "最後一個計",
        dialogue: "最後嗰個仲未講。聽完先開打。",
        planSource: "p3_bowang",
        planOffset: 4,
        planExtras: [
          opt("守住坡口，唔先出手", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] })
        ],
        choices: [
          opt("守住坡口，唔先出手", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("照張飛咁衝出去", { army: -800, prestige: 1 }, "p3_charge", { flags: ["brothers_charge"] })
        ]
      },
wake("die_bowang_fei", 3, 208, "張飛追擊戰死", "張飛追出博望坡之後冇再返來。關羽聽到，刀都拔出一半。", "p3_after", "兄弟暴怒，反撲一陣"),
wake("die_bowang_guan", 3, 208, "關羽夜襲戰死", "關羽夜襲後隊，人留喺坡外。張飛喺營門吼到沙啞。", "p3_after", "兄弟暴怒，反撲一陣"),
wake("die_lei_bowang", 3, 208, "李鐵埋炮戰死", "土炮一響，李鐵自己被火雷掀低。火藥味仲留喺坡上。", "p3_after", "少咗匠人，逼住改打法"),
wake("die_hu_bowang", 3, 208, "胡三醉誘戰死", "胡三裝醉引敵，酒葫蘆碎咗，人亦冇再返營。", "p3_after", "少咗奇人，逼住改打法")
  ]);
})();
