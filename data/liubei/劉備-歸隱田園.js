/* 劉備線・C5 劉備歸隱田園。
   掛在 c17_stay 之後、c17_fork 之前。可選去向，唔揀就照舊入 c17_fork。
   獨立結局。唔加減兵力、民心、糧草、威望。不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  kit.registerEvents([
    {
      id: "c5_stir",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "起心動念",
      hereIf: jingHere,
      dialogue: "田壟上的草比旗高。帳裡的鼓，今日沒有再響。營外荒了一季。兵疲，民也疲。他想起草廬裡問過的，不是再奪一城。",
      append: [
        { text: "\n劉備：「草廬那時問的，是怎樣安天下。天下未安，人已經疲了。我知止。」" }
      ],
      choices: [
        opt("這面旗，今日先放下。城，要交給還能守的人。", {}, "c5_leave")
      ]
    },
    {
      id: "c5_leave",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "離營交接",
      hereIf: jingHere,
      dialogue: "他把城防、倉廪交出去。印綬放在案上，沒有再收回袖裡。",
      append: [
        { text: "\n劉備：「城交給你們守。我不再以這面旗，叫人去死。」" },
        { has: ["關羽"], text: "\n關羽按刀，只應了一聲。沒有追出帳。" },
        { has: ["張飛"], text: "\n張飛張了張嘴，終究沒有把人攔下。" },
        { has: ["趙雲"], text: "\n趙雲把冊子接過。門，仍按時開閉。" },
        { lacksFlags: ["zhuge_to_wu"], has: ["諸葛亮"], text: "\n諸葛亮沒有勸他再問天下。只把未寫完的冊頁合上。" },
        { hasFlags: ["zhuge_to_wu"], text: "\n帳前沒有孔明。江東那位軍師，今日不來挽留。" }
      ],
      choices: [
        opt("印綬留下。人出營。", {}, "c5_fields")
      ]
    },
    {
      id: "c5_fields",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "田園安頓",
      hereIf: jingHere,
      dialogue: "他回到能過夜的鄉里。修渠，聽鄰里講今年雨水。沒有人再稱他主人公。鄰人只問水夠不夠。",
      append: [
        { text: "\n田裡的事先做完。遠方的旗，今日不看。" }
      ],
      choices: [
        opt("水若夠，今日便這樣過。", {}, "c5_after")
      ]
    },
    {
      id: "c5_after",
      stage: 22,
      year: 209,
      character: "劉備",
      title: "餘韻",
      hereIf: jingHere,
      dialogue: "江上有船經過，沒有靠岸。他沒有追問是誰的旗。遠方仍有兵聲，但不追入田。",
      append: [
        { text: "\n草比旗高。鼓，沒有再響。" }
      ],
      choices: [
        opt("歸田。這一局，收到這裡。", {}, null, {
          ending: "liubei_c5_fields"
        })
      ]
    }
  ]);
})();
