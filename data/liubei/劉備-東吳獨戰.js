/* 劉備線・東吳獨戰。談崩之後跳過聯軍 p8–p10。事件按 ID 登記。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "sw_open",
      stage: 7.5,
      year: 208,
      requireFlags: ["solo_war"],
      character: "諸葛亮",
      title: "談崩之後",
      setHere: "jiangxia",
      dialogue: "柴桑廳裡那一刀，案角斷咗，盟亦斷咗。孫權唔借兵，周瑜唔認你係聯軍。江上仍要開戰——只係開戰嘅人，變成江東自己。孔明低聲：「使君可以喺岸上望住佢哋打完呢一仗；亦可以偏師出手，燒糧、送情報、接應殘卒。旁觀唔動你自己嘅兵糧威望；出手就要先付代價，但勝線會闊一截。唔好再當自己仲企喺聯軍帳裡。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "柴桑廳裡那一刀，案角斷咗，盟亦斷咗。孫權唔借兵，周瑜唔認你係聯軍。帳裡冇軍師出聲。你可以喺岸上望住江東自己打；亦可以偏師出手——先付代價，勝線先闊啲。"
        }
      },
      choices: [
        opt("岸上旁觀，兵糧不動", {}, "sw_watch1", {
          flags: ["solo_watch"],
          afterLine: { who: "劉備", text: "盟已斷。江上係佢哋嘅仗。我喺岸上看清楚。" }
        }),
        opt("偏師出手，先付代價", { army: -200, food: -2, prestige: -1 }, "sw_aid1", {
          flags: ["solo_aid"],
          afterLine: { who: "劉備", text: "盟斷，唔等於我坐視北軍過江。偏師我出——帳先自己數清楚。" }
        }),
        opt("先問魯肅仲有冇轉圜", { prestige: -1 }, "sw_watch1", {
          flags: ["solo_asked_su"],
          afterLine: { who: "劉備", text: "我問過。魯肅搖頭。刀已落，轉圜唔喺今朝。" }
        })
      ]
    },
    {
      id: "sw_watch1",
      stage: 7.5,
      year: 208,
      character: "劉備",
      title: "隔岸燈火",
      setHere: "jiangxia",
      dialogue: "赤壁對岸燈火成排。江東船陣自己開出，周瑜旗號清楚，你嘅旗唔喺聯軍冊上。探子來回報風向同烏林動靜——只報畀你聽，唔代你出船。",
      append: [
        { hasFlags: ["solo_asked_su"], text: "魯肅先前只回一句：盟已無，勸你自保江夏，唔好再提聯名。" }
      ],
      choices: [
        opt("只記軍情，唔派人過江", {}, "sw_watch2", { flags: ["watched_only"] }),
        opt("派人送一句「江夏自守」畀周瑜", {}, "sw_watch2", {
          flags: ["sent_self_hold_note"],
          afterLine: { who: "劉備", text: "我話江夏自守。佢回唔回，唔再等。" }
        })
      ]
    },
    {
      id: "sw_watch2",
      stage: 7.5,
      year: 208,
      character: "劉備",
      title: "火起之夜",
      setHere: "jiangxia",
      dialogue: "夜裡東風起。對岸先有火光一截，再連成片。探子跪報：江東已放焰，曹營連環船著火。你無船喺陣上——贏定輸，都係隔岸嘅事。",
      choices: [
        opt("繼續旁觀至天光", {}, "sw_watch_fork", { flags: ["watched_till_dawn"] }),
        opt("收緊江夏城門，防敗兵來投或來搶", {}, "sw_watch_fork", { flags: ["jiangxia_batten"] })
      ]
    },
    {
      id: "sw_watch_fork",
      stage: 7.5,
      year: 208,
      special: "fork",
      character: "諸葛亮",
      title: "隔岸勝負",
      setHere: "jiangxia",
      dialogue: "天光時，探子分兩路回報。一路話江東火攻得手，北軍崩過一截；一路話曹軍頂住，江東船陣反亂。你無喺陣上，呢一刀由你揀邊份報當真。揀邊一份，江上就照邊一份寫定；勝負由你揀，唔會喺你睇唔到嘅地方替你定。",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "天光時，探子分兩路回報。一路話江東火攻得手，北軍崩過一截；一路話曹軍頂住，江東船陣反亂。你無喺陣上，呢一刀由你揀邊份報當真。揀邊一份，江上就照邊一份寫定；勝負由你揀，唔會喺你睇唔到嘅地方替你定。"
        }
      },
      choices: [
        opt("採信：東吳獨勝赤壁", {}, "sw_win_watch", { flags: ["wu_won_alone", "chibi_wu_won"] }),
        opt("採信：東吳先潰，北岸仍強", {}, "sw_lose_watch", { flags: ["wu_lost_chibi", "watched_wu_fall"] })
      ]
    },
    {
      id: "sw_aid1",
      stage: 7.5,
      year: 208,
      special: "attack",
      character: "劉備",
      title: "偏師第一拍",
      setHere: "jiangxia",
      dialogue: "你已點偏師。帳裡三條路：夜燒烏林側糧、送準確江潮同風向畀江東、或者沿岸接應東吳傷卒。每一條都要先動你自己嘅人同糧——周瑜未必認你係友軍，但火同情報唔認旗號。",
      choices: [
        opt("夜襲燒側糧", { army: -300, food: -1, prestige: 1 }, "sw_aid2", {
          flags: ["aid_burn_grain"],
          afterLine: { who: "劉備", text: "糧營火起，係我偏師點嘅。江東愛認唔認。" }
        }),
        opt("送風向同潮汐情報", { food: -1, prestige: 1 }, "sw_aid2", {
          flags: ["aid_intel"],
          afterLine: { who: "劉備", text: "情報送出。東風若起，唔係我借，係我先報。" }
        }),
        opt("沿岸接應傷卒", { army: -100, people: 1, food: -2 }, "sw_aid2", { flags: ["aid_rescue"] })
      ]
    },
    {
      id: "sw_aid2",
      stage: 7.5,
      year: 208,
      character: "諸葛亮",
      title: "偏師第二拍",
      setHere: "jiangxia",
      dialogue: "第一拍已出。江上火未定。你可以再壓一把——派人佯動牽北岸注意力，或者收手，把餘力留返江夏。再出手，東吳那邊嘅火就更穩；收手，勝敗又回到兩可。下一場仍由你自己揀，唔會喺你睇唔到嘅地方替你定。",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "第一拍已出。江上火未定。你可以再壓一把——派人佯動牽北岸注意力，或者收手，把餘力留返江夏。再出手，東吳那邊嘅火就更穩；收手，勝敗又回到兩可。下一場仍由你自己揀，唔會喺你睇唔到嘅地方替你定。"
        }
      },
      choices: [
        opt("再出佯動，牽住北岸一眼", { army: -200, food: -1, prestige: 1 }, "sw_aid_fork", { flags: ["aid_feint"] }),
        opt("收手，餘力守江夏", { people: 1 }, "sw_aid_fork", { flags: ["aid_held_back"] })
      ]
    },
    {
      id: "sw_aid_fork",
      stage: 7.5,
      year: 208,
      special: "fork",
      character: "劉備",
      title: "偏師定勝負",
      setHere: "jiangxia",
      dialogue: "江面響到天光。偏師回報同探子回報疊埋一齊。你可以認呢一仗東吳贏——你嘅出手寫入佢哋勝帳之外；亦可以認江東撐唔住，北岸仲強。你認邊一邊，呢一仗就照邊一邊落筆；勝負由你揀，唔會喺你睇唔到嘅地方替你定。",
      choices: [
        opt("認定東吳勝，偏師有功無盟", {}, "sw_win_aid", { flags: ["wu_won_alone", "chibi_wu_won", "aid_helped_wu"] }),
        opt("認定東吳敗，偏師挽唔住", {}, "sw_lose_aid", { flags: ["wu_lost_chibi", "aid_failed"] })
      ]
    },
    {
      id: "sw_win_watch",
      stage: 7.5,
      year: 208,
      character: "諸葛亮",
      title: "獨勝無功",
      setHere: "jiangxia",
      dialogue: "東吳獨力燒開赤壁。北軍崩過，江東旗滿江。你喺岸上無功可記——周瑜他日索城、論功，只會更硬：呢一仗唔使你聯名。孔明話：「勝喺江東帳上。使君保得江夏，已經唔係白忙；只係後段講地，對方會當你欠火。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "東吳獨力燒開赤壁。北軍崩過，江東旗滿江。你喺岸上無功可記——周瑜他日索城、論功，只會更硬：呢一仗唔使你聯名。勝喺江東帳上。使君保得江夏，已經唔係白忙；只係後段講地，對方會當你欠火。"
        }
      },
      choices: [
        opt("守江夏，靜觀後事", {}, "p15_ash", {
          flags: ["wu_won_alone"],
          afterLine: { who: "劉備", text: "火係佢哋放嘅。城，我自己守。" }
        }),
        opt("派人賀勝，仍不稱盟", { prestige: -1 }, "p15_ash", {
          flags: ["congratulated_wu"],
          afterLine: { who: "劉備", text: "賀書送出，唔寫盟。江面已定，江夏我自己守。" }
        })
      ]
    },
    {
      id: "sw_win_aid",
      stage: 7.5,
      year: 208,
      character: "諸葛亮",
      title: "有助無盟",
      setHere: "jiangxia",
      dialogue: "柴桑來書短而冷：火已起，北軍退過一截。偏師之勞，周瑜「知道」——唔寫謝，唔寫盟。孔明摺起信：「東吳獨勝，使君有助無盟。他日江陵若落到你手，索城嘅話會同斷盟一樣硬，甚至更硬——因為佢哋會話，贏本來唔使你。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "柴桑來書短而冷：火已起，北軍退過一截。偏師之勞，周瑜「知道」——唔寫謝，唔寫盟。東吳獨勝，使君有助無盟。他日江陵若落到你手，索城嘅話會同斷盟一樣硬，甚至更硬——因為佢哋會話，贏本來唔使你。"
        }
      },
      choices: [
        opt("收下冷書，自守江夏", {}, "p15_ash", {
          flags: ["wu_won_alone", "aid_helped_wu"],
          afterLine: { who: "劉備", text: "冷書收下。助過，冇盟。江夏，我自己守。" }
        }),
        opt("回書一句：助過，唔争功", { prestige: 1 }, "p15_ash", {
          flags: ["aid_helped_wu", "claimed_no_merit"],
          afterLine: { who: "劉備", text: "助過，唔争功。回書就呢一句。" }
        })
      ]
    },
    {
      id: "sw_lose_watch",
      stage: 7.5,
      year: 208,
      character: "劉備",
      title: "江東先折",
      setHere: "jiangxia",
      dialogue: "隔岸火滅得快。探子報：江東船陣亂過，北岸營燈反密。你無出偏師——贏唔到功，亦輸唔到人，只係世界忽然斜向曹操。",
      choices: [
        opt("先自保，清點江夏", {}, "sw_lose_after", { flags: ["prep_self_hold"] }),
        opt("打探北岸會唔會順流壓江夏", {}, "sw_lose_after", { flags: ["probed_after_wu_loss"] })
      ]
    },
    {
      id: "sw_lose_aid",
      stage: 7.5,
      year: 208,
      character: "劉備",
      title: "江東先折",
      setHere: "jiangxia",
      dialogue: "偏師回來得少。燒過嘅糧救唔住主陣。江東旗退，北岸仍強。你付過代價，江上仍然唔係你嘅勝仗。",
      choices: [
        opt("先自保，清點江夏", {}, "sw_lose_after", { flags: ["prep_self_hold"] }),
        opt("打探北岸會唔會順流壓江夏", { prestige: 1 }, "sw_lose_after", { flags: ["probed_after_wu_loss"] })
      ]
    },
    {
      id: "sw_lose_after",
      stage: 7.5,
      year: 208,
      character: "諸葛亮",
      title: "敗後路口",
      setHere: "jiangxia",
      dialogue: "東吳喺赤壁先折。曹操未潰，江東殘。孔明：「縮返江夏，沿江自保，把未完嘅仗當成別人嘅帳。口氣更冷，因為根本無過聯軍。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "東吳喺赤壁先折。曹操未潰，江東殘。縮返江夏，沿江自保，把未完嘅仗當成別人嘅帳。口氣更冷，因為根本無過聯軍。"
        }
      },
      choices: [
        opt("自保江夏／沿江收殘", {}, "p15_ash", {
          flags: ["wu_lost_chibi", "prep_self_hold"],
          afterLine: { who: "劉備", text: "江東先折。我守江夏。未完嘅仗，我唔當完場。" }
        })
      ]
    }
  ]);
})();
