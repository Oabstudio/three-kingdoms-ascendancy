/* 劉備線・C4 孤城不爭天下。隱藏結局「荊州自治・偏安一隅」。
   入口只在 c14_hold_end，而且之前冇北窺。唔揀就照舊守荊不西。
   獨立結局，唔改原本結局判定。不寫死 displayChapter。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var jingHere = [
    { any: ["jingnan_base", "took_changsha", "borrowed_jing", "held_jiangling", "c12_from_broke", "c12_from_rift"], here: "jiangling" },
    { here: "jiangxia" }
  ];
  kit.registerEvents([
    {
      id: "c4_hold",
      stage: 19,
      year: 209,
      character: "劉備",
      title: "不爭天下",
      hereIf: jingHere,
      dialogue: "西也不走，北也不望。城門按時開閉，倉廪按季入冊。有人問天下，你只答荊州還在不在自己手上。",
      append: [
        { text: "\n劉備：「天下太大。今日先把這一座城，守成自己的日子。」" },
        { hasFlags: ["chose_hold_jing"], text: "先前已說守荊不西。今日再進一步：連爭的念頭，也放下。" }
      ],
      choices: [
        opt("把荊州收成自己的日子。不西、不北、不爭。", {}, "c4_rule", {
          afterLine: { who: "劉備", text: "旗還在。只是不再拿它去問天下。" }
        })
      ]
    },
    {
      id: "c4_rule",
      stage: 19,
      year: 209,
      character: "劉備",
      title: "偏安一隅",
      hereIf: jingHere,
      dialogue: "鄰郡仍有兵聲。探子仍報。你聽，不遣大隊。城裡的吏按舊曆辦事，降將守門。荊州不再是問鼎的跳板，只是一隅可以過夜的地方。",
      append: [
        { text: "\n劉備：「自治不是稱帝。是不再把百姓的米，押在下一場遠征上。」" }
      ],
      choices: [
        opt("收到這裡：荊州自治，偏安一隅。", {}, null, {
          ending: "liubei_c4_jing_autonomy",
          afterLine: { who: "劉備", text: "腳在荊。天下，讓別人去爭。" }
        })
      ]
    }
  ]);
})();
