/* 劉備線・入蜀前奏。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  var openVoice = [
    { has: ["諸葛亮"], character: "諸葛亮" },
    { has: ["龐統"], character: "龐統" },
    { character: "劉備" }
  ];
  var zhugeOrLiu = [
    { has: ["諸葛亮"], character: "諸葛亮" },
    { character: "劉備" }
  ];
  var probeVoice = [
    { has: ["趙雲"], character: "趙雲" },
    { has: ["魏延"], character: "魏延" },
    { character: "劉備" }
  ];
  kit.registerEvents([
    {
      id: "c14_open",
      stage: 19,
      year: 209,
      character: "諸葛亮",
      title: "荊能否撐到西",
      hereIf: jingHere,
      voice: openVoice,
      dialogue: "西面有風聲：益州牧閉門已久，峽口之外，另有一盤未下的棋。可係今朝的問題先係——荊，撐不撐得住你西望一眼。地若穩，西望是開門；地若裂，西望像逃。東吳熱不熱、細佬在不在、五溪刀出不出，都會變成門檻上的石。入蜀的正文未寫；前奏，只問來意。",
      append: [
        { hasAny: ["layout_stable", "jingnan_base"], text: "荊南有基，帳裡大致齊。西望，像有路。" },
        { hasAny: ["layout_rift", "fei_left_aside", "fei_old_debt"], text: "裂縫還在。西行之前，要承認自己帶著傷。" },
        { hasAny: ["sun_liu_hot", "layout_hot", "c12_from_broke"], text: "東鄰熱。西望有人會讀成逃——亦有人讀成破局。" },
        { hasFlags: ["debt_to_wu"], text: "借地未還清。西行，債主會否在背後拉袖？" },
        { hasFlags: ["north_peek_done"], lacksFlags: ["north_window_closed"], text: "北邊窗口未必常開。西與北，不能兩頭都當無限。" },
        { hasFlags: ["fei_returned"], text: "細佬刀又在列。舊帳仍在，路卻好走一截。" },
        { hasAny: ["wuxi_salt_iron", "wuxi_anti_wu_lean"], text: "山路暫平或山人傾向共拒東吳——西行時，後背或可少一刀。" },
        { hasAny: ["wuxi_anti_liu_lean", "wuxi_fortified"], text: "山界不友善。西行，要留人望身後。" }
      ],
      choices: [
        opt("召齊帳議，定守或西望", {}, "c14_council", {
          flags: ["c14_begun"],
          afterLine: { who: "劉備", text: "先問荊。荊若答得出口，再問峽。" }
        })
      ]
    },
    {
      id: "c14_council",
      stage: 19,
      year: 209,
      special: "fork",
      character: "諸葛亮",
      title: "帳議",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "燈下三條路。一：守荊不西——把基做厚，入蜀留待他年。二：聯吳暫緩——東邊先冷一截，再談西望，可能要讓地界或還期。三：西望或孤軍探路——遣使、問峽、觀益州門，不攻城。選哪一條，就係你的來意。來意不明，門檻上最易摔。",
      append: [
        { has: ["龐統"], text: "士元在側，只多一句：西有可圖，前提是荊不塌。" },
        { hasFlags: ["roster_huang"], text: "黃忠請守城：西行不是所有刀都要帶去峽口。" },
        { hasFlags: ["roster_weiyan"], text: "魏延請為前哨：探路，他願先。" },
        { hasFlags: ["sun_liu_hot"], text: "有人勸先聯吳暫緩，否則西行時東岸放火。" },
        { hasFlags: ["c12_from_broke"], text: "無盟。聯吳暫緩價更高；孤軍探蜀的理由亦更硬。" }
      ],
      choices: [
        opt("守荊不西，基未厚不開峽", {}, "c14_hold_end", {
          flags: ["chose_hold_jing"],
          afterLine: { who: "劉備", text: "西邊的棋，留下。荊，先守成自己的。" }
        }),
        opt("聯吳暫緩，換東邊安靜再西望", {}, "c14_wu_pause", {
          flags: ["chose_wu_pause"],
          afterLine: { who: "劉備", text: "東邊先冷。冷下來，我才望得清西面。" }
        }),
        opt("西望門開——遣使問峽，不攻城", {}, "c14_probe", {
          flags: ["chose_west_look"],
          afterLine: { who: "劉備", text: "來意先送到峽口。刀，未出鞘。" }
        }),
        opt("孤軍探蜀——少帶人，快去快回", {}, "c14_probe", {
          flags: ["chose_alone_probe"],
          afterLine: { who: "劉備", text: "不求東吳伴。探路，我自己派人。" }
        })
      ]
    },
    {
      id: "c14_hold_end",
      stage: 19,
      year: 209,
      character: "劉備",
      title: "守荊不西",
      hereIf: jingHere,
      dialogue: "你收下西望的議論。城防加冊，倉廪按季，降將與舊吏繼續安插。峽口之外的事，探子仍報，你只聽，不遣大隊。荊若他日真能撐住，門不會永遠關；今朝關的，是未準備好的腳步。",
      append: [
        { hasFlags: ["layout_stable"], text: "佈局穩而選擇不西——是忍，不是不能。" },
        { hasFlags: ["layout_rift"], text: "帶著裂縫守城。守，至少不把裂縫帶進峽裡放大。" },
        { hasFlags: ["sun_liu_hot"], text: "東邊熱，你卻不西逃。對方會意外——亦可能更忌你沉得住。" }
      ],
      choices: [
        opt("就此收科：守荊不西", {}, null, {
          ending: "liubei_c14_hold_jing",
          afterLine: { who: "劉備", text: "西邊的風，我聽見。腳，仍在荊。" }
        })
      ]
    },
    {
      id: "c14_wu_pause",
      stage: 19,
      year: 209,
      character: "魯肅",
      title: "聯吳暫緩",
      hereIf: jingHere,
      dialogue: "書函再東。你提出暫緩摩擦——或認一截還期，或約共拒北軍、暫停巡船壓岸，或允諾短期内不北窺。回書若肯，東邊燈距會拉開一截；若不肯，你仍要決定：改守荊，定硬去西望。暫緩不是重結舊盟；是把刀放低一寸。",
      append: [
        { hasFlags: ["debt_to_wu"], text: "對方以還期為第一條件。" },
        { hasFlags: ["c12_from_broke"], text: "無盟。暫緩寫在新紙上，舊紙撕痕仍在。" },
        { hasFlags: ["borrowed_arrows"], text: "有人提草船舊事，當緩衝——不是免債。" }
      ],
      choices: [
        opt("接受條件，東邊暫冷，再入西望門檻", {}, "c14_threshold", {
          flags: ["wu_paused", "sun_liu_eased"],
          clear: ["sun_liu_hot"],
          afterLine: { who: "劉備", text: "刀放低一寸。西面，我仍要望。" }
        }),
        opt("條件太苛，改守荊不西", {}, "c14_hold_end", {
          flags: ["wu_pause_failed", "chose_hold_jing"]
        }),
        opt("條件太苛，不受，改孤軍探路", {}, "c14_probe", {
          flags: ["wu_pause_failed", "chose_alone_probe"]
        }),
        opt("到此收科：只換來暫緩，今次不西望", {}, null, {
          flags: ["wu_paused"],
          ending: "liubei_c14_wu_pause",
          afterLine: { who: "劉備", text: "東邊冷一截就夠。西邊，留作下一封書。" }
        })
      ]
    },
    {
      id: "c14_probe",
      stage: 19,
      year: 209,
      character: "趙雲",
      title: "遣使問峽",
      setHere: "linjiang",
      voice: probeVoice,
      dialogue: "小隊西行，止於峽口外見。不攻城，不入益州腹地。來意寫在書裡：願觀西面強弱，願問交通、糧道、能否他日借路。對岸有人回望，有人閉關不答。你得到的是門檻的形狀——不是成都的鑰匙。",
      append: [
        { hasFlags: ["chose_alone_probe"], text: "無東吳旗在側。探路的人更少，回報更快、更瘦。" },
        { hasFlags: ["chose_west_look"], text: "來意堂堂。門檻上多了一句「可談」。" },
        { hasFlags: ["roster_weiyan"], has: ["魏延"], text: "魏延回報路寬窄，語急，卻未擅進。" },
        { hasFlags: ["sun_liu_hot"], lacksFlags: ["wu_paused"], text: "身後巡船聲仍近。探路的人頻頻回望。" },
        { hasFlags: ["held_xinye"], text: "北城仍在冊。西望不是丟棄北方那一點燈。" }
      ],
      choices: [
        opt("收回探報，上報門檻", {}, "c14_threshold", {
          flags: ["shu_prelude_seen"],
          afterLine: { who: "劉備", text: "門的形狀，我見到了。鑰，未索。" }
        })
      ]
    },
    {
      id: "c14_threshold",
      stage: 19,
      year: 209,
      character: "諸葛亮",
      title: "西望門檻",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "探報、回書、城防冊，摊在一處。西面：可望、可談、未可入。荊：或撐得住你再走一步，或只夠你守住今日。前奏到此——來意已明，門檻已見。再往前，就是另一章的正文；今次收在門檻上，把選擇寫進史帳。",
      append: [
        { hasAny: ["layout_stable", "jingnan_base", "wu_paused"], text: "門開了一線。未入，已算開。" },
        { hasFlags: ["chose_alone_probe"], text: "孤軍探過。門未闊開，路卻標在你自己圖上。" },
        { hasAny: ["sun_liu_hot", "layout_rift", "wuxi_anti_liu_lean"], text: "腹背未解。西望像把刀，亦像把火——收在前奏，已經燙手。" },
        { hasFlags: ["held_cao_hostage"], text: "人質仍在營。西行大隊未動，有時是忌，有時是穩。" }
      ],
      choices: [
        opt("宣布：西望門開，他日再入", {}, null, {
          flags: ["west_gate_open"],
          ending: "liubei_c14_west_gate",
          afterLine: { who: "劉備", text: "門開一線。入，留待有基更厚之日。" }
        }),
        opt("宣布：孤軍探路已足，暫不稱開門", {}, null, {
          flags: ["alone_probe_done"],
          ending: "liubei_c14_alone_probe",
          afterLine: { who: "劉備", text: "路我知。門，未敢自稱已開。" }
        }),
        opt("承認腹背未解，西望只係記下", {}, null, {
          flags: ["back_pressed_noted"],
          ending: "liubei_c14_back_pressed",
          afterLine: { who: "劉備", text: "身後未淨。西面，我只記下，不逞。" }
        })
      ]
    }
  ]);
})();
