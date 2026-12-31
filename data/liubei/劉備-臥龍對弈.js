/* 劉備線・C3 臥龍隔江對弈。敘事第 16–19 章。
   只讀已有 zhuge_to_wu。不設請歸，不改轉投條件。
   入口原在已刪的 c16_counter。C3 留檔，唔入主線。對弈之後若舊存檔行完，轉去分叉前的聯絡點。
   不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  kit.registerEvents([
    {
      id: "c3_open",
      stage: 21,
      year: 209,
      character: "劉備",
      title: "隔江有人落子",
      hereIf: jingHere,
      dialogue: "東邊的書冇再催城。紙上只問你下一步會走哪一格。寫書的人，從前也咁樣問過你。",
      append: [
        { hasFlags: ["zhuge_refused"], text: "佢從未入過呢帳。字但係熟，像把你的舊路又讀了一遍。" },
        { hasFlags: ["zhuge_left_liu"], text: "佢離了呢帳，去了江東。今日隔江，不再用舊稱呼。" },
        { text: "\n劉備：「唔叫佢返嚟。呢一局，隔江下。」" }
      ],
      choices: [
        opt("回書。今日只對呢一局，不談歸不歸。", {}, "c3_board", {
          afterLine: { who: "劉備", text: "人在對岸。棋，可以隔江下。" }
        })
      ]
    },
    {
      id: "c3_board",
      stage: 21,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "一局未完",
      hereIf: jingHere,
      dialogue: "江面冇開戰。兩邊只把近日的半步寫成問答：你若再望北，佢便收緊西岸的說法；你若再認峽口，佢便把還期寫得更近。呢唔係請歸，是看誰先把對方逼回舊路。",
      append: [
        { text: "\n對岸冇人過江。只有回書，一封比一封短。" }
      ],
      choices: [
        opt("不追佢的舊路。先把呢半步停住，看佢逼的是哪一頭。", {}, "c3_close", {
          afterLine: { who: "劉備", text: "佢要我走熟路。我偏停一停。" }
        }),
        opt("仲走自己剛定的半步。讓佢知道，舊路唔係唯一的路。", {}, "c3_close", {
          afterLine: { who: "劉備", text: "半步已定。佢看得到，我也不改口。" }
        })
      ]
    },
    {
      id: "c3_close",
      stage: 21,
      year: 209,
      character: "劉備",
      title: "棋停，江未渡",
      hereIf: jingHere,
      dialogue: "呢一局冇勝負可宣。城池冇易手。佢仲係吳方的人。你仲在荊上。下一程，仲係半步走完之後的門牌。",
      append: [
        { text: "\n劉備：「請歸的話，今日不說。棋，先收到呢度。」" }
      ],
      choices: [
        opt("對弈收到呢度。下一程再走。", {}, "c17_fork", { feiGate: true })
      ]
    }
  ]);
})();
