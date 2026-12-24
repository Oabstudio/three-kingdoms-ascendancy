/* 劉備線・敘事第 17 章。精簡門牌，章末分叉。
   沒有 west_gate_open 不列西牌。沒有北望舊事不列北牌。
   東牌與三向都不揭作兜底。正史非西牌不寫掛起過渡句。
   不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  var northPeek = ["north_peek_done", "peeked_wancheng", "peeked_fancheng"];
  kit.registerEvents([
    {
      id: "c17_open",
      pass: true,
      stage: 22,
      year: 209,
      character: "劉備",
      title: "門牌擺出來",
      hereIf: jingHere,
      dialogue: "",
      append: [
        { hasFlags: ["west_gate_open"], hasAny: northPeek, text: "門牌擺出來了。上一程只走了半步。今日把西、北、東，收成下一程的門。" },
        { lacksFlags: ["west_gate_open"], hasAny: northPeek, text: "門牌擺出來了。上一程只走了半步。西門先前沒有開過一線。今日把北、東，收成下一程的門。" },
        { hasFlags: ["west_gate_open"], lacksFlags: northPeek.concat(["c16_look_north"]), text: "門牌擺出來了。上一程只走了半步。北邊未試探過宛、樊。今日把西、東，收成下一程的門。" },
        { hasFlags: ["west_gate_open", "c16_look_north"], lacksFlags: northPeek, text: "門牌擺出來了。上一程只走了半步。半步時派過探子望北，只記探報，宛、樊未試探。今日把西、東，收成下一程的門。" },
        { lacksFlags: ["west_gate_open", "north_peek_done", "peeked_wancheng", "peeked_fancheng", "c16_look_north"], text: "門牌擺出來了。上一程只走了半步。西門先前沒有開過一線，北邊未試探過宛、樊。今日擺出來的，是東邊，或三向都不揭。" },
        { hasFlags: ["c16_look_north"], lacksFlags: ["west_gate_open", "north_peek_done", "peeked_wancheng", "peeked_fancheng"], text: "門牌擺出來了。上一程只走了半步。西門先前沒有開過一線。半步時派過探子望北，只記探報，宛、樊未試探。今日擺出來的，是東邊，或三向都不揭。" },
        { text: "\n劉備：「門可以揭。腳，還未跨。」" }
      ],
      choices: [
        opt("門牌在前。先看點收。", {}, "c17_doors")
      ]
    },
    {
      id: "c17_doors",
      stage: 22,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "三向門牌",
      hereIf: jingHere,
      dialogue: "門牌在眼前。東是再緩，或認長期對峙。也可以三向都不揭。",
      append: [
        { hasFlags: ["west_gate_open"], text: "\n西是來日問峽。" },
        { hasAny: ["north_peek_done", "peeked_wancheng", "peeked_fancheng"], text: "\n北是宛、樊方向。" }
      ],
      choices: [
        opt("揭西牌。來日問峽。", {}, "c17_west", {
          flags: ["c17_door_west"],
          needFlags: ["west_gate_open"]
        }),
        opt("揭北牌。下一步看宛、樊。", {}, "c17_north", {
          flags: ["c17_door_north"],
          needAny: ["north_peek_done", "peeked_wancheng", "peeked_fancheng"]
        }),
        opt("揭東牌。再緩，或認長期對峙。", {}, "c17_east", { flags: ["c17_door_east"] }),
        opt("三向都不揭。留在荊上。", {}, "c17_stay", { flags: ["c17_door_stay"] })
      ]
    },
    {
      id: "c17_west",
      pass: true,
      stage: 22,
      year: 209,
      character: "劉備",
      title: "西牌",
      setHere: "linjiang",
      dialogue: "西牌揭了。來日問峽。今日只將峽口認下，兵不入川。",
      append: [
        { text: "\n「門在峽口。今日只揭牌，不入。」" },
        { hasFlags: ["zhuge_to_wu"], text: "\n吳軍師在東邊掣肘。西牌揭了，這一層也在。" }
      ],
      choices: [
        opt("西牌揭了。今日不入。", {}, "c17_fork")
      ]
    },
    {
      id: "c17_north",
      pass: true,
      stage: 22,
      year: 209,
      character: "劉備",
      title: "北牌",
      setHere: "fancheng",
      dialogue: "北牌揭了。下一步看宛、樊方向。不是北伐。城，不取。",
      append: [
        { text: "\n「望得見宛、樊。兵，不出。」" },
        { hasFlags: ["zhuge_to_wu"], text: "\n吳軍師在東邊掣肘。北牌揭了，這一層也在。" }
      ],
      choices: [
        opt("北牌揭了。城不取。", {}, "c17_fork")
      ]
    },
    {
      id: "c17_east",
      pass: true,
      stage: 22,
      year: 209,
      character: "劉備",
      title: "東牌",
      hereIf: jingHere,
      dialogue: "東牌揭了。再緩一截，或認長期對峙。",
      append: [
        { text: "\n「東邊的價，先不在今日結清。」" },
        { hasFlags: ["zhuge_to_wu", "zhuge_refused"], text: "\n江東那位軍師，從未歸過這裡。對手，是定了的。" },
        { hasFlags: ["zhuge_to_wu", "zhuge_left_liu"], text: "\n他離了這帳，去了江東。對手，不再改口。" }
      ],
      choices: [
        opt("東牌揭了。今日不結清。", {}, "c17_fork")
      ]
    },
    {
      id: "c17_stay",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "都不揭",
      hereIf: jingHere,
      dialogue: "三向都不揭。人留在荊上。",
      append: [
        { text: "\n「牌不揭。腳，仍在荊。」" }
      ],
      choices: [
        opt("牌不揭。人留在荊上。", {}, "c17_fork"),
        opt("印綬放下，歸田。", {}, "c5_stir")
      ]
    },
    {
      id: "c17_fork",
      stage: 22,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "下一程分開",
      hereIf: jingHere,
      dialogue: "門牌已定。下一程怎樣走，要在這裡分開。",
      choices: [
        opt("照門牌所指，走正史。", {}, "c17_canon", { flags: ["c17_canon"] }),
        opt("不把三分當終局。離開正史。", {}, "c17_change", { flags: ["c17_change"] })
      ]
    },
    {
      id: "c17_canon",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "照門牌走",
      hereIf: jingHere,
      dialogue: "照門牌所指，走正史。這一章不收束。",
      append: [
        { hasFlags: ["c17_door_west"], text: "\n來日問峽的說法，接到下一程。" },
        { hasFlags: ["c17_door_east"], text: "\n東邊的價，今日沒有結清。照正史走，下一程不在東邊結這筆價。兵要過峽，往益州。" },
        { hasFlags: ["c17_door_north"], text: "\n北牌只是望過宛、樊，城沒有取。照正史走，下一程不在北邊取城。兵要過峽，往益州。" },
        { hasFlags: ["c17_door_stay"], text: "\n牌沒有揭，人先前留在荊上。照正史走，下一程仍要過峽，往益州。" }
      ],
      choices: [
        opt("照門牌所指，下一程再走。", {}, "c18_canon_open")
      ]
    },
    {
      id: "c17_change",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "離開正史",
      hereIf: jingHere,
      dialogue: "離開正史。門牌仍是剛才那一面。下一程，不重走取益州。",
      append: [
        { text: "\n「這條路，不照舊門走完。」" }
      ],
      choices: [
        opt("離開正史。下一程不重走舊門。", {}, "c18_change_open")
      ]
    }
  ]);
})();
