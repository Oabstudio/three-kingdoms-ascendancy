/* 劉備線・草船借箭。只在未談崩時，由戰前夜接入。成功入連環，失利入廢盟。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "p8b_order",
      stage: 8.5,
      year: 208,
      character: "周瑜",
      title: "限期交箭",
      dialogue: "戰前夜，周瑜忽然要箭。佢話火攻需桿，營中存矢不足，限期內要你營交足數。魯肅色變，仍唔敢當面駁。周瑜笑住睇你：「借得到，係本事；借唔到，聯軍名冊我會自己改。」",
      choices: [
        opt("應承限期，回營再議", {}, null, {
          flags: ["arrow_deadline"],
          routeLiving: { name: "諸葛亮", yes: "p8b_plan", no: "p8b_no_zhuge" }
        }),
        opt("當面爭：點解先至開船先加碼", { prestige: -1 }, null, {
          flags: ["arrow_deadline", "argued_arrow"],
          routeLiving: { name: "諸葛亮", yes: "p8b_plan", no: "p8b_no_zhuge" },
          afterLine: { who: "劉備", text: "期限我應。加碼呢句，我唔當冇聽過。" }
        })
      ]
    },
    {
      id: "p8b_plan",
      stage: 8.5,
      year: 208,
      character: "諸葛亮",
      title: "草船之計",
      dialogue: "孔明唔急。「江上要起霧。多用草束縛船，擂鼓誘射，箭盡入草，然後回營。限期緊，霧係關鍵——唔係同公瑾賭氣，係借北軍自己嘅箭。」佢要你定：親往、定委趙雲／關羽護船。",
      choices: [
        opt("依計，準備草船", { food: -2, army: -100 }, "p8b_fog", { flags: ["straw_boat_ready"] }),
        opt("加派護船，寧穩勿躁", { army: -200, food: -2 }, "p8b_fog", { flags: ["straw_boat_ready", "boat_escort"] })
      ]
    },
    {
      id: "p8b_fog",
      stage: 8.5,
      year: 208,
      special: "attack",
      character: "諸葛亮",
      title: "大霧草船",
      dialogue: "大霧鎖江。草船靠近北寨，鼓響，箭如雨。草束漸漸沉重。孔明令回棹，兩岸鼓聲漸漸遠。霧未散盡，船已轉向南岸。",
      choices: [
        opt("收箭回營，如期點交", { prestige: 2 }, "p8b_return", {
          flags: ["borrowed_arrows"],
          afterLine: { who: "諸葛亮", text: "箭在草裡。公瑾要嘅數，夠。" }
        }),
        opt("貪多再靠前一鼓", { prestige: 1, army: -150 }, "p8b_return", {
          flags: ["borrowed_arrows", "boat_greedy"],
          fork: {
            chance: 0.2,
            failNext: "p8b_fail_fog",
            failFlags: ["arrow_fail", "boat_driven_off"]
          }
        })
      ]
    },
    {
      id: "p8b_return",
      stage: 8.5,
      year: 208,
      character: "周瑜",
      title: "得箭回營",
      dialogue: "點箭過冊。周瑜臉上一滯，隨即復笑：「孔明神算。」魯肅鬆一口氣。帳上暫不提廢盟。火攻前夜，聯軍名冊上，你仲在。",
      choices: [
        opt("不争功，請示連環下一步", { prestige: 1 }, "p9_chain", {
          flags: ["borrowed_arrows"],
          afterLine: { who: "劉備", text: "箭已交。下一計，聽營中令。" }
        }),
        opt("淡淡一句：霧亦係天助", {}, "p9_chain", { flags: ["borrowed_arrows", "modest_fog"] })
      ]
    },
    {
      id: "p8b_fail_fog",
      stage: 8.5,
      year: 208,
      character: "諸葛亮",
      title: "霧中被逐",
      dialogue: "北寨瞭望忽然加密，火箭點濕草。孔明急令回棹，草束未滿數。回營點來，距限期仍差一截。",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "北寨瞭望忽然加密，火箭點濕草。草束未滿數。回營點來，距限期仍差一截。"
        }
      },
      choices: [
        opt("承認不足，見周瑜", {}, "av_void", { flags: ["arrow_fail", "arrows_short"] }),
        opt("再湊一夜（多半仍不足）", { food: -2, army: -100 }, "av_void", { flags: ["arrow_fail", "arrows_short"] })
      ]
    },
    {
      id: "p8b_no_zhuge",
      stage: 8.5,
      year: 208,
      character: "劉備",
      title: "冇軍師嘅箭",
      dialogue: "限期在即，帳裡冇孔明。草船誘射呢條路，冇人敢立軍令。面前只剩笨法：催匠造箭、向江東再借矢、或者缺箭都話硬上火攻。",
      voice: [
        {
          has: ["龐統", "徐庶"],
          dialogue: "限期在即，帳裡冇孔明。草船誘射呢條路，冇人敢立軍令。面前只剩笨法：催匠造箭、向江東再借矢、或者缺箭都話硬上火攻。龐統搖頭：「連環可獻，草船呢局我頂唔順。公瑾要嘅係數，唔係一句巧。」徐庶：「造箭耗日，借箭耗顏面。硬上，就係把人命填限期。」"
        },
        {
          has: ["龐統"],
          lacks: ["徐庶"],
          dialogue: "限期在即，帳裡冇孔明。草船誘射呢條路，冇人敢立軍令。面前只剩笨法：催匠造箭、向江東再借矢、或者缺箭都話硬上火攻。龐統搖頭：「連環可獻，草船呢局我頂唔順。公瑾要嘅係數，唔係一句巧。」"
        },
        {
          has: ["徐庶"],
          lacks: ["龐統"],
          dialogue: "限期在即，帳裡冇孔明。草船誘射呢條路，冇人敢立軍令。面前只剩笨法：催匠造箭、向江東再借矢、或者缺箭都話硬上火攻。徐庶：「造箭耗日，借箭耗顏面。硬上，就係把人命填限期。」"
        }
      ],
      choices: [
        opt("催匠晝夜造箭", { food: -3, army: -200, prestige: -1 }, "p8b_no_zhuge_result", { flags: ["no_zhuge_arrows", "forced_fletching"] }),
        opt("向江東再借箭", { prestige: -2, people: -1 }, "p8b_no_zhuge_result", { flags: ["no_zhuge_arrows", "begged_arrows"] }),
        opt("缺箭硬上，照報夠數", { prestige: -3 }, "p8b_no_zhuge_result", { flags: ["no_zhuge_arrows", "lied_arrows"] })
      ]
    },
    {
      id: "p8b_no_zhuge_result",
      stage: 8.5,
      year: 208,
      character: "周瑜",
      title: "點箭之夜",
      dialogue: "點冊時，數對唔上限期。周瑜睇完，笑意收乾。無論你催過匠、求過借、定報過數——營門之外，廢盟兩個字已經到咗喉頭。",
      append: [
        { hasFlags: ["forced_fletching"], text: "匠人交出一截，仍不足。" },
        { hasFlags: ["begged_arrows"], text: "江東庫房回：無餘矢可撥。" },
        { hasFlags: ["lied_arrows"], text: "抽驗空匣，帳上一靜。" }
      ],
      choices: [
        opt("無話可辯，等周瑜發落", {}, "av_void", { flags: ["arrow_fail", "arrows_short"] })
      ]
    }
  ]);
})();
