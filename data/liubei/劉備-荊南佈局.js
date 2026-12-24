/* 劉備線・荊南佈局。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  var afterPeople = [
    { any: ["jingnan_base", "borrowed_jing", "took_changsha"], next: "c13_generals" },
    { any: ["fei_estranged", "ignored_fei", "c12_via_fei"], notFallen: "張飛", next: "c13_fei" },
    { all: ["robbed_tribe"], next: "c13_wuxi" },
    { next: "c13_sun" }
  ];
  var afterGenerals = [
    { any: ["fei_estranged", "ignored_fei", "c12_via_fei"], notFallen: "張飛", next: "c13_fei" },
    { all: ["robbed_tribe"], next: "c13_wuxi" },
    { next: "c13_sun" }
  ];
  var afterFei = [
    { all: ["robbed_tribe"], next: "c13_wuxi" },
    { next: "c13_sun" }
  ];
  var zhugeOrLiu = [
    { has: ["諸葛亮"], character: "諸葛亮" },
    { character: "劉備" }
  ];
  kit.registerEvents([
    {
      id: "c13_open",
      stage: 18,
      year: 209,
      character: "諸葛亮",
      title: "地到手",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "地有了說法。城牆換旗之後，人未齊，鄰未安。降將在觀望，舊吏兩頭看，東吳在聽風聲，北邊餘波未盡。帳裡若還有缺口，張飛唔喺，或五溪記仇，就更要趁早佈置。呢一章不談入川。先問：人收不收，鄰穩不穩。",
      append: [
        { hasFlags: ["jingnan_base"], text: "長沙、桂陽、零陵初定。倉要清，兵要編，城門要自己嘅人。" },
        { hasFlags: ["debt_to_wu"], text: "脚下有一截是借來嘅。東吳嘅眼，比地圖更近。" },
        { hasFlags: ["only_hold"], text: "未取三郡，佈局就在眼前城裡做——更窄，亦更易看清裂縫。" },
        { hasFlags: ["north_peek_done"], text: "北窺過一程，來投者未安插完。孫劉兩邊都更忌你手長。" },
        { hasFlags: ["held_cao_hostage"], text: "營中人質仲喺。每道軍令，都像隔住一條繩寫。" },
        { hasFlags: ["borrowed_arrows"], text: "草船舊事仍被人提起——有時是敬，有時是酸。" }
      ],
      choices: [
        opt("先理降將同舊吏。地在人手裡，才算是你的地。", {}, "c13_people", {
          flags: ["c13_begun"],
          afterLine: { who: "劉備", text: "地在人手裡，才叫地。" }
        }),
        opt("盟已冷，兵又薄。入山問五溪，請沙摩柯做主力。", {}, "c2_enter", {
          needAny: ["c12_from_broke", "c12_from_rift", "broke_alliance", "broke_sun_liu"],
          armyBelow: 20000,
          afterLine: { who: "劉備", text: "正面不夠。山裡若還肯認，就去問一句。" }
        })
      ]
    },
    {
      id: "c13_people",
      stage: 18,
      year: 209,
      character: "劉備",
      title: "降與吏",
      hereIf: jingHere,
      dialogue: "案上兩份冊：願降嘅將，觀望嘅吏。收，兵力同威望都會長，東吳亦會側目。赦，城裡人心稍定，刀口卻可能藏刺。嚴，殺一儆百，民心同降意都可能冷。你要嘅是佈置，唔係屠城之後嘅空衙門。",
      append: [
        { hasAny: ["north_defectors", "cao_slain", "cao_caught"], text: "北軍舊部與荊州舊吏來投更密。收編增手，亦增忌。" },
        { hasFlags: ["jingnan_letter"], text: "先下過招降書嘅城，冊上名字齊整些。" },
        { hasFlags: ["c12_from_broke"], text: "無盟之主收人，降者會問：你能護得住幾日。" }
      ],
      choices: [
        opt("收降將編入軍中。兵力同威望都會長，東吳會側目。", { army: 400, prestige: 1 }, null, {
          flags: ["accepted_defectors"],
          nextIf: afterPeople,
          afterLine: { who: "劉備", text: "肯降的，給一個位置。位置不是恩典，係繩。" }
        }),
        opt("赦而不重用，先看後用。人心稍定，刀口仍可能藏刺。", { people: 1 }, null, {
          flags: ["pardoned_watch"],
          nextIf: afterPeople,
          afterLine: { who: "劉備", text: "赦。刀暫收。眼，不收。" }
        }),
        opt("嚴查舊案，不服者斬。佈置會淨，民心同威望都會損。", { people: -2, prestige: -1 }, null, {
          flags: ["harsh_purge"],
          nextIf: afterPeople,
          afterLine: { who: "劉備", text: "佈局要淨。淨，有時要見血。" }
        })
      ]
    },
    {
      id: "c13_generals",
      stage: 18,
      year: 209,
      character: "黃忠",
      title: "郡將來見",
      hereIf: jingHere,
      introduce: ["黃忠", "魏延"],
      dialogue: "長沙方向來了老將黃忠。弓馬仲喺，話短，不卑不亢。另有魏延從郡兵裡出列，眼亮，話急，求一個能打仗嘅位置。兩人唔係將南郡故事裡嘅傳奇搬過來，是荊南郡城換了主之後，願意把刀橫過來嘅人。收、定、放，仍是你嘅令。",
      append: [
        { hasFlags: ["accepted_defectors"], text: "你既已定收降，二人出列更順。" },
        { hasFlags: ["harsh_purge"], text: "嚴查之後，來見嘅人更少、更慎。黃忠仍來；魏延仍敢出聲。" },
        { hasFlags: ["pardoned_watch"], text: "赦而不重用嘅風聲在外。二人來，是試你是否只赦空話。" }
      ],
      choices: [
        opt("收黃忠守城，魏延作先行。兩把刀入列，郡城有人。", { army: 300, prestige: 1 }, null, {
          flags: ["roster_huang", "roster_weiyan", "jingnan_generals"],
          add: ["黃忠", "魏延"],
          nextIf: afterGenerals,
          afterLine: { who: "黃忠", text: "得令。城在，弓在。" }
        }),
        opt("只收黃忠，魏延暫放副伍。老將先安，急的再看。", { army: 200, prestige: 1 }, null, {
          flags: ["roster_huang", "weiyan_held_back"],
          add: ["黃忠"],
          nextIf: afterGenerals,
          afterLine: { who: "劉備", text: "老將先安。急的，再看。" }
        }),
        opt("黃忠、魏延都暫不入核心。刀可留，印未給。", {}, null, {
          flags: ["generals_deferred"],
          nextIf: afterGenerals,
          afterLine: { who: "劉備", text: "刀可以留。印，未到時候。" }
        })
      ]
    },
    {
      id: "c13_fei",
      stage: 18,
      year: 209,
      character: "張飛",
      title: "南門舊帳",
      hereIf: jingHere,
      voice: [
        { has: ["張飛"], character: "張飛" },
        { character: "劉備" }
      ],
      dialogue: "有人回報南門舊處。或者他在鄰縣短駐，或者只留一句話在門環上。當日用十萬人做餌嗰一筆，城守住了亦未勾銷。你若去見，舊帳仲喺桌上。你若修一封短書，他可能回半步，唔會當眾認錯。可以歸隊，唔可以當那筆帳冇發生。",
      append: [
        { hasAny: ["c12_via_fei"], lacks: ["張飛"], text: "人唔喺花名冊裡。要歸，係重新入列，唔係從未離開。" },
        { hasFlags: ["fei_estranged"], has: ["張飛"], text: "人在城裡，唔入你帳。南門那兩步，你曾經走過或沒走過，他都記得。" },
        { hasFlags: ["ignored_fei"], text: "你曾由得他。由得，有時比罵更刺。" },
        { hasAny: ["went_to_fei", "gave_fei_gate"], text: "你去過南門，或將門交過他。半步曾經有過——今日可以再半步。" }
      ],
      choices: [
        opt("親自去見，不提勾帳，只問他還認不認這支軍。舊帳仍在，他或回半步。", {}, "c13_fei_back", {
          flags: ["fei_met_again", "fei_half_reconcile"],
          afterLine: { who: "劉備", text: "帳我唔提勾。我只問——仲行不行。" }
        }),
        opt("修一封短書，約他城外一敘。他或回半步，唔會當眾認錯。", {}, "c13_fei_back", {
          flags: ["fei_letter", "fei_half_reconcile"],
          afterLine: { who: "劉備", text: "字短。路，留給他揀。" }
        }),
        opt("暫不去尋張飛，先做完佈置。缺口留住，名會損一截。", { prestige: -1 }, null, {
          flags: ["fei_left_aside"],
          nextIf: afterFei,
          afterLine: { who: "劉備", text: "缺口留住。地若再亂，尋他也無用。" }
        })
      ]
    },
    {
      id: "c13_fei_back",
      stage: 18,
      year: 209,
      character: "張飛",
      title: "半步",
      hereIf: jingHere,
      dialogue: "他來了。或者人到，或者只回兩行字，由人帶來。矛拄在地上，眼仍紅。「大哥要我歸隊，我可以歸。當日那筆，我不當冇發生。」聲音不高，卻將結拜二字壓在舊帳下面。歸隊是再拿刀，唔係重讀桃園。",
      choices: [
        opt("准他歸隊，舊帳並記，不當眾翻。刀回來，桃園不重讀。", {}, null, {
          flags: ["fei_returned", "fei_old_debt"],
          clear: ["fei_estranged"],
          add: ["張飛"],
          nextIf: afterFei,
          afterLine: { who: "張飛", text: "刀我拎。帳，你自己記住就得。" }
        }),
        opt("只要他守一門，暫不回中軍帳。城有人，帳仍缺他。", {}, null, {
          flags: ["fei_gate_only", "fei_half_reconcile"],
          nextIf: afterFei,
          afterLine: { who: "張飛", text: "門我守。帳，我仍唔入。" }
        }),
        opt("他要你先認錯，你認半句。他歸隊，你的名薄一截。", { prestige: -1 }, null, {
          flags: ["fei_returned", "liu_half_apology", "fei_old_debt"],
          clear: ["fei_estranged"],
          add: ["張飛"],
          nextIf: afterFei,
          afterLine: { who: "劉備", text: "那一筆，我有欠。其餘軍務，仍要你在。" }
        })
      ]
    },
    {
      id: "c13_wuxi",
      stage: 18,
      year: 209,
      character: "沙摩柯",
      title: "山界再問",
      hereIf: jingHere,
      voice: [
        { has: ["沙摩柯"], character: "沙摩柯" },
        { character: "劉備" }
      ],
      dialogue: "武陵方向來了山裡嘅消息。記仇未消。鹽鐵若再送，刀可以再晚出一截。若設防斷路，山裡會將你當成下一刀嘅對象。山寨裡有人想反吳，亦有人想反劉。你搶過倉，或者送過鹽鐵。今日再問一次，唔係重寫結拜，是問夜路平不平。",
      append: [
        { hasFlags: ["gift_wuxi"], text: "鹽鐵送過。刀暫時未出過——再送，是續；唔送，是停。" },
        { hasFlags: ["robbed_tribe"], lacksFlags: ["gift_wuxi"], text: "一山之隔。夜襲嘅影子還在探子口中。" },
        { hasAny: ["fei_estranged", "ignored_fei", "fei_left_aside", "fei_gate_only", "c12_via_fei"], text: "帳裡缺口未全補。山界再裂，你左右都緊。" }
      ],
      choices: [
        opt("再送鹽鐵上山，換山路平一段。仇未銷，刀可晚出。", { food: -2 }, "c13_sun", {
          flags: ["gift_wuxi_again", "wuxi_salt_iron", "wuxi_anti_wu_lean"],
          afterLine: { who: "劉備", text: "鹽鐵上山。仇未銷，路先借。" }
        }),
        opt("設防斷小路，防夜襲。山要來就正面來，記仇會更深。", { army: -200 }, "c13_sun", {
          flags: ["wuxi_fortified", "wuxi_anti_liu_lean"],
          afterLine: { who: "劉備", text: "門我封。山要來，就正面來。" }
        }),
        opt("派人入山說：可以一齊拒東吳，舊仇另算。路或平，仇未銷。", {}, "c13_sun", {
          flags: ["wuxi_anti_wu_talk", "wuxi_salt_iron"],
          afterLine: { who: "劉備", text: "仇另算。刀若出，先對共同的敵人。" }
        })
      ]
    },
    {
      id: "c13_sun",
      stage: 18,
      year: 209,
      character: "魯肅",
      title: "鄰聲",
      hereIf: jingHere,
      dialogue: "東面來了消息。或者質問荊南換了旗，或者催你還借地，或者冷冷賀你北窺得手。有嘅線紙上仍寫著盟，有嘅線城頭早已冇盟。你之前取了長沙、桂陽、零陵，或者欠債、收人、北窺、留人質，每一項都加一將柴。白熱唔係破口大罵，是回書更短，巡船更近。",
      append: [
        { hasFlags: ["debt_to_wu"], text: "回書第一句就問還期。" },
        { hasFlags: ["jingnan_base"], text: "對方不認你自取為「無主之地」。" },
        { hasFlags: ["north_peek_done"], text: "賀詞像刀：恭喜北進——下一句是問你還認不認江東。" },
        { hasFlags: ["c12_from_broke"], text: "無盟。來聲唔係勸，是壓。" },
        { hasFlags: ["accepted_defectors", "north_peek_done"], text: "巡船已近岸。白熱，就在今夜嘅燈距裡。" },
        { hasFlags: ["pardoned_watch"], lacksFlags: ["roster_huang", "weiyan_held_back", "generals_deferred"], text: "赦而不重用的風聲還在。郡將沒有來見，城裡只把這句話又聽了一次。" }
      ],
      choices: [
        opt("回書軟中帶硬：願一齊拒北軍，地界可以再談。刀先對外。", {}, "c13_layout", {
          flags: ["sun_talk_soft"],
          afterLine: { who: "劉備", text: "地界可談。刀，先對外。" }
        }),
        opt("不理這次催逼，只加強城防。回書短，同東吳會更熱，名會損。", { prestige: -2 }, "c13_layout", {
          flags: ["sun_ignored", "sun_liu_hot"],
          afterLine: { who: "劉備", text: "回書短。門，加木。" }
        }),
        opt("允諾暫緩北窺，或緩一截還期，換東邊安靜一陣。名會損。", { prestige: -1 }, "c13_layout", {
          flags: ["sun_appeased", "north_window_closed"],
          needAny: ["north_pressure", "debt_to_wu"],
          afterLine: { who: "劉備", text: "安靜換時間。時間，我用來補帳裡。" }
        })
      ]
    },
    {
      id: "c13_layout",
      stage: 18,
      year: 209,
      character: "諸葛亮",
      title: "佈局收束",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "人同鄰，呢一輪有了說法。降將或者在冊，或者仲喺看。張飛或者歸了半步，或者仍缺。五溪或者路平，或者封了路。東吳或者肯談，或者已經白熱。呢一輪會跟你進入入蜀前奏，分成三樣：穩、內裡有裂、同東吳白熱。西面嘅門尚未開。帳角談入蜀，唔可以再當風聲打發。",
      append: [
        { hasFlags: ["fei_returned"], lacksFlags: ["sun_liu_hot", "sun_ignored", "fei_left_aside", "fei_gate_only", "wuxi_fortified", "harsh_purge", "wuxi_anti_liu_lean"], text: "佈局大致穩。可以談西望。" },
        { lacksFlags: ["sun_liu_hot", "sun_ignored", "fei_left_aside", "fei_gate_only", "wuxi_fortified", "harsh_purge", "wuxi_anti_liu_lean", "fei_estranged", "ignored_fei", "c12_via_fei", "fei_returned"], text: "佈局大致穩。可以談西望。" },
        { hasAny: ["fei_left_aside", "fei_gate_only", "wuxi_fortified", "harsh_purge"], text: "內裡未平。西進之前，先防自己绊自己。" },
        { hasAny: ["sun_liu_hot", "sun_ignored"], text: "東鄰已熱。腹背之間，西望像逃，亦像破局。" }
      ],
      choices: [
        opt("當佈置已穩，準備西望前奏。荊能撐，先談峽口，人未出發。", {}, "c14_open", {
          flags: ["layout_stable"],
          clear: ["layout_rift", "layout_hot"]
        }),
        opt("當內裡裂縫未消，仍往西望前奏走。裂縫會跟住你。", {}, "c14_open", {
          flags: ["layout_rift"],
          clear: ["layout_stable", "layout_hot"]
        }),
        opt("當孫劉已經白熱，入蜀只當拆開呢個局的想頭。先望西，人未走。", {}, "c14_open", {
          flags: ["sun_liu_hot", "layout_hot"],
          clear: ["layout_stable", "layout_rift"],
          afterLine: { who: "劉備", text: "東邊熱。西邊——先望，未走。" }
        })
      ]
    }
  ]);
})();
