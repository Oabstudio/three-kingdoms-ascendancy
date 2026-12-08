/* 曹操劇本資料 */
window.SCENARIOS = window.SCENARIOS || {};

window.SCENARIOS.caocao = {
  id: "caocao",
  name: "曹操",
  faction: "魏",
  title: "魏王",
  initialStats: { army: 50, people: 50, food: 50, prestige: 50 },
  extremeEndings: {
    army_0: {
      id: "caocao_army_0",
      title: "軍潰中原",
      desc: "曹軍精銳折盡，營壘不守，諸侯復起，霸業一夜崩解。"
    },
    army_100: {
      id: "caocao_army_100",
      title: "魏武雄師",
      desc: "甲兵極盛，戰無不克。四方諸侯聞風喪膽，莫敢爭鋒。"
    },
    people_0: {
      id: "caocao_people_0",
      title: "千里無炊",
      desc: "征伐苛酷，百姓流散。田野凋敝，雖有堅城而不能守。"
    },
    people_100: {
      id: "caocao_people_100",
      title: "百姓歸心",
      desc: "屯田廣開，流亡來附。鄉里皆稱曹公，中原由此復盛。"
    },
    food_0: {
      id: "caocao_food_0",
      title: "糧盡援絕",
      desc: "糧秣斷絕，三軍枵腹。未及決戰，大營已自潰散。"
    },
    food_100: {
      id: "caocao_food_100",
      title: "屯田充實",
      desc: "屯田之制推行諸州，倉廩堆積，士飽馬騰。"
    },
    prestige_0: {
      id: "caocao_prestige_0",
      title: "名裂四方",
      desc: "謗言遍於海內，賢士裹足，故舊離心，號令不行。"
    },
    prestige_100: {
      id: "caocao_prestige_100",
      title: "周公吐哺",
      desc: "求賢若渴，威德並著。天下英雄皆願為之驅馳。"
    }
  },
  trueEnding: {
    id: "caocao_true",
    title: "魏基已立",
    desc: "官渡破袁，北方底定；赤壁一炬，南征夢斷。曹操至死稱魏王而不帝，建安二十五年病逝洛陽。子曹丕受禪代漢，天下遂三分。"
  },
  hiddenEnding: {
    id: "caocao_hidden",
    title: "一統天下・奉孝在側",
    desc: "郭嘉未死於北征之後。赤壁拒連環而反燒東吳，曹操親收荊揚，一統南北。奉孝仍在帳中，笑謂主公不負許都之約。",
    requireFlags: ["guojia_alive", "fire_ready", "chibi_victory", "unified"]
  },
  events: [
    {
      id: "wuchao_raid",
      stage: 1,
      year: 200,
      character: "許攸",
      dialogue: "許攸由袁紹個營走過嚟投靠，喺營帳出面叩頭話：「袁紹啲軍需物資全部喺烏巢，守將淳于瓊好鍾意飲酒。今晚如果派輕騎兵靜靜雞偷襲，官渡個圍可以即刻解開；如果猶豫到天光，我條命就玩完喇。」",
      requireFlags: [],
      choices: [
        {
          text: "親率輕騎，夜襲烏巢",
          effect: { army: 8, people: 0, food: 14, prestige: 12 },
          setFlags: ["wuchao_raid"],
          nextEventId: "wuhuan_campaign"
        },
        {
          text: "疑其反間，固守官渡",
          effect: { army: -8, people: -4, food: -12, prestige: -6 },
          setFlags: ["wuchao_refused"],
          nextEventId: "wuhuan_campaign"
        },
        {
          text: "分兵劫糧，主力不離大營",
          effect: { army: 2, people: 0, food: 6, prestige: 4 },
          setFlags: ["wuchao_partial"],
          nextEventId: "wuhuan_campaign"
        }
      ]
    },
    {
      id: "wuhuan_campaign",
      stage: 2,
      year: 207,
      character: "郭嘉",
      dialogue: "袁紹啲敗兵走去投靠烏桓，邊境禍患未完。郭嘉力主派輕兵出盧龍塞，趁柳城冇防備去偷襲；班將領就全部話路途咁遠、糧草難運，應該穩陣啲慢慢圖謀。",
      requireFlags: [],
      choices: [
        {
          text: "從奉孝之計，輕兵襲柳城",
          effect: { army: 8, people: -4, food: -8, prestige: 8 },
          setFlags: ["wuhuan_victory"],
          nextEventId: "guojia_illness"
        },
        {
          text: "持重不進，先穩幽冀",
          effect: { army: 0, people: 4, food: 6, prestige: -4 },
          setFlags: ["wuhuan_delay"],
          nextEventId: "guojia_illness"
        }
      ]
    },
    {
      id: "guojia_illness",
      stage: 2,
      year: 207,
      character: "郭嘉",
      dialogue: "奉孝吐血起唔到身，依然挨住張矮枱講：「向南征伐嘅時機，一閃即逝。」但大夫就話，如果再騎馬奔波勞碌，呢條命過唔到十日。主公應該點樣揀？",
      requireFlags: [],
      choices: [
        {
          text: "暫緩南征，延醫調養奉孝",
          effect: { army: -4, people: 6, food: -4, prestige: -4 },
          setFlags: ["guojia_alive"],
          nextEventId: "chibi_chain"
        },
        {
          text: "扶病從軍，急進江南",
          effect: { army: 6, people: -6, food: -8, prestige: 6 },
          setFlags: ["guojia_dead"],
          nextEventId: "chibi_chain"
        }
      ]
    },
    {
      id: "chibi_chain",
      stage: 3,
      year: 208,
      character: "龐統",
      dialogue: "龐統進言：「曹軍唔熟水戰，如果用鐵鏈鎖埋啲船，就會好似行平地咁，避得開風浪。」營帳入面亦有人細細聲講：江上面好大風，鎖埋一齊最驚火攻。",
      requireFlags: [],
      choices: [
        {
          text: "採納連環，穩固水寨",
          effect: { army: 6, people: 0, food: 4, prestige: 4 },
          setFlags: ["chain_linked"],
          nextEventId: "chibi_fire"
        },
        {
          text: "拒連環，分船以防火攻",
          effect: { army: -4, people: 0, food: -4, prestige: -2 },
          setFlags: ["fire_ready"],
          nextEventId: "chibi_fire"
        },
        {
          text: "連舟而不鎖死，急時可拆",
          effect: { army: 2, people: 0, food: 0, prestige: 2 },
          setFlags: ["chain_flexible"],
          nextEventId: "chibi_fire"
        }
      ]
    },
    {
      id: "chibi_fire",
      stage: 3,
      year: 208,
      character: "程昱",
      dialogue: "東南風起，東吳啲火船順住風吹過嚟。程昱急住入營帳：「鎖埋一齊啲船，最驚一把火燒著，主公係解開鐵鏈向西撤退，定係掉轉頭燒返佢哋個營？」",
      requireFlags: [],
      choices: [
        {
          text: "將計就計，縱火反攻東吳",
          effect: { army: 10, people: -4, food: -6, prestige: 14 },
          setFlags: ["chibi_victory"],
          nextEventId: "imperial_title"
        },
        {
          text: "解索撤往華容，保全根本",
          effect: { army: -12, people: -4, food: -8, prestige: -12 },
          setFlags: ["chibi_retreat"],
          nextEventId: "imperial_title"
        },
        {
          text: "固守水寨，以強弩拒火船",
          effect: { army: -8, people: -6, food: -4, prestige: -6 },
          setFlags: ["chibi_hold"],
          nextEventId: "imperial_title"
        }
      ]
    },
    {
      id: "imperial_title",
      stage: 4,
      year: 219,
      character: "夏侯惇",
      dialogue: "夏侯惇帶住班群臣進言：「主公功德咁高，漢朝氣數已盡，請登基做皇帝，安撫天下。主公如果唔答應，點可以服眾？」",
      requireFlags: [],
      choices: [
        {
          text: "受禪稱帝，建號於鄴",
          effect: { army: 4, people: -10, food: 0, prestige: 12 },
          setFlags: ["proclaimed_emperor"],
          nextEventId: "unify_push"
        },
        {
          text: "終身不稱帝，願為周文王",
          effect: { army: 0, people: 8, food: 0, prestige: 6 },
          setFlags: ["declined_empire"],
          nextEventId: "unify_push"
        }
      ]
    },
    {
      id: "unify_push",
      stage: 4,
      year: 220,
      character: "賈詡",
      dialogue: "賈詡獻計：「江南未平定，如果奉孝仲喺度，實會請命趁佢哋內部有牙齒印，一鼓作氣收復荊州同揚州。主公想用盡全國力量向南打，定係安頓好北方先，留返畀後世？」",
      requireFlags: [],
      choices: [
        {
          text: "親率大軍南下，一統南北",
          effect: { army: 8, people: 4, food: -12, prestige: 12 },
          setFlags: ["unified"],
          nextEventId: null
        },
        {
          text: "分陝而治，先安北方",
          effect: { army: 2, people: 6, food: 8, prestige: 2 },
          setFlags: ["north_settled"],
          nextEventId: null
        }
      ]
    }
  ]
};
