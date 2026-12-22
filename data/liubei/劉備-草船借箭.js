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
      dialogue: "開打前一晚，周瑜忽然要箭，話火攻要用好多箭，營入面存貨唔夠，限期前要你個營交足數。魯肅變晒臉色，但仲係唔敢當面頂嘴。周瑜笑住望住你：「借得到，就係本事；借唔到，聯軍名冊我會自己改。」",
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
      dialogue: "孔明一啲都唔急：「江上面要起霧，用多啲草紮住喺船度，打鼓引佢哋射箭，啲箭插滿草就划返營。限期好趕，大霧係關鍵——唔係同公瑾鬥氣，係借北軍自己啲箭嚟用。」佢要你決定：自己去，定係派趙雲／關羽護船？",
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
      dialogue: "大霧封住成條江，草船挨近北寨，鼓聲一響，啲箭好似落雨咁射過嚟，草紮越嚟越重。孔明落令划返轉頭，兩岸鼓聲慢慢遠去。大霧未散晒，啲船已經轉返去南岸。",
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
      dialogue: "點算啲箭入冊，周瑜個樣窒一窒，跟住即刻笑返：「孔明真係神算。」魯肅唞返啖氣，營帳上面暫時唔提廢除聯盟。火攻前一晚，聯軍名冊上面，你仲有份。",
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
      dialogue: "北寨啲哨崗忽然加多咗，射火箭點著啲濕草。孔明急住落令划返轉頭，啲草紮未夠數，返到營點算，離限期都仲爭一截。",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "北寨啲哨崗忽然加多咗，射火箭點著啲濕草，啲草紮未夠數。返到營點算，離限期都仲爭一截。"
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
      dialogue: "限期就到，營帳入面冇孔明，草船借箭呢條路冇人敢立軍令。面前得返啲笨辦法：催工匠趕造箭、再向江東借箭，或者唔夠箭都照樣硬上火攻。",
      voice: [
        {
          has: ["龐統", "徐庶"],
          dialogue: "限期就到，營帳入面冇孔明，草船借箭呢條路冇人敢立軍令。面前得返啲笨辦法：催工匠趕造箭、再向江東借箭，或者唔夠箭都照樣硬上火攻。龐統擰一擰頭：「連環計我可以獻出嚟，但草船呢鋪我頂唔順，公瑾要嘅係實數，唔係得把口講醒目。」徐庶話：「造箭嘥時間，借箭嘥面子；硬上，就係拎人命去填限期。」"
        },
        {
          has: ["龐統"],
          lacks: ["徐庶"],
          dialogue: "限期就到，營帳入面冇孔明，草船借箭呢條路冇人敢立軍令。面前得返啲笨辦法：催工匠趕造箭、再向江東借箭，或者唔夠箭都照樣硬上火攻。龐統擰一擰頭：「連環計我可以獻出嚟，但草船呢鋪我頂唔順，公瑾要嘅係實數，唔係得把口講醒目。」"
        },
        {
          has: ["徐庶"],
          lacks: ["龐統"],
          dialogue: "限期就到，營帳入面冇孔明，草船借箭呢條路冇人敢立軍令。面前得返啲笨辦法：催工匠趕造箭、再向江東借箭，或者唔夠箭都照樣硬上火攻。徐庶話：「造箭嘥時間，借箭嘥面子；硬上，就係拎人命去填限期。」"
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
      pass: true,
      stage: 8.5,
      year: 208,
      character: "周瑜",
      title: "點箭之夜",
      dialogue: "點算入冊嗰陣，個數對唔上限期，周瑜睇完即刻收埋笑容。無論你催過工匠、求過借箭，定係報過數——營門出面，「廢盟」兩個字已經講到埋口。",
      append: [
        { hasFlags: ["forced_fletching"], text: "工匠交咗少少出嚟，但都仲唔夠。" },
        { hasFlags: ["begged_arrows"], text: "江東軍械庫覆話：冇多餘箭可以撥畀你。" },
        { hasFlags: ["lied_arrows"], text: "抽查到啲空箱，成個營帳即刻靜晒。" }
      ],
      choices: [
        opt("無話可辯，等周瑜發落", {}, "av_void", { flags: ["arrow_fail", "arrows_short"] })
      ]
    }
  ]);
})();
