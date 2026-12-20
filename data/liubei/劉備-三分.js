/* 劉備線・敘事第 19 章正史。前段三分天下，後段失荊州只作過渡。
   不開南郡正文。不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift", "took_yizhou"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  kit.registerEvents([
    {
      id: "c19_canon_open",
      pass: true,
      stage: 25,
      year: 209,
      character: "劉備",
      title: "三方並立",
      hereIf: jingHere,
      dialogue: "益州已在帳下。荊州仍在另一頭。天下，要收成三方並立。",
      append: [
        { text: "\n劉備：「西邊到手了。天下這一局，還未收完。」" }
      ],
      choices: [
        opt("天下要收成三方並立。", {}, "c19_three")
      ]
    },
    {
      id: "c19_three",
      pass: true,
      stage: 25,
      year: 209,
      character: "劉備",
      title: "三分已成",
      hereIf: jingHere,
      dialogue: "天下收成三方。曹操、孫權、劉備，各守一頭。一統，沒有成。",
      voice: [
        { hasFlags: ["cao_slain"], character: "劉備", dialogue: "天下收成三方。魏、孫權、劉備，各守一頭。一統，沒有成。" },
        { hasFlags: ["cao_caught"], character: "劉備", dialogue: "天下收成三方。魏、孫權、劉備，各守一頭。一統，沒有成。" }
      ],
      append: [
        { text: "\n劉備：「三分已成。天下，不是我一個人的。」" }
      ],
      choices: [
        opt("三分已成。一統沒有成。", {}, "c19_lose_jing")
      ]
    },
    {
      id: "c19_lose_jing",
      pass: true,
      stage: 25,
      year: 209,
      character: "劉備",
      title: "荊州這一頭",
      hereIf: jingHere,
      dialogue: "荊州這一頭，失去了。東邊拿了那一頭。宿命，往下收。",
      append: [
        { text: "\n劉備：「荊州沒了。益州還在。這一頭，回不來。」" }
      ],
      choices: [
        opt("荊州這一頭失去了。", {}, "c19_canon_settle", {
          flags: ["lost_jingzhou"],
          map: { jiangling: "sun" }
        })
      ]
    },
    {
      id: "c19_canon_settle",
      pass: true,
      stage: 25,
      year: 209,
      character: "劉備",
      title: "宿命未收",
      hereIf: jingHere,
      dialogue: "荊州已失。下一程還在前頭，宿命未收。",
      choices: [
        opt("下一程還在前頭。", {}, "c20_canon_open")
      ]
    }
  ]);
})();
