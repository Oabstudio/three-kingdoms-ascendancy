/* 劉備線・新野起家。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var instead = kit.instead;
  kit.registerEvents([
{
        id: "p1_xinye",
        stage: 1,
        year: 201,
        character: "劉備",
        title: "初到新野",
        dialogue: "你帶住關羽、張飛、趙雲同三千殘兵入新野。劉表畀你呢度落腳，街坊未信你，樊城又有人求救。街坊信你幾多、你個名響唔響，草廬嘅門先會開。信同名未夠，門就未必開。第一步點行，亦會開始你喺新野嘅準備——安民、請賢、備戰、整軍。",
        choices: [
          opt("減稅安民，等街坊肯開門", { army: 500, people: 6, food: -2, prestige: 3 }, "p1_hearts", { flags: ["xinye_kind"], holdStep: 1, policy: { track: "anmin", delta: 1 }, policyLabel: "準備・安民 +1" }),
          opt("先招兵，有刀先有話語權", { army: 1800, people: -4, food: -4, prestige: 1 }, "p1_army", { flags: ["xinye_army"] }),
          opt("去樊城睇下邊個求救", { army: -200, people: 2, prestige: 2 }, "p1_fan", { flags: ["heard_fan"] })
        ]
      },
{
        id: "p1_hearts",
        stage: 1,
        year: 202,
        special: "recruit",
        character: "徐庶",
        title: "街坊開門",
        dialogue: "市集開始有人叫你劉使君。一個叫單福嘅人喺茶檔等你，話自己識兵。你可以再安民，或者試下請佢落場。",
        introduce: ["徐庶"],
        choices: [
          opt("再減一次稅，把口碑做實", { army: 200, people: 4, food: -1, prestige: 2 }, "p1_gate", {
            holdStep: 2,
            policy: { track: "anmin", delta: 1 },
            policyLabel: "準備・安民 +1",
            afterLine: { who: "徐庶", text: "稅再讓一次，榜同稅先連得住。街坊先會當你係使君，唔係過客。" }
          }),
          opt("請徐庶落場", { people: 4, prestige: 2 }, "p1_gate", {
            recruit: "徐庶",
            add: ["徐庶"],
            flags: ["got_xushu"],
            policy: { track: "anmin", delta: 1 },
            policyLabel: "準備・安民 +1",
            afterLine: { who: "徐庶", text: "我入帳，先幫你把口碑做實。安民同請人，可以一齊行。" },
            fallback: instead("徐庶已喺營，改請佢整糧", { food: 6, prestige: 1 }, ["xushu_grain"])
          })
        ]
      },
{
        id: "p1_army",
        stage: 1,
        year: 202,
        special: "attack",
        character: "張飛",
        title: "營裡點兵",
        dialogue: "張飛已經擸高晒衫袖，話城外有山賊搶糧。你可以揀直接殺出去，或者留喺度練好兵、穩陣啲先。",
        choices: [
          opt("出城打山賊", { army: -400, people: 2, food: 3, prestige: 2 }, "p1_gate", {
            flags: ["beat_bandits"],
            afterLine: { who: "張飛", text: "打散山賊，糧會返。呢步唔算安民，亦唔損你喺新野嘅準備。" }
          }),
          opt("留喺營練兵，山賊遲啲先算", { army: 900, people: -2, food: -3, prestige: 1 }, "p1_gate", {
            policy: { track: "anmin", delta: -1 },
            policyLabel: "準備・安民 -1",
            afterLine: { who: "張飛", text: "人留喺營，街坊就覺得你只顧刀。安民退咗一步。準備未散，但要補返榜同稅。" }
          }),
          opt("分一半人守倉", { army: 200, food: 4, people: 1 }, "p1_gate", {
            guardGranary: true,
            afterLine: { who: "張飛", text: "倉守住，呢步唔損安民。" }
          })
        ]
      },
{
        id: "p1_fan",
        stage: 1,
        year: 202,
        special: "fork",
        character: "劉備",
        title: "樊城一封信",
        dialogue: "樊城嗰邊話有曹軍探子摸咗過河。劉表班人依家望實你：如果你肯出兵，樊城就會記住你呢份人情；或者你淨係派趙雲去望兩眼，就當係做個樣、交足功課算數。",
        choices: [
          opt("出兵幫樊城擋一擋", { army: -300, people: 2, prestige: 3 }, "p1_gate", {
            flags: ["helped_fan"],
            map: { fancheng: "liubei" },
            policy: { track: "anmin", delta: 1 },
            policyLabel: "準備・安民 +1",
            afterLine: { who: "劉備", text: "樊城記住呢份人情，亦係個名。單靠呢一場，安民仲未齊，回頭仍要靠榜同稅。" }
          }),
          opt("只派趙雲去看，大軍留低", { army: 200, prestige: 1 }, "p1_gate", {
            recruit: "趙雲",
            fallback: (function () {
              var alt = instead("趙雲已喺營，改由佢帶路探城", { army: 300, prestige: 2 }, ["yun_scout"]);
              alt.afterLine = { who: "趙雲", text: "睇完就返。呢一步未算安民。" };
              return alt;
            })(),
            afterLine: { who: "趙雲", text: "睇完就返。呢一步未算安民。" }
          })
        ]
      },
{
        id: "p1_gate",
        stage: 1,
        year: 207,
        character: "司馬徽",
        title: "隆中有個名",
        introduce: ["司馬徽"],
        dialogue: "水鏡先生經過新野，留低一句：隆中有個臥龍。臥龍要睇兩樣：新野有冇人信你，同你自己個名立咗未。信同名未夠，門就未必開。差嘅可以再補；補唔到，先至上山。",
        choices: [
          opt("再貼安民榜，把名做響", { army: 300, people: 2, food: 2, prestige: 1 }, null, {
            flags: ["hearts_ready"],
            holdStep: 3,
            policy: { track: "anmin", delta: 1 },
            policyLabel: "準備・安民 +1",
            afterLine: { who: "司馬徽", text: "榜同稅連住做，個名先會響。呢一步係安民。" }
          }),
          opt("大練一輪，再上山", { army: 800, people: -1, food: -2, prestige: 1 }, null, {
            policy: { track: "anmin", delta: -1 },
            policyLabel: "準備・安民 -1",
            afterLine: { who: "司馬徽", text: "刀練響咗，街坊就遠一步。安民退咗半步，唔係清晒，但要補返。" }
          }),
          opt("先囤糧，草廬可以遲幾日", { army: 100, food: 6, people: 1 }, null, {
            afterLine: { who: "司馬徽", text: "糧先入倉，唔損你安民。門，仍然要靠信同名。" }
          })
        ]
      }
  ]);
})();
