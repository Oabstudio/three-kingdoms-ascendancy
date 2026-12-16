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
      dialogue: "周瑜拍一拍枱，把聲唔大但字字清楚：「限期前啲箭唔夠數，聯軍名冊依家劃走你。」營帳出面啲江風吹晒入嚟，魯肅想出聲，畀佢眼尾一掃就唔敢講。你可以求情續盟、撤退返江夏，或者話唔要聯盟、火船照樣跟住去——三條都係斷咗之後嘅路，唔係未斷之前嘅商量。",
      append: [
        { hasFlags: ["no_zhuge_arrows"], text: "你催過工匠、求過借箭，都係湊唔齊數。" }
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
      dialogue: "魯肅拉你去側邊個帳：「公瑾嬲嘅係啲箭，唔係一定要你死。如果想續盟，條件會好苛刻——糧草、派人做先鋒、軍令你要再讓多一截。你肯求，我可以幫你傳話；你想硬頸，就返去聽『廢盟』嗰句啦。」",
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
      dialogue: "回覆掟咗喺你面前，周瑜唔見你，淨係派人讀出嚟：續盟可以——開打前再撥一倉米畀江東一齊用；前鋒啲搏命位你頂先；火攻令依然歸周瑜，你唔准爭做主帥。讀完之後，使者等緊你簽名確認。",
      append: [
        { hasFlags: ["begged_soft"], text: "使者補多一句：唔會畀寬限，啲米要即日點交。" },
        { lacks: ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"], text: "營帳入面一個軍師都冇，連環船嗰一關要有人出計，軍令先傳得落去。如果你簽咗名續盟，下一關就會喺連環船之前斷咗——唔係條路斷，係營帳入面冇人出計。想避開呢個局，可以揀「唔簽，寧願廢盟」。" }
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
      dialogue: "你收埋支旗落船，江風推住你返江夏。城門仲開住，劉琦出嚟迎你，問聯軍仲有冇你份，你擰一擰頭。東吳自己去打佢哋場赤壁，你守返你自己座城。",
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
      pass: true,
      stage: 8.5,
      year: 208,
      character: "諸葛亮",
      title: "硬跟火船",
      dialogue: "名冊劃走咗個名，但火依然要放。孔明話：「跟住啲船去可以——只係江東嗰邊你會降一格，搏命位同消耗糧草會搵你先。就算贏咗，功勞簿都未必有你份；如果輸咗，上身嘅罪名就最快搵到你。」",
      append: [
        { lacks: ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"], text: "營帳入面一個軍師都冇，你跟得上船，但連環船嗰一關冇人出計，下一關會喺連環船之前斷咗——唔係條路斷，係營帳入面冇人出計。" }
      ],
      whenGone: {
        "諸葛亮": {
          character: "劉備",
          dialogue: "名冊劃走咗個名，但火依然要放。跟住啲船去可以——只係江東嗰邊你會降一格，搏命位同消耗糧草會搵你先。就算贏咗，功勞簿都未必有你份；如果輸咗，上身嘅罪名就最快搵到你。"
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
      dialogue: "盟約揭走咗，大廳下面得返三條實際嘅路：返江夏；冇聯軍名份都夾硬跟去火船嗰邊；或者當自己從未上過聯軍名冊，喺岸上面睇戲睇到天光。",
      append: [
        { lacks: ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"], text: "營帳入面一個軍師都冇，硬跟住火船去，下一關就會喺連環船之前斷咗——唔係條路斷，係營帳入面冇人出計。撤退返江夏，或者喺岸上面睇戲，就唔使過連環船嗰一關。" }
      ],
      choices: [
        opt("撤返江夏", {}, "av_retreat", { flags: ["retreated_jiangxia"] }),
        opt("硬跟火船（降級）", {}, "p9_chain", { flags: ["followed_fireship", "degraded_ally"] }),
        opt("岸上旁觀赤壁", {}, "sw_watch1", { flags: ["solo_watch", "alliance_void"] })
      ]
    }
  ]);
})();
