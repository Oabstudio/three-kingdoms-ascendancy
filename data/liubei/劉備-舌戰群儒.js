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
        dialogue: "你報出新野未失。廳裡靜咗一陣。有人想再笑，魯肅搖頭。孫權肯見你，因為你唔係空手。",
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
        dialogue: "孫權拔劍之前望咗你旗一眼。新野仲喺，佢先肯同你聯盟。赤壁嗰邊，船仍然係周瑜嘅。",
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
        dialogue: "你到柴桑。城是孫權嘅，地圖唔會因為你嚟就變色。群儒等緊你，孫權同周瑜都未表態。",
        entryCheck: {
          hasFlags: ["held_xinye"],
          pass: {
            title: "以城見孫權",
            dialogue: "你嘅旗上仲有新野。群儒原本想笑你係逃兵，見到城還喺你手，把口收咗一半。",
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
            dialogue: "得你一個面對群儒。群儒等你自己答。你可以逐個駁，或者只講一件事：曹操過江，江東都冇命。"
          }
        },
        dialogue: "柴桑廳裡一班謀士輪住問你。你可以逐個駁，或者只講一件事：曹操過江，江東都冇命。",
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
        dialogue: "周瑜睇住你笑。佢肯打，但帥印喺佢度。你可以示好，或者試探佢會唔會同你分功。",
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
        dialogue: "入大廳之前，魯肅遞杯茶。你可以飲完再入，或者即刻入去。",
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
        dialogue: "孫權拔劍砍低案角。佢可以同你聯盟、只借兵，或者話你自己打。呢一刀落，赤壁就有冇你份。",
        choices: [
          opt("聯盟定咗，一齊抗曹", { army: 300, prestige: 2, food: 2 }, null, { flags: ["alliance_sun"] }),
          opt("只借兵，唔稱聯盟", { army: 500, prestige: -1, food: -1 }, null, { flags: ["borrowed_troops"], hardLine: "people" }),
          opt("談崩，準備單打", { army: -200, prestige: -2, people: -1 }, "sw_open", { flags: ["solo_war"], hardLine: "people" })
        ]
      }
  ]);
})();
