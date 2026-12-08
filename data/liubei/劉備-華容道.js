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
          zf: "江上火光未散。探子回報：曹操殘軍不走大路，改入華容小道。路窄、泥濘，人馬奪路。若要截，就喺呢一陣。關羽重義；若派佢去，放與不放，你要自己講清楚，唔好等到狹路先含糊。你亦可以派張飛、趙雲，或者自己去。唔追，呢一仗就計到江上。",
          zr: "烏林糧營亂過之後，北岸未穩。北軍不是被火燒盡，係缺糧、自亂，先撤。探子回報：曹操不走大路，改入華容小道。路窄、泥濘，人馬奪路，殘騎面有飢色。若要截，就喺呢一陣。關羽重義；若派佢去，放與不放，你要自己講清楚，唔好等到狹路先含糊。你亦可以派張飛、趙雲，或者自己去。唔追，呢一仗就計到江上。",
          lf: "江上火光未散。探子回報：曹操殘軍不走大路，改入華容小道。路窄、泥濘，人馬奪路。要截就喺呢一陣。你可以派關羽、張飛、趙雲，或者自己去。唔追，呢一仗就計到江上。",
          lr: "烏林糧營亂過之後，北岸未穩。北軍不是被火燒盡，係缺糧、自亂，先撤。探子回報：曹操不走大路，改入華容小道。路窄、泥濘，人馬奪路，殘騎面有飢色。要截就喺呢一陣。你可以派關羽、張飛、趙雲，或者自己去。唔追，呢一仗就計到江上。"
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
          "關羽": "華容係一條泥路，窄到兩騎難並。敗兵腳印新、行得亂。關羽立喺林邊，刀未出鞘，望住路口唔說話。伏可以設，放與不放，仲未到那一步。",
          "張飛": "華容係一條泥路，窄到兩騎難並。張飛已經把人散入林裡，矛靠喺樹幹上。「來一個，算一個。」佢話。伏設好，人未到。",
          "趙雲": "華容係一條泥路，窄到兩騎難並。趙雲把精騎藏入林影，自己立喺高處睇路。「殘軍若入嚟，我先封前後。點處置，等主公。」",
          "劉備": "華容係一條泥路，窄到兩騎難並。你自己踏入泥裡，敗兵遺棄嘅旗同盔仲掛在枝上。後頭若有人跟住，就喺林裡等你一句。",
          fire: "林上還聞到江上飄過嘅焦味。敗兵丟下嘅盔甲有火痕。",
          raid: "敗兵丟下的是空囊同半截乾糧。呢條泥路，是覓食同奪路的人走出來的，不是火燒連環之後的焦土。",
          follow: "關羽跟在側邊，沒有搶先。刀在，令未下。"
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
          guanf: "殘軍轉出彎位。曹操坐騎已失，衣甲濕泥，邊位有焦痕，身邊剩稀薄幾騎。佢望到關羽，下馬，聲沙，只求留一條生路。關羽手按住刀，沒有即刻出。佢側過身，等你出令——放，定唔放。",
          guanr: "殘軍轉出彎位。曹操坐騎已失，衣甲濕泥，人馬面有飢色，不像從火海爬出來，像從缺糧的亂營裡逃出來，身邊剩稀薄幾騎。佢望到關羽，下馬，聲沙，只求留一條生路。關羽手按住刀，沒有即刻出。佢側過身，等你出令——放，定唔放。",
          feif: "殘軍轉出彎位。曹操衣甲濕泥，邊位有焦痕，人已經散。張飛喝一聲就要上前：「今日唔斬，留來做乜！」矛已經斜指住咽喉。要放，你要而家攔佢；要斬，就唔好再含糊。",
          feir: "殘軍轉出彎位。曹操衣甲濕泥，人馬面有飢色，人已經散。張飛喝一聲就要上前：「今日唔斬，留來做乜！」矛已經斜指住咽喉。要放，你要而家攔佢；要斬，就唔好再含糊。",
          yunf: "殘軍轉出彎位。曹操衣甲濕泥，邊位有焦痕，身邊剩稀薄幾騎。趙雲攔住去路，槍沒有再進。「截住咗。放、擒、定斬，請主公出令。」",
          yunr: "殘軍轉出彎位。曹操衣甲濕泥，人馬面有飢色，身邊剩稀薄幾騎。趙雲攔住去路，槍沒有再進。「截住咗。放、擒、定斬，請主公出令。」",
          liuf: "殘軍轉出彎位。曹操下馬，泥没到膝，衣甲邊位有焦痕。佢認你，聲沙，求你留一條生路。林裡冇兄弟代你出刀。放，定唔放，呢一下係你自己嘅。",
          liur: "殘軍轉出彎位。曹操下馬，泥没到膝，人馬面有飢色，不像從火裡逃出。佢認你，聲沙，求你留一條生路。林裡冇兄弟代你出刀。放，定唔放，呢一下係你自己嘅。",
          met: "關羽低聲：「漢津口你等過我。今日呢一刀，我聽大哥。」",
          held: "關羽話：「新野仲在。我哋唔係逃難先嚟截呢一場。令，仍由你下。」",
          brothers: "關羽又話：「草廬門不開嗰陣，我哋兄弟自己頂到今日。義字若丟，呢支軍仲憑乜行。」刀，仍然未出鞘。",
          forced: "張飛喺林後哼聲：「長坂已經要二哥開路。今日又係佢。」",
          old: "曹操提起往年在許昌，話未曾薄待關羽。關羽聽完，只係把刀按得更實，仲係望住你。",
          scale: "長坂你肯停低救人。今日呢個敗軍，係同一把尺，定另一把，你自己度。",
          liao: "張遼立在你這邊，望住舊主，沒有出聲。",
          let: "關羽向你一禮：「你把呢一刀交俾我，我就按義嚟行。」佢側過身，放曹操入泥路。人影沒咗，關羽先再望你一眼，沒有解釋第二句。",
          cut: "關羽閉一閉眼：「義在，仇亦在。你把令交俾我，我就唔再留。」刀出鞘，小路封死。"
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
          slay: "泥路太窄，一交手就分先後。殘騎拼死護住中間那個人。刀槍撞在樹幹同盾上，濺起嘅都係泥。",
          capture: "你要生擒，就唔能先斬亂軍。殘騎死護中間那個人，想拉住佢，就要再逼近一步。",
          fire: "間中仲有未散嘅焦味。",
          raid: "殘騎拼死，是缺糧奪路的人在求活，不是從火海裡爬出來的那種。"
        },
        choices: [
          opt("當面斬死曹操", { army: -400, prestige: 2, people: -1 }, null, { ending: "liubei_huarong_slay", flags: ["cao_slain"], deathRoll: "slay", afterLine: { who: "劉備", text: "中間那個人倒喺泥裡。殘騎一散，華容再無北歸嘅主。" } }),
          opt("搶近，要生擒", { army: -600, prestige: 2 }, null, { ending: "liubei_huarong_capture", flags: ["cao_caught"], deathRoll: "capture", afterLine: { who: "劉備", text: "人按喺泥上，繩縛住。曹操不再說話。華容呢一截路，到此封死。" } }),
          opt("亂軍裡盯唔穩，只能再衝一截", { army: -500, prestige: -1 }, null, { ending: "liubei_huarong_fled", flags: ["cao_fled_fight"], afterLine: { who: "劉備", text: "再抬頭，人已經沒入北面林裡。要殺嘅人，走甩咗。" } })
        ]
      },
wake("die_huarong_guan", 14, 208, "關羽華容戰死", "關羽在泥路最前，斬開殘騎之後，再冇退返來。", null, "兄弟暴怒，反撲一陣"),
wake("die_huarong_fei", 14, 208, "張飛華容戰死", "張飛在泥路最前，斬開殘騎之後，再冇退返來。", null, "兄弟暴怒，反撲一陣"),
wake("die_huarong_zhao", 14, 208, "趙雲華容戰死", "趙雲在泥路最前，斬開殘騎之後，再冇退返來。", null, "少咗子龍，逼住改打法")
  ]);
})();
