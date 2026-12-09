/* 劉備線・借荊立基。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["held_jiangling", "c12_from_broke", "c12_from_rift", "jingnan_base", "took_changsha", "borrowed_jing"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  var afterWin = [
    { all: ["cao_caught"], lacks: ["cao_slain"], next: "c12_ransom" },
    { any: ["cao_slain"], next: "c12_wei_ash" },
    { next: "c12_footing" }
  ];
  var zhugeOrLiu = [
    { has: ["諸葛亮"], character: "諸葛亮" },
    { character: "劉備" }
  ];
  var zhaoFeiLiu = [
    { has: ["趙雲"], character: "趙雲" },
    { has: ["張飛"], character: "張飛" },
    { character: "劉備" }
  ];
  var guanZhaoLiu = [
    { has: ["關羽"], character: "關羽" },
    { has: ["趙雲"], character: "趙雲" },
    { character: "劉備" }
  ];
  kit.registerEvents([
    {
      id: "c12_open_win",
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "勝後立基",
      hereIf: [
        { any: ["held_jiangling"], here: "jiangling" },
        { here: "jiangxia" }
      ],
      dialogue: "華容那一截泥路已經過。曹操還在北地——放走也好，亂中走脫也好，北方壓力未消。江上勝過一仗，唔等於你有地可立。荊南三郡仍散；眼前城要人守。落腳係借、係取，定只守——要而家定。",
      voice: [
        { hasFlags: ["cao_slain"], has: ["諸葛亮"], character: "諸葛亮", dialogue: "華容泥裡倒咗一個人。中原驟亂，曹仁暫監國，曹彰、曹植各有舊部。北邊一時顧住自己，南線忽然有空檔——宛城、樊城，遠望都見得。" },
        { hasFlags: ["cao_slain"], character: "劉備", dialogue: "華容泥裡倒咗一個人。中原驟亂，曹仁暫監國，曹彰、曹植各有舊部。北邊一時顧住自己，南線忽然有空檔——宛城、樊城，遠望都見得。" },
        { hasFlags: ["cao_caught"], has: ["諸葛亮"], character: "諸葛亮", dialogue: "人縛在營中。北方派人來問口風。曹操一日在你手裡，北邊一日唔敢放膽南壓——亦一日要你決定：換、扣、定斬。" },
        { hasFlags: ["cao_caught"], character: "劉備", dialogue: "人縛在營中。北方派人來問口風。曹操一日在你手裡，北邊一日唔敢放膽南壓——亦一日要你決定：換、扣、定斬。" }
      ],
      whenGone: {
        "諸葛亮": {
          keepVoice: true,
          character: "劉備",
          dialogue: "勝過，地未立。借、取、守，三條，自己揀。"
        }
      },
      append: [
        { hasFlags: ["held_xinye"], text: "新野仲在。北線有一座前哨，唔係空話。" },
        { hasFlags: ["borrowed_arrows"], text: "草船那一夜借來的箭，帳裡人仲記得——談判桌上，可以當一句硬氣，唔好當已有南郡。" }
      ],
      choices: [
        opt("先把帳裡局面看清楚", {}, null, {
          flags: ["c12_saw_win"],
          nextIf: afterWin,
          afterLine: { who: "劉備", text: "勝係一時。立基先要有說法。" }
        })
      ]
    },
    {
      id: "c12_ransom",
      stage: 17,
      year: 208,
      character: "劉備",
      title: "北方來使",
      hereIf: jingHere,
      dialogue: "北方派使到營門。名帖寫得恭，語氣卻硬：曹操一日在南，許昌一日不安。使節開出三條——高價換人，換糧草，並約北線暫緩；或你繼續扣押，當人質牽制魏軍；或你營中處決，南北再無轉圜。帳外刀出一半。使節等你一句。",
      choices: [
        opt("高價換糧草，約北線暫緩", { food: 3, prestige: -1 }, "c12_wei_ash", {
          flags: ["ransomed_cao", "north_truce_short"],
          clear: ["cao_caught"],
          afterLine: { who: "劉備", text: "人換糧。北線暫緩——我換嚟的是時間，唔係盟。" }
        }),
        opt("繼續扣押，作人質牽制", { prestige: 1 }, "c12_wei_ash", {
          flags: ["held_cao_hostage"],
          afterLine: { who: "劉備", text: "人留營中。北邊每進一步，都要先望住呢條繩。" }
        }),
        opt("營中處決", { people: -1, prestige: 1 }, "c12_wei_ash", {
          flags: ["cao_slain", "executed_hostage"],
          clear: ["cao_caught"],
          afterLine: { who: "劉備", text: "繩斷。北方再無活口可贖。" }
        })
      ]
    },
    {
      id: "c12_wei_ash",
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "北邊未定",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "探子來回報：曹仁以監國之名收攏殘部；曹彰擁兵外鎮，曹植門下舊客未散。爭位未歇——可係帳裡逐漸見得清楚：最終壓過眾人坐上魏王席的，係曹丕。曹彰、曹植舊部仍有餘波，北方短期重心放內部整頓。你因此有北窺宛城、樊城的窗口。許昌只遠望，唔好當已到手。",
      append: [
        { hasFlags: ["held_cao_hostage"], text: "人質仍在營中。北邊整頓之外，仲要分神望南。" },
        { hasFlags: ["ransomed_cao"], text: "人已換走。暫緩係紙上約，紙會黃。" },
        { hasFlags: ["held_xinye"], text: "新野在，北進損耗會細一截——前哨不是裝飾。" }
      ],
      choices: [
        opt("記下窗口，回頭定落腳", {}, "c12_footing", {
          flags: ["wei_pi_rise", "north_window"],
          afterLine: { who: "劉備", text: "魏王席誰坐，北邊自己爭。我要先問：腳踏邊處。" }
        })
      ]
    },
    {
      id: "c12_open_hold",
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "江上未完",
      setHere: "jiangxia",
      voice: zhugeOrLiu,
      dialogue: "江面未分勝負——或你收兵守過，或盟心先涼，或再出江仍未打穿。北岸營火未盡熄，東吳未必再同心。實力吃緊。夾縫之中，仍要問一句：借地養兵、守住眼前、定冒險南取？曹軍再南壓的可能未除。落腳，唔能再拖。",
      append: [
        { hasAny: ["c12_via_rift", "self_first"], text: "盟旗未撕，帳裡已各坐各。向東吳開口，要比別人更小心措辭。" },
        { hasFlags: ["c12_via_press"], text: "再迫過一程，對岸知你未收工——可係兵糧亦薄咗。" },
        { hasFlags: ["held_xinye"], text: "兩城都在，人卻更散。" },
        { hasFlags: ["borrowed_arrows"], text: "箭曾借滿艙。今日若再向東吳借地，對方會記得你不是空手來過。" }
      ],
      choices: [
        opt("先定落腳，再談下一仗", {}, "c12_footing", { flags: ["c12_from_stalemate"] })
      ]
    },
    {
      id: "c12_open_broke",
      stage: 17,
      year: 208,
      character: "劉備",
      title: "城在無盟",
      setHere: "jiangling",
      dialogue: "江陵還在你手上。東吳要過城，你回過唔——城頭無盟，或城下暫和，紙上的盟都已經冷。腹背受敵：北面餘波未淨，東面索城的人未走遠。入蜀的議論開始在帳角出現，可係今朝先要立基。借、取、守——無盟的人，每一步都更貴。",
      append: [
        { hasFlags: ["c12_via_truce"], text: "城下那份安靜只係暫時。倉若分開過一截米，對方會當你欠。" },
        { hasFlags: ["c12_via_stand"], text: "城門當面回過一句唔。周瑜不認這座城——你要自己認。" },
        { hasFlags: ["borrowed_arrows"], text: "昔日草船的交情，破盟之後未必再換得到一寸地。" }
      ],
      choices: [
        opt("無盟亦要有地", {}, "c12_footing", {
          flags: ["c12_from_broke"],
          afterLine: { who: "劉備", text: "盟可以無。腳下不能空。" }
        })
      ]
    },
    {
      id: "c12_open_rift",
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "帳裡有缺口",
      setHere: "jiangling",
      voice: zhugeOrLiu,
      dialogue: "江陵外表仍在。帳裡卻有缺口——或細佬離隊，或五溪一山之隔，記仇未消。東吳壓力未除，內部未穩，就更急著問落腳。地可以取，人要不要得返來，係下一章的事；今朝先把「借、取、守」釘死，免得缺口連城一齊裂。",
      append: [
        { hasAny: ["c12_via_fei", "fei_estranged", "ignored_fei"], hasFlags: ["robbed_tribe"], text: "細佬不在，山亦不歸。你左右都空一截。" },
        { hasAny: ["c12_via_fei", "fei_estranged", "ignored_fei"], text: "張飛不在帳裡。城守住，人不回頭——舊帳未勾。" },
        { hasFlags: ["robbed_tribe"], lacksFlags: ["gift_wuxi"], text: "沙摩柯沒有回來。武陵一山之隔，夜路唔平。" },
        { hasFlags: ["gift_wuxi"], text: "鹽鐵送過上山。刀暫時未出——記仇卻未銷。反吳或反劉，山裡人各自有算。" }
      ],
      choices: [
        opt("缺口在，亦要先立腳", {}, "c12_footing", { flags: ["c12_from_rift"] })
      ]
    },
    {
      id: "c12_footing",
      stage: 17,
      year: 208,
      special: "fork",
      character: "諸葛亮",
      title: "借定取定守",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "地圖攤開。南面：長沙、桂陽、零陵——荊南三郡，可取作基。眼前：江夏或江陵，可只守，先喘。東面：仍可向東吳開口借地——借則欠。若華容已令曹操死或被擒，北面宛城、樊城亦露出窗口——可窺，唔強迫兩頭都打。許昌只遠望。南郡唔入今次帳。選一條主路。",
      append: [
        { hasAny: ["north_window", "cao_slain", "cao_caught", "held_cao_hostage"], text: "北邊整頓未完，宛、樊有空檔。" },
        { lacksFlags: ["north_window", "cao_slain", "cao_caught", "held_cao_hostage"], text: "北方壓力仍在。南取或守，先顧自己能踩實的地。" },
        { hasFlags: ["c12_from_broke"], text: "無盟之人開口借地，對方會開更高價。" },
        { hasFlags: ["c12_from_stalemate"], text: "兵糧緊。取三郡要付代價；只守則慢，卻穩一陣。" },
        { hasFlags: ["held_xinye"], text: "新野可作北窺籌碼，亦可作南取時的後背。" },
        { hasFlags: ["borrowed_arrows"], text: "你可提草船舊事，換一句軟中帶硬的借辭。" }
      ],
      choices: [
        opt("南取荊南三郡，先立基", {}, "c12_south", {
          flags: ["chose_jingnan"],
          afterLine: { who: "劉備", text: "地要自己踩實。三郡，我取。" }
        }),
        opt("守住眼前城，先喘定", { people: 1, food: 1, prestige: -1 }, "c12_hold_city", {
          flags: ["chose_hold_only"],
          afterLine: { who: "劉備", text: "先守住腳下。未立穩，唔伸太遠。" }
        }),
        opt("向東吳開口借地", {}, "c12_borrow_wu", {
          flags: ["chose_borrow_wu"],
          afterLine: { who: "劉備", text: "開口借。欠，他日再還。" }
        }),
        opt("北窺宛城／樊城", {}, "c12_north", {
          flags: ["chose_north_peek"],
          needAny: ["cao_slain", "cao_caught", "held_cao_hostage", "north_window"],
          hideFlags: ["north_truce_short", "ransomed_cao"],
          afterLine: { who: "劉備", text: "北邊未穩，我睇一截。唔入許昌。" }
        })
      ]
    },
    {
      id: "c12_south",
      stage: 17,
      year: 208,
      character: "趙雲",
      title: "荊南三郡",
      setHere: "jiangling",
      voice: zhaoFeiLiu,
      dialogue: "軍鋒南指。長沙、桂陽、零陵——郡兵未齊心，城門有的聽劉表舊令，有的已自守觀望。你要的是基，不是屠城。降者可收，抗者可圍。南郡那一路，今次不伸手——周瑜眼線在東，犯唔著為一城同佢把刀先橫。",
      append: [
        { hasFlags: ["c12_from_broke"], text: "東吳在側後。南取要快，亦要留人望江陵。" },
        { hasAny: ["fei_estranged", "ignored_fei", "c12_via_fei"], text: "少一员猛將。南城可下，帳裡卻更靜。" },
        { hasFlags: ["held_xinye"], text: "新野仍要人——南線不能抽空北城。" }
      ],
      choices: [
        opt("先下長沙，再圖桂陽、零陵", { army: -300, food: -2, prestige: 1 }, "c12_south_camp", {
          flags: ["took_changsha", "jingnan_push"],
          afterLine: { who: "劉備", text: "一郡到手，其餘才有說法。" }
        }),
        opt("分兵三路，同時施壓", { army: -500, food: -3, prestige: 2 }, "c12_south_camp", {
          flags: ["jingnan_tri", "jingnan_push"]
        }),
        opt("圍而不攻，先下書招降", { food: -2, people: 1, prestige: 1 }, "c12_south_camp", {
          flags: ["jingnan_letter", "jingnan_push"],
          afterLine: { who: "劉備", text: "刀未出，先問降。降得，就少流血。" }
        })
      ]
    },
    {
      id: "c12_south_camp",
      stage: 17,
      year: 208,
      character: "劉備",
      title: "郡城初定",
      setHere: "jiangling",
      dialogue: "荊南有了第一塊實土。城樓換旗，倉廪要清點，舊吏要問去留。有人來降，有人夜遁。基是立住了一截——人與鄰未穩，係下一章的事。東吳聽聞你取三郡，戒心會升；若你無盟，升得更快。",
      append: [
        { hasFlags: ["jingnan_letter"], text: "招降書先到的城，門開得齊整些。" },
        { hasFlags: ["jingnan_tri"], text: "三路並進，地到手快，兵亦散。" },
        { hasAny: ["cao_slain", "cao_caught", "north_defectors"], text: "北軍舊部與荊州舊吏有人來投——收則兵力威望增，孫劉都更忌你。" }
      ],
      choices: [
        opt("收起地圖，回帳定下一程", {}, "c12_settle", { flags: ["jingnan_base"] })
      ]
    },
    {
      id: "c12_hold_city",
      stage: 17,
      year: 208,
      character: "劉備",
      title: "只守眼前",
      hereIf: jingHere,
      dialogue: "你沒有南取，亦沒有北窺。城門加木，糧按冊發。四周仍亂——可係你腳下這座城，先不被抽空。有人會說你慢；慢，有時係為咗仲有明日。荊南未入囊，欠債亦未簽。只守，係一種立基，亦係一種把機會留到下一章。",
      append: [
        { hasFlags: ["held_xinye"], text: "新野與眼前城兩頭點燈。人薄，卻未斷線。" },
        { hasFlags: ["c12_from_broke"], text: "無盟而只守，東吳會當你軟——亦可能暫時不逼。" }
      ],
      choices: [
        opt("守住，再看風色", {}, "c12_settle", { flags: ["only_hold"] })
      ]
    },
    {
      id: "c12_borrow_wu",
      stage: 17,
      year: 208,
      character: "魯肅",
      title: "開口借地",
      hereIf: jingHere,
      dialogue: "書函東去。你開口借——不是索南郡，是借荊南立足或沿江一隅以養兵。回書來得慢。東吳肯借，必附條件：他日歸還、共拒北軍、或要你認彼主盟。破盟之人開口，價更高；草船有舊者，辭可軟中帶硬。欠債從落筆日起算。",
      append: [
        { hasFlags: ["borrowed_arrows"], text: "回書提了一句舊事：箭曾過船。借地，便當新帳。" },
        { hasAny: ["c12_from_broke", "broke_sun_liu", "broke_alliance"], text: "對方不認舊盟。借，只作權宜，字字是債。" },
        { hasFlags: ["c12_from_stalemate"], hasAny: ["self_first", "c12_via_rift"], text: "盟未撕，心已凉。借地像在薄冰上走路。" }
      ],
      choices: [
        opt("受借，先落地再算債", { prestige: -1 }, "c12_settle", {
          flags: ["borrowed_jing", "debt_to_wu"],
          afterLine: { who: "劉備", text: "地先踩住。債，我記。" }
        }),
        opt("嫌條件苛刻，收回開口，改守現城", {}, "c12_settle", {
          flags: ["borrow_refused", "only_hold"],
          afterLine: { who: "劉備", text: "借無可借。守自己的門。" }
        }),
        opt("嫌條件苛刻，改道南取", {}, "c12_south", {
          flags: ["borrow_refused", "chose_jingnan"],
          afterLine: { who: "劉備", text: "東吳開價太高。地，我自己取。" }
        })
      ]
    },
    {
      id: "c12_north",
      stage: 17,
      year: 208,
      character: "關羽",
      title: "北窺窗口",
      setHere: "fancheng",
      voice: guanZhaoLiu,
      dialogue: "曹魏中樞未穩。宛城、樊城——南陽要衝與襄樊門戶——守軍有的觀望，有的死守舊令。你北窺，不是攻許昌。許昌遠在望中，今夜唔入。有新野在手，路近一截，損耗細一截。北軍舊部與荊州舊吏，已有人觀望來投。",
      append: [
        { hasFlags: ["held_xinye"], text: "新野燈火在後。前哨還在，北進不是空拳。" },
        { hasFlags: ["held_cao_hostage"], text: "營中人質仍在。對面出兵，先要掂量那條繩。" },
        { hasFlags: ["cao_slain"], text: "主帥已死的消息沿路傳。城頭有人夜議降。" }
      ],
      choices: [
        opt("逼近樊城，收降或小戰", { army: -400 }, "c12_north_camp", {
          flags: ["peeked_fancheng", "north_pressure"],
          effectIf: { flags: ["held_xinye"], effect: { army: -200 } }
        }),
        opt("轉向宛城，試南陽虛實", { army: -300 }, "c12_north_camp", {
          flags: ["peeked_wancheng", "north_pressure"],
          effectIf: { flags: ["held_xinye"], effect: { army: -200 } }
        }),
        opt("只示威，不攻城，收編來投者", { army: 300, prestige: 1 }, "c12_north_camp", {
          flags: ["north_defectors", "north_pressure"],
          afterLine: { who: "劉備", text: "來投的收。城，留待風色再變。" }
        })
      ]
    },
    {
      id: "c12_north_camp",
      stage: 17,
      year: 208,
      character: "劉備",
      title: "窗口一瞥",
      hereIf: [
        { all: ["peeked_wancheng"], here: "wancheng" },
        { here: "fancheng" }
      ],
      dialogue: "北窺這一程，未碰許昌城磚。樊或宛有了說法——或降卒入冊，或城頭暫時易色，或只讓對岸知你未縮。北方內部仍未歇：曹丕逐步壓過曹植、曹彰，魏王席漸漸坐實；舊部餘波仍在。你得了一截窗口，亦買來東吳更深的戒心。南面三郡若未取，基仍偏北；若已取，則兩頭都要人——下一章才理得清。",
      choices: [
        opt("收兵回帳，定南面與內部", {}, "c12_settle", { flags: ["north_peek_done"] })
      ]
    },
    {
      id: "c12_settle",
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "立基收束",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "第十二年的帳，到此收一截。地——或有荊南，或僅眼前城，或欠東吳一筆，或北窺留痕。人與鄰未穩：降將要不要、細佬回不回、五溪刀出不出、孫劉熱到幾度，都堆在下一章。入蜀的話，有人已在帳角提起——只提起，未上路。",
      append: [
        { hasFlags: ["jingnan_base"], text: "荊南有基。城要人填，吏要人管。" },
        { hasFlags: ["only_hold"], text: "只守得眼前。慢，卻未斷。" },
        { hasFlags: ["debt_to_wu"], text: "借來的地，紙上有還期。" },
        { hasFlags: ["north_peek_done"], text: "北邊知你敢伸手。窗口不會永遠開。" },
        { hasFlags: ["c12_from_rift"], text: "帳裡缺口未補。地再多，也要防內裂。" }
      ],
      choices: [
        opt("入荊南佈局", {}, "c13_open", {
          afterLine: { who: "劉備", text: "地有了說法。下一程，理人。" }
        })
      ]
    }
  ]);
})();
