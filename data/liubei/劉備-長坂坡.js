/* 劉備線・長坂坡。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p5_changban",
        stage: 5,
        year: 208,
        needsAdvisor: true,
        character: "劉備",
        title: "當陽亂軍",
        setControl: { changban: "cao" },
        entryCheck: {
          hasFlags: ["held_xinye"],
          pass: {
            setHere: "xinye",
            setControl: { xinye: "liubei", changban: "contested" },
            title: "由新野出兵",
            dialogue: "你守住新野，曹軍繞路想切斷你。你由城裡出兵去截，街坊留喺城，唔使喺長坂拖老攜幼。",
            choices: [
              opt("出城截住探路人", { army: -400, prestige: 2 }, "p5_sally", { flags: ["sally_xinye"] }),
              opt("守住城門再算", { people: 2, food: -1, prestige: 1 }, "p5_sally"),
              opt("帶一隊出城，其餘守倉", { army: -200, food: 2 }, "p5_sally", { flags: ["split_xinye_guard"] })
            ]
          }
        },
        grief: {
          mourning: {
            dialogue: "當陽、長坂亂到一鑊粥。你身邊少咗一個兄弟，把聲沙啞。曹軍騎兵殺埋嚟，屋企人走散晒。趙雲話要返去搵，張飛話要去斷橋，你自己亦可以硬闖。"
          },
          broken: {
            title: "怒火蓋過軍令",
            dialogue: "兩個兄弟都唔喺你身邊。長坂嘅喊聲一入耳，你就想衝。有人拉你把刀。你可以咬實牙關照原計劃，或者由怒火帶住你衝出去。",
            choices: [
              opt("咬實牙關，照原計劃救人", { army: -400, people: 1 }, "p5_zhao"),
              opt("悲憤衝出去", { army: -900, prestige: -2 }, null, { ending: "liubei_grief" })
            ]
          }
        },
        dialogue: "當陽、長坂嗰邊亂到一鑊粥。曹軍啲騎兵殺埋嚟。屋企人走散晒，趙雲話要返去搵，張飛話要去斷橋，你自己亦可以帶住啲兵硬闖過去。",
        choices: [
          opt("叫趙雲返去救屋企人", { army: -300, people: 2, prestige: 2 }, "p5_zhao", {
            flags: ["sent_yun"],
            need: "趙雲",
            ifGone: gone("趙雲已倒，救人呢招冇咗", { army: -200, people: 1 }, "p5_cross", { flags: ["lost_yun_search"], lock: true })
          }),
          opt("叫張飛守當陽橋", { army: -200, prestige: 2 }, "p5_fei", {
            flags: ["sent_fei"],
            need: "張飛",
            ifGone: gone("張飛已倒，守橋呢招冇咗", { army: -200, people: 1 }, "p5_cross", { flags: ["lost_fei_bridge"], lock: true })
          }),
          opt("自己帶兵衝開一條路", { army: -900, people: -1, prestige: 1 }, "p5_self", { flags: ["led_charge"] })
        ]
      },
{
        id: "p5_zhao",
        stage: 5,
        year: 208,
        special: "fork",
        character: "趙雲",
        title: "七進七出",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "趙雲已經戰死。衝返嚟嘅只係佢嘅殘隊。你可以收埋佢哋，或者大隊先走。"
          }
        },
        dialogue: "趙雲抱住人衝返嚟，甲都裂咗。你可以停低接應，或者先帶大隊去江夏，等佢自己追。",
        choices: [
          opt("停低接應趙雲", { army: -200, people: 2, prestige: 2 }, "p5_cross", {
            flags: ["saved_family"],
            need: "趙雲",
            death: { name: "趙雲", battle: "長坂坡救人", next: "die_changban_zhao", chance: 0.2 },
            ifGone: gone("趙雲已倒，接應呢招冇咗", { army: -100, people: 1 }, "p5_cross", { flags: ["lost_yun_meet"], lock: true })
          }),
          opt("大隊先走，趙雲自己追", { army: 200, people: -1, prestige: -1 }, "p5_cross")
        ]
      },
{
        id: "p5_fei",
        stage: 5,
        year: 208,
        special: "attack",
        character: "張飛",
        title: "當陽橋",
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "張飛已經戰死。橋上只剩殘兵。曹軍衝到橋頭，你可以叫佢哋喝完就走，或者拆橋斷路。"
          }
        },
        dialogue: "張飛企喺橋上喝。曹軍真係停咗一停。你可以叫佢喝完就走，或者拆橋斷路。",
        choices: [
          opt("喝退就走，橋留住", { army: -100, prestige: 2, people: 1 }, "p5_cross", { flags: ["fei_shout"] }),
          opt("拆橋，追兵過唔到", { army: 100, people: -1, prestige: 1 }, "p5_cross", {
            flags: ["broke_bridge"],
            need: "張飛",
            death: { name: "張飛", battle: "當陽橋", next: "die_changban_fei", chance: 0.3 },
            ifGone: gone("張飛已倒，拆橋呢招冇咗", { army: -100, people: 1 }, "p5_cross", { flags: ["lost_fei_bridge"], lock: true })
          })
        ]
      },
{
        id: "p5_self",
        stage: 5,
        year: 208,
        special: "attack",
        character: "劉備",
        title: "亂軍突圍",
        dialogue: "你自己帶住一隊人撞曹軍。撞得穿就生，撞唔穿就會有人永遠留低。",
        choices: [
          opt("帶兵硬闖", { army: -800, prestige: 1 }, "p5_cross", {
            flags: ["forced_cross"],
            need: "關羽",
            death: { name: "關羽", battle: "長坂坡硬闖", next: "die_changban_guan", chance: 0.25 },
            ifGone: gone("關羽已倒，硬闖呢招冇咗", { army: -200, people: 1 }, "p5_cross", { flags: ["lost_guan_rush"], lock: true })
          }),
          opt("棄車保人，輕裝走", { army: -200, people: 1, food: -3 }, "p5_cross")
        ]
      },
{
        id: "p5_sally",
        stage: 5,
        year: 208,
        special: "attack",
        character: "趙雲",
        title: "城外截擊",
        setHere: "xinye",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "趙雲已經戰死。城外換咗另一隊截住曹軍探路。你守住新野，呢仗係你出城打，唔係你帶人逃。"
          }
        },
        dialogue: "趙雲喺城外截住曹軍探路。你守住新野，呢仗係你出城打，唔係你帶人逃。打完可以回城。",
        choices: [
          opt("打散探路就回城", { army: -200, prestige: 2 }, "p5_held_join", { flags: ["broke_scout"] }),
          opt("追遠少少，看看後軍", { army: -400, food: 1, prestige: 1 }, "p5_held_join")
        ]
      },
{
        id: "p5_held_join",
        stage: 5,
        year: 208,
        character: "劉備",
        title: "回城點兵",
        setHere: "xinye",
        setControl: { xinye: "liubei" },
        dialogue: "人返到新野。城門還開，糧都仲有。下一站你帶住座城嘅名去江夏，唔係拖老攜幼去投靠。",
        choices: [
          opt("補兵，帶城南下見劉琦", { army: 400, food: -2 }, null, { flags: ["held_then_south"] }),
          opt("先安民，再講出兵", { people: 2, prestige: 1, food: -1 }, null),
          opt("留一半人守城", { army: 100, people: 1 }, null, { flags: ["garrison_xinye"] })
        ]
      },
{
        id: "p5_cross",
        stage: 5,
        year: 208,
        character: "關羽",
        title: "漢津口",
        whenGone: {
          "關羽": {
            character: "劉備",
            dialogue: "關羽已經戰死。漢津口嘅船係舊部開嚟接你。水聲蓋過馬蹄。上咗船，下一站就係江夏。"
          }
        },
        dialogue: "關羽帶船喺漢津口等你。水聲蓋過馬蹄。上咗船，下一站就係江夏。",
        choices: [
          opt("同關羽會合上船", { army: 400, people: 1, prestige: 1 }, null, {
            flags: ["met_guan"],
            need: "關羽",
            ifGone: gone("關羽已倒，會合呢招冇咗", { army: 100, people: 1 }, null, { flags: ["lost_guan_meet"], lock: true })
          }),
          opt("先清點傷兵再上船", { army: 100, people: 2, food: -1 }, null),
          opt("船一到就開，唔好等", { army: 200, food: -2 }, null)
        ]
      },
wake("die_changban_zhao", 5, 208, "趙雲長坂戰死", "趙雲衝返亂軍之後，再冇抱住人出來。長坂少咗一面盾。", "p5_cross", "少咗子龍，逼住改打法"),
wake("die_changban_fei", 5, 208, "張飛斷橋戰死", "張飛拆橋嗰陣被人圍住，橋斷咗，人亦留低。", "p5_cross", "兄弟暴怒，反撲一陣"),
wake("die_changban_guan", 5, 208, "關羽硬闖戰死", "你帶人硬闖，關羽衝喺最前，再冇行到漢津口。", "p5_cross", "兄弟暴怒，反撲一陣")
  ]);
})();
