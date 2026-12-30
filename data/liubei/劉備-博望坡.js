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
        dialogue: "夏侯惇帶兵殺到埋博望坡。營帳入面邊個出計，個坡就點樣打。你亦可以守住個坡口，或者開打前再搵人幫拖。",
        voice: [
          {
            has: ["諸葛亮"],
            character: "諸葛亮",
            dialogue: "夏侯惇殺到博望坡。孔明話條坡路窄，可以設埋伏。火燒博望就係佢條計。你亦可以守住個坡口，或者開打前再搵人幫拖。"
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
            dialogue: "夏侯惇殺到博望坡。徐庶話新野唔夠糧，夏侯惇批糧車先係目標。"
          },
          {
            has: ["法正"],
            lacks: ["諸葛亮"],
            character: "法正",
            dialogue: "夏侯惇殺到博望坡。法正話佢識得一條暗路，可以繞去敵軍背後。"
          },
          {
            has: ["司馬徽"],
            lacks: ["諸葛亮"],
            character: "司馬徽",
            dialogue: "夏侯惇殺到博望坡。水鏡先生唔落場，淨係留低一句：個坡太窄，放火會燒返自己人，收起啲火把。"
          }
        ],
        entryCheck: {
          hasFlags: ["wild_path"],
          pass: {
            character: "劉備",
            title: "唔跟兵書硬打",
            dialogue: "夏侯惇殺到博望坡。你可以叫人推石頭落去，或者照張飛講嘅咁衝落去劈友。",
            voice: [
              {
                has: ["李鐵"],
                lacks: ["胡三"],
                character: "李鐵",
                dialogue: "夏侯惇殺到博望坡。李鐵話可以埋土炮同火雷炸佢哋，你亦可以照張飛咁直接衝落去。"
              },
              {
                has: ["胡三"],
                lacks: ["李鐵"],
                character: "胡三",
                dialogue: "夏侯惇殺到博望坡。胡三話可以扮醉引佢入坡，你亦可以照張飛咁直接衝落去。"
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
        planDialogue: "坡上有幾個人都想出計。你揀一個嚟聽，唔好叫系統幫你揀。",
        planTitle: "你揀邊個嘅計",
        planMore: opt("再聽另一個軍師", { prestige: 1 }, "p3_more"),
        planTail: opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] }),
        planExtras: [
          opt("穩守坡口，睇定先再郁", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] })
        ],
        plans: [
          {
            need: "諸葛亮",
            character: "諸葛亮",
            title: "火勢順住個坡燒",
            dialogue: "夏侯惇殺到博望坡。諸葛亮收埋把扇：「喺坡頂放火，風勢會幫我哋。火燒博望。」",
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
            title: "分兵行險路",
            dialogue: "夏侯惇殺到博望坡。龐統話坡頂一放火，實會燒親自己人。佢主張分兵行險路。",
            choice: opt("龐統分兵走險路", { army: -400, prestige: 2 }, "p3_pangtong", { flags: ["pangtong_risk"] })
          },
          {
            need: "徐庶",
            character: "徐庶",
            title: "搶糧唔放火",
            dialogue: "夏侯惇殺到博望坡。徐庶話放火會波及坡下面條村。佢話要夜晚去搶糧車，唔好燒坡。",
            choice: opt("徐庶夜奪糧車", { army: -300, food: 2, prestige: 1 }, "p3_xushu", { flags: ["xushu_grain"] })
          },
          {
            need: "法正",
            character: "法正",
            title: "暗路包抄",
            dialogue: "夏侯惇殺到博望坡。法正話佢識得一條暗路，可以繞去敵軍背後。",
            choice: opt("法正抄小路夾後", { army: -500, prestige: 2 }, "p3_fazheng", { flags: ["fazheng_path"] })
          },
          {
            need: "司馬徽",
            character: "司馬徽",
            title: "收起啲火把",
            dialogue: "夏侯惇殺到博望坡。水鏡先生唔落場，淨係留低一句：個坡太窄，放火會燒返自己人，收起啲火把。",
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
          opt("唔急住衝，卡死條路等佢嚟", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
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
        dialogue: "火勢順住個坡燒落去，夏侯惇嘅前鋒亂晒大龍。張飛問你追唔追。追就殺多一輪，收兵就留返啖氣守新野。",
        voice: [
          {
            has: ["諸葛亮"],
            dialogue: "孔明收埋把扇，火勢就順住個坡燒落去，夏侯惇嘅前鋒亂晒大龍。張飛問你追唔追。追就殺多一輪，收兵就留返啖氣守新野。"
          }
        ],
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "火勢順住個坡燒落去，夏侯惇前鋒亂晒大龍。張飛已經戰死咗，追唔追你自己話事。"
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
        dialogue: "關羽死守住個坡口，曹軍衝咗三次都攻唔入。你可以夜晚去偷襲佢個營，或者等佢哋自己亂陣腳。",
        whenGone: {
          "關羽": {
            character: "劉備",
            dialogue: "關羽已經戰死咗。坡口換咗另一隊人頂住，曹軍衝咗三次都攻唔入。你可以夜晚去偷襲，或者等佢哋自己亂陣腳。"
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
        dialogue: "土炮一響，山坡啲大石冧晒落嚟，夏侯惇前鋒即刻亂晒大龍。",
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
        dialogue: "你叫人推啲大石落去，塞死個坡口。",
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
        dialogue: "胡三掛住個酒葫蘆行出坡口，行到腳步浮浮。夏侯惇以為你軍心散晒。",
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
        dialogue: "你叫人喺路口堆滿乾柴，淨係塞住條路，唔點火。夏侯惇啲戰馬焗住要減慢。",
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
            dialogue: "張飛已經戰死咗。你自己帶人衝落坡，冇人放火，直接同夏侯惇硬碰硬。"
          }
        },
        dialogue: "張飛唔等出計，直接帶人衝落坡。冇人放火，夏侯惇就同你硬碰硬。",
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
        dialogue: "龐統唔肯放火。佢話夏侯惇份人急躁，你派一隊人露面做餌，另一隊繞去山坡後面夾擊。",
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
        dialogue: "徐庶指住坡下面批糧車。佢話新野最缺米，我哋要搶糧，唔係搶風頭。",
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
        dialogue: "法正帶你行條見唔得光嘅暗路，繞到出夏侯惇背後先至郁手。",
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
        dialogue: "水鏡先生拂一拂袖，話個坡太窄，放火會燒返自己人。你收起晒所有火把，叫關羽守住坡口，用鼓聲嚇散佢哋前鋒。",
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
        dialogue: "博望坡仲未開打，營帳出面仲有人肯見你。如果人已經喺營入面，可以叫佢點一次兵先。",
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
        dialogue: "博望坡打完一場，曹操唔會停手。補兵、安撫坡下面、搬啲糧返入城，三樣揀一樣都算整軍。下一場要點行，先有本錢。",
        voice: [
          {
            has: ["諸葛亮"],
            dialogue: "博望坡打完一場，孔明話曹操唔會停手。補兵、安撫、搬糧，三樣揀一樣，整軍呢一格就搞掂。下一場要點行，先有本錢。"
          }
        ],
        grief: {
          mourning: {
            title: "營帳入面少咗個人",
            dialogue: "博望坡打完，席上有個位吉咗。你食唔落飯。補兵、安民、搬糧都仲要做，但把聲已經低咗好多。"
          },
          broken: {
            title: "你想衝返去搵佢",
            dialogue: "兩個兄弟都唔喺度。你揸實把刀揸到手指節發白。有人拉住你，話新野仲要人。你可以咬實牙關忍住，或者畀怒火沖昏頭腦衝出去。"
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
        dialogue: "前面兩個講完喇，仲有人想出計，你再揀過。",
        planSource: "p3_bowang",
        planOffset: 2,
        planDialogue: "仲有人想出計。你揀一個嚟聽，跟住先開打。",
        planTitle: "另一個計",
        planMore: opt("再聽下一個", { prestige: 1 }, "p3_more2"),
        planExtras: [
          opt("紮穩陣腳守坡，以逸待勞", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] })
        ],
        choices: [
          opt("按兵不動，專心守住個缺口", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("開仗前再拉一個人入帳", { prestige: 1 }, "p3_recruit", { flags: ["seek_more"], skipIfFlags: ["seek_more"] })
        ]
      },
{
        id: "p3_more2",
        stage: 3,
        year: 208,
        character: "劉備",
        title: "最後一個計",
        dialogue: "最後嗰個仲未出聲，聽埋佢講先開打。",
        planSource: "p3_bowang",
        planOffset: 4,
        planExtras: [
          opt("先唔出手，睇佢點攻呢個坡口", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] })
        ],
        choices: [
          opt("將兵力擺喺坡口硬頂，唔盲目追擊", { army: -300, people: 1, food: -2 }, "p3_hold", { flags: ["held_bowang"] }),
          opt("照張飛咁衝出去", { army: -800, prestige: 1 }, "p3_charge", { flags: ["brothers_charge"] })
        ]
      },
wake("die_bowang_fei", 3, 208, "張飛追擊戰死", "張飛衝出博望坡之後就冇再返嚟，關羽聽到消息，連把刀都拔咗一半出嚟。", "p3_after", "兄弟火滾，即刻殺出去反撲", "營中點香，先送佢最後一程"),
wake("die_bowang_guan", 3, 208, "關羽夜襲戰死", "關羽夜晚偷襲後軍，人留咗喺山坡出面，張飛喺營門嗌到聲沙。", "p3_after", "唔理勸阻，帶隊衝去咬佢一啖", "軍情急，只可以低調收殮，唔好搞大"),
wake("die_lei_bowang", 3, 208, "李鐵埋炮戰死", "土炮一響，李鐵自己畀火雷炸到飛起，火藥味仲留喺山坡上面。", "p3_after", "少咗匠人，逼住改打法", "搵班舊部幫佢執好遺物，先安葬"),
wake("die_hu_bowang", 3, 208, "胡三醉誘戰死", "胡三扮醉引敵人，個酒葫蘆碎埋，人亦冇再返營。", "p3_after", "少咗奇人，逼住改打法", "叫全軍靜一靜，送走呢位兄弟")
  ]);
})();
