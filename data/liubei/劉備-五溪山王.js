/* 劉備線・C2 五溪山王結盟。敘事第 12–13 章。
   入口只加可選去向。只讀舊旗，唔寫 c13_wuxi 嗰批山界旗。
   走完返 c13_people，唔另開結局。不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  kit.registerEvents([
    {
      id: "c2_enter",
      stage: 18,
      year: 209,
      character: "劉備",
      title: "山裡還有人",
      hereIf: jingHere,
      setHere: "wuling",
      dialogue: "盟已經冷了。帳裡能點的兵，不夠再撐一場硬仗。有人提起五溪：沙摩柯的刀，向來走林，不走官道。",
      append: [
        { has: ["沙摩柯"], text: "沙摩柯還在列。山路佢熟，只係今日要佢做的，唔係再添一隊前鋒。" },
        { lacks: ["沙摩柯"], lacksFlags: ["robbed_tribe"], text: "其他人未必在帳。山寨的門，仲要自己去問。" },
        { hasFlags: ["robbed_tribe"], text: "倉曾經被搶過。今日再上山，唔係重寫舊結拜，是問還有冇人肯把林子借你走。" },
        { text: "\n劉備：「正面不夠。山裡若還肯認呢面旗，就讓佢哋做主力。」" }
      ],
      choices: [
        opt("入山，請沙摩柯以山王身份再結一次。", {}, "c2_meet", {
          afterLine: { who: "劉備", text: "城先交給留下的人。我上山問一句。" }
        }),
        opt("不上山。仲按原來的佈置走。", {}, "c13_people", {
          afterLine: { who: "劉備", text: "山事先放下。人同鄰，仲要先理。" }
        })
      ]
    },
    {
      id: "c2_meet",
      stage: 18,
      year: 209,
      character: "沙摩柯",
      title: "再問一次山王",
      setHere: "wuling",
      voice: [
        { has: ["沙摩柯"], character: "沙摩柯" },
        { character: "沙摩柯" }
      ],
      dialogue: "寨門仲高。沙摩柯按刀，先問你還有多少兵，再問東邊的盟還在不在。佢不聽空頭宗親。佢要的是：林子裡的仗，由佢排；你不要再拿漢兵去填正面。",
      append: [
        { hasFlags: ["oath_wuxi"], lacksFlags: ["robbed_tribe"], text: "舊結拜還在佢嘴裡。佢肯再談，是因為你今日兵少，唔係因為舊酒還熱。" },
        { hasFlags: ["robbed_tribe"], text: "佢記得倉。肯見你，已經是把刀按住了。" },
        { hasFlags: ["gift_wuxi"], text: "鹽鐵送過。佢冇謝，只把路讓出半步。" },
        { text: "\n沙摩柯：「要我做主力，就不要再叫我去填你們的城牆。」" }
      ],
      choices: [
        opt("允佢以山王為主力，漢兵只守要道。", {}, "c2_raid", {
          add: ["沙摩柯"],
          afterLine: { who: "劉備", text: "林子交給你。城，我留人守。" }
        }),
        opt("只求佢借路游擊，主力仲想留在漢兵。", {}, "c2_raid", {
          afterLine: { who: "沙摩柯", text: "路可以借。主力二字，你自己掂。" }
        })
      ]
    },
    {
      id: "c2_raid",
      stage: 18,
      year: 209,
      character: "沙摩柯",
      title: "林裡的仗",
      setHere: "wuling",
      dialogue: "佢哋不攻城。夜裡斷哨、截糧、把追兵引入冇路的谷。沙摩柯的人走在前面，漢兵只守住退路。呢一仗冇奪旗，但係讓對面不敢再把荊南當成一條直路。",
      append: [
        { text: "\n沙摩柯：「山裡冇陣。有的是路，和不肯把路讓出去的人。」" },
        { hasFlags: ["c12_from_broke"], text: "無盟。東邊若再來問城，先要穿過呢片林。" }
      ],
      choices: [
        opt("游擊收到呢度。兵仲少，路但係還在。", {}, "c2_return", {
          afterLine: { who: "劉備", text: "呢一場，唔係奪城。是讓人知道，山還有主。" }
        }),
        opt("撥一筆糧給沙摩柯的人，作夜裡斷哨的謝禮。", { food: -2, prestige: 1 }, "c2_return")
      ]
    },
    {
      id: "c2_return",
      stage: 18,
      year: 209,
      character: "劉備",
      title: "下山之後",
      hereIf: jingHere,
      dialogue: "人從山上下來。帳裡的兵仲不夠稱雄，五溪但係暫時肯把林子借你走。降將、舊吏、東鄰，仲在下一張桌上。入蜀的話，今日不提。",
      append: [
        { text: "\n劉備：「主力在山。城裡的事，仲要一件件理。」" }
      ],
      choices: [
        opt("回到荊南佈置。人同鄰，仲要先理。", {}, "c13_people"),
        opt("留沙摩柯守山口，自己先回城。", {}, "c13_people", {
          afterLines: [
            { who: "沙摩柯", text: "山口我守。你返城，理你嘅人。" },
            { who: "旁白", text: "劉備帶住身邊嘅人下山。林口仲有沙摩柯嘅旗，冇跟住入城。" }
          ]
        })
      ]
    }
  ]);
})();
