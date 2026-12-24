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
        { has: ["沙摩柯"], text: "沙摩柯還在列。山路他熟，只是今日要他做的，不是再添一隊前鋒。" },
        { lacks: ["沙摩柯"], lacksFlags: ["robbed_tribe"], text: "他人未必在帳。山寨的門，仍要自己去問。" },
        { hasFlags: ["robbed_tribe"], text: "倉曾經被搶過。今日再上山，不是重寫舊結拜，是問還有沒有人肯把林子借你走。" },
        { text: "\n劉備：「正面不夠。山裡若還肯認這面旗，就讓他們做主力。」" }
      ],
      choices: [
        opt("入山，請沙摩柯以山王身份再結一次。", {}, "c2_meet", {
          afterLine: { who: "劉備", text: "城先交給留下的人。我上山問一句。" }
        }),
        opt("不上山。仍按原來的佈置走。", {}, "c13_people", {
          afterLine: { who: "劉備", text: "山事先放下。人同鄰，仍要先理。" }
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
      dialogue: "寨門仍高。沙摩柯按刀，先問你還有多少兵，再問東邊的盟還在不在。他不聽空頭宗親。他要的是：林子裡的仗，由他排；你不要再拿漢兵去填正面。",
      append: [
        { hasFlags: ["oath_wuxi"], lacksFlags: ["robbed_tribe"], text: "舊結拜還在他嘴裡。他肯再談，是因為你今日兵少，不是因為舊酒還熱。" },
        { hasFlags: ["robbed_tribe"], text: "他記得倉。肯見你，已經是把刀按住了。" },
        { hasFlags: ["gift_wuxi"], text: "鹽鐵送過。他沒有謝，只把路讓出半步。" },
        { text: "\n沙摩柯：「要我做主力，就不要再叫我去填你們的城牆。」" }
      ],
      choices: [
        opt("允他以山王為主力，漢兵只守要道。", {}, "c2_raid", {
          add: ["沙摩柯"],
          afterLine: { who: "劉備", text: "林子交給你。城，我留人守。" }
        }),
        opt("只求他借路游擊，主力仍想留在漢兵。", {}, "c2_raid", {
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
      dialogue: "他們不攻城。夜裡斷哨、截糧、把追兵引入沒有路的谷。沙摩柯的人走在前面，漢兵只守住退路。這一仗沒有奪旗，卻讓對面不敢再把荊南當成一條直路。",
      append: [
        { text: "\n沙摩柯：「山裡沒有陣。有的是路，和不肯把路讓出去的人。」" },
        { hasFlags: ["c12_from_broke"], text: "無盟。東邊若再來問城，先要穿過這片林。" }
      ],
      choices: [
        opt("游擊收到這裡。兵仍少，路卻還在。", {}, "c2_return", {
          afterLine: { who: "劉備", text: "這一場，不是奪城。是讓人知道，山還有主。" }
        })
      ]
    },
    {
      id: "c2_return",
      stage: 18,
      year: 209,
      character: "劉備",
      title: "下山之後",
      hereIf: jingHere,
      dialogue: "人從山上下來。帳裡的兵仍不夠稱雄，五溪卻暫時肯把林子借你走。降將、舊吏、東鄰，仍在下一張桌上。入蜀的話，今日不提。",
      append: [
        { text: "\n劉備：「主力在山。城裡的事，仍要一件件理。」" }
      ],
      choices: [
        opt("回到荊南佈置。人同鄰，仍要先理。", {}, "c13_people")
      ]
    }
  ]);
})();
