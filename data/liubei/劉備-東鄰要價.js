/* 劉備線・敘事第 15 章。東鄰要價，兼轉投收口。
   對白跟整理定稿。A 路後段轉投條件係草稿建議，試玩用，未拍板，見 engine routeADraftFires。
   讓利只改溫度旗，唔改地圖。唔寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  var sharedOpen = "荊已有說法。東鄰遣人來，不問你西望成不成，只問呢一季用乜嘢換安靜。債、面子、讓步，三樣裡總要有一樣上桌。城池仲係原來的城池。";
  var stayLine = "呢一季的價，有人接了，有人頂了。城池冇易手。";
  var flagLine = "東邊的旗號換了。帳裡少了一人，江上多了一面旗。城池仲未易手。";
  var leaveLine = "帳議不歡而散。次日江上，船隊掛出臥龍旗號。蜀軍師欄裡，已經冇咗諸葛亮；東吳軍師欄，在魯肅之外多了一人。";
  var viaFlags = ["c15_via_hold_jing", "c15_via_wu_pause", "c15_via_west_gate", "c15_via_alone_probe", "c15_via_back_pressed"];
  kit.registerEvents([
    {
      id: "c15_open",
      pass: true,
      stage: 20,
      year: 209,
      character: "劉備",
      title: "東邊今日又來問",
      hereIf: jingHere,
      dialogue: sharedOpen,
      voice: [
        { hasFlags: ["c15_via_hold_jing"], character: "劉備", dialogue: "西邊的風我聽見。腳，仲在荊。東邊今日又來問。" },
        { hasFlags: ["c15_via_wu_pause"], character: "劉備", dialogue: "東邊冷過一截。冷，不等於不問價。" },
        { hasFlags: ["c15_via_west_gate"], character: "劉備", dialogue: "門開一線。未入。東邊但係先來討一季安靜。" },
        { hasFlags: ["c15_via_alone_probe"], character: "劉備", dialogue: "路我知。門未敢自稱已開。東邊的船，倒先靠岸。" },
        { hasFlags: ["c15_via_back_pressed"], character: "劉備", dialogue: "身後未淨。西面只記下。東邊偏要在呢時候要價。" }
      ],
      append: [
        { hasAny: viaFlags, text: "\n" + sharedOpen },
        { hasFlags: ["zhuge_to_wu"], text: "\n帳中已經冇咗孔明。東邊的書，語氣比上回更熟，像有人替佢哋把你的舊路看過一遍。" }
      ],
      choices: [
        opt("聽東邊今季要乜嘢。城先不交。", {}, "c15_choice", {
          nextIf: [
            {
              all: ["zhuge_refused"],
              lacks: ["zhuge_accept", "zhuge_to_wu"],
              notFallen: "諸葛亮",
              absent: "諸葛亮",
              next: "c15_rumor"
            },
            { next: "c15_choice" }
          ]
        })
      ]
    },
    {
      id: "c15_rumor",
      pass: true,
      stage: 20,
      year: 209,
      character: "劉備",
      title: "隆中舊居",
      hereIf: jingHere,
      dialogue: "江邊有人說，東吳近來派人往隆中舊居一帶走動，說是請一位未出山的人過江議事。請帖寫得客氣。去了冇，沒人說得準。人各有路。呢則傳聞，聽過就算。",
      choices: [
        opt("傳聞聽過就算，不派人去隆中追。", {}, "c15_choice", { flags: ["c15_rumor_seen"] })
      ]
    },
    {
      id: "c15_choice",
      stage: 20,
      year: 209,
      special: "fork",
      character: "魯肅",
      title: "一季的價",
      hereIf: jingHere,
      mergedLead: {
        dialogue: "魯肅將話說完之前，先將呢一季的價擺上桌。還期、地界的說法，或一個讓步，三樣裡要有一樣。",
        hereIf: jingHere,
        append: [
          { hasFlags: ["debt_to_wu"], text: "\n借地的還期，仲係第一句。" },
          { hasFlags: ["c12_from_broke"], text: "\n冇盟。呢唔係勸說，是把價錢放在桌上。" },
          { hasFlags: ["c12_from_rift"], text: "\n帳裡有缺口。東邊趁勢壓價。" }
        ]
      },
      dialogue: "荊州的事，紙上寫過幾次。今日不談舊盟能不能續。只問呢一季：還期、地界的說法，或一個讓步。你給一樣，東邊的巡船可以遠一點。城仲在原處。",
      append: [
        { hasFlags: ["north_window_closed"], text: "\n北窗已關，呢條換不成。" }
      ],
      choices: [
        opt("認一截還期，地界的說法讓軟。巡船會退，城仲在原處，名損。", { prestige: -2 }, null, {
          flags: ["c15_yield", "sun_liu_eased"],
          clear: ["sun_liu_hot"],
          c15Route: true,
          afterLines: [
            { who: "魯肅", text: "說法可以寫軟。船，我會叫佢哋退半里。" },
            { who: "劉備", text: "說法讓了。城，仲在原處。" }
          ]
        }),
        opt("不接呢次價，城防照加。門加木，呢一季各看各，名稍長。", { prestige: 1 }, null, {
          flags: ["sun_liu_hot"],
          c15Route: true,
          afterLines: [
            { who: "劉備", text: "價我不接。門，加木。" },
            { who: "魯肅", text: "嗰呢一季，就各自看著。" }
          ]
        }),
        opt("北邊先停一步，換東邊少逼一季。城不動，名損一截。", { prestige: -1 }, null, {
          flags: ["c15_north_pause"],
          needAny: ["north_peek_done", "north_window", "held_cao_hostage", "cao_caught"],
          hideFlags: ["north_window_closed"],
          c15Route: true,
          afterLines: [
            { who: "劉備", text: "北邊先停一步。東邊，你也停一步。" }
          ]
        })
      ]
    },
    {
      id: "c15_zhuge_break",
      stage: 20,
      year: 209,
      special: "fork",
      character: "諸葛亮",
      title: "帳議",
      hereIf: jingHere,
      dialogue: "東邊要的是一個說法。你若再硬頂，帳裡的人會以為你連退一步都不肯。",
      choices: [
        opt("聽孔明，呢次把說法放軟。軟的是說法，城不動，名薄一截。", { prestige: -1 }, "c17_fork", {
          feiGate: true,
          afterLines: [
            { who: "諸葛亮", text: "軟的是說法。城，不動。" }
          ]
        }),
        opt("不聽孔明，東邊的價不接。帳裡會有爭執，名損得更多。", { prestige: -2 }, "c17_fork", {
          flags: ["c15_refused_zhuge"],
          c15Discord: true,
          feiGate: true,
          afterLines: [
            { who: "諸葛亮", text: "呢一句，我聽過幾次了。" }
          ]
        })
      ]
    },
    {
      id: "c15_settle",
      stage: 20,
      year: 209,
      character: "劉備",
      title: "城未易手",
      hereIf: jingHere,
      dialogue: stayLine,
      voice: [
        { hasFlags: ["zhuge_left_liu"], character: "劉備", dialogue: leaveLine + "\n" + flagLine },
        { hasFlags: ["zhuge_to_wu"], character: "劉備", dialogue: flagLine }
      ],
      append: [
        { hasFlags: ["c15_refused_zhuge"], lacksFlags: ["zhuge_to_wu"], text: "孔明仲在帳裡。" },
        { lacksFlags: ["zhuge_to_wu"], text: "下一程，先看眼前這一季之後怎樣走。" },
        { hasFlags: ["c15_north_pause"], text: "北邊停了一步，東邊巡船也退遠了一些。兩邊都冇讓城。" }
      ],
      choices: [
        opt("呢一季收到呢度。城未易手。", {}, "c17_fork", { feiGate: true })
      ]
    }
  ]);
})();
