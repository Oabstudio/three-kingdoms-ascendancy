/* 劉備線・章乙「南北轉折」。檔案 stage 用「章乙占位，等統一重編」，唔佔用 25。
   ※失一統按選項判斷。乙3「再等一季」方案未寫死數字，按該選項本身作為失敗出口。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var yiStage = "章乙占位，等統一重編";
  kit.registerEvents([
    {
      id: "yi_north_remnant",
      stage: yiStage,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "北方殘局",
      setHere: "wancheng",
      dialogue: "宛城之後，北邊還有殘部。可以追擊殘部，可以停進修整，也可以分兵占縣。",
      choices: [
        opt("追擊殘部。追過深，就沒有退路。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "追過深，中了伏。南北這一程就此斷了。" }
        }),
        opt("停進修整。兵先收住，不追。", {}, "yi_rear_alarm", {
          flags: ["yi_rest"],
          afterLine: { who: "劉備", text: "先修整。殘部，不追。" }
        }),
        opt("分兵占縣。縣城先記在帳上。", {}, "yi_rear_alarm", {
          flags: ["yi_split_counties"],
          afterLine: { who: "劉備", text: "分兵占縣。主力仍在。" }
        })
      ]
    },
    {
      id: "yi_rear_alarm",
      stage: yiStage,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "後方告急",
      dialogue: "後方有急報。可以回師救，可以不理趕進度，也可以遣使緩兵。",
      choices: [
        opt("回師救。後方先稳住。", {}, "yi_east_or_not", {
          flags: ["yi_return_aid"],
          afterLine: { who: "劉備", text: "回師。後方先救。" }
        }),
        opt("不理，趕進度。急報放下，人繼續向前。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "後方沒有人回。南北這一程就此斷了。" }
        }),
        opt("遣使緩兵。先把後方的刀按住。", {}, "yi_east_or_not", {
          flags: ["yi_envoy_delay"],
          afterLine: { who: "劉備", text: "使者先去。兵，暫緩。" }
        })
      ]
    },
    {
      id: "yi_east_or_not",
      stage: yiStage,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "是否東征",
      dialogue: "北邊收到這裡。東邊孫權還在。可以即時東征，可以再等一季，也可以改談不打。",
      choices: [
        opt("即時東征。兵轉向東。", {}, "yi_east_prep", {
          flags: ["yi_east_now"],
          afterLine: { who: "劉備", text: "即時東征。船和兵，一起動。" }
        }),
        opt("再等一季。東邊的事，押後一季。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "這一季等過了。一統的路，就此斷了。" }
        }),
        opt("改談不打。東邊改用書信，不興兵。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "改談不打。天下仍是分開的。" }
        })
      ]
    },
    {
      id: "yi_east_prep",
      stage: yiStage,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "東征準備",
      dialogue: "東征要先定打法。水軍優先，陸軍壓境，或兩路分兵。",
      choices: [
        opt("水軍優先。船先齊，再問江面。", {}, "bing_river", {
          flags: ["yi_navy_first"],
          afterLine: { who: "劉備", text: "水軍先齊。江面，下一程對。" }
        }),
        opt("陸軍壓境。岸上先壓過去。", {}, "bing_river", {
          flags: ["yi_army_press"],
          afterLine: { who: "劉備", text: "陸軍壓境。船，隨後再齊。" }
        }),
        opt("兩路分兵。水陸各走一路，人就散了。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "兩路分得太散。東征還沒開始，陣已經斷了。" }
        })
      ]
    }
  ]);
})();
