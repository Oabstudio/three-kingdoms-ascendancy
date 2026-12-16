/* 劉備線・聲東擊西過渡。江陵斷盟之後、借荊立基之前。事件按 ID 登記。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var fanKept = "你冇入內城。樊城城頭仍然係曹軍支旗。";
  var marketLeft = "你收兵返江陵。兩個怪人留喺軍市，冇跟嚟。";
  var sailNext = [
    { any: ["c12_via_stand", "c12_via_truce"], next: "c12_open_broke" },
    { next: "c12_open_rift" }
  ];
  var sailUntil = { while: ["pb_tan_saved"], until: ["pb_tan_north", "pb_tan_stayed"] };
  kit.registerEvents([
    {
      id: "pb_downriver",
      stage: 16,
      year: 208,
      character: "",
      title: "下游收兵",
      dialogue: "東吳喺江陵城下討城唔成，退返下游赤壁。呢一退，先真正收兵。傷兵一個個抬上岸，燒穿嘅戰船拖返船塢。周瑜：「船未補好，唔好再上溯。」魯肅：「江陵嗰邊，先用書信問住。」嗰晚天未光趕到江陵城門、同你翻臉嘅，只係一個快馬使者。後來上溯討城嗰隊人，亦都係趕住嚟，未真正歇過。",
      choices: [
        opt("望一眼傷兵營，先記住傷勢，再入冬。", {}, "pb_winter", {
          afterLine: { who: "旁白", text: "一排排竹床，有人拆繃帶，有人寫家書。" }
        }),
        opt("望一眼船塢，先記住船傷，再入冬。", {}, "pb_winter", {
          afterLine: { who: "旁白", text: "斧聲不斷，燒焦嘅船身一塊塊換過新板。" }
        })
      ]
    },
    {
      id: "pb_winter",
      pass: true,
      stage: 16,
      year: 208,
      character: "劉備",
      title: "城裡過冬",
      dialogue: "江陵城下嘅東吳營帳，一座座拆走。蘆花白咗，又落咗一場霜。傷兵拆咗繃帶，市集慢慢有人擺檔。一個冬天，就咁過去。",
      append: [
        { hasFlags: ["c12_via_fei"], text: "南門換咗人守。張飛走嗰日，冇人送。" },
        { hasFlags: ["c12_via_truce"], lacksFlags: ["c12_via_fei"], text: "城下冇再響箭，街坊出城打柴，膽大咗少少。" },
        { hasFlags: ["c12_via_stand"], lacksFlags: ["c12_via_fei", "c12_via_truce"], text: "城頭你支旗，一日都冇落過。" },
        { hasFlags: ["gift_wuxi"], lacksFlags: ["c12_via_fei", "c12_via_truce", "c12_via_stand"], text: "送上山嘅鹽鐵冇退返嚟，山上亦冇人落嚟。" },
        { hasFlags: ["robbed_tribe"], lacksFlags: ["gift_wuxi", "c12_via_fei", "c12_via_truce", "c12_via_stand"], text: "武陵山界嗰邊，夜夜有火光，冇人落嚟。" }
      ],
      choices: [
        opt("上城樓望下游。船未返，這座城先記住。", {}, "pb_reed", {
          afterLine: { who: "劉備", text: "下游冇船。冇船，唔等於冇人記得呢座城。" }
        })
      ]
    },
    {
      id: "pb_reed",
      stage: 16,
      year: 208,
      character: "",
      title: "蘆葦蕩",
      dialogue: "開春前，江邊蘆葦蕩有人嗌救命。一隻細船翻咗，一個男人攬住船板，半身浸喺凍水入面。岸邊兩個散兵企喺度，冇人郁。散兵甲：「邊個知佢係邊個。救返嚟，多張口食米。」水入面嘅人：「……救我。」",
      choices: [
        opt("自己落水拉佢上來。人可活，眾人亦見到你做咗。", { prestige: 1 }, "pb_reed_saved", { flags: ["pb_tan_saved"] }),
        opt("叫人掟條繩救佢。人可活，你自己唔落水。", {}, "pb_reed_saved", { flags: ["pb_tan_saved"] }),
        opt("由得佢喺江上浮沉。人會漂走，你個名會損。", { prestige: -2 }, "pb_choice", {
          afterLine: { who: "旁白", text: "船板慢慢漂遠，冇再聽到聲。" }
        })
      ]
    },
    {
      id: "pb_reed_saved",
      pass: true,
      stage: 16,
      year: 208,
      character: "劉備",
      title: "費櫪",
      dialogue: "個人拉咗上岸，咳出幾啖水。佢話自己姓費名櫪，係撐船嘅，翻咗船跌落水，暫時喺碼頭幫工糊口。費櫪：「多謝。」劉備：「你想去邊？」費櫪：「未諗。身上一個錢都冇。」佢跟住入城，喺碼頭幫人搬貨，話要湊夠船錢先走。之後幾日，冇人再留意佢。",
      choices: [
        opt("由得佢留喺碼頭賺船錢，不留不趕。", {}, "pb_choice")
      ]
    },
    {
      id: "pb_choice",
      stage: 16,
      year: 208,
      character: "諸葛亮",
      title: "過咗冬，點算",
      dialogue: "東吳仲喺下游補船。呢段日子，江陵靜。「趁佢哋未返嚟，可以做啲嘢。」",
      voice: [
        {
          has: ["諸葛亮"],
          character: "諸葛亮",
          dialogue: "東吳仲喺下游補船。呢段日子，江陵靜。「趁佢哋未返嚟，可以做啲嘢。」"
        },
        {
          character: "劉備",
          dialogue: "東吳仲喺下游補船。呢段日子，江陵靜。「趁佢哋未返嚟，可以做啲嘢。」"
        }
      ],
      whenGone: { "諸葛亮": { keepVoice: true, character: "劉備" } },
      append: [
        { hasFlags: ["held_xinye"], text: "北面新野仲在，舊路行得。" }
      ],
      choices: [
        opt("北上打樊城外郭，搶糧，不入內城。", {}, "pb_fan_road"),
        opt("落城外碼頭，睇有冇奇人可招。成敗未定，先去問。", {}, "pb_quay"),
        opt("邊度都唔去，守住江陵", {}, "pb_stay")
      ]
    },
    {
      id: "pb_fan_road",
      pass: true,
      stage: 16,
      year: 208,
      character: "劉備",
      title: "新野舊路",
      dialogue: "兵馬沿住舊路北上。路過新野，舊城牆燒黑咗一截，路邊有人認得你支旗。",
      append: [
        { hasFlags: ["held_xinye"], text: "新野城頭仲掛住你支旗，守城嘅人開城迎你。" },
        { lacksFlags: ["held_xinye"], text: "新野城頭換咗旗，你繞過城外行。" },
        { has: ["趙雲"], text: "趙雲：「前面就係樊城。外郭有糧。」" }
      ],
      choices: [
        opt("繼續北上，直指樊城外郭，不入城。", {}, "pb_fan_wall")
      ]
    },
    {
      id: "pb_fan_wall",
      stage: 16,
      year: 208,
      character: "",
      title: "樊城外郭",
      dialogue: "樊城外郭守兵唔多，見到你支旗，先亂咗一陣。內城不入，城頭仍係曹軍支旗。",
      choices: [
        opt("正面攻外郭，搶糧即走，不佔樊城。", { food: 3 }, "pb_fan_market", {
          flags: ["pb_fan_raid"],
          afterLine: { who: "旁白", text: "喊殺聲響咗半日，外郭門畀人撞開。搶得急，糧一把把扛走，有幾個兵帶住傷，但打得痛快。搶糧成功，糧草 +3，未佔樊城。" + fanKept }
        }),
        opt("夜裡摸入外郭搶糧，不硬碰，不佔樊城。", { food: 3 }, "pb_fan_market", {
          flags: ["pb_fan_raid"],
          afterLine: { who: "旁白", text: "三更，摸入外郭糧營，一把火燒起，守兵喺黑地裡自己亂咗陣腳。你哋趁亂搶走一批糧，冇硬碰。搶糧成功，糧草 +3，未佔樊城。" + fanKept }
        }),
        opt("圍住外郭，迫佢哋開倉交糧，不佔樊城。", { food: 3 }, "pb_fan_market", {
          flags: ["pb_fan_raid"],
          hideUnlessLiving: "諸葛亮",
          afterLine: { who: "旁白", text: "諸葛亮：「唔使攻城。圍三日，佢哋自己會開倉。」圍到第三日，外郭自己開咗倉門。冇損一兵，倉裡糧草一袋袋點齊，搬得整整齊齊。搶糧成功，糧草 +3，未佔樊城。" + fanKept }
        })
      ]
    },
    {
      id: "pb_fan_market",
      stage: 16,
      year: 208,
      character: "",
      title: "城外軍市",
      dialogue: "收兵之前，城外軍市仲有人擺檔。一個撐細艇嘅郎中喺度賣藥，隔籬一個女人推住鹽車。尹岐：「打完仗梗有人傷。買包藥傍身啦，平過請大夫。」鮑娘：「鹽都貴過藥。北邊封咗鹽路，你哋打你哋，我哋照賣。」",
      choices: [
        opt("買一包藥傍身，然後收兵返江陵。兩人唔會跟來。", {}, "pb_sail", {
          afterLine: { who: "旁白", text: "尹岐：「識貨。」" + marketLeft }
        }),
        opt("只問一句鹽價，不買，然後收兵。兩人留喺軍市。", {}, "pb_sail", {
          afterLine: { who: "旁白", text: "鮑娘：「問價就買，唔買就行開。」" + marketLeft }
        }),
        opt("不理軍市，收兵返江陵。兩人留喺原處。", {}, "pb_sail", {
          afterLine: { who: "旁白", text: marketLeft }
        })
      ]
    },
    {
      id: "pb_quay",
      stage: 16,
      year: 208,
      character: "",
      title: "城外碼頭市集",
      dialogue: "江陵城外碼頭，戰後慢慢有船靠岸。市集入面，一個撐細艇嘅郎中喺度叫賣，艇頭掛住一紮紮乾蘆根。尹岐：「尹岐，識醫人，識醫船，仲識醫你個荷包——保證醫到佢瘦。」隔籬有人笑。一個女人推住鹽車行過，白咗佢一眼。鮑娘：「你把口先要醫。」",
      choices: [
        opt("行過去，問佢識醫啲咩。先聽，未決定收唔收。", {}, "pb_salt"),
        opt("轉去問隔籬賣鹽嘅女人。她話自己只賣鹽。", {}, "pb_salt", {
          afterLine: { who: "鮑娘", text: "我？我賣鹽啫，唔醫人。" }
        })
      ]
    },
    {
      id: "pb_salt",
      stage: 16,
      year: 208,
      character: "",
      title: "私鹽",
      dialogue: "鮑娘話，北邊封咗鹽路，佢啲鹽係由樊城外偷偷運落嚟。官兵喺碼頭查鹽，佢推住車就走。鮑娘：「我賣私鹽，唔賣命。你係官兵，就行開。」尹岐：「佢唔係官兵。佢係……唉，我都唔知佢係邊個。」",
      choices: [
        opt("不查她的鹽，只問北邊的路。她要你先幫她推車。", {}, "pb_cure", {
          afterLine: { who: "鮑娘", text: "北邊條路？我行得多。你想知，就幫我推架車先。" }
        }),
        opt("幫她推車避開官兵。鹽過得了，她會記你這手。", {}, "pb_cure", {
          afterLine: { who: "旁白", text: "鹽車轉入後巷，官兵行過，冇見到。鮑娘：「手腳幾快。」" }
        }),
        opt("由得兩人走。你不查，亦不留。", {}, "pb_sail", {
          afterLine: { who: "旁白", text: "兩個人一個推車，一個撐艇，轉個頭就唔見咗。" }
        })
      ]
    },
    {
      id: "pb_cure",
      stage: 16,
      year: 208,
      character: "",
      title: "艇上病人",
      dialogue: "尹岐隻細艇入面，瞓住一個發燒嘅後生，係佢徒弟。佢想要一味藥，但藥鋪唔肯賒。尹岐：「徒弟病咗三日。藥鋪話冇錢冇藥。我醫得人，醫唔到自己。」鮑娘：「我啲鹽換得米，換唔到藥。」",
      choices: [
        opt("叫人去藥鋪取藥。燒可退，你先未說留不留人。", {}, "pb_recruit", {
          afterLine: { who: "旁白", text: "藥拎返嚟，尹岐即刻煎。" }
        }),
        opt("叫軍中大夫去睇。藥方會有，兩人仍未入你帳。", {}, "pb_recruit", {
          afterLine: { who: "旁白", text: "大夫睇完，開咗張方。尹岐睇咗一眼，改咗兩味。尹岐：「你哋大夫識醫兵，我識醫平民。」" }
        }),
        opt("我們還有事，先行。艇上得不到藥，名會損一截。", { prestige: -1 }, "pb_sail", {
          afterLine: { who: "旁白", text: "你哋行開。艇上咳聲冇停。" }
        })
      ]
    },
    {
      id: "pb_recruit",
      stage: 16,
      year: 208,
      character: "劉備",
      title: "收唔收",
      dialogue: "後生退咗燒，瞓得著。尹岐抹一抹手，望住你。尹岐：「你幫過我。我冇錢還，得一身手藝。」鮑娘：「我都係。你要鹽，我有鹽。」",
      choices: [
        opt("請兩位留喺江陵。藥同鹽都留，人不住軍營。", {}, "pb_sail", {
          flags: ["pb_pu_stays", "pb_ling_stays"],
          afterLine: { who: "旁白", text: "尹岐：「留就留。不過我隻艇要泊碼頭，唔泊軍營。」鮑娘：「我照賣我啲鹽。」" }
        }),
        opt("只請尹岐留下行醫。鮑娘仍賣她的鹽，不入帳。", {}, "pb_sail", {
          flags: ["pb_pu_stays"],
          afterLine: { who: "旁白", text: "尹岐：「得，我留。」鮑娘：「留唔留都一樣，我啲鹽照賣。碼頭見，唔使送。」" }
        }),
        opt("只請鮑娘留下理鹽。尹岐不入帳，碼頭有病可再叫他。", {}, "pb_sail", {
          flags: ["pb_ling_stays"],
          afterLine: { who: "旁白", text: "鮑娘：「得，爽快。不過我唔入軍營，鹽車停邊度我自己話事。」尹岐：「唔使請我，我陪徒弟。佢燒先退，行唔開。你哋碼頭有人病，叫我一聲就得。」" }
        }),
        opt("不必還，兩位自便。人情到此，人不留。", {}, "pb_sail", {
          afterLine: { who: "尹岐", text: "咁都得。" }
        })
      ]
    },
    {
      id: "pb_stay",
      stage: 16,
      year: 208,
      character: "劉備",
      title: "守住江陵",
      dialogue: "你冇北上，亦冇落碼頭。城門加木，糧按冊發。日子一日一日過。",
      choices: [
        opt("等東吳再嚟", {}, "pb_sail")
      ]
    },
    {
      id: "pb_sail",
      stage: 16,
      year: 208,
      character: "",
      title: "薄冰上溯",
      dialogue: "開春，江邊仲有一層薄冰。東吳船隊終於上溯，船頭慢慢推開冰面。船停喺江陵對開江心，冇攻城，只係一排排望住城頭。劉備：「佢哋養好咗，就嚟睇吓呢座城。」",
      append: [
        { has: ["諸葛亮"], text: "諸葛亮：「睇，唔等於攞得到。」" },
        { hasFlags: ["pb_pu_stays"], text: "尹岐喺碼頭替守軍同船工煎藥，藥煲冒住煙，佢抬頭望咗一眼江心：「啲船幾靚。燒咗就可惜。」" },
        { hasFlags: ["pb_ling_stays"], text: "鮑娘喺市集壓住碼頭鹽價，街坊買鹽唔使再搶，佢推住鹽車經過：「江東啲船嚟，鹽價又要升。」" },
        {
          hasFlags: ["pb_tan_saved"],
          lacksFlags: ["pb_tan_north", "pb_tan_stayed"],
          text: "費櫪喺碼頭執好包袱，行過嚟。費櫪：「船錢湊夠喇。北邊屋企仲有老母，開春有貨船，我想順道北上。」"
        },
        { hasFlags: ["pb_tan_north"], text: "費櫪上咗一隻北上嘅貨船，同碼頭幾個船工揮手講聲再見。" },
        { hasFlags: ["pb_tan_stayed"], text: "費櫪：「好，咁我再留幾日。」佢放低包袱，返去搬貨。" }
      ],
      choices: [
        opt("由得費櫪北上。碼頭少一個人手，他返屋企。", {}, "pb_sail", {
          flags: ["pb_tan_north"],
          needFlags: ["pb_tan_saved"],
          hideFlags: ["pb_tan_north", "pb_tan_stayed"]
        }),
        opt("留費櫪再搬幾日貨。人暫不走，船錢的事押後。", {}, "pb_sail", {
          flags: ["pb_tan_stayed"],
          needFlags: ["pb_tan_saved"],
          hideFlags: ["pb_tan_north", "pb_tan_stayed"]
        }),
        opt("上城樓，望住江心", {}, null, {
          untilFlags: sailUntil,
          nextIf: sailNext
        })
      ]
    }
  ]);
})();
