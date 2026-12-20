/* 劉備線・敘事第 18 章改命。不重走取益州，打宛城。
   宛城兌現只在改命且有北上旗時進入。留低或沒有北上旗不進。
   不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var afterWan = [
    { all: ["pb_tan_north"], lacks: ["pb_tan_stayed"], next: "c18_wan" },
    { next: "c18_change_settle" }
  ];
  kit.registerEvents([
    {
      id: "c18_change_open",
      pass: true,
      stage: 24,
      year: 209,
      character: "劉備",
      title: "兵向北",
      setHere: "wancheng",
      dialogue: "離開正史。這一程不往益州。兵向北，對著魏。",
      append: [
        { text: "\n劉備：「舊門不走。北邊這一仗，要在這裡打。」" }
      ],
      choices: [
        opt("兵向北。這一仗在這裡打。", {}, "c18_wei")
      ]
    },
    {
      id: "c18_wei",
      stage: 24,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "宛城在前",
      setHere: "wancheng",
      dialogue: "宛城在北邊。城外是曹操的兵。這一仗，打的是他這一頭。\n劉備：「城在前頭。先把這一頭拿下。」",
      voice: [
        { hasFlags: ["cao_slain"], character: "劉備", dialogue: "宛城在北邊。城外是曹丕的兵。這一仗，打的是魏方。\n劉備：「城在前頭。先把這一頭拿下。」" },
        { hasFlags: ["cao_caught"], character: "劉備", dialogue: "宛城在北邊。城外是曹丕的兵。這一仗，打的是魏方。\n劉備：「城在前頭。先把這一頭拿下。」" }
      ],
      choices: [
        opt("正面壓宛城。", {}, "c18_change_settle", {
          flags: ["c18_press_wan"],
          nextIf: afterWan,
          afterLine: { who: "劉備", text: "兵從正面壓上去。城門撐了一陣，終於頂不住。宛城這一頭，從正面拿下。劉備：「正面頂開了。人進城。」" }
        }),
        opt("先圍宛城，逼城裡出來接戰。", {}, "c18_change_settle", {
          flags: ["c18_cut_wan"],
          nextIf: afterWan,
          afterLine: { who: "劉備", text: "城外先圍住。城裡出來接戰，陣腳先亂。宛城這一頭，從城外拿下。劉備：「圍住了。出來的人，陣腳先亂。」" }
        })
      ]
    },
    {
      id: "c18_wan",
      pass: true,
      stage: 24,
      year: 209,
      character: "費櫪",
      title: "小門",
      setHere: "wancheng",
      dialogue: "宛城外頭，兵已經壓上去。夜裡，城裡有人打開一道小門。開門的人，是費櫪。他當年說北邊家中有老母，北上之後，人在宛城幫人搬貨。",
      append: [
        { text: "\n費櫪：「你救過我。」" },
        { text: "\n門開了。宛城這一頭，隨即拿下。" }
      ],
      choices: [
        opt("門開了。宛城這一頭拿下。", {}, "c18_change_settle")
      ]
    },
    {
      id: "c18_change_settle",
      stage: 24,
      year: 209,
      character: "劉備",
      title: "北邊先收住",
      setHere: "wancheng",
      dialogue: "宛城這一頭拿下了。曹操這一頭，壓住了。下一程，對的是孫權。",
      voice: [
        { hasFlags: ["cao_slain"], character: "劉備", dialogue: "宛城這一頭拿下了。魏方這一頭，壓住了。下一程，對的是孫權。" },
        { hasFlags: ["cao_caught"], character: "劉備", dialogue: "宛城這一頭拿下了。魏方這一頭，壓住了。下一程，對的是孫權。" }
      ],
      append: [
        { text: "\n劉備：「北邊先收住。東邊，下一程再對。」" }
      ],
      choices: [
        opt("北邊先收住。東邊下一程再對。", {}, "c19_change_open", {
          flags: ["took_wancheng"],
          map: { wancheng: "liubei" }
        })
      ]
    }
  ]);
})();
