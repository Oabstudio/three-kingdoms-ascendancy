/* 劉備線・敘事第 20 章。正史退守後病死，或改命一統。
   兩條都是結局，不接第 21 章。退守不寫地名。病死不寫病名與地點。
   正史中後段五場各自成屏，不設 pass，避免單選自動併屏。
   不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "c20_canon_open",
      stage: 27,
      year: 209,
      character: "劉備",
      title: "前頭那一程",
      dialogue: "失地之後，帳裡沒有散。前頭那一程，才剛起步。",
      append: [
        { text: "\n劉備：「荊州沒了。東邊還在前頭。」" },
        { text: "\n帳中沒有人先說下一仗會怎樣。劉備把話停住，沒有立刻起兵。" }
      ],
      choices: [
        opt("前頭那一程，才剛起步。", {}, "c20_wu_march")
      ]
    },
    {
      id: "c20_wu_march",
      stage: 27,
      year: 209,
      character: "劉備",
      title: "向吳問一次",
      dialogue: "過了些日子，兵才向東。要向吳問一次。勝負，還沒有落下。",
      append: [
        { text: "\n劉備：「東邊那一頭，我要再問一次。」" }
      ],
      choices: [
        opt("向吳問一次。", {}, "c20_wu_fail")
      ]
    },
    {
      id: "c20_wu_fail",
      stage: 27,
      year: 209,
      character: "劉備",
      title: "這一仗失利",
      dialogue: "這一仗，失利了。東邊沒有讓出陣地。",
      append: [
        { text: "\n劉備：「沒有拿下。人，先收回來。」" }
      ],
      choices: [
        opt("人，先收回來。", {}, "c20_retreat")
      ]
    },
    {
      id: "c20_retreat",
      stage: 27,
      year: 209,
      character: "劉備",
      title: "先退，先守",
      dialogue: "兵退回來。人守住退下來的地方。",
      append: [
        { text: "\n劉備：「先退，先守。這一處，要守住。」" },
        { text: "\n帳中應了一聲，沒有人再請戰。" }
      ],
      choices: [
        opt("先退，先守。", {}, "c20_death")
      ]
    },
    {
      id: "c20_death",
      stage: 27,
      year: 209,
      character: "劉備",
      title: "病沒有好",
      dialogue: "退守之後，劉備病了。帳裡的人守在旁邊。病沒有好。",
      append: [
        { text: "\n劉備：「天下，仍是分開的。」" },
        { text: "\n他死了。一統，沒有成。" }
      ],
      choices: [
        opt("天下仍是分開的。", {}, null, { ending: "liubei_c20_death" })
      ]
    },
    {
      id: "c20_change_open",
      pass: true,
      stage: 28,
      year: 209,
      character: "劉備",
      title: "今日收束",
      dialogue: "孫權這一頭，先前敗了。北邊那一頭，也先前壓住了。",
      append: [
        { text: "\n劉備：「兩邊都對過了。今日收束。」" }
      ],
      choices: [
        opt("兩邊都對過了。今日收束。", {}, "c20_unify")
      ]
    },
    {
      id: "c20_unify",
      stage: 28,
      year: 209,
      character: "劉備",
      title: "天下收到一處",
      dialogue: "北邊壓住了。東邊也敗了。天下，收到一處。",
      append: [
        { text: "\n劉備：「天下，一統了。」" },
        { hasFlags: ["zhuge_to_wu"], text: "\n帳前沒有他。江東那位軍師沒有回來。他仍是吳方的人。" }
      ],
      choices: [
        opt("天下收到一處。", {}, null, { ending: "liubei_c20_unify" })
      ]
    }
  ]);
})();
