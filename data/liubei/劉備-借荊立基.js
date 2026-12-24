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
      pass: true,
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "勝後立基",
      hereIf: [
        { any: ["held_jiangling"], here: "jiangling" },
        { here: "jiangxia" }
      ],
      dialogue: "華容嗰一截泥路已經過。曹操還在北地——放走也好，亂中走脫也好，北方壓力未消。江上勝過一仗，唔等於你有地可立。荊南三郡仍散；眼前城要人守。落腳係借、係取，定只守——要而家定。",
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
        { hasFlags: ["borrowed_arrows"], text: "草船嗰一夜借來嘅箭，帳裡人仲記得——談判桌上，可以當一句硬氣，唔好當已有南郡。" },
        { hasFlags: ["cao_released"], lacksFlags: ["cao_slain", "cao_caught"], text: "華容泥路上，你曾經放佢走。呢筆，帳裡人都記得。" }
      ],
      choices: [
        opt("先看清帳裡局面，再決定腳踏邊處。人未出城。", {}, null, {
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
      dialogue: "北方派使到營門。名帖寫得恭敬，語氣卻硬：曹操一日在南，許昌一日不安。使節開出三條。一，出高價換人，順便換糧，並約北線暫時停手。二，你繼續扣住他，當人質牽制魏軍。三，你在營裡處決，南北再無轉圜。帳外刀出一半。使節等你一句。",
      choices: [
        opt("高價放人，換糧草，並約北線暫緩。人走，糧來，名損，唔係結盟。", { food: 3, prestige: -1 }, "c12_wei_ash", {
          flags: ["ransomed_cao", "north_truce_short"],
          clear: ["cao_caught"],
          afterLine: { who: "劉備", text: "人換糧。北線暫緩——我換嚟的是時間，唔係盟。" }
        }),
        opt("繼續扣住曹操，當人質牽制北邊。人在營，對方每步都要先看這條繩。", { prestige: 1 }, "c12_wei_ash", {
          flags: ["held_cao_hostage"],
          afterLine: { who: "劉備", text: "人留營中。北邊每進一步，都要先望住呢條繩。" }
        }),
        opt("在營中處決曹操。活口冇晒，南北再無轉圜，民心會損。", { people: -1, prestige: 1 }, "c12_wei_ash", {
          flags: ["cao_slain", "executed_hostage"],
          clear: ["cao_caught"],
          afterLine: { who: "劉備", text: "繩斷。北方再無活口可贖。" }
        })
      ]
    },
    {
      id: "c12_wei_ash",
      pass: true,
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "北邊未定",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "探子回報：曹仁用監國嘅名義收攏殘部；曹彰在外帶兵，曹植門下舊人未散。爭位還沒完，但坐上魏王席嘅會是曹丕。曹彰、曹植嘅舊部仍有餘波，北方短期先顧內部。你因此有一個窗口，可以北窺宛城、樊城，只是試探，城未到你手。許昌只遠望，唔好當成已經到手。",
      append: [
        { hasFlags: ["held_cao_hostage"], text: "人質仲喺營中。北邊整頓之外，仲要分神望南。" },
        { hasFlags: ["ransomed_cao"], text: "人已換走。暫緩係紙上約，紙會黃。" },
        { hasFlags: ["held_xinye"], text: "新野在，北進損耗會細一截——前哨唔係裝飾。" }
      ],
      choices: [
        opt("記下呢個窗口，回頭先定腳踏邊處。城仍未佔。", {}, "c12_footing", {
          flags: ["wei_pi_rise", "north_window"],
          afterLine: { who: "劉備", text: "魏王席誰坐，北邊自己爭。我要先問：腳踏邊處。" }
        })
      ]
    },
    {
      id: "c12_open_hold",
      pass: true,
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "江上未完",
      setHere: "jiangxia",
      voice: zhugeOrLiu,
      dialogue: "江面未分勝負。或者你收過兵守城，或者盟心先涼了，或者再出江仲係未打穿。北岸營火未熄，東吳未必再同一條心。實力吃緊。仍要問一句：向東吳借地養兵、守住眼前呢座城，還是冒險南取？曹軍再向南壓嘅可能未除。腳踏邊度，唔可以再拖。",
      append: [
        { hasAny: ["c12_via_rift", "self_first"], text: "盟旗未撕，帳裡已各坐各。向東吳開口，要比別人更小心措辭。" },
        { hasFlags: ["c12_via_press"], text: "再迫過一程，對岸知你未收工——可係兵糧亦薄咗。" },
        { hasFlags: ["held_xinye"], text: "兩城都在，人卻更散。" },
        { hasFlags: ["borrowed_arrows"], text: "箭曾借滿艙。今日若再向東吳借地，對方會記得你唔係空手來過。" }
      ],
      choices: [
        opt("先定腳踏邊處，再談下一仗。人未出城。", {}, "c12_footing", { flags: ["c12_from_stalemate"] })
      ]
    },
    {
      id: "c12_open_broke",
      pass: true,
      stage: 17,
      year: 208,
      character: "劉備",
      title: "城在無盟",
      setHere: "jiangling",
      dialogue: "江陵還在你手上。東吳來要城，你拒絕過。城頭冇盟，或者城下暫時停戰，紙上嘅盟都已經冷了。腹背受敵：北面餘波未淨，東面來要城嘅人未走遠。入蜀嘅話開始在帳角出現，今朝卻要先立足。借、取、守，冇盟嘅人，每一步都更貴。",
      append: [
        { hasFlags: ["c12_via_truce"], text: "城下那份安靜只係暫時。倉若分開過一截米，對方會當你欠。" },
        { hasFlags: ["c12_via_stand"], text: "城門當面回過一句唔。周瑜不認呢座城——你要自己認。" },
        { hasFlags: ["borrowed_arrows"], text: "昔日草船嘅交情，破盟之後未必再換得到一寸地。" }
      ],
      choices: [
        opt("冇盟，亦要先有腳下的地。再決定借、取還是守。", {}, "c12_footing", {
          flags: ["c12_from_broke"],
          afterLine: { who: "劉備", text: "盟可以無。腳下不能空。" }
        })
      ]
    },
    {
      id: "c12_open_rift",
      pass: true,
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "帳裡有缺口",
      setHere: "jiangling",
      voice: zhugeOrLiu,
      dialogue: "江陵外表仲喺。帳裡卻有缺口：或者張飛離了隊，或者五溪隔了一座山，記仇未消。東吳嘅壓力未除，內部未穩，就更要先問腳踏邊度。地可以取。人能唔可以喚回來，是下一章嘅事。今朝先將借、取、守定死，免得缺口連城一齊裂。",
      append: [
        { hasAny: ["c12_via_fei", "fei_estranged", "ignored_fei"], hasFlags: ["robbed_tribe"], text: "細佬唔喺，山亦不歸。你左右都空一截。" },
        { hasAny: ["c12_via_fei", "fei_estranged", "ignored_fei"], text: "張飛唔喺帳裡。城守住，人不回頭——舊帳未勾。" },
        { hasFlags: ["robbed_tribe"], lacksFlags: ["gift_wuxi"], text: "沙摩柯冇回來。武陵一山之隔，夜路唔平。" },
        { hasFlags: ["gift_wuxi"], text: "鹽鐵送過上山。刀暫時未出——記仇卻未銷。反吳或反劉，山裡人各自有算。" }
      ],
      choices: [
        opt("帳裡有缺口，亦要先定腳踏邊處。人的事下一章再理。", {}, "c12_footing", { flags: ["c12_from_rift"] })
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
      dialogue: "地圖攤開。南面長沙、桂陽、零陵，可以打下來做基業。眼前江夏或江陵，可以只守，先喘一口氣。東面仍可以向東吳借地，借了就要還。如果華容已經令曹操死咗或被擒，北面宛城、樊城有一個窗口，可以去試探，不必兩頭都打，亦唔會因此佔城。許昌只遠望。南郡這次不打，免得先同周瑜翻臉。選一條主路。",
      append: [
        { hasAny: ["north_window", "cao_slain", "cao_caught", "held_cao_hostage"], text: "北邊整頓未完，宛、樊有空檔。" },
        { lacksFlags: ["north_window", "cao_slain", "cao_caught", "held_cao_hostage"], text: "北方壓力仲喺。南取或守，先顧自己能踩實嘅地。" },
        { hasFlags: ["c12_from_broke"], text: "無盟之人開口借地，對方會開更高價。" },
        { hasFlags: ["c12_from_stalemate"], text: "兵糧緊。取三郡要付代價；只守則慢，卻穩一陣。" },
        { hasFlags: ["held_xinye"], text: "新野可作北窺籌碼，亦可作南取時嘅後背。" },
        { hasFlags: ["borrowed_arrows"], text: "你可提草船舊事，換一句軟中帶硬嘅借辭。" }
      ],
      choices: [
        opt("南取長沙、桂陽、零陵，自己立基。要付兵糧，地先踩實。", {}, "c12_south", {
          flags: ["chose_jingnan"],
          afterLine: { who: "劉備", text: "地要自己踩實。三郡，我取。" }
        }),
        opt("守住眼前這座城，先喘定。不南取、不北窺，名會薄一截。", { people: 1, food: 1, prestige: -1 }, "c12_hold_city", {
          flags: ["chose_hold_only"],
          afterLine: { who: "劉備", text: "先守住腳下。未立穩，唔伸太遠。" }
        }),
        opt("向東吳開口借地養兵。借得到就要欠，價由對方開。", {}, "c12_borrow_wu", {
          flags: ["chose_borrow_wu"],
          afterLine: { who: "劉備", text: "開口借。欠，他日再還。" }
        }),
        opt("北窺宛城或樊城，只試探，不佔城，亦不入許昌。", {}, "c12_north", {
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
      dialogue: "軍鋒向南。長沙、桂陽、零陵嘅郡兵尚未齊心，城門有嘅聽劉表舊令，有嘅自己守著觀望。你要嘅是基業，唔係屠城。肯降嘅可以收，抗拒嘅可以圍。南郡這次不打。周瑜嘅眼線在東，犯不著為一座城先同他把刀橫過來。",
      append: [
        { hasFlags: ["c12_from_broke"], text: "東吳在側後。南取要快，亦要留人望江陵。" },
        { hasAny: ["fei_estranged", "ignored_fei", "c12_via_fei"], text: "少一員猛將。南城仍可下，帳裡卻更靜。" },
        { hasFlags: ["held_xinye"], text: "新野仍要人——南線唔可以抽空北城。" }
      ],
      choices: [
        opt("先下長沙，再取桂陽、零陵。三郡都會到手，兵糧先損。", { army: -300, food: -2, prestige: 1 }, "c12_south_camp", {
          flags: ["took_changsha", "jingnan_push"],
          map: { changsha: "liubei", guiyang: "liubei", lingling: "liubei" },
          afterLine: { who: "劉備", text: "先入長沙，桂陽、零陵隨後亦到手。三郡都在帳上，未再佔別城。" }
        }),
        opt("分兵同時壓長沙、桂陽、零陵。三郡到手快，兵散得更多。", { army: -500, food: -3, prestige: 2 }, "c12_south_camp", {
          flags: ["jingnan_tri", "jingnan_push"],
          map: { changsha: "liubei", guiyang: "liubei", lingling: "liubei" },
          afterLine: { who: "劉備", text: "三路齊壓。長沙、桂陽、零陵都到手，兵散得較多，未再佔別城。" }
        }),
        opt("圍而不攻，先下書招降。三郡仍要到手，少流血，糧會耗。", { food: -2, people: 1, prestige: 1 }, "c12_south_camp", {
          flags: ["jingnan_letter", "jingnan_push"],
          map: { changsha: "liubei", guiyang: "liubei", lingling: "liubei" },
          afterLine: { who: "劉備", text: "書先到，刀未屠城。長沙、桂陽、零陵都到手，未再佔別城。" }
        })
      ]
    },
    {
      id: "c12_south_camp",
      pass: true,
      stage: 17,
      year: 208,
      character: "劉備",
      title: "郡城初定",
      setHere: "jiangling",
      dialogue: "長沙、桂陽、零陵都到手。城樓換了旗，糧倉要清點，舊吏要問去留。有人來降，有人連夜走了。基業立住一截，人同鄰尚未穩，是下一章嘅事。東吳聽到你取了這三郡，戒心會升；如果你本來就沒有盟，升得更快。人馬未再往別城伸。",
      append: [
        { hasFlags: ["jingnan_letter"], text: "招降書先到嘅城，門開得齊整些。" },
        { hasFlags: ["jingnan_tri"], text: "三路並進，地到手快，兵亦散。" },
        { hasAny: ["cao_slain", "cao_caught", "north_defectors"], text: "北軍舊部與荊州舊吏有人來投——收則兵力威望增，孫劉都更忌你。" },
        { hasFlags: ["took_changsha"], text: "先入長沙，再逐郡推進，兵糧損得少啲，腳步亦穩。" }
      ],
      choices: [
        opt("收起地圖回帳。長沙、桂陽、零陵已到手，下一程再理人。", {}, "c12_settle", {
          flags: ["jingnan_base"],
          afterLine: { who: "劉備", text: "長沙、桂陽、零陵到手。人同鄰未穩，下一章再理。" }
        })
      ]
    },
    {
      id: "c12_hold_city",
      pass: true,
      stage: 17,
      year: 208,
      character: "劉備",
      title: "只守眼前",
      hereIf: jingHere,
      dialogue: "你冇南取，亦冇北窺。城門加了木，糧按冊發。四周仍亂，你腳下呢座城先不被抽空。有人會說你慢。慢，有時是為了還有明日。長沙、桂陽、零陵未入囊，欠東吳嘅債亦未簽。只守，是一種立足，亦是將機會留到下一章。",
      append: [
        { hasFlags: ["held_xinye"], text: "新野與眼前城兩頭點燈。人薄，卻未斷線。" },
        { hasFlags: ["c12_from_broke"], text: "無盟而只守，東吳會當你軟——亦可能暫時不逼。" }
      ],
      choices: [
        opt("守住再看風色。荊南未入囊，欠債亦未簽。", {}, "c12_settle", { flags: ["only_hold"] })
      ]
    },
    {
      id: "c12_borrow_wu",
      stage: 17,
      year: 208,
      character: "魯肅",
      title: "開口借地",
      hereIf: jingHere,
      dialogue: "書信向東送出。你開口借嘅唔係南郡，是借荊南一塊地方立足，或沿江一角用來養兵。回書來得慢。東吳肯借，一定附條件：他日歸還、一齊拒北軍，或要你認佢哋主盟。已經破盟嘅人開口，價更高。草船有舊交嘅，話可以軟中帶硬。債從落筆那天算起。",
      append: [
        { hasFlags: ["borrowed_arrows"], text: "回書提了一句舊事：箭曾過船。借地，便當新帳。" },
        { hasAny: ["c12_from_broke", "broke_sun_liu", "broke_alliance"], text: "對方不認舊盟。借，只作權宜，字字是債。" },
        { hasFlags: ["c12_from_stalemate"], hasAny: ["self_first", "c12_via_rift"], text: "盟未撕，心已凉。借地像在薄冰上走路。" }
      ],
      choices: [
        opt("接受借地，先落地再算債。腳下有地，名損一截，紙上有還期。", { prestige: -1 }, "c12_settle", {
          flags: ["borrowed_jing", "debt_to_wu"],
          afterLine: { who: "劉備", text: "地先踩住。債，我記。" }
        }),
        opt("嫌條件太苛，收回開口，改守現城。借不成，名損，門仍是自己的。", { prestige: -1 }, "c12_settle", {
          flags: ["borrow_refused", "only_hold"],
          afterLine: { who: "劉備", text: "借無可借。守自己的門。" }
        }),
        opt("嫌條件太苛，不借，改自己去取長沙、桂陽、零陵。", {}, "c12_south", {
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
      dialogue: "曹魏中樞未穩。宛城、樊城是南陽要衝同襄樊門戶，守軍有嘅觀望，有嘅死守舊令。你這次只是北窺，試探，不佔城，亦唔係攻許昌。許昌遠在望中，今夜不入。有新野在手，路近一截，損耗小一截。北軍舊部同荊州舊吏，已有人觀望來投。",
      append: [
        { hasFlags: ["held_xinye"], text: "新野燈火在後。前哨還在，北進唔係空拳。" },
        { hasFlags: ["held_cao_hostage"], text: "營中人質仲喺。對面出兵，先要掂量那條繩。" },
        { hasFlags: ["cao_slain"], text: "主帥已死嘅消息沿路傳。城頭有人夜裡商量投降，城仲係未交到你手。" },
        { lacksFlags: ["held_xinye"], armyAtMost: 300, text: "帳下兵力不夠這一探。若轉向宛城，兵會扣盡，全軍覆沒。" },
        { hasFlags: ["held_xinye"], armyAtMost: 200, text: "帳下兵力不夠這一探。若轉向宛城，兵會扣盡，全軍覆沒。" }
      ],
      choices: [
        opt("逼近樊城，收降或小戰。只試探，不佔樊城，不入許昌。", { army: -400 }, "c12_north_camp", {
          flags: ["peeked_fancheng", "north_pressure"],
          effectIf: { flags: ["held_xinye"], effect: { army: -200 } },
          afterLine: { who: "劉備", text: "小戰或收降都只在城外。樊城未佔，許昌未入。" }
        }),
        opt("轉向宛城，試南陽虛實。只試探，不佔宛城，不入許昌。", { army: -300 }, "c12_north_camp", {
          flags: ["peeked_wancheng", "north_pressure"],
          effectIf: { flags: ["held_xinye"], effect: { army: -200 } },
          afterLine: { who: "劉備", text: "試過南陽虛實。宛城未佔，人撤回。" }
        }),
        opt("只示威，不攻城，收編來投的人。樊城、宛城都不佔。", { army: 300, prestige: 1 }, "c12_north_camp", {
          flags: ["north_defectors", "north_pressure"],
          afterLine: { who: "劉備", text: "來投的收了。樊城、宛城都未佔。" }
        })
      ]
    },
    {
      id: "c12_north_camp",
      pass: true,
      stage: 17,
      year: 208,
      character: "劉備",
      title: "窗口一瞥",
      hereIf: [
        { all: ["peeked_wancheng"], here: "wancheng" },
        { here: "fancheng" }
      ],
      dialogue: "呢一程只是北窺，試探而已。樊城、宛城都未佔領，許昌嘅城磚更未碰到。或者收了降卒入冊，或者只讓對岸知道你未退。北方內部仲係未停：曹丕逐步壓過曹植、曹彰，魏王嘅位子漸漸坐實，舊部還有餘波。你得到一截窗口，亦換來東吳更深嘅戒心。南面三郡若未取，根基仍偏北；若已取，兩頭都要人。下一章才理得清。",
      append: [
        { hasFlags: ["peeked_fancheng"], text: "樊城外郭試過一輪，守軍換防，城門冇開。" },
        { hasFlags: ["north_defectors"], text: "來投嘅人編入冊尾，名字未齊，心亦未定。" }
      ],
      choices: [
        opt("收兵回帳。城未佔，先定南面同內部。", {}, "c12_settle", {
          flags: ["north_peek_done"],
          afterLine: { who: "劉備", text: "只是試探。樊城、宛城都未佔領，人撤回帳裡。" }
        })
      ]
    },
    {
      id: "c12_settle",
      pass: true,
      stage: 17,
      year: 208,
      character: "諸葛亮",
      title: "立基收束",
      hereIf: jingHere,
      voice: zhugeOrLiu,
      dialogue: "呢一程嘅帳，收到呢度。地，或者長沙、桂陽、零陵已在帳上，或者只有眼前呢座城，或者欠東吳一筆，或者北面只留下試探，城未佔。人同鄰未穩：降將收不收、張飛回不回、五溪出不出刀、同東吳熱到幾度，都堆在下一章。入蜀嘅話，有人已在帳角提起，只是提起，人未上路。",
      append: [
        { hasFlags: ["jingnan_base"], text: "長沙、桂陽、零陵在帳上。城要人填，吏要人管。" },
        { hasFlags: ["only_hold"], text: "只守得眼前。慢，卻未斷。" },
        { hasFlags: ["debt_to_wu"], text: "借來嘅地，紙上有還期。" },
        { hasFlags: ["north_peek_done"], text: "北邊知道你敢伸手試探。樊城、宛城都未佔。窗口唔會永遠開。" },
        { hasFlags: ["c12_from_rift"], text: "帳裡缺口未補。地再多，也要防內裂。" }
      ],
      choices: [
        opt("入下一章，理降將、舊吏同東鄰。人未出發入蜀。", {}, "c13_open", {
          afterLine: { who: "劉備", text: "地有了說法。下一程，理人。" }
        })
      ]
    }
  ]);
})();
