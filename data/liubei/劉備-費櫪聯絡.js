/* 劉備線・費櫪聯絡建檔。東鄰收科後、分叉前。
   只記低聯絡，唔奪城、唔改宛城地圖。條件由引擎判斷。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  kit.registerEvents([
    {
      id: "pb_fei_contact",
      stage: 22,
      year: 209,
      character: "費櫪",
      title: "碼頭舊人",
      hereIf: jingHere,
      dialogue: "東邊呢一季收過之後，有人從北邊捎來一句口信。來人是費櫪。佢當年在江陵碼頭搬貨，後來北上。",
      append: [
        { text: "\n費櫪：「你救過我。人在北邊，路我認得。」" },
        { text: "\n劉備：「記下。城，今日不取。」" }
      ],
      choices: [
        opt("記下呢次聯絡。城，今日不取。", {}, "c17_fork", {
          flags: ["pb_tan_filed"],
          afterLine: { who: "劉備", text: "人我記下。宛城的事，留待北邊那一程。" }
        })
      ]
    }
  ]);
})();
