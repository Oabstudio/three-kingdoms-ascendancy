/* 劉備線・舌戰群儒。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  kit.registerEvents([
{
        id: "p7_city_name",
        stage: 7,
        year: 208,
        character: "魯肅",
        title: "廳裡報城",
        dialogue: "你報話新野未失守，大廳入面靜咗一陣。有人想笑返你轉頭，魯肅擰一擰頭。孫權肯見你，因為你唔係雙手空空嚟。",
        choices: [
          opt("逐個答，先講座城", { prestige: 2, people: 1 }, "p7_city_hall", { flags: ["won_debate"] }),
          opt("只講曹操如果過江，新野同江東一齊沉", { prestige: 1, food: 1 }, "p7_city_hall")
        ]
      },
{
        id: "p7_city_hall",
        stage: 7,
        year: 208,
        face: "sun",
        character: "孫權",
        title: "孫權看你個旗",
        dialogue: "孫權拔劍之前望咗你支旗一眼，見新野仲喺度，佢先肯同你結盟。赤壁嗰邊，啲船依然係周瑜話事。",
        choices: [
          opt("聯盟定咗，新野出糧、江東出船", { army: 300, prestige: 2, food: 1 }, null, { flags: ["alliance_sun"] }),
          opt("只借船，城你自己守", { army: 400, prestige: 1, food: -1 }, null, { flags: ["borrowed_troops"], hardLine: "people" }),
          opt("先返新野一趟，再出江", { people: 1, army: 100 }, null, { flags: ["returned_xinye"] })
        ]
      },
{
        id: "p7_chai",
        stage: 7,
        year: 208,
        character: "魯肅",
        title: "柴桑城下",
        dialogue: "你去到柴桑。呢座城係孫權嘅，地圖唔會因為你嚟就變色。班文人謀士等緊你，孫權同周瑜都未表態。",
        entryCheck: {
          hasFlags: ["held_xinye"],
          pass: {
            title: "以城見孫權",
            dialogue: "你支旗上面仲有新野。班文人原本想笑你係走佬兵，見到座城仲喺你手度，收返一半口。",
            choices: [
              opt("先報新野未失，再答群儒", { prestige: 2 }, "p7_city_name", { flags: ["named_xinye"] }),
              opt("自己見孫權，話你有城有兵", { people: 1, prestige: 2 }, "p7_city_name", { flags: ["met_quan"] }),
              opt("先去周瑜營，話前鋒由新野出", { army: 100, prestige: 1 }, "p7_city_name", { flags: ["xinye_vanguard"] })
            ]
          }
        },
        choices: [
          opt("叫軍師出面答群儒", { prestige: 1 }, "p7_debate", { flags: ["sent_debater"] }),
          opt("自己去見孫權", { people: 1, prestige: 1 }, "p7_quan", { flags: ["met_quan"] }),
          opt("先去周瑜營試探", { army: -100, prestige: 1 }, "p7_yu", { flags: ["met_yu"] })
        ]
      },
{
        id: "p7_debate",
        stage: 7,
        year: 208,
        special: "fork",
        character: "諸葛亮",
        title: "群儒圍攻",
        whenGone: {
          "諸葛亮": {
            character: "劉備",
            dialogue: "得你一個面對成班謀士，佢哋等緊你自己答。你可以逐個駁返佢哋，或者淨係講一句：曹操過埋江，江東都冇命。"
          }
        },
        dialogue: "柴桑大廳入面一班謀士輪住盤問你。你可以逐個駁返佢哋，或者淨係講一句：曹操過埋江，江東都冇命。",
        choices: [
          opt("逐個駁回去", { prestige: 2, people: 1 }, "p7_tea", { flags: ["won_debate"] }),
          opt("只講曹操威脅", { prestige: 1, food: 1 }, "p7_tea")
        ]
      },
{
        id: "p7_quan",
        stage: 7,
        year: 208,
        face: "sun",
        special: "fork",
        character: "孫權",
        title: "孫權帳中",
        dialogue: "孫權聽完曹操有幾多兵馬，個樣仲十五十六緊。你可以揀激將法挑佢機，或者同佢講清楚，兩家拍住上先有命。",
        choices: [
          opt("激將：你守得住江東咩", { prestige: 2 }, "p7_tea", { flags: ["provoked_quan"], hardLine: "people" }),
          opt("講交情同勝算", { people: 1, prestige: 1, food: 1 }, "p7_tea")
        ]
      },
{
        id: "p7_yu",
        stage: 7,
        year: 208,
        character: "周瑜",
        title: "周瑜營",
        introduce: ["周瑜"],
        dialogue: "周瑜望住你笑，佢肯打，但帥印喺佢度。你可以示好，或者試探吓佢會唔會同你分功。",
        choices: [
          opt("示好，話前鋒你帶", { army: 200, prestige: 1 }, "p7_tea", { flags: ["yu_friendly"] }),
          opt("試探佢肯唔肯分功", { prestige: -1, people: 1 }, "p7_tea", { flags: ["tested_yu"] })
        ]
      },
{
        id: "p7_tea",
        stage: 7,
        year: 208,
        special: "fork",
        character: "魯肅",
        title: "舌戰前飲一杯",
        dialogue: "入大廳之前，魯肅遞咗杯茶過嚟。你可以飲埋先入，或者即刻行入去。",
        choices: [
          opt("飲完再入，氣順啲", { people: 1 }, "p7_hall"),
          opt("即刻入去，唔好等人", { people: 1 }, "p7_hall")
        ]
      },
{
        id: "p7_hall",
        stage: 7,
        year: 208,
        face: "sun",
        character: "孫權",
        title: "孫權拍板",
        dialogue: "孫權拔劍劈斷張枱角。佢可以同你結盟、淨係借兵，或者叫你自己打。呢一刀落去，赤壁有冇你份就睇今鋪。",
        choices: [
          opt("聯盟定咗，一齊抗曹", { army: 300, prestige: 2, food: 2 }, null, { flags: ["alliance_sun"] }),
          opt("只借兵，唔稱聯盟", { army: 500, prestige: -1, food: -1 }, null, { flags: ["borrowed_troops"], hardLine: "people" }),
          opt("談崩，準備單打", { army: -200, prestige: -2, people: -1 }, "sw_open", { flags: ["solo_war"], hardLine: "people" })
        ]
      }
  ]);
})();
