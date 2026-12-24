/* 劉備線・C3 臥龍隔江對弈。敘事第 16–19 章。
   只讀已有 zhuge_to_wu。不設請歸，不改轉投條件。
   入口在 c16_counter。對弈之後返 c16_settle，再走原本門牌。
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
      dialogue: "東邊的書沒有再催城。紙上只問你下一步會走哪一格。寫書的人，從前也這樣問過你。",
      append: [
        { hasFlags: ["zhuge_refused"], text: "他從未入過這帳。字卻熟，像把你的舊路又讀了一遍。" },
        { hasFlags: ["zhuge_left_liu"], text: "他離了這帳，去了江東。今日隔江，不再用舊稱呼。" },
        { text: "\n劉備：「不請他回來。這一局，隔江下。」" }
      ],
      choices: [
        opt("回書。今日只對這一局，不談歸不歸。", {}, "c3_board", {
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
      dialogue: "江面沒有開戰。兩邊只把近日的半步寫成問答：你若再望北，他便收緊西岸的說法；你若再認峽口，他便把還期寫得更近。這不是請歸，是看誰先把對方逼回舊路。",
      append: [
        { text: "\n對岸沒有人過江。只有回書，一封比一封短。" }
      ],
      choices: [
        opt("不追他的舊路。先把這半步停住，看他逼的是哪一頭。", {}, "c3_close", {
          afterLine: { who: "劉備", text: "他要我走熟路。我偏停一停。" }
        }),
        opt("仍走自己剛定的半步。讓他知道，舊路不是唯一的路。", {}, "c3_close", {
          afterLine: { who: "劉備", text: "半步已定。他看得到，我也不改口。" }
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
      dialogue: "這一局沒有勝負可宣。城池沒有易手。他仍是吳方的人。你仍在荊上。下一程，仍是半步走完之後的門牌。",
      append: [
        { text: "\n劉備：「請歸的話，今日不說。棋，先收到這裡。」" }
      ],
      choices: [
        opt("對弈收到這裡。半步仍要走完。", {}, "c16_settle")
      ]
    }
  ]);
})();
