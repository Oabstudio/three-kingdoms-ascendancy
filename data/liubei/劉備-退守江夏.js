/* 劉備線・退守江夏。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var instead = kit.instead;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p6_from_xinye",
        stage: 6,
        year: 208,
        character: "劉琦",
        title: "劉琦出城",
        setHere: "jiangxia",
        setControl: { xinye: "liubei", jiangxia: "liubei" },
        dialogue: "劉琦出城嚟接你，唔係開城收留難民。佢見到新野支旗，先肯同你平起平坐，兩座城可以一齊頂住曹操。",
        choices: [
          opt("兩城結盟，新野同江夏一齊守", { people: 1, prestige: 2, food: 2 }, "p6_south_meet", { flags: ["two_cities"] }),
          opt("江夏出船，新野出糧", { army: 400, food: -2, prestige: 1 }, "p6_south_meet", { flags: ["rice_for_ships"] }),
          opt("叫孔明留喺新野守城，你帶印去談", { food: 2, prestige: 1 }, "p6_south_meet", {
            flags: ["zhuge_rear"],
            need: "諸葛亮",
            remove: ["諸葛亮"],
            ifGone: gone("諸葛亮已倒，呢招冇咗", {}, null, { lock: true })
          })
        ]
      },
{
        id: "p6_south_meet",
        stage: 6,
        year: 208,
        character: "魯肅",
        title: "魯肅見使者",
        introduce: ["魯肅"],
        dialogue: "魯肅唔係嚟收留你。佢問你一座未失守嘅城，肯唔肯同江東一齊出江。新野留喺你手度，柴桑先肯當你係主公。",
        choices: [
          opt("帶新野嘅名去柴桑", { prestige: 2, people: 1 }, null, { flags: ["heard_lusu", "xinye_to_chai"] }),
          opt("遲幾日，先整好新野城牆", { army: 200, food: -1, people: 1 }, null, { flags: ["delayed_south"] }),
          opt("兩城自己守，船遲啲先借", { army: 300, prestige: 1 }, null, { flags: ["cities_first"] })
        ]
      },
{
        id: "p6_jiangxia",
        stage: 6,
        grief: {
          mourning: {
            dialogue: "江夏城門喺前面，你身邊空咗一個位，講起聯盟嗰陣會頓一頓。劉琦守喺呢度，你可以去投靠、搶先佔住城門，或者喺度就地請兵。"
          },
          broken: {
            title: "你未想入城",
            dialogue: "兩個兄弟都唔喺隊伍入面。江夏城門開住，你望住就將火起。你可以夾硬逼自己入城傾，或者畀怒火帶住你出城再打一場。",
            choices: [
              opt("逼自己入城，同劉琦談", { people: 1, prestige: 1 }, "p6_qi", { map: { jiangxia: "liubei" } }),
              opt("悲憤出城再打", { army: -800, prestige: -2 }, null, { ending: "liubei_grief" })
            ]
          }
        },
        year: 208,
        character: "劉備",
        title: "江夏城門",
        dialogue: "江夏係劉琦嘅地盤。你可以去投靠佢、自己霸一忽先，或者喺度就地請兵。一入到去，地圖上呢度就會寫你個名。",
        entryCheck: {
          hasFlags: ["held_xinye"],
          pass: {
            setHere: "jiangxia",
            setControl: { xinye: "liubei", jiangxia: "liubei" },
            title: "帶城南下",
            dialogue: "新野城你鎖好先南下。劉琦出城嚟接你，見到你支旗，先肯同你平起平坐。你係帶住一座未失守嘅城嚟傾。",
            voice: [
              {
                hasFlags: ["garrison_xinye"],
                dialogue: "你留咗一半人守新野，自己帶人南下。劉琦出城嚟接你，見到新野支旗，先肯同你平起平坐，城頭嗰一半人仲喺度。"
              }
            ],
            choices: [
              opt("留印喺新野，自己去見劉琦", { army: -200, prestige: 2 }, "p6_from_xinye", { flags: ["seal_xinye"] }),
              opt("帶新野嘅糧做見面禮", { food: -2, prestige: 2, people: 1 }, "p6_from_xinye", { flags: ["grain_gift"] }),
              opt("先回信，約劉琦出城見", { people: 1, prestige: 1 }, "p6_from_xinye", { flags: ["letter_qi"] })
            ]
          }
        },
        choices: [
          opt("投靠劉琦，話明一齊抗曹", { army: 500, people: -1, food: 2, prestige: 2 }, "p6_qi", { flags: ["met_liuqi"], map: { jiangxia: "liubei" } }),
          opt("先佔城門，再同劉琦談", { army: 300, people: -1, prestige: 1 }, "p6_own", { flags: ["took_gate"], map: { jiangxia: "liubei" } }),
          opt("就地招兵補血", { army: 800, food: -2 }, "p6_levy", { map: { jiangxia: "liubei" } })
        ]
      },
{
        id: "p6_qi",
        stage: 6,
        year: 208,
        special: "fork",
        character: "劉琦",
        title: "劉琦開城",
        dialogue: "劉琦親自開城門，佢肯同你一齊守，亦肯借糧借船。你揀一樣落實咗先。",
        choices: [
          opt("結盟共守江夏", { people: 1, prestige: 2, food: 2 }, "p6_meet", { flags: ["qi_alliance"] }),
          opt("借糧借船，兵自己帶", { army: 1000, food: 5, prestige: 1 }, "p6_meet"),
          opt("叫孔明留喺江夏理糧，赤壁你自己頂", { food: 3, prestige: 1 }, "p6_meet", {
            flags: ["zhuge_rear"],
            need: "諸葛亮",
            remove: ["諸葛亮"],
            ifGone: gone("諸葛亮已倒，呢招冇咗", {}, null, { lock: true })
          })
        ]
      },
{
        id: "p6_own",
        stage: 6,
        year: 208,
        special: "fork",
        character: "劉備",
        title: "先入為主",
        dialogue: "你人已經入咗城，可以出安民告示，或者開倉派糧先。劉琦望實你點做。",
        choices: [
          opt("出安民告示", { people: 2, prestige: 1, food: -1 }, "p6_meet"),
          opt("開倉養兵", { army: 400, food: -3, people: -1 }, "p6_meet")
        ]
      },
{
        id: "p6_levy",
        stage: 6,
        year: 208,
        special: "recruit",
        character: "趙雲",
        title: "江夏招兵",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "江夏有漁民又有殘兵。趙雲已經戰死咗，新兵要搵其佢人帶。你亦可以徵兵徵到盡，不過啲糧會好甘。"
          }
        },
        dialogue: "江夏有漁民又有殘兵。趙雲已經喺你身邊，唔使再請過，可以叫佢帶新兵。你亦可以徵兵徵到盡，不過啲糧會好甘。",
        choices: [
          opt("收漁民上船", { army: 500, people: 1, food: -1 }, "p6_meet"),
          opt("請趙雲再帶一隊", { army: 800, prestige: 1 }, "p6_meet", {
            recruit: "趙雲",
            fallback: instead("趙雲已喺營，改由佢練新兵", { army: 700, people: 1 }, ["yun_train"]),
            ifGone: gone("趙雲已經戰死，殘兵自己編隊", { army: 400, people: 1 }, "p6_meet", { flags: ["remnant_train"], lock: true })
          }),
          opt("傾盡徵兵，用人數頂", { army: 30000, people: -6, food: -8, prestige: 3 }, "p6_meet", { flags: ["levied_hard"] })
        ]
      },
{
        id: "p6_meet",
        stage: 6,
        year: 208,
        character: "魯肅",
        title: "魯肅到訪",
        introduce: ["魯肅"],
        dialogue: "魯肅由柴桑過江，話孫權想知你打定唔打曹操。你可以聽佢講先、問一問自己軍師，或者推咗佢。",
        choices: [
          opt("聽魯肅講聯吳", { prestige: 2, people: 1 }, null, { flags: ["heard_lusu"] }),
          opt("先同自己軍師商量", { prestige: 3 }, null, { flags: ["asked_advisor"] }),
          opt("推但係，話江夏自己守得住", { army: 200, people: 2, prestige: -2 }, null, { flags: ["refused_lusu"] })
        ]
      }
  ]);
})();
