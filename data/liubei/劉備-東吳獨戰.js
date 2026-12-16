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
      dialogue: "柴桑大廳嗰一刀，張枱角斷咗，聯盟亦斷埋。孫權唔借兵，周瑜唔認你係聯軍。江上面依然要開打，只係打仗嗰班變成江東自己。孔明細細聲講：「使君可以喺岸上面望住佢哋打完呢場仗；亦可以派偏師出手，燒糧、送情報、接應敗兵。旁觀唔使動用到自己嘅兵糧威望；出手就要先畀代價，但贏面會闊一截。唔好再當自己仲企喺聯軍營帳入面。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "柴桑大廳嗰一刀，張枱角斷咗，聯盟亦斷埋。孫權唔借兵，周瑜唔認你係聯軍。營帳入面冇軍師出聲，你可以喺岸上面望住江東自己打；亦可以派偏師出手——先畀代價，贏面先會闊啲。"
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
      dialogue: "赤壁對面岸燈火排成行。江東船陣自己開出嚟，周瑜支旗好清楚，但你支旗唔喺聯軍名冊上面。探子走嚟走去報風向同烏林動靜——淨係報畀你知，唔會幫你出船。",
      append: [
        { hasFlags: ["solo_asked_su"], text: "魯肅之前淨係覆一句：聯盟已經冇喇，勸你自保江夏，唔好再提聯名。" }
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
      dialogue: "夜晚東風起，對面岸先有一截火光，跟住連成一片。探子跪低稟報：江東已經放火，曹營啲連環船著晒火。你冇船喺陣上面——贏定輸，都係隔住條河嘅事。",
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
      dialogue: "天光嗰陣，探子分兩路返嚟報信：一路話江東火攻得手，北軍散咗一截；另一路話曹軍頂得住，江東船陣反而亂晒。你冇喺陣上面，呢一鋪由你揀邊份情報當真。揀邊一份，江上面就照邊一份寫實；勝負由你揀，唔會喺你睇唔到嘅地方幫你決定。",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "天光嗰陣，探子分兩路返嚟報信：一路話江東火攻得手，北軍散咗一截；另一路話曹軍頂得住，江東船陣反而亂晒。你冇喺陣上面，呢一鋪由你揀邊份情報當真。揀邊一份，江上面就照邊一份寫實；勝負由你揀，唔會喺你睇唔到嘅地方幫你決定。"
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
      dialogue: "你已經點咗偏師，營帳入面有三條路：夜晚去燒烏林側邊啲糧、送準確江潮同風向畀江東，或者沿住江邊接應東吳傷兵。每一條都要先動用你自己嘅人同糧——周瑜未必認你係自己人，但火同情報唔會認旗號。",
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
      dialogue: "第一吓已經出咗手，江上面啲火未定。你可以再加碼——派人扮進攻吸引北岸注意力，或者收手，留返啖氣畀江夏。再出手，東吳嗰邊啲火就會穩陣啲；收手，贏定輸又變返未知之數。下一場依然由你自己揀，唔會喺你睇唔到嘅地方幫你決定。",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "第一吓已經出咗手，江上面啲火未定。你可以再加碼——派人扮進攻吸引北岸注意力，或者收手，留返啖氣畀江夏。再出手，東吳嗰邊啲火就會穩陣啲；收手，贏定輸又變返未知之數。下一場依然由你自己揀，唔會喺你睇唔到嘅地方幫你決定。"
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
      dialogue: "江面嘈到天光，偏師回報同探子回報疊埋一齊。你可以認呢場仗東吳贏——當係你出手幫佢哋贏之外；亦可以認江東頂唔順，北岸仲好勁。你認邊一邊，呢場仗就照邊一邊寫定；勝負由你揀，唔會喺你睇唔到嘅地方幫你決定。",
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
      dialogue: "東吳自己一個燒開赤壁，北軍散咗，江東旗插滿成條江。你喺岸上面冇功勞可記——周瑜第時追討城池、計功勞嗰陣只會更硬淨，因為呢場仗唔使你聯名。孔明話：「勝仗喺江東帳上面，使君保得住江夏已經唔算白忙；只係之後講地盤嗰陣，對方會當你欠咗佢哋一份火。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "東吳自己一個燒開赤壁，北軍散咗，江東旗插滿成條江。你喺岸上面冇功勞可記——周瑜第時追討城池、計功勞嗰陣只會更硬淨，因為呢場仗唔使你聯名。勝仗喺江東帳上面，使君保得住江夏已經唔算白忙；只係之後講地盤嗰陣，對方會當你欠咗佢哋一份火。"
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
      dialogue: "柴桑寄過嚟嘅信又短又凍：火已經著咗，北軍退咗一截。偏師嘅功勞，周瑜「知道」——唔寫多謝，唔寫結盟。孔明摺埋封信：「東吳自己贏晒，使君算係幫過手但冇結盟。第時江陵如果落入你手，佢哋追討座城嗰陣會同斷盟一樣硬，甚至更硬——因為佢哋會話，贏呢場仗根本唔使靠你。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "柴桑寄過嚟嘅信又短又凍：火已經著咗，北軍退咗一截。偏師嘅功勞，周瑜「知道」——唔寫多謝，唔寫結盟。東吳自己贏晒，使君算係幫過手但冇結盟。第時江陵如果落入你手，佢哋追討座城嗰陣會同斷盟一樣硬，甚至更硬——因為佢哋會話，贏呢場仗根本唔使靠你。"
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
      dialogue: "對面岸啲火好快熄晒，探子報話江東船陣亂過，北岸啲營燈反而密晒。你冇派偏師——贏唔到功勞，亦輸唔到人，只係局勢忽然一面倒向曹操。",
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
      dialogue: "偏師返嚟得返少少人，燒過嗰啲糧救唔返主力大陣，江東支旗退咗，北岸依然好勁。你畀咗代價，江上面依然唔係你贏。",
      choices: [
        opt("先自保，清點江夏", {}, "sw_lose_after", { flags: ["prep_self_hold"] }),
        opt("打探北岸會唔會順流壓江夏", { prestige: 1 }, "sw_lose_after", { flags: ["probed_after_wu_loss"] })
      ]
    },
    {
      id: "sw_lose_after",
      pass: true,
      stage: 7.5,
      year: 208,
      character: "諸葛亮",
      title: "敗後路口",
      setHere: "jiangxia",
      dialogue: "東吳喺赤壁打輸先，曹操未散，江東殘晒。孔明話：「縮返入江夏，沿住條江自己保住自己，當呢場未完嘅仗係人哋嘅事。語氣仲要凍啲，因為根本冇結過盟。」",
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "東吳喺赤壁打輸先，曹操未散，江東殘晒。縮返入江夏，沿住條江自己保住自己，當呢場未完嘅仗係人哋嘅事。語氣仲要凍啲，因為根本冇結過盟。"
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
