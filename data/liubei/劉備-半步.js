/* 劉備線・敘事第 16 章。北望或西望，只走半步。
   對白跟詳細劇本草稿。水陸牽制未有單一旗，不指定。
   三條舊路都成立時先挑哪兩場，本稿不決。離間只留閒話一句。
   看穿與沒看穿只寫本章收束，不鎖後章選項。不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  var afterHalf = [
    { all: ["zhuge_to_wu"], notFallen: "諸葛亮", next: "c16_counter" },
    { next: "c16_settle" }
  ];
  kit.registerEvents([
    {
      id: "c16_open",
      pass: true,
      stage: 21,
      year: 209,
      character: "劉備",
      title: "腳往哪一邊挪",
      hereIf: jingHere,
      dialogue: "東邊呢一季嘅價，已經落過桌。城池冇易手。今日不問價錢，問嘅是腳往哪一邊挪半步。北、西，或都不進，只將荊養住。",
      append: [
        { lacksFlags: ["zhuge_to_wu"], text: "\n帳裡嘅人還在原位。望哪一邊，由你定。" },
        { hasFlags: ["zhuge_to_wu"], text: "\n東邊嘅旗號換過了。帳裡少了一人，江上多了一面旗。城池仲冇易手。而家帳入面已經冇咗諸葛亮，反而東吳嗰邊魯肅身邊多咗一個人。呢度唔係新嘅易主。" },
        { hasFlags: ["chose_hold_jing"], text: "\n西邊嘅風仲喺。腳仲喺荊。" },
        { hasAny: ["wu_paused", "sun_liu_eased"], text: "\n東邊冷過一截。冷，不等於可以兩頭都走。" },
        { hasFlags: ["west_gate_open"], text: "\n西門開過一線。未入。" },
        { hasAny: ["alone_probe_done", "chose_alone_probe"], text: "\n路標過。門未敢自稱已開。" },
        { hasFlags: ["back_pressed_noted"], text: "\n身後未淨。半步更要看清楚。" },
        { hasAny: ["sun_liu_hot", "layout_hot"], text: "\n東邊仲熱。半步旁邊，巡船嘅影子還在。" },
        { lacksFlags: ["sun_liu_hot", "layout_hot"], hasAny: ["wu_paused", "sun_liu_eased"], text: "\n東邊遠一點，仲會看你往哪邊挪。" }
      ],
      choices: [
        opt("今日不問價錢。先定呢半步。", {}, "c16_axis")
      ]
    },
    {
      id: "c16_axis",
      stage: 21,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "只走半步",
      hereIf: jingHere,
      dialogue: "探報、峽口回書、城防冊，再攤一次。可以再望北，可以再認西門，也可以兩頭都不進。只走半步。",
      choices: [
        opt("再望北。只探，不興兵。", {}, "c16_north", { flags: ["c16_look_north"] }),
        opt("西門再認一次。遣使止喺峽口。", {}, "c16_west", { flags: ["c16_look_west"] }),
        opt("北也不進，西也不進。只養荊。", {}, "c16_keep", { flags: ["c16_keep_jing"] })
      ]
    },
    {
      id: "c16_north",
      pass: true,
      stage: 21,
      year: 209,
      character: "劉備",
      title: "北邊只派探子",
      setHere: "fancheng",
      hereIf: [
        { all: ["peeked_wancheng"], here: "wancheng" },
        { here: "fancheng" }
      ],
      dialogue: "北邊只派探子，不派大隊。宛、樊方向有煙、有哨、有換防嘅腳印。回來嘅人將呢啲寫在紙上。紙上冇一座城易手。",
      append: [
        { hasFlags: ["north_peek_done"], text: "\n上回北窺過一程。呢回對嘅是舊紙，唔係新嘅仗。" },
        { hasFlags: ["peeked_wancheng"], text: "\n宛城方向，哨位比上回密了一點。只記下來。" },
        { hasFlags: ["peeked_fancheng"], text: "\n樊城方向，河邊多了幾處換防。只記下來。" },
        { hasFlags: ["held_xinye"], text: "\n新野仲喺冊。北望唔係將嗰一點燈丟開，也唔係從嗰度興兵。" },
        { lacksFlags: ["north_peek_done", "peeked_wancheng", "peeked_fancheng", "held_xinye"], text: "\n北邊嘅紙是新嘅。新，也只係探報。" },
        { text: "\n「看見就夠。兵，不出。城，不取。」" }
      ],
      choices: [
        opt("探報收下。兵不出，城不取。", {}, "c16_settle", { nextIf: afterHalf })
      ]
    },
    {
      id: "c16_west",
      pass: true,
      stage: 21,
      year: 209,
      character: "劉備",
      title: "止於峽口",
      setHere: "linjiang",
      dialogue: "西行仲止喺峽口外見。加固嘅是門口嘅說法，再遣嘅使只問來意。不攻城，不入益州腹地。",
      append: [
        { hasFlags: ["west_gate_open"], text: "\n門開過一線。今日是將呢一線再認一次，唔係跨過去。" },
        { hasFlags: ["alone_probe_done"], text: "\n孤軍探過。路在自己圖上。門，仲係未自稱已開。" },
        { hasFlags: ["shu_prelude_seen"], text: "\n前奏裡見過門檻嘅形狀。今日對嘅仲係門檻。" },
        { lacksFlags: ["west_gate_open", "alone_probe_done", "shu_prelude_seen"], text: "\n峽口是第一次被認真再問。問嘅是來意，唔係鑰匙。" },
        { text: "\n「來意送到峽口，刀未出鞘。」" }
      ],
      choices: [
        opt("來意送到峽口。人未入。", {}, "c16_settle", { nextIf: afterHalf })
      ]
    },
    {
      id: "c16_keep",
      pass: true,
      stage: 21,
      year: 209,
      character: "劉備",
      title: "只養荊",
      hereIf: jingHere,
      dialogue: "北面嘅探子召回。西面嘅使節不遣。城防加冊，倉廩按季。半步，走在自己城裡。",
      append: [
        { hasFlags: ["chose_hold_jing"], text: "\n先前就守荊不西。今日將呢個守，再養厚一點。" },
        { hasFlags: ["layout_stable"], text: "\n佈局穩。養，是將穩嘅留下。" },
        { hasFlags: ["layout_rift"], text: "\n裂縫還在。養荊，至少不將裂縫帶去北邊或峽口放大。" },
        { hasFlags: ["layout_hot"], text: "\n東邊仲熱。不進，唔係看不見熱，是先不將人分薄。" },
        { text: "\n「兩頭都聽見。腳，仲喺荊。」" }
      ],
      choices: [
        opt("兩頭都不進。腳仲在荊。", {}, "c16_settle", { nextIf: afterHalf })
      ]
    },
    {
      id: "c16_counter",
      stage: 21,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "東邊有書到",
      hereIf: jingHere,
      dialogue: "東邊有書到。語氣熟，像有人將你從前順手嘅路，重新排過一遍。",
      append: [
        { hasAny: ["borrowed_jing", "debt_to_wu"], text: "\n書上先提還期。你剛定嘅半步，被寫成借來嘅地還冇交代。巡船不奪城，只將江岸嘅說法收緊。" },
        { hasFlags: ["west_han", "c16_look_north"], text: "\n你望北，東邊偏在西面放出風聲。從前嗰套佯動，呢回用在你身上。" },
        { hasFlags: ["west_han", "c16_look_west"], text: "\n你望西，東邊偏在北面放出風聲。從前嗰套佯動，呢回用在你身上。" },
        { hasFlags: ["west_han", "c16_keep_jing"], text: "\n從前嗰套佯動，呢回用在你身上。" },
        { lacksFlags: ["borrowed_jing", "debt_to_wu", "west_han"], text: "\n書不開戰。它只將你剛定嘅半步，說成走不乾淨。" },
        { hasFlags: ["zhuge_refused"], text: "\n書裡不提舊帳中嘅稱呼，像一個從未入你帳嘅人在隔江落筆。" },
        { hasFlags: ["zhuge_left_liu"], text: "\n書裡嘅用詞，像熟悉你帳中舊路嘅人。" },
        { text: "\n東邊呢一下，唔係開戰。是將你剛定嘅半步，按回你從前順手嘅嗰條路。你點接？" }
      ],
      choices: [
        opt("先停住，看佢逼的是哪一頭。", {}, "c16_settle", {
          flags: ["c16_saw"],
          afterLine: { who: "劉備", text: "不追。先看佢要我往哪裡跑。" }
        }),
        opt("照舊，把人再往順手的嗰邊推。", {}, "c16_settle", {
          flags: ["c16_missed"],
          afterLine: { who: "劉備", text: "舊路我熟。再走一次。" }
        }),
        opt("收回城裡，呢半步先不爭。", {}, "c16_settle", {
          flags: ["c16_pulled"],
          afterLine: { who: "劉備", text: "人先收回來。爭，留待看清。" }
        }),
        opt("不請歸。隔江與吳軍師對一局。", {}, "c3_open", {
          needFlags: ["zhuge_to_wu"],
          afterLine: { who: "劉備", text: "人不請回來。棋，隔江下。" }
        })
      ]
    },
    {
      id: "c16_settle",
      stage: 21,
      year: 209,
      character: "劉備",
      title: "半步走完",
      hereIf: jingHere,
      mergedLead: {
        dialogue: "半步已定。門口、前哨、南門，再認一次。",
        hereIf: jingHere,
        append: [
          { hasFlags: ["zhuge_to_wu"], has: ["龐統"], text: "\n帳外又有風聲吹入嚟，話今次唔係衝住座城，係衝住仲喺營入面嘅幾個人。邊個聽咗、邊個扮聽唔到，今日仲未有定論。" },
          { hasFlags: ["zhuge_to_wu"], has: ["法正"], lacks: ["龐統"], text: "\n呢幾日營入面有人細細聲講是非，矛頭似乎指住某幾位舊臣。係真係假，暫時無人敢出嚟認。" },
          { hasFlags: ["zhuge_to_wu"], has: ["黃忠"], lacks: ["龐統", "法正"], text: "\n夜更巡邏嗰陣聽到幾句閒話，唔關城防事，反而牽涉到帳內嘅人。聽過嘅都唔敢聲張，暗流仲喺度滾緊。" },
          { hasFlags: ["zhuge_to_wu"], has: ["魏延"], lacks: ["龐統", "法正", "黃忠"], text: "\n唔知邊度傳返啲風聲，話外頭盯實嘅係你身邊嗰班人，唔係呢座城。真假未明，人心先有啲唔穩。" },
          { hasFlags: ["roster_huang"], has: ["黃忠"], text: "\n「城我守。西行或北望，唔係所有刀都要離開門口。」\n「門口交給你。」" },
          { hasFlags: ["roster_weiyan"], has: ["魏延"], text: "\n「前哨我願先。只係今日說嘅是半步，我聽令。」" },
          { hasFlags: ["weiyan_held_back"], lacksFlags: ["roster_weiyan"], text: "\n魏延仲喺副伍。佢請嘅位置，今日只再問一句，不改佢嘅列。" },
          { has: ["張飛"], hasAny: ["fei_returned", "fei_back"], text: "\n「刀我拎。你望邊，我跟到你叫停。」" },
          { hasAny: ["fei_gate_only", "fei_left_aside"], lacksFlags: ["fei_returned", "fei_back"], lacks: ["張飛"], text: "\n張飛守門，不入帳。再認嘅是門，唔係舊帳翻完。" },
          { lacks: ["張飛"], lacksFlags: ["fei_gate_only", "fei_left_aside"], text: "\n南門嗰一列是空嘅。今日不將唔喺嘅人寫回來。" }
        ]
      },
      dialogue: "半步走完了。北是探報，西是峽口，或兩頭都不進。城池冇易手。下一程，才是門牌。",
      voice: [
        { hasFlags: ["zhuge_to_wu", "c16_saw"], character: "劉備", dialogue: "東邊嘅壓還在。陣腳冇散。城池冇易手。下一程，才是門牌。" },
        { hasFlags: ["zhuge_to_wu", "c16_missed"], character: "劉備", dialogue: "東邊呢一下，吃在順手嘅嗰條路上。城池冇易手。下一程，嗰條路唔會再咁順。門牌，仲喺下一程。" }
      ],
      choices: [
        opt("半步收到呢度。下一程是門牌。", {}, "c17_open")
      ]
    }
  ]);
})();
