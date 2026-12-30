/* 劉備線・暗渡漢水。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p11_split",
        stage: 11,
        year: 208,
        requireFlags: ["west_han"],
        character: "劉備",
        title: "城外分手",
        setHere: "xiangyang",
        standIn: { insteadOf: "張飛", role: "武將" },
        dialogue: "孔明叫你淨係留三千精銳騎兵，熄晒燈沿住漢水向西走；其餘啲兵同糧，連同十萬街坊一齊交畀張飛，敲鑼打鼓揚起旗號，向東南江夏行。曹操要追，就會追嗰邊。你將大印交出去嗰一刻，隻手係震緊嘅。",
        choices: [
          opt("同張飛講明：你去引曹操", { people: -4, prestige: -2, food: -3 }, "p11_night", {
            setArmy: 3000,
            flags: ["fei_decoy", "abandoned_people"],
            need: "張飛",
            remove: ["張飛"],
            ifGone: gone("張飛已倒，你叫殘兵打響旗向東南", { people: -4, prestige: -4, food: -2 }, "p11_night", {
              setArmy: 3000,
              flags: ["banner_decoy", "abandoned_people"],
              lock: true
            })
          }),
          opt("唔講穿，只話去江夏就有糧", { people: -6, prestige: -6, food: -3 }, "p11_night", {
            setArmy: 3000,
            flags: ["fei_decoy", "abandoned_people", "lied_to_people"],
            need: "張飛",
            remove: ["張飛"],
            ifGone: gone("張飛已倒，你把「去江夏」三字插上旗", { people: -6, prestige: -6, food: -2 }, "p11_night", {
              setArmy: 3000,
              flags: ["banner_decoy", "abandoned_people", "lied_to_people"],
              lock: true
            })
          }),
          opt("對住張飛，好耐先交得出印", { people: -2, prestige: -1, food: -3 }, "p11_night", {
            setArmy: 3000,
            flags: ["fei_decoy", "abandoned_people", "faced_fei"],
            need: "張飛",
            remove: ["張飛"],
            ifGone: gone("張飛已倒，你望住東南，最後都係叫旗隊先走", { people: -2, prestige: -2, food: -2 }, "p11_night", {
              setArmy: 3000,
              flags: ["banner_decoy", "abandoned_people", "faced_fei"],
              lock: true
            })
          })
        ]
      },
{
        id: "p11_night",
        stage: 11,
        year: 208,
        character: "趙雲",
        title: "夜渡漢水",
        setHere: "hanshui",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "趙雲已經戰死。漢水條支流得返個淺灘，你要自己落馬探水深。啲火把要熄晒。對面岸有人追緊出嚟，係班百姓入面走甩咗嘅細路。"
          }
        },
        dialogue: "漢津個淺灘，啲水浸到上膝頭哥。趙雲行先探路，啲火把熄晒。對面岸有人追出嚟，係班百姓入面走甩咗嘅細路，係咁嗌你個名。帶埋佢走就會拖慢晒，仲會惹到人跟尾。",
        choices: [
          opt("叫細路返去張飛嗰隊", { people: 1, prestige: 1 }, "p11_shan", { flags: ["sent_child_back"] }),
          opt("趙雲開路，摸黑過灘", { army: -100, prestige: 1 }, "p11_shan", {
            flags: ["ford_by_night"],
            need: "趙雲",
            death: { name: "趙雲", battle: "夜渡漢水", next: "die_han_zhao", chance: 0.1 },
            ifGone: gone("趙雲已倒，呢招冇咗", {}, null, { lock: true })
          }),
          opt("帶埋幾家人一齊走", { people: 3, army: -200, prestige: 1 }, "p11_shan", { flags: ["took_families"] })
        ]
      },
{
        id: "p11_shan",
        stage: 11,
        year: 208,
        character: "諸葛亮",
        title: "翻過荊山",
        setHere: "jingshan",
        dialogue: "荊山條路好窄，啲馬要落嚟用繩牽住行。個林密到連支旗都掹唔開，啱晒河水。孔明話翻過呢座山就係武陵，即係五溪蠻嗰頭嘅地盤。千祈唔好一入山就拔刀。",
        choices: [
          opt("牽馬翻山，直插武陵", { army: -100, food: -1 }, null, { flags: ["crossed_jingshan"] }),
          opt("遇山崩，改走獵人小徑", { army: -250, food: -1 }, null, { flags: ["hunter_path"] }),
          opt("山裡有人問你係邊個，你答漢室宗親", { prestige: 1, food: -1 }, null, { flags: ["named_hanshi"] })
        ]
      },
wake("die_han_zhao", 11, 208, "趙雲夜渡戰死", "趙雲喺漢水淺灘探路，水流好急，人冇再上返岸，精銳騎兵少咗開路嗰個人。", "p11_shan", "缺咗呢位先鋒，改為守中帶攻", "營中點香，先送佢最後一程")
  ]);
})();
