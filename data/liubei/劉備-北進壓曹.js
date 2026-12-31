/* 劉備線・章甲「北進壓曹」。重用檔案 stage 24。
   費櫪奪宛城只喺甲5 宛城收科兌現，已建檔者先觸發。甲3 唔兌現。
   ※失一統按選項判斷，唔綁未批准數值。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
    {
      id: "jia_north_muster",
      stage: 24,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "北線動員",
      setHere: "wancheng",
      dialogue: "離開正史。兵向北，對著曹操這一頭。帳裡要先定：全力北上，留守軍再出，還是賭援軍。",
      append: [
        { hasFlags: ["cao_slain"], text: "\n華容之後，北邊換了號令。這一仗仍要在宛城方向打。" },
        { text: "\n「北線先動。人齊了，才問宛城。」" }
      ],
      choices: [
        opt("全力北上。中軍先發，不留後手。", {}, "jia_wan_outer", {
          flags: ["jia_full_north"],
          afterLine: { who: "劉備", text: "全力北上。宛城在前。" }
        }),
        opt("留守軍再出。城裡留人，前線再添一隊。", {}, "jia_wan_outer", {
          flags: ["jia_reserve_out"],
          afterLine: { who: "劉備", text: "留守再出。城，仍要有人守。" }
        }),
        opt("賭援軍。等人到了再合兵。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "援軍沒有按時到。北線就此散了。" }
        })
      ]
    },
    {
      id: "jia_wan_outer",
      stage: 24,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "宛城外圍",
      setHere: "wancheng",
      dialogue: "宛城外圍有糧道、有外郭、有守軍。可以斷糧道，可以強攻外郭，也可以誘敵出城。",
      choices: [
        opt("斷糧道。先斷城外接濟。", {}, "jia_wan_choice", {
          flags: ["jia_cut_supply"],
          afterLine: { who: "劉備", text: "糧道斷了。城裡要自己算日子。" }
        }),
        opt("強攻外郭。外郭若破，退路也沒了。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "外郭沒有拿下。兵退不回去，北線就此斷了。" }
        }),
        opt("誘敵出城。讓守軍離開城牆。", {}, "jia_wan_choice", {
          flags: ["jia_lure_out"],
          afterLine: { who: "劉備", text: "人出了城。城門，不再是唯一的路。" }
        })
      ]
    },
    {
      id: "jia_wan_choice",
      stage: 24,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "城下抉擇",
      setHere: "wancheng",
      dialogue: "兵到城下。可以圍點打援，可以夜襲，也可以受降開城。這一屏不取宛城，城門的事留到收科。",
      choices: [
        opt("圍點打援。城圍住，援兵來了再打。", {}, "jia_cao_counter", {
          flags: ["jia_siege_relief"],
          afterLine: { who: "劉備", text: "城圍住。援兵若來，就在城下接。" }
        }),
        opt("夜襲。趁夜摸近城根。", {}, "jia_cao_counter", {
          flags: ["jia_night_raid"],
          afterLine: { who: "劉備", text: "夜裡近了城根。天亮再看城門。" }
        }),
        opt("受降開城。城裡若是假降，這一手就完。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "城門開了一線，裡面是伏兵。北線就此斷了。" }
        })
      ]
    },
    {
      id: "jia_cao_counter",
      stage: 24,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "曹軍反擊",
      setHere: "wancheng",
      dialogue: "曹軍反擊到了。可以頂住中軍，可以側翼拖時間，也可以棄陣急退。",
      choices: [
        opt("頂住中軍。正面不退。", {}, "jia_wan_close", {
          flags: ["jia_hold_center"],
          afterLine: { who: "劉備", text: "中軍頂住了。陣腳還在。" }
        }),
        opt("側翼拖時間。正面先守，側翼拉開。", {}, "jia_wan_close", {
          flags: ["jia_flank_delay"],
          afterLine: { who: "劉備", text: "側翼拉開。時間，先換回來。" }
        }),
        opt("棄陣急退。陣不要了，人先走。", {}, null, {
          ending: "liubei_unify_lost",
          flags: ["unify_lost"],
          afterLine: { who: "劉備", text: "陣棄了。北線就此斷了。" }
        })
      ]
    },
    {
      id: "jia_wan_close",
      stage: 24,
      year: 209,
      special: "fork",
      character: "劉備",
      title: "宛城收科",
      setHere: "wancheng",
      dialogue: "宛城這一頭可以收科。佔城作北門，或退守保兵力。兩選都可續。",
      append: [
        { hasFlags: ["pb_tan_filed"], text: "\n夜裡，城裡有人打開一道小門。開門的人，是費櫪。佢當年說北邊家中有老母，北上之後，人在宛城幫人搬貨。" },
        { hasFlags: ["pb_tan_filed"], text: "\n費櫪：「你救過我。」" },
        { hasFlags: ["pb_tan_filed"], text: "\n門開了。宛城呢一頭，自此歸你。人退不退，城都在。" },
        { lacksFlags: ["pb_tan_filed"], text: "\n「北邊先收住。東邊，下一程再對。」" }
      ],
      choices: [
        opt("佔城作北門。宛城留下作北面門戶。", {}, "yi_north_remnant", {
          flags: ["jia_hold_wan"],
          map: { wancheng: "liubei" },
          afterLine: { who: "劉備", text: "宛城作北門。人進城。" }
        }),
        opt("退守保兵力。城可以後說，人先收回來。", {}, "yi_north_remnant", {
          flags: ["jia_keep_army"],
          afterLine: { who: "劉備", text: "兵力先保住。北邊這一程，收到呢度。" }
        })
      ]
    }
  ]);
})();
