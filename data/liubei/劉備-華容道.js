/* 劉備線・華容道。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p14_order",
        stage: 14,
        year: 208,
        follow: "p14_order",
        character: "諸葛亮",
        title: "要唔要追",
        setHere: "huarong",
        dialogue: "",
        scripts: {
          zf: "江上面啲火光未散，探子返嚟報話曹操啲敗兵唔行大路，改行華容小路。條路又窄又爛泥，人馬爭住逃命，要截擊就趁依家。關羽好重義氣，如果派佢去，放定唔放你要自己講清楚，唔好等到去到窄路先至含糊；你亦可以派張飛、趙雲，或者自己去。唔追嘅話，呢場仗就計到江上面為止。",
          zr: "烏林糧營亂過之後，北岸局勢未穩。北軍唔係畀火燒晒，而係唔夠糧、自己亂晒先至撤退。探子返嚟報話曹操唔行大路，改行華容小路，條路又窄又爛泥，人馬爭住逃命，殘餘騎兵個樣都餓到發青。要截擊就趁依家，關羽好重義氣，如果派佢去，放定唔放你要自己講清楚，唔好等到去到窄路先至含糊；你亦可以派張飛、趙雲，或者自己去。唔追嘅話，呢場仗就計到江上面為止。",
          lf: "江上面啲火光未散，探子返嚟報話曹操啲敗兵唔行大路，改行華容小路，條路又窄又爛泥，人馬爭住逃命。要截擊就趁依家，你可以派關羽、張飛、趙雲，或者自己去。唔追嘅話，呢場仗就計到江上面為止。",
          lr: "烏林糧營亂過之後，北岸局勢未穩。北軍唔係畀火燒晒，而係唔夠糧、自己亂晒先至撤退。探子返嚟報話曹操唔行大路，改行華容小道，條路又窄又爛泥，人馬爭住逃命，殘餘騎兵個樣都餓到發青。要截擊就趁依家，你可以派關羽、張飛、趙雲，或者自己去。唔追嘅話，呢場仗就計到江上面為止。"
        },
        choices: [
          opt("派關羽去華容截住", { army: -200, prestige: 1 }, "p14_pass", { need: "關羽", hideWhenDead: true, flags: ["sent_guan_huarong"], afterLine: { who: "關羽", text: "得令。截得住，我等你出令，先唔自己專擅。" }, ifGone: gone("關羽已倒，呢招冇咗", {}, null, { lock: true }) }),
          opt("派張飛去華容截住", { army: -200, prestige: 1 }, "p14_pass", { need: "張飛", hideWhenDead: true, flags: ["sent_fei_huarong"], afterLine: { who: "張飛", text: "截住就斬。大哥若要留人，到時自己拉我。" }, ifGone: gone("張飛已倒，呢招冇咗", {}, null, { lock: true }) }),
          opt("派趙雲去華容截住", { army: -200, prestige: 1 }, "p14_pass", { need: "趙雲", hideWhenDead: true, flags: ["sent_yun_huarong"], afterLine: { who: "趙雲", text: "我去封路口。放定斬，等你一句。" }, ifGone: gone("趙雲已倒，呢招冇咗", {}, null, { lock: true }) }),
          opt("自己帶人去華容", { army: -300, prestige: 1 }, "p14_pass", { flags: ["liu_at_huarong"], afterLine: { who: "劉備", text: "呢一截路，我自己去睇。" } }),
          opt("唔追，呢一仗計到江上", { people: 1, food: 1 }, null, { ending: "liubei_east_wind", needFlags: ["claimed_fire"], afterLine: { who: "劉備", text: "華容泥路，我不追。江上呢一仗，就計到江上。" } }),
          opt("唔追，呢一仗計到江上", { people: 1, food: 1 }, null, { ending: "liubei_raid", needFlags: ["claimed_raid"], afterLine: { who: "劉備", text: "華容泥路，我不追。江上呢一仗，就計到江上。" } })
        ]
      },
{
        id: "p14_pass",
        stage: 14,
        year: 208,
        follow: "p14_pass",
        character: "劉備",
        title: "華容小道",
        setHere: "huarong",
        setControl: { huarong: "contested" },
        dialogue: "",
        scripts: {
          "關羽": "華容係一條爛泥路，窄到兩匹馬都好難並排。敗兵啲腳印好新、行得好亂。關羽企喺樹林邊，把刀未拔出嚟，望住個路口唔出聲。埋伏可以擺定，放定唔放，仲未到嗰一步。",
          "張飛": "華容係一條爛泥路，窄到兩匹馬都好難並排。張飛已經將啲人散入樹林，支矛挨住棵樹：「嚟一個，算一個。」佢話。埋伏擺好晒，但人未到。",
          "趙雲": "華容係一條爛泥路，窄到兩匹馬都好難並排。趙雲將啲精銳騎兵匿入樹林陰影度，自己企喺高處睇實條路：「敗兵如果入嚟，我會先封住前後，點樣處置，等主公落令。」",
          "劉備": "華容係一條爛泥路，窄到兩匹馬都好難並排。你自己踩入爛泥度，敗兵丟低嘅旗仔同頭盔仲掛喺樹枝上面。後面如果有人跟住，就喺樹林入面等緊你一句話。",
          fire: "樹林上面仲聞到江面吹過嚟嘅燶味，敗兵丟低啲盔甲有火燒過嘅印。",
          raid: "敗兵丟低嘅係空袋同半塊乾糧，呢條爛泥路係搵食同逃命嘅人行出嚟嘅，唔係火燒連環船之後嘅焦土。",
          follow: "關羽跟喺側邊，冇搶先郁手。把刀喺度，但軍令未落。"
        },
        choices: [
          opt("封死前後，等殘軍入來", { prestige: 1 }, "p14_meet", { flags: ["sealed_pass"], afterLine: { who: "劉備", text: "前後封住。入得嚟，就出唔去。" } }),
          opt("讓過一半，只截中間", { people: 1 }, "p14_meet", { flags: ["let_half"], afterLine: { who: "劉備", text: "讓散兵先過，中間先下手。主的若在隊裡，先唔好打草驚蛇。" } }),
          opt("再派一隊堵住北口", { army: -100, food: -1 }, "p14_meet", { flags: ["blocked_north"], afterLine: { who: "劉備", text: "北口再堵一截。泥路越窄，越走唔甩。" } })
        ]
      },
{
        id: "p14_meet",
        stage: 14,
        year: 208,
        follow: "p14_meet",
        character: "關羽",
        title: "狹路相逢",
        setHere: "huarong",
        dialogue: "",
        scripts: {
          guanf: "敗兵轉出彎位，曹操冇咗坐騎，件甲濕晒爛泥，邊位有燶痕，身邊得返稀稀落落幾騎人。佢見到關羽，落馬，把聲沙晒，淨係求留返條生路。關羽隻手按住把刀，冇即刻拔出嚟，佢側過身等你落令——放，定唔放？",
          guanr: "敗兵轉出彎位，曹操冇咗坐騎，件甲濕晒爛泥，人同馬個樣都餓到發青，唔似由火海爬出嚟，似由唔夠糧嘅亂營走甩出嚟，身邊得返稀稀落落幾騎人。佢見到關羽，落馬，把聲沙晒，淨係求留返條生路。關羽隻手按住把刀，冇即刻拔出嚟，佢側過身等你落令——放，定唔放？",
          feif: "敗兵轉出彎位，曹操件甲濕晒爛泥，邊位有燶痕，啲人已經散晒。張飛大喝一聲就要衝上前：「今日唔斬，留返嚟做乜！」支矛已經斜指住條頸。要放嘅話，你要依家攔住佢；要斬就唔好再含糊。",
          feir: "敗兵轉出彎位，曹操件甲濕晒爛泥，人同馬個樣都餓到發青，啲人已經散晒。張飛大喝一聲就要衝上前：「今日唔斬，留返嚟做乜！」支矛已經斜指住條頸。要放嘅話，你要依家攔住佢；要斬就唔好再含糊。",
          yunf: "敗兵轉出彎位，曹操件甲濕晒爛泥，邊位有燶痕，身邊得返稀稀落落幾騎人。趙雲攔住去路，支槍冇再篤埋去：「截住咗，放、捉定斬，請主公落令。」",
          yunr: "敗兵轉出彎位，曹操件甲濕晒爛泥，人同馬個樣都餓到發青，身邊得返稀稀落落幾騎人。趙雲攔住去路，支槍冇再篤埋去：「截住咗，放、捉定斬，請主公落令。」",
          liuf: "敗兵轉出彎位，曹操落馬，啲爛泥浸到上膝頭，件甲邊位有燶痕。佢認得你，把聲沙晒，求你留返條生路。樹林入面冇兄弟幫你出刀，放定唔放，呢一下係你自己話事。",
          liur: "敗兵轉出彎位，曹操落馬，啲爛泥浸到上膝頭，人同馬個樣都餓到發青，唔似由火場走甩出嚟。佢認得你，把聲沙晒，求你留返條生路。樹林入面冇兄弟幫你出刀，放定唔放，呢一下係你自己話事。",
          met: "關羽細細聲講：「漢津口你等過我，今日呢一刀，我聽大哥話事。」",
          held: "關羽話：「新野仲喺度，我哋唔係走難先嚟截呢場仗，軍令依然由你落。」",
          brothers: "關羽又話：「草廬度門未開嗰陣，我哋兄弟自己頂到今日。連個『義』字都丟埋，呢支軍仲憑乜行落去？」把刀依然未拔出嚟。",
          forced: "張飛喺樹林後面哼一聲：「長坂已經要二哥開路，今日又係佢。」",
          old: "曹操提起以前喺許昌嗰陣，話未曾虧待過關羽。關羽聽完，淨係將把刀按得更實，依然望住你。",
          scale: "長坂嗰陣你肯停低救人，今日面對呢個敗兵，係用同一把尺，定係另一把尺，你自己諗清楚。",
          liao: "張遼企喺你呢邊，望住舊主，冇出聲。",
          let: "關羽向你拱一拱手：「你將呢一刀交畀我，我就按住『義』字去做。」佢側過身，放曹操入條爛泥路。人影行唔見咗，關羽先至再望你一眼，冇解釋多半句。",
          cut: "關羽合埋雙眼：「義喺度，仇亦喺度。你將軍令交畀我，我就唔會再留手。」把刀拔出嚟，條小路封到實一實。"
        },
        choices: [
          opt("下令放行", { prestige: 1, people: 1 }, null, { meet: "guan", ending: "liubei_huarong_release", flags: ["cao_released"], afterLine: { who: "關羽", text: "關羽收刀，側過身讓路。曹操不敢多言，帶住殘騎沒入北面泥路。" } }),
          opt("下令截殺", { prestige: 1 }, "p14_fight", { meet: "guan", afterLine: { who: "關羽", text: "……得令。" } }),
          opt("下令生擒，唔准即斬", { people: 1 }, "p14_fight", { meet: "guan", flags: ["try_capture"], afterLine: { who: "關羽", text: "生擒比斬更難。我盡力。" } }),
          opt("交俾關羽自己決", {}, null, { meet: "guan", guanDecide: true, flags: ["left_to_guan"] }),
          opt("攔張飛，放曹操走", { people: 1, prestige: -1 }, null, { meet: "fei", ending: "liubei_huarong_release", flags: ["cao_released"], afterLine: { who: "張飛", text: "大哥要放，我就收。呢筆，我記。" } }),
          opt("唔攔，讓張飛截殺", { prestige: 1 }, "p14_fight", { meet: "fei" }),
          opt("下令生擒，唔准即斬", { people: 1 }, "p14_fight", { meet: "fei", flags: ["try_capture"], afterLine: { who: "張飛", text: "生擒就生擒。走得甩，你唔好怪我手快。" } }),
          opt("下令放行", { prestige: 1, people: 1 }, null, { meet: "yun", ending: "liubei_huarong_release", flags: ["cao_released"], afterLine: { who: "趙雲", text: "得令。" } }),
          opt("下令截殺", { prestige: 1 }, "p14_fight", { meet: "yun" }),
          opt("下令生擒，唔准即斬", { people: 1 }, "p14_fight", { meet: "yun", flags: ["try_capture"] }),
          opt("下令放行", { prestige: 1, people: 1 }, null, { meet: "liu", ending: "liubei_huarong_release", flags: ["cao_released"], afterLine: { who: "劉備", text: "你側過身。曹操不敢謝，帶人沒入泥路。林裡一時靜得只剩雨滴。" } }),
          opt("下令截殺", { prestige: 1 }, "p14_fight", { meet: "liu" }),
          opt("下令生擒，唔准即斬", { people: 1 }, "p14_fight", { meet: "liu", flags: ["try_capture"] })
        ]
      },
{
        id: "p14_fight",
        stage: 14,
        year: 208,
        follow: "p14_fight",
        character: "關羽",
        title: "狹路動手",
        setHere: "huarong",
        dialogue: "",
        scripts: {
          slay: "條爛泥路太窄，一交手就分先後，殘餘騎兵搏晒命護住中間嗰個人。刀同槍撞落樹幹同盾牌上面，彈起嘅全部都係爛泥。",
          capture: "你想捉活口，就唔可以斬亂啲敗兵先。殘餘騎兵死命護住中間嗰個人，想捉住佢，就要再逼近多一步。",
          fire: "間唔中仲聞到未散嘅燶味。",
          raid: "殘餘騎兵搏命，係唔夠糧走佬嘅人想求生，唔係由火海爬出嚟嗰種。"
        },
        choices: [
          opt("當面斬死曹操", { army: -400, prestige: 2, people: -1 }, null, { ending: "liubei_huarong_slay", flags: ["cao_slain"], deathRoll: "slay", afterLine: { who: "劉備", text: "中間那個人倒喺泥裡。殘騎一散，華容再無北歸嘅主。" } }),
          opt("搶近，要生擒", { army: -600, prestige: 2 }, null, { ending: "liubei_huarong_capture", flags: ["cao_caught"], deathRoll: "capture", afterLine: { who: "劉備", text: "人按喺泥上，繩縛住。曹操不再說話。華容呢一截路，到此封死。" } }),
          opt("亂軍裡盯唔穩，只能再衝一截", { army: -500, prestige: -1 }, null, { ending: "liubei_huarong_fled", flags: ["cao_fled_fight"], afterLine: { who: "劉備", text: "再抬頭，人已經沒入北面林裡。要殺嘅人，走甩咗。" } })
        ]
      },
wake("die_huarong_guan", 14, 208, "關羽華容戰死", "關羽喺爛泥路最前面，劈開啲敗兵之後就冇再退返嚟。", null, "兄弟暴怒，反撲一陣"),
wake("die_huarong_fei", 14, 208, "張飛華容戰死", "張飛喺爛泥路最前面，劈開啲敗兵之後就冇再退返嚟。", null, "兄弟暴怒，反撲一陣"),
wake("die_huarong_zhao", 14, 208, "趙雲華容戰死", "趙雲喺爛泥路最前面，劈開啲敗兵之後就冇再退返嚟。", null, "少咗子龍，逼住改打法")
  ]);
})();
