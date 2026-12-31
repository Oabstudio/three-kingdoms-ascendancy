/* 劉備線・章丙「東征敗吳」。重用檔案 stage 26。
   諸葛若在吳只作敵方，不回歸。丙3「退屯」方案未寫死數字，按該選項本身作為失敗出口。
   丙4「冇前面優勢」未寫死數字，誘敵登岸按揀錯陣型作為失敗出口。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "bing_river",
      stage: 26,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "江上對陣",
      dialogue: "東邊呢一仗，對的是孫權。江上可以截船陣，可以岸上搶灘，也可以夜攻船。",
      append: [
        { hasFlags: ["cao_slain"], text: "\n魏方呢一頭，已經壓住。這一程，對的是孫權。" }
      ],
      choices: [
        opt("截船陣。先截住東邊的船。", {}, "bing_wu_general", {
          flags: ["bing_cut_fleet"],
          afterLine: { who: "劉備", text: "船陣截住了。東邊的船，接不上。" }
        }),
        opt("岸上搶灘。灘若搶不下，人就回不來。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "搶灘慘敗。東征就此斷了。" }
        }),
        opt("夜攻船。趁夜近船。", {}, "bing_wu_general", {
          flags: ["bing_night_ships"],
          afterLine: { who: "劉備", text: "夜裡近了船。天亮再看江面。" }
        })
      ]
    },
    {
      id: "bing_wu_general",
      stage: 26,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "吳將應手",
      dialogue: "吳將出來應手。可以避其銳氣，可以硬碰中軍，也可以離間。",
      append: [
        { hasFlags: ["zhuge_to_wu"], text: "\n江東那位軍師仍在吳方。他只在對面，不回呢帳。" },
        { hasFlags: ["zhuge_refused"], text: "\n諸葛亮：「我從未歸過呢度。」" },
        { hasFlags: ["zhuge_left_liu"], lacksFlags: ["zhuge_refused"], text: "\n諸葛亮：「我離了呢帳，去了江東。」" }
      ],
      choices: [
        opt("避其銳氣。先不跟吳將正面耗。", {}, "bing_supply", {
          flags: ["bing_avoid_edge"],
          afterLine: { who: "劉備", text: "銳氣先避過。中軍，不硬碰。" }
        }),
        opt("硬碰中軍。正面撞上去。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "中軍硬碰，陣腳先亂。東征就此斷了。" }
        }),
        opt("離間。先拆吳將之間的說法。", {}, "bing_supply", {
          flags: ["bing_sow_doubt"],
          afterLine: { who: "劉備", text: "說法先拆開。刀，晚一步再出。" }
        })
      ]
    },
    {
      id: "bing_supply",
      stage: 26,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "補給同風向",
      dialogue: "江上要看補給和風向。可以等風，可以強行渡江，也可以退屯再等。",
      choices: [
        opt("等風。風到了再渡。", {}, "bing_decisive", {
          flags: ["bing_wait_wind"],
          afterLine: { who: "劉備", text: "風到了。船可以動。" }
        }),
        opt("強行渡江。不等風，船先過。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "強行渡江，船散了。東征就此斷了。" }
        }),
        opt("退屯再等。人先退回屯所。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "退屯之後，東征沒有再起。一統的路斷了。" }
        })
      ]
    },
    {
      id: "bing_decisive",
      stage: 26,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "決戰",
      dialogue: "決戰在眼前。可以截船決勝，可以側翼決勝，也可以誘敵登岸。",
      choices: [
        opt("截船決勝。船陣再截一次。", {}, "bing_wu_close", {
          flags: ["bing_cut_win"],
          afterLine: { who: "劉備", text: "船陣再截住。東邊這一頭，敗了。" }
        }),
        opt("側翼決勝。側翼逼過去。", {}, "bing_wu_close", {
          flags: ["bing_flank_win"],
          afterLine: { who: "劉備", text: "側翼逼開了。東邊這一頭，敗了。" }
        }),
        opt("誘敵登岸。陣型若錯，前面的優勢也接不住。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "誘敵登岸，陣型接不住。東征就此斷了。" }
        })
      ]
    },
    {
      id: "bing_wu_close",
      stage: 26,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "吳線收科",
      dialogue: "吳線可以收科。追擊、允降收地，或殺降。允降先能往一統走。",
      append: [
        { hasFlags: ["zhuge_to_wu"], text: "\n吳方敗了，那位軍師隨吳方離開戰場。他仍是吳方的人。" }
      ],
      choices: [
        opt("追擊。敗兵不放，追下去。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "追擊引出反噬。一統就此斷了。" }
        }),
        opt("允降收地。降了，地收下，刀停。", {}, "c20_unify", {
          flags: ["bing_accept_surrender"],
          afterLine: { who: "劉備", text: "允降。地收下。下一程，收一統。" }
        }),
        opt("殺降。降了也不留。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "殺降引出反噬。一統就此斷了。" }
        })
      ]
    }
  ]);
})();
