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
      pass: true,
      stage: 19,
      year: 209,
      character: "諸葛亮",
      title: "荊能否撐到西",
      hereIf: jingHere,
      voice: openVoice,
      dialogue: "西面有消息：益州牧個門關咗好耐，峽口外面另有盤棋。今朝要先問：荊州頂唔頂得住你向西望一眼。地穩，西望就係開門；地裂，西望就像逃走。東吳熱不熱、張飛在不在、五溪出不出刀，都會卡住你。",
      append: [
        { hasAny: ["layout_stable", "jingnan_base"], text: "荊南有基，帳裡大致齊。西望，像有路。" },
        { hasAny: ["layout_rift", "fei_left_aside", "fei_old_debt"], text: "裂縫還在。西行之前，要承認自己帶著傷。" },
        { hasAny: ["sun_liu_hot", "layout_hot", "c12_from_broke"], text: "東鄰熱。西望有人會讀成逃——亦有人讀成破局。" },
        { hasFlags: ["debt_to_wu"], text: "借地未還清。西行，債主會否在背後拉袖？" },
        { hasFlags: ["north_peek_done"], lacksFlags: ["north_window_closed"], text: "北邊窗口未必常開。西與北，唔可以兩頭都當無限。" },
        { hasFlags: ["fei_returned"], text: "細佬刀又在列。舊帳仲喺，路但係好走一截。" },
        { hasAny: ["wuxi_salt_iron", "wuxi_anti_wu_lean"], text: "山路暫平或山人傾向共拒東吳——西行時，後背或可少一刀。" },
        { hasAny: ["wuxi_anti_liu_lean", "wuxi_fortified"], text: "山界不友善。西行，要留人望身後。" }
      ],
      choices: [
        opt("召齊帳議，決定守荊還是西望。人未出發。", {}, "c14_council", {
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
      dialogue: "燈下三條路。一，守荊不西，將基業做厚，入蜀留待佢年，名會薄一截。二，先同東吳換一段暫緩，東邊冷下來再談西望，可能要讓地界或還期。三，西望或自己少帶人探路，派使者問峽口，看益州嘅門，不攻城。選哪一條，就是你嘅來意。來意不明，最容易在門口摔。",
      append: [
        { has: ["龐統"], text: "士元在側，只多一句：西有可圖，前提是荊不塌。" },
        { hasFlags: ["roster_huang"], text: "黃忠請守城：西行唔係所有刀都要帶去峽口。" },
        { hasFlags: ["roster_weiyan"], text: "魏延請為前哨：探路，佢願先。" },
        { hasFlags: ["sun_liu_hot"], text: "有人勸先聯吳暫緩，否則西行時東岸放火。" },
        { hasFlags: ["c12_from_broke"], text: "無盟。聯吳暫緩價更高；孤軍探蜀嘅理由亦更硬。" }
      ],
      choices: [
        opt("守荊不西。基未厚，不開峽口；入蜀留待佢年，名會薄一截。", { prestige: -1 }, "c14_hold_end", {
          flags: ["chose_hold_jing"],
          afterLine: { who: "劉備", text: "西邊的棋，留下。荊，先守成自己的。" }
        }),
        opt("先同東吳換暫緩，等東邊安靜，再談西望。可能要讓地界或還期。", {}, "c14_wu_pause", {
          flags: ["chose_wu_pause"],
          afterLine: { who: "劉備", text: "東邊先冷。冷下來，我才望得清西面。" }
        }),
        opt("派使者問峽口，不攻城。只看門檻，不入益州。", {}, "c14_probe", {
          flags: ["chose_west_look"],
          afterLine: { who: "劉備", text: "來意先送到峽口。刀，未出鞘。" }
        }),
        opt("少帶人自己探路，快去快回，不求東吳同去。名會稍長。", { prestige: 1 }, "c14_probe", {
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
      dialogue: "你收下西望嘅議論。城防加冊，倉廩按季，降將與舊吏繼續安插。峽口嘅外嘅事，探子仲報，你只聽，不遣大隊。荊若佢日真能撐住，門唔會永遠關；今朝關嘅，是未準備好嘅腳步。",
      append: [
        { hasFlags: ["layout_stable"], text: "佈局穩而選擇不西——是忍，唔係唔可以。" },
        { hasFlags: ["layout_rift"], text: "帶著裂縫守城。守，至少不將裂縫帶進峽裡放大。" },
        { hasFlags: ["sun_liu_hot"], text: "東邊熱，你但係不西逃。對方會意外——亦可能更忌你沉得住。" }
      ],
      choices: [
        opt("收到呢度：守荊不西。腳仲在荊，西邊只聽不走。", {}, null, {
          ending: "liubei_c14_hold_jing",
          afterLine: { who: "劉備", text: "西邊的風，我聽見。腳，仲在荊。" }
        }),
        opt("荊州自治。不爭天下，偏安一隅。", {}, "c4_hold", {
          hideFlags: ["north_peek_done", "peeked_wancheng", "peeked_fancheng"],
          afterLine: { who: "劉備", text: "天下先不爭。呢一隅，自己守。" }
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
      dialogue: "書信再向東送。你提出將摩擦暫緩：或者認一截還期，或者約好一齊拒北軍、巡船暫時不壓岸，或者答應短期內不北窺。回書若肯，東邊嘅船會退遠一截。若不肯，你仲要決定：改守荊，還是硬去西望。暫緩唔係重結舊盟，是把刀放低一寸。",
      append: [
        { hasFlags: ["debt_to_wu"], text: "對方以還期為第一條件。" },
        { hasFlags: ["c12_from_broke"], text: "無盟。暫緩寫在新紙上，舊紙撕痕仲喺。" },
        { hasFlags: ["borrowed_arrows"], text: "有人提草船舊事，當緩衝——唔係免債。" }
      ],
      choices: [
        opt("接受東吳條件，東邊暫冷，再入西望門檻。你讓了一截，名會損。", { prestige: -1 }, "c14_threshold", {
          flags: ["wu_paused", "sun_liu_eased"],
          clear: ["sun_liu_hot"],
          afterLine: { who: "劉備", text: "刀放低一寸。西面，我仲要望。" }
        }),
        opt("條件太苛，不接受，改守荊不西。安靜冇換到，腳留在荊，名損一截。", { prestige: -1 }, "c14_hold_end", {
          flags: ["wu_pause_failed", "chose_hold_jing"]
        }),
        opt("條件太苛，不接受，改自己派人探路。東邊不冷，路仲要看。", {}, "c14_probe", {
          flags: ["wu_pause_failed", "chose_alone_probe"]
        }),
        opt("收到呢度：只換到東邊暫緩，今次不西望。名損一截，峽口留待下一封書。", { prestige: -1 }, null, {
          flags: ["wu_paused"],
          ending: "liubei_c14_wu_pause",
          afterLine: { who: "劉備", text: "東邊冷一截就夠。西邊，留作下一封書。" }
        })
      ]
    },
    {
      id: "c14_probe",
      pass: true,
      stage: 19,
      year: 209,
      character: "趙雲",
      title: "遣使問峽",
      setHere: "linjiang",
      voice: probeVoice,
      dialogue: "小隊向西走，停在峽口外面。不攻城，不入益州腹地。來意寫在書裡：想看西面強弱，想問道路、糧道，以及佢日能唔可以借路。對岸有人回望，有人關門不答。你得到嘅是門口嘅形狀，唔係成都嘅鑰匙。",
      append: [
        { hasFlags: ["chose_alone_probe"], text: "無東吳旗在側。探路嘅人更少，回報更快、更瘦。" },
        { hasFlags: ["chose_west_look"], text: "來意堂堂。門檻上多了一句「可談」。" },
        { hasFlags: ["roster_weiyan"], has: ["魏延"], text: "魏延回報路寬窄，語急，但係未擅進。" },
        { hasFlags: ["sun_liu_hot"], lacksFlags: ["wu_paused"], text: "身後巡船聲仲近。探路嘅人頻頻回望。" },
        { hasFlags: ["held_xinye"], text: "北城仲喺冊。西望唔係丟棄北方嗰一點燈。" }
      ],
      choices: [
        opt("收回探報。門口的形狀見到了，鑰匙未拿到，人未入成都。", {}, "c14_threshold", {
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
      dialogue: "探報、回書、城防冊放在一處。西面可以望、可以談，還唔可以進去。荊州或者撐得住你再走一步，或者只夠你守住今日。前奏到此：來意已經講明，門口已經見到。再往前是另一章。今次收到門口，將呢一筆記下。",
      append: [
        { hasAny: ["layout_stable", "jingnan_base", "wu_paused"], text: "門開了一線。未入，已算開。" },
        { hasFlags: ["chose_alone_probe"], text: "孤軍探過。門未闊開，路但係標在你自己圖上。" },
        { hasAny: ["sun_liu_hot", "layout_rift", "wuxi_anti_liu_lean"], text: "腹背未解。西望像把刀，亦像把火——收在前奏，已經燙手。" },
        { hasFlags: ["held_cao_hostage"], text: "人質仲喺營。西行大隊未動，有時是忌，有時是穩。" }
      ],
      choices: [
        opt("宣布西望的門開了一線，佢日再入。今次不進益州，名稍長。", { prestige: 1 }, null, {
          flags: ["west_gate_open"],
          ending: "liubei_c14_west_gate",
          afterLine: { who: "劉備", text: "門開一線。入，留待有基更厚嘅日。" }
        }),
        opt("宣布自己探路已經夠，暫不說門已開。路你知，人未入。", {}, null, {
          flags: ["alone_probe_done"],
          ending: "liubei_c14_alone_probe",
          afterLine: { who: "劉備", text: "路我知。門，未敢自稱已開。" }
        }),
        opt("承認腹背未解，西望只記低，不逞強。名損一截，人留在荊。", { prestige: -1 }, null, {
          flags: ["back_pressed_noted"],
          ending: "liubei_c14_back_pressed",
          afterLine: { who: "劉備", text: "身後未淨。西面，我只記下，不逞。" }
        })
      ]
    }
  ]);
})();
