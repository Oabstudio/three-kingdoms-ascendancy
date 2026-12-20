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
  var sharedOpen = "荊已有說法。東鄰遣人來，不問你西望成不成，只問這一季用什麼換安靜。債、面子、讓步，三樣裡總要有一樣上桌。城池仍是原來的城池。";
  var stayLine = "這一季的價，有人接了，有人頂了。城池沒有易手。";
  var flagLine = "東邊的旗號換了。帳裡少了一人，江上多了一面旗。城池仍沒有易手。";
  var leaveLine = "帳議不歡而散。次日江上，船隊掛出臥龍旗號。蜀軍師欄裡，已無諸葛亮；東吳軍師欄，在魯肅之外多了一人。";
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
        { hasFlags: ["c15_via_hold_jing"], character: "劉備", dialogue: "西邊的風我聽見。腳，仍在荊。東邊今日又來問。" },
        { hasFlags: ["c15_via_wu_pause"], character: "劉備", dialogue: "東邊冷過一截。冷，不等於不問價。" },
        { hasFlags: ["c15_via_west_gate"], character: "劉備", dialogue: "門開一線。未入。東邊卻先來討一季安靜。" },
        { hasFlags: ["c15_via_alone_probe"], character: "劉備", dialogue: "路我知。門未敢自稱已開。東邊的船，倒先靠岸。" },
        { hasFlags: ["c15_via_back_pressed"], character: "劉備", dialogue: "身後未淨。西面只記下。東邊偏要在這時候要價。" }
      ],
      append: [
        { hasAny: viaFlags, text: "\n" + sharedOpen },
        { hasFlags: ["zhuge_to_wu"], text: "\n帳中已無孔明。東邊的書，語氣比上回更熟，像有人替他們把你的舊路看過一遍。" }
      ],
      choices: [
        opt("聽東邊今季要什麼。城先不交。", {}, "c15_price", {
          nextIf: [
            {
              all: ["zhuge_refused"],
              lacks: ["zhuge_accept", "zhuge_to_wu"],
              notFallen: "諸葛亮",
              absent: "諸葛亮",
              next: "c15_rumor"
            },
            { next: "c15_price" }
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
      dialogue: "江邊有人說，東吳近來派人往隆中舊居一帶走動，說是請一位未出山的人過江議事。請帖寫得客氣。去了沒有，沒人說得準。人各有路。這則傳聞，聽過就算。",
      choices: [
        opt("傳聞聽過就算，不派人去隆中追。", {}, "c15_price", { flags: ["c15_rumor_seen"] })
      ]
    },
    {
      id: "c15_price",
      pass: true,
      stage: 20,
      year: 209,
      character: "魯肅",
      title: "東鄰要價",
      hereIf: jingHere,
      dialogue: "魯肅把話說完之前，先把這一季的價擺上桌。還期、地界的說法，或一個讓步，三樣裡要有一樣。",
      append: [
        { hasFlags: ["debt_to_wu"], text: "\n借地的還期，仍是第一句。" },
        { hasFlags: ["c12_from_broke"], text: "\n沒有盟。這不是勸，是把價錢放在桌上。" },
        { hasFlags: ["c12_from_rift"], text: "\n帳裡有缺口。東邊趁勢壓價。" }
      ],
      choices: [
        opt("聽他要還期、地界說法，還是一個讓步。", {}, "c15_choice")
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
      dialogue: "荊州的事，紙上寫過幾次。今日不談舊盟能不能續。只問這一季：還期、地界的說法，或一個讓步。你給一樣，東邊的巡船可以遠一點。城仍在原處。",
      append: [
        { hasFlags: ["north_window_closed"], text: "\n北窗已關，這條換不成。" }
      ],
      choices: [
        opt("認一截還期，地界的說法讓軟。巡船會退，城仍在原處，名損。", { prestige: -2 }, null, {
          flags: ["c15_yield", "sun_liu_eased"],
          clear: ["sun_liu_hot"],
          c15Route: true,
          afterLines: [
            { who: "魯肅", text: "說法可以寫軟。船，我會叫他們退半里。" },
            { who: "劉備", text: "說法讓了。城，仍在原處。" }
          ]
        }),
        opt("不接這次價，城防照加。門加木，這一季各看各，名稍長。", { prestige: 1 }, null, {
          flags: ["sun_liu_hot"],
          c15Route: true,
          afterLines: [
            { who: "劉備", text: "價我不接。門，加木。" },
            { who: "魯肅", text: "那這一季，就各自看着。" }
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
        opt("聽孔明，這次把說法放軟。軟的是說法，城不動，名薄一截。", { prestige: -1 }, "c15_settle", {
          afterLines: [
            { who: "諸葛亮", text: "軟的是說法。城，不動。" }
          ]
        }),
        opt("不聽孔明，東邊的價不接。帳裡會有爭執，名損得更多。", { prestige: -2 }, "c15_settle", {
          flags: ["c15_refused_zhuge"],
          c15Discord: true,
          afterLines: [
            { who: "諸葛亮", text: "這一句，我聽過幾次了。" }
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
        { hasFlags: ["c15_refused_zhuge"], lacksFlags: ["zhuge_to_wu"], text: "孔明仍在帳裡。" },
        { lacksFlags: ["zhuge_to_wu"], text: "下一程，才輪到望北或望西。" }
      ],
      choices: [
        opt("這一季收到這裡。城未易手。", {}, null, { ending: "liubei_c15_price" })
      ]
    }
  ]);
})();
