/* 劉備線・盟約廢除。只在草船／籌箭失利之後開。硬跟只降級入連環。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "av_void",
      stage: 8.5,
      year: 208,
      character: "周瑜",
      title: "周瑜廢盟",
      dialogue: "周瑜拍案，聲唔大，字字清楚：「限期內箭未足數。聯軍名冊，而家劃走你。」帳外江風灌入。魯肅想開口，被佢一睨止住。你可以求情續盟、撤返江夏，或者話唔要盟、火船照跟——三條都係斷過之後嘅路，唔係未斷之前嘅商量。",
      append: [
        { hasFlags: ["no_zhuge_arrows"], text: "你催匠、求借，都湊唔齊。" }
      ],
      choices: [
        opt("求情，看仲續唔續得盟", {}, "av_beg", { flags: ["tried_beg_alliance"] }),
        opt("盟廢就廢，撤返江夏", {}, "av_retreat", { flags: ["retreated_jiangxia", "alliance_void"] }),
        opt("唔要盟名，火船我都跟", {}, "av_follow", { flags: ["followed_fireship", "alliance_void"] })
      ]
    },
    {
      id: "av_beg",
      stage: 8.5,
      year: 208,
      character: "魯肅",
      title: "堂上求情",
      dialogue: "魯肅把你扯到側帳：「公瑾怒嘅係矢，唔係一定要你死。若要續盟，條件會苛——粮、人前驅、帥令你再讓一截。你求，我可以傳；你硬，就番去聽廢盟那一句。」",
      choices: [
        opt("請魯肅傳話，願聽苛刻條件", { prestige: -1 }, "av_beg_terms", { flags: ["begged_alliance"] }),
        opt("求情唔叩頭，只請寬限", { prestige: -2 }, "av_beg_terms", { flags: ["begged_alliance", "begged_soft"] }),
        opt("算吧，唔求", {}, "av_solo_gate", { flags: ["alliance_void"] })
      ]
    },
    {
      id: "av_beg_terms",
      stage: 8.5,
      year: 208,
      character: "周瑜",
      title: "苛刻續盟",
      dialogue: "回話丟到你面前。周瑜唔見你，只派人讀：續盟可以——戰前再撥一倉米畀江東公用；前鋒死位你先頂；火攻令仍歸周瑜，你不得爭帥。讀完，使者等你畫押。",
      append: [
        { hasFlags: ["begged_soft"], text: "使者多加一句：寬限不批，米要即日點交。" },
        { lacks: ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"], text: "帳裡冇一個軍師。連環船嗰一程，要有人出計，令先傳得落去。你若畫押續盟，下一程就會喺連環船前斷——唔係路斷，係帳裡冇人獻策。若要避開，可以揀「不畫，寧願盟廢」。" }
      ],
      choices: [
        opt("畫押，按苛刻條件續盟", { food: -4, army: -200, prestige: -2, people: -1 }, "p9_chain", {
          flags: ["alliance_harsh", "begged_alliance"],
          afterLine: { who: "劉備", text: "盟續一條命。米同人前驅，我認。帥令，我唔爭。" }
        }),
        opt("不畫，寧願盟廢", {}, "av_solo_gate", {
          flags: ["alliance_void", "refused_harsh"],
          afterLine: { who: "劉備", text: "條件我聽完。畫押，唔畫。" }
        })
      ]
    },
    {
      id: "av_retreat",
      stage: 8.5,
      year: 208,
      character: "劉備",
      title: "撤返江夏",
      setHere: "jiangxia",
      dialogue: "你收旗下船，江風推你返江夏。城門還開，劉琦迎住，問聯軍仲有你份未。你搖頭。東吳自去打佢嘅赤壁；你守你嘅城。",
      choices: [
        opt("閉門清點，作自保", { people: 1, food: -1 }, "p15_ash", {
          flags: ["retreated_jiangxia", "alliance_void"],
          afterLine: { who: "劉備", text: "門關上。盟紙揭走，赤壁嗰一仗，我唔再上冊。" }
        }),
        opt("岸上仍派人探赤壁結果（純旁觀）", {}, "sw_watch1", { flags: ["retreated_jiangxia", "alliance_void", "solo_watch"] })
      ]
    },
    {
      id: "av_follow",
      stage: 8.5,
      year: 208,
      character: "諸葛亮",
      title: "硬跟火船",
      dialogue: "盟名劃走，火仍要放。孔明：「跟船可以——只係江東冊上你降一格，死位同粮耗會先搵你。勝利若有，功勞簿未必有你；失敗，罪就近。」",
      append: [
        { lacks: ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"], text: "帳裡冇一個軍師。你跟得上船，連環船嗰一程卻冇人出計。下一程會喺連環船前斷——唔係路斷，係帳裡冇人獻策。" }
      ],
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "盟名劃走，火仍要放。跟船可以——只係江東冊上你降一格，死位同粮耗會先搵你。勝利若有，功勞簿未必有你；失敗，罪就近。"
        }
      },
      choices: [
        opt("降級參戰，仍進連環計", { army: -200, prestige: -1 }, "p9_chain", {
          flags: ["followed_fireship", "alliance_void", "degraded_ally"],
          afterLine: { who: "劉備", text: "名可以無。船，我跟。" }
        })
      ]
    },
    {
      id: "av_solo_gate",
      stage: 8.5,
      year: 208,
      character: "劉備",
      title: "廢盟之後",
      dialogue: "盟紙揭走。堂下剩三條實路：返江夏；無盟名都擠去火船邊；或者當自己從未上過聯軍冊，岸上旁觀到天光。",
      append: [
        { lacks: ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"], text: "帳裡冇一個軍師。硬跟火船，下一程會喺連環船前斷——唔係路斷，係帳裡冇人獻策。撤返江夏，或者岸上旁觀，就唔使過連環船嗰一關。" }
      ],
      choices: [
        opt("撤返江夏", {}, "av_retreat", { flags: ["retreated_jiangxia"] }),
        opt("硬跟火船（降級）", {}, "p9_chain", { flags: ["followed_fireship", "degraded_ally"] }),
        opt("岸上旁觀赤壁", {}, "sw_watch1", { flags: ["solo_watch", "alliance_void"] })
      ]
    }
  ]);
})();
