/* 劉備線・柴桑結盟。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var instead = kit.instead;
  kit.registerEvents([
{
        id: "p8_grain_ship",
        stage: 8,
        year: 208,
        character: "周瑜",
        title: "糧單同帥印",
        dialogue: "周瑜睇完新野運落嚟啲米，話帥印唔會分，但前鋒可以交畀有糧嘅人。你呢座城幫你買到呢個位。",
        choices: [
          opt("讓周瑜做主帥，新野兵做前鋒", { army: 200, prestige: 2 }, "p8_two_cities", { flags: ["yu_leads"] }),
          opt("米再留一倉喺新野，船上唔好空", { food: 2, people: 1 }, "p8_two_cities", { flags: ["rice_kept"] })
        ]
      },
{
        id: "p8_two_cities",
        stage: 8,
        year: 208,
        character: "劉備",
        title: "出江之前",
        dialogue: "天光你就上江，新野支旗留喺城頭，赤壁嗰邊照住周瑜啲船行。座城你守住咗，但呢場火依然係佢放嘅火。",
        choices: [
          opt("寫定軍令，天光開船", { army: 100, prestige: 1, food: -1 }, null, { flags: ["orders_set"] }),
          opt("叫人看風向", { prestige: 2, food: -1 }, null, { flags: ["watched_wind"] }),
          opt("叫新野留守聽江上消息", { army: -100, people: 1, prestige: 1 }, null, { flags: ["xinye_listen"] })
        ]
      },
{
        id: "p8_prep",
        stage: 8,
        year: 208,
        character: "周瑜",
        title: "聯軍點兵",
        dialogue: "開打前仲有三日，你可以操練水軍、去江邊撬曹操啲人過檔，或者同周瑜講清楚邊個做主帥。",
        entryCheck: {
          hasFlags: ["held_xinye"],
          pass: {
            title: "新野啲米，江東啲船",
            dialogue: "你唔係雙手空空上聯盟啲船，新野開倉運咗米落江。周瑜睇完糧單，先肯同你分派軍令。",
            choices: [
              opt("新野再運一倉米落船", { food: -3, army: 200, prestige: 2 }, "p8_grain_ship", { flags: ["xinye_rice"] }),
              opt("上船苦練，米留一半", { army: -100, food: -1, prestige: 1 }, "p8_grain_ship", { flags: ["drill_water"] }),
              opt("叫新野留守接應後路", { people: 1, prestige: 1, army: 100 }, "p8_grain_ship", { flags: ["xinye_rear"] })
            ]
          }
        },
        choices: [
          opt("上船練水軍", { army: -200, food: -2 }, "p8_water", { flags: ["drill_water"] }),
          opt("去江邊挖角", { prestige: 1 }, "p8_poach", { flags: ["try_poach"] }),
          opt("同周瑜分功勞", { prestige: 1, people: 1 }, "p8_split", { flags: ["split_command"] })
        ]
      },
{
        id: "p8_water",
        stage: 8,
        year: 208,
        special: "attack",
        character: "周瑜",
        title: "船上操練",
        dialogue: "江面好大風，苦練會好消耗體力，留力就啱晒留畀火攻。江東亦肯再撥一大隊人，不過人一多，啲糧就會好危。",
        choices: [
          opt("苦練三日", { army: 200, food: -3, prestige: 1 }, "p8_eve"),
          opt("保存體力，只操一陣", { army: 100, people: 1, food: 1 }, "p8_eve"),
          opt("向江東再借一大隊", { army: 40000, people: -4, food: -8 }, "p8_eve", { flags: ["mega_levy"] })
        ]
      },
{
        id: "p8_poach",
        stage: 8,
        year: 208,
        special: "recruit",
        character: "劉備",
        title: "江邊挖角",
        introduce: ["張遼", "荀攸", "徐晃"],
        dialogue: "曹操幾個主力喺江邊，張遼、徐晃有機會撬到過檔，荀攸多數會當你講笑話。如果人已經喺營入面，就改做第二份賞賜。",
        choices: [
          opt("同張遼講真心話", { army: 800, prestige: 2 }, "p8_eve", {
            recruit: "張遼",
            add: ["張遼"],
            flags: ["got_liao"],
            fallback: instead("張遼已喺營，改請佢看水寨", { army: 400, prestige: 1 }, ["liao_watch"])
          }),
          opt("搵荀攸，話曹操會棄佢", { people: 1, prestige: -2 }, "p8_eve", { flags: ["mocked_you"] }),
          opt("請徐晃飲酒，只談道理", { army: 400, prestige: 1 }, "p8_eve", {
            recruit: "徐晃",
            add: ["徐晃"],
            flags: ["got_xuhuang"],
            fallback: instead("徐晃已喺營，改由佢守船", { army: 300, food: 2 }, ["huang_guard"])
          })
        ]
      },
{
        id: "p8_split",
        stage: 8,
        year: 208,
        special: "fork",
        character: "周瑜",
        title: "邊個做主帥",
        dialogue: "周瑜話帥印唔會分，你可以讓畀佢，自己帶前鋒；或者爭返一句，睇吓江東肯唔肯讓半步。",
        choices: [
          opt("讓周瑜做主帥，你帶前鋒", { army: 200, prestige: 2 }, "p8_eve", { flags: ["yu_leads"] }),
          opt("爭一句，話你都要有令", { prestige: -1, people: 1, army: -100 }, "p8_eve", { flags: ["argued_yu"] })
        ]
      },
{
        id: "p8_eve",
        stage: 8,
        year: 208,
        character: "劉備",
        title: "戰前夜",
        dialogue: "赤壁對面岸燈火排成行，你可以寫軍令、叫人睇實風向，或者加派探子去烏林。",
        choices: [
          opt("寫定軍令，天光就開船", { army: 100, prestige: 1, food: -1 }, "p8b_order", { flags: ["orders_set"] }),
          opt("叫人看風向", { prestige: 2, food: -1 }, "p8b_order", { flags: ["watched_wind"] }),
          opt("加派探子去烏林", { army: -100, food: 2, prestige: 1 }, "p8b_order", { flags: ["scouted_wulin"] })
        ]
      }
  ]);
})();
