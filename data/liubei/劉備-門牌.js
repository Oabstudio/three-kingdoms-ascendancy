/* 劉備線・前路分途。門牌儀式已刪，只留分叉。
   C5「印綬放下，歸田。」放喺呢度。C4 仍喺入蜀前奏。
   入川相關 c17_door_west 刪儀式前要保留：取益州仍讀舊旗，呢度唔再寫入。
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
      id: "c17_fork",
      stage: 22,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "下一程分開",
      hereIf: jingHere,
      dialogue: "下一程怎樣走，要在呢度分開。可以照舊往益州，可以離開正史，也可以把印綬放下。",
      append: [
        { hasFlags: ["pb_tan_filed"], text: "\n北邊那次聯絡，已經記下。城，先前沒有取。" },
        { hasFlags: ["zhuge_to_wu"], text: "\n帳前冇孔明。江東那位軍師，不在呢一帳。" },
        { text: "\n劉備：「路在呢度分開。今日要定。」" }
      ],
      choices: [
        opt("照舊走正史。往益州，再收三分。", {}, "c18_canon_open", { flags: ["c17_canon"] }),
        opt("不把三分當終局。離開正史。", {}, "jia_north_muster", { flags: ["c17_change"] }),
        opt("印綬放下，歸田。", {}, "c5_stir")
      ]
    }
  ]);
})();
