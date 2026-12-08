/* 劉備線・武陵收蠻。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var gone = kit.gone;
  kit.registerEvents([
{
        id: "p12_arrive",
        stage: 12,
        year: 208,
        requireFlags: ["west_han"],
        character: "沙摩柯",
        title: "武陵寨門",
        setHere: "wuling",
        introduce: ["沙摩柯"],
        dialogue: "山高樹林密，寨門出面沙摩柯按住把刀唔畀你入。孔明叫你收埋把刀，拎啲鹽同整好嘅鐵器出嚟先。五溪蠻缺呢兩樣嘢，多過缺一句同宗親戚。",
        choices: [
          opt("收刀，送鹽同鐵器", { food: -2, prestige: 2 }, "p12_flood", { flags: ["offered_salt"] }),
          opt("關羽亮刀，先震住場面", { army: -150, prestige: -1 }, "p12_flood", {
            flags: ["showed_blade"],
            need: "關羽",
            ifGone: gone("關羽已倒，呢招冇咗", {}, null, { lock: true })
          }),
          opt("叫趙雲上高處睇水勢", { army: -50, prestige: 1 }, "p12_flood", {
            flags: ["watched_water"],
            need: "趙雲",
            ifGone: gone("趙雲已倒，呢招冇咗", {}, null, { lock: true })
          })
        ]
      },
{
        id: "p12_flood",
        stage: 12,
        year: 208,
        character: "諸葛亮",
        title: "山洪之前",
        setHere: "wuling",
        dialogue: "孔明望住個天同上游，話今晚會山水暴漲，低處個寨要搬走。沙摩柯唔信，你幫佢搬，定係趁亂郁手，呢一下寨入面啲人睇得好清楚。",
        choices: [
          opt("連夜幫全寨搬上高地", { army: -200, people: 4, prestige: 3 }, "p12_oath", { flags: ["saved_wuxi"] }),
          opt("只搬最近嗰一寨", { army: -100, people: 2, prestige: 1 }, "p12_oath", { flags: ["saved_one_camp"] }),
          opt("趁洪水搶對岸倉", { food: 5, people: -3, prestige: -3 }, "p12_oath_cold", { flags: ["robbed_tribe"] })
        ]
      },
{
        id: "p12_oath",
        stage: 12,
        year: 208,
        character: "劉備",
        title: "五溪結拜",
        setHere: "wuling",
        setControl: { wuling: "liubei" },
        dialogue: "水退之後，低處個寨仲喺度。沙摩柯收埋把刀，肯同你結拜，你以漢室宗親身份飲第一碗。寨入面點齊兩萬精兵，全部擅長山林突襲，等緊你帶路。",
        choices: [
          opt("結拜，盡收兩萬蠻兵", { army: 20000, people: 3, prestige: 2 }, null, {
            flags: ["oath_wuxi", "man_army"],
            add: ["沙摩柯"],
            map: { wuling: "liubei" }
          }),
          opt("結拜，只要五千做前鋒", { army: 5000, people: 2, prestige: 1 }, null, {
            flags: ["oath_wuxi", "man_vanguard"],
            add: ["沙摩柯"],
            map: { wuling: "liubei" }
          }),
          opt("你飲頭一碗，話荊州嘅糧喺江陵", { army: 20000, people: 2, prestige: 3, food: -1 }, null, {
            flags: ["oath_wuxi", "man_army", "named_jiangling"],
            add: ["沙摩柯"],
            map: { wuling: "liubei" }
          })
        ]
      },
{
        id: "p12_oath_cold",
        stage: 12,
        year: 208,
        character: "沙摩柯",
        title: "面色好差嘅結拜",
        setHere: "wuling",
        dialogue: "洪水退咗，糧倉都空晒。沙摩柯黑晒面，但依然肯出兵，因為你識得行山路，不過佢唔再當你係客人。兵力少咗一截，樹林入面啲人記住你搶過佢哋嘢。",
        choices: [
          opt("照收，唔解釋", { army: 12000, prestige: -2 }, null, {
            flags: ["oath_wuxi", "man_cold"],
            add: ["沙摩柯"],
            map: { wuling: "liubei" }
          }),
          opt("補一份鹽當賠禮", { army: 15000, food: -3, prestige: -1 }, null, {
            flags: ["oath_wuxi", "man_cold"],
            add: ["沙摩柯"],
            map: { wuling: "liubei" }
          }),
          opt("講明要打江陵，求佢帶路", { army: 12000, prestige: 1 }, null, {
            flags: ["oath_wuxi", "man_cold", "named_jiangling"],
            add: ["沙摩柯"],
            map: { wuling: "liubei" }
          })
        ]
      }
  ]);
})();
