/* 劉備線・敘事第 19 章改命。打孫權。不指定城名，不宣佈一統。
   有轉投時諸葛亮仍留吳方，不設請歸。不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var afterSun = [
    { all: ["zhuge_to_wu", "zhuge_left_liu"], next: "c19_zhuge_wu" },
    { all: ["zhuge_to_wu", "zhuge_refused"], next: "c19_zhuge_wu" },
    { next: "c19_change_settle" }
  ];
  kit.registerEvents([
    {
      id: "c19_change_open",
      pass: true,
      stage: 26,
      year: 209,
      character: "劉備",
      title: "對的是孫權",
      dialogue: "曹操這一頭，已經壓住。這一程，對的是孫權。",
      voice: [
        { hasFlags: ["cao_slain"], character: "劉備", dialogue: "魏方這一頭，已經壓住。這一程，對的是孫權。" },
        { hasFlags: ["cao_caught"], character: "劉備", dialogue: "魏方這一頭，已經壓住。這一程，對的是孫權。" }
      ],
      append: [
        { text: "\n劉備：「北邊收住了。東邊，今日對。」" }
      ],
      choices: [
        opt("北邊收住了。東邊今日對。", {}, "c19_sun")
      ]
    },
    {
      id: "c19_sun",
      stage: 26,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "東邊這一仗",
      dialogue: "東邊這一仗，對的是孫權。",
      choices: [
        opt("先截住東邊的船陣。", {}, "c19_sun_won", {
          flags: ["c19_press_sun"],
          afterLine: { who: "劉備", text: "船陣被截住。東邊的船散開，接不上前面的陣。孫權這一頭，敗了。劉備：「船陣散了。東邊這一頭，敗了。」" }
        }),
        opt("從側翼逼過去，不跟他正面耗。", {}, "c19_sun_won", {
          flags: ["c19_cut_sun"],
          afterLine: { who: "劉備", text: "側翼一逼，東邊收不住陣。孫權這一頭，敗了。劉備：「側翼逼開了。東邊這一頭，敗了。」" }
        })
      ]
    },
    {
      id: "c19_sun_won",
      pass: true,
      stage: 26,
      year: 209,
      character: "劉備",
      title: "東邊這一頭",
      dialogue: "東邊的陣，已經散了。這一仗，收到這裡。",
      choices: [
        opt("東邊這一頭敗了。", {}, "c19_change_settle", { nextIf: afterSun })
      ]
    },
    {
      id: "c19_zhuge_wu",
      pass: true,
      stage: 26,
      year: 209,
      character: "劉備",
      title: "仍是吳方的人",
      dialogue: "吳方敗了，他隨吳方離開戰場。他仍是吳方的人。",
      voice: [
        { hasFlags: ["zhuge_refused"], character: "劉備", dialogue: "江東那位軍師，從未歸過這裡。吳方敗了，他隨吳方離開戰場。他仍是吳方的人。" },
        { hasFlags: ["zhuge_left_liu"], character: "劉備", dialogue: "他離了這帳，去了江東。吳方敗了，他隨吳方離開戰場。他仍是吳方的人。" }
      ],
      append: [
        { hasFlags: ["zhuge_refused"], text: "\n諸葛亮：「我從未歸過這裡。吳方敗了，我隨吳方走。」" },
        { hasFlags: ["zhuge_left_liu"], lacksFlags: ["zhuge_refused"], text: "\n諸葛亮：「我離了這帳，去了江東。今日，我仍隨吳方走。」" }
      ],
      choices: [
        opt("他仍是吳方的人。", {}, "c19_change_settle")
      ]
    },
    {
      id: "c19_change_settle",
      stage: 26,
      year: 209,
      character: "劉備",
      title: "兩邊都對過",
      dialogue: "孫權這一頭敗了。北邊那一頭，先前已經壓住。下一程，才收一統。",
      append: [
        { text: "\n劉備：「兩邊都對過了。收束，在下一程。」" }
      ],
      choices: [
        opt("收束在下一程。", {}, "c20_change_open")
      ]
    }
  ]);
})();
