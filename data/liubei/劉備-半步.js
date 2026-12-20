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
    { next: "c16_staff" }
  ];
  var gossip = "另有閒話傳到帳外。話不是衝著城來的，是衝著還在列的那幾個人。誰聽了，誰沒聽，今日沒有定論。";
  kit.registerEvents([
    {
      id: "c16_open",
      pass: true,
      stage: 21,
      year: 209,
      character: "劉備",
      title: "腳往哪一邊挪",
      hereIf: jingHere,
      dialogue: "東邊這一季的價，已經落過桌。城池沒有易手。今日不問價錢，問的是腳往哪一邊挪半步。北、西，或都不進，只把荊養住。",
      append: [
        { lacksFlags: ["zhuge_to_wu"], text: "\n帳裡的人還在原位。望哪一邊，由你定。" },
        { hasFlags: ["zhuge_to_wu"], text: "\n東邊的旗號換過了。帳裡少了一人，江上多了一面旗。城池仍沒有易手。勢力圖上，蜀軍師欄已無諸葛亮，東吳軍師欄在魯肅之外多了一人。這不是新的易主。" },
        { hasFlags: ["chose_hold_jing"], text: "\n西邊的風仍在。腳仍在荊。" },
        { hasAny: ["wu_paused", "sun_liu_eased"], text: "\n東邊冷過一截。冷，不等於可以兩頭都走。" },
        { hasFlags: ["west_gate_open"], text: "\n西門開過一線。未入。" },
        { hasAny: ["alone_probe_done", "chose_alone_probe"], text: "\n路標過。門未敢自稱已開。" },
        { hasFlags: ["back_pressed_noted"], text: "\n身後未淨。半步更要看清楚。" },
        { hasAny: ["sun_liu_hot", "layout_hot"], text: "\n東邊仍熱。半步旁邊，巡船的影子還在。" },
        { lacksFlags: ["sun_liu_hot", "layout_hot"], hasAny: ["wu_paused", "sun_liu_eased"], text: "\n東邊遠一點，仍會看你往哪邊挪。" }
      ],
      choices: [
        opt("今日不問價錢。先定這半步。", {}, "c16_axis")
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
        opt("西門再認一次。遣使止於峽口。", {}, "c16_west", { flags: ["c16_look_west"] }),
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
      dialogue: "北邊只派探子，不派大隊。宛、樊方向有煙、有哨、有換防的腳印。回來的人把這些寫在紙上。紙上沒有一座城易手。",
      append: [
        { hasFlags: ["north_peek_done"], text: "\n上回北窺過一程。這回對的是舊紙，不是新的仗。" },
        { hasFlags: ["peeked_wancheng"], text: "\n宛城方向，哨位比上回密了一點。只記下來。" },
        { hasFlags: ["peeked_fancheng"], text: "\n樊城方向，河邊多了幾處換防。只記下來。" },
        { hasFlags: ["held_xinye"], text: "\n新野仍在冊。北望不是把那一點燈丟開，也不是從那裡興兵。" },
        { lacksFlags: ["north_peek_done", "peeked_wancheng", "peeked_fancheng", "held_xinye"], text: "\n北邊的紙是新的。新，也只是探報。" },
        { text: "\n劉備：「看見就夠。兵，不出。城，不取。」" }
      ],
      choices: [
        opt("探報收下。兵不出，城不取。", {}, "c16_staff", { nextIf: afterHalf })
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
      dialogue: "西行仍止於峽口外見。加固的是門口的說法，再遣的使只問來意。不攻城，不入益州腹地。",
      append: [
        { hasFlags: ["west_gate_open"], text: "\n門開過一線。今日是把這一線再認一次，不是跨過去。" },
        { hasFlags: ["alone_probe_done"], text: "\n孤軍探過。路在自己圖上。門，仍未自稱已開。" },
        { hasFlags: ["shu_prelude_seen"], text: "\n前奏裡見過門檻的形狀。今日對的仍是門檻。" },
        { lacksFlags: ["west_gate_open", "alone_probe_done", "shu_prelude_seen"], text: "\n峽口是第一次被認真再問。問的是來意，不是鑰匙。" },
        { text: "\n劉備：「來意送到峽口。刀，未出鞘。再往前的正文，不在今日。」" }
      ],
      choices: [
        opt("來意送到峽口。人未入。", {}, "c16_staff", { nextIf: afterHalf })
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
      dialogue: "北面的探子召回。西面的使節不遣。城防加冊，倉廪按季。半步，走在自己城裡。",
      append: [
        { hasFlags: ["chose_hold_jing"], text: "\n先前就守荊不西。今日把這個守，再養厚一點。" },
        { hasFlags: ["layout_stable"], text: "\n佈局穩。養，是把穩的留下。" },
        { hasFlags: ["layout_rift"], text: "\n裂縫還在。養荊，至少不把裂縫帶去北邊或峽口放大。" },
        { hasFlags: ["layout_hot"], text: "\n東邊仍熱。不進，不是看不見熱，是先不把人分薄。" },
        { text: "\n劉備：「兩頭都聽見。腳，仍在荊。」" }
      ],
      choices: [
        opt("兩頭都不進。腳仍在荊。", {}, "c16_staff", { nextIf: afterHalf })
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
      dialogue: "東邊有書到。語氣熟，像有人把你從前順手的路，重新排過一遍。",
      append: [
        { hasAny: ["borrowed_jing", "debt_to_wu"], text: "\n書上先提還期。你剛定的半步，被寫成借來的地還沒有交代。巡船不奪城，只把江岸的說法收緊。" },
        { hasFlags: ["west_han", "c16_look_north"], text: "\n你望北，東邊偏在西面放出風聲。從前那套佯動，這回用在你身上。" },
        { hasFlags: ["west_han", "c16_look_west"], text: "\n你望西，東邊偏在北面放出風聲。從前那套佯動，這回用在你身上。" },
        { hasFlags: ["west_han", "c16_keep_jing"], text: "\n從前那套佯動，這回用在你身上。" },
        { lacksFlags: ["borrowed_jing", "debt_to_wu", "west_han"], text: "\n書不開戰。它只把你剛定的半步，說成走不乾淨。" },
        { hasFlags: ["zhuge_refused"], text: "\n書裡不提舊帳中的稱呼，像一個從未入你帳的人在隔江落筆。" },
        { hasFlags: ["zhuge_left_liu"], text: "\n書裡的用詞，像熟悉你帳中舊路的人。" },
        { text: "\n東邊這一下，不是開戰。是把你剛定的半步，按回你從前順手的那條路。你怎麼接？" }
      ],
      choices: [
        opt("先停住，看他逼的是哪一頭。", {}, "c16_staff", {
          flags: ["c16_saw"],
          afterLine: { who: "劉備", text: "不追。先看他要我往哪裡跑。" }
        }),
        opt("照舊，把人再往順手的那邊推。", {}, "c16_staff", {
          flags: ["c16_missed"],
          afterLine: { who: "劉備", text: "舊路我熟。再走一次。" }
        }),
        opt("收回城裡，這半步先不爭。", {}, "c16_staff", {
          flags: ["c16_pulled"],
          afterLine: { who: "劉備", text: "人先收回來。爭，留待看清。" }
        })
      ]
    },
    {
      id: "c16_staff",
      pass: true,
      stage: 21,
      year: 209,
      character: "劉備",
      title: "班底再認",
      hereIf: jingHere,
      dialogue: "半步已定。門口、前哨、南門，再認一次。",
      append: [
        { hasFlags: ["zhuge_to_wu"], has: ["龐統"], text: "\n" + gossip },
        { hasFlags: ["zhuge_to_wu"], has: ["法正"], lacks: ["龐統"], text: "\n" + gossip },
        { hasFlags: ["zhuge_to_wu"], has: ["黃忠"], lacks: ["龐統", "法正"], text: "\n" + gossip },
        { hasFlags: ["zhuge_to_wu"], has: ["魏延"], lacks: ["龐統", "法正", "黃忠"], text: "\n" + gossip },
        { hasFlags: ["roster_huang"], has: ["黃忠"], text: "\n黃忠：「城我守。西行或北望，不是所有刀都要離開門口。」\n劉備：「門口交給你。」" },
        { hasFlags: ["roster_weiyan"], has: ["魏延"], text: "\n魏延：「前哨我願先。只是今日說的是半步，我聽令。」" },
        { hasFlags: ["weiyan_held_back"], lacksFlags: ["roster_weiyan"], text: "\n魏延仍在副伍。他請的位置，今日只再問一句，不改他的列。" },
        { has: ["張飛"], hasAny: ["fei_returned", "fei_back"], text: "\n張飛：「刀我拎。你望邊，我跟到你叫停。」" },
        { hasAny: ["fei_gate_only", "fei_left_aside"], lacksFlags: ["fei_returned", "fei_back"], lacks: ["張飛"], text: "\n張飛守門，不入帳。再認的是門，不是舊帳翻完。" },
        { lacks: ["張飛"], lacksFlags: ["fei_gate_only", "fei_left_aside"], text: "\n南門那一列是空的。今日不把不在的人寫回來。" }
      ],
      choices: [
        opt("班底再認過。半步收到這裡。", {}, "c16_settle")
      ]
    },
    {
      id: "c16_settle",
      stage: 21,
      year: 209,
      character: "劉備",
      title: "半步走完",
      hereIf: jingHere,
      dialogue: "半步走完了。北是探報，西是峽口，或兩頭都不進。城池沒有易手。下一程，才是門牌。",
      voice: [
        { hasFlags: ["zhuge_to_wu", "c16_saw"], character: "劉備", dialogue: "東邊的壓還在。陣腳沒有散。城池沒有易手。下一程，才是門牌。" },
        { hasFlags: ["zhuge_to_wu", "c16_missed"], character: "劉備", dialogue: "東邊這一下，吃在順手的那條路上。城池沒有易手。下一程，那條路不會再那麼順。門牌，仍在下一程。" }
      ],
      choices: [
        opt("半步收到這裡。下一程是門牌。", {}, "c17_open")
      ]
    }
  ]);
})();
