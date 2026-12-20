/* 劉備線・敘事第 18 章正史。走到取益州這個骨架位置。
   不寫入川／成都正文。不寫掛起的非西牌過渡句。不加取與不急取。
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
      id: "c18_canon_open",
      pass: true,
      stage: 23,
      year: 209,
      character: "劉備",
      title: "往益州",
      setHere: "linjiang",
      dialogue: "今日過峽，往益州。不在門口停。",
      voice: [
        { hasFlags: ["c17_door_west"], character: "劉備", dialogue: "來日問峽的說法，今日往前走。兵過峽口，往益州收。\n劉備：「今日過峽，往益州。不在門口停。」" }
      ],
      choices: [
        opt("過峽，往益州。", {}, "c18_shu")
      ]
    },
    {
      id: "c18_shu",
      pass: true,
      stage: 23,
      year: 209,
      character: "劉備",
      title: "益州到手",
      setHere: "linjiang",
      dialogue: "兵過了峽口。益州歸到帳下。荊州仍是另一頭的根據。",
      append: [
        { text: "\n劉備：「西邊到手。東邊那一頭，還在。」" }
      ],
      choices: [
        opt("益州到手。荊州仍在另一頭。", {}, "c18_canon_settle", {
          flags: ["took_yizhou"],
          map: { chengdu: "liubei", bajun: "liubei", linjiang: "liubei" }
        })
      ]
    },
    {
      id: "c18_canon_settle",
      pass: true,
      stage: 23,
      year: 209,
      character: "劉備",
      title: "兩頭還在",
      hereIf: jingHere,
      dialogue: "益州到手。荊州仍在另一頭。下一程，天下要收成三方並立。",
      choices: [
        opt("益州到手。下一程再收天下。", {}, "c19_canon_open")
      ]
    }
  ]);
})();
