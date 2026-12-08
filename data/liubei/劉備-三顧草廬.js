/* 劉備線・三顧草廬。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var instead = kit.instead;
  kit.registerEvents([
{
        id: "p2_visits",
        stage: 2,
        year: 207,
        character: "諸葛亮",
        title: "三顧草廬",
        dialogue: "你第三次行到草廬門口。入面有人彈緊琴，度門仲未開。",
        entryCheck: {
          tests: [
            { stat: "people", gte: 60 },
            { stat: "prestige", gte: 55 }
          ],
          pass: {
            setFlags: ["zhuge_accept"],
            addRoster: ["諸葛亮"],
            dialogue: "諸葛亮打開門，望完你身後嗰班肯跟你嘅街坊，佢收起把扇：「新野真係有人信你，個名亦穩陣。好啦 ! 我出山。」",
            choices: [
              opt("請孔明即刻睇曹操點打", { army: 100, people: 1, food: -2, prestige: 2 }, "p2_plan", { flags: ["listen_zhuge"], holdStep: 4, policyLabel: "準備・請賢完成" }),
              opt("請佢先安頓新野百姓", { people: 2, food: 2, prestige: 1 }, "p2_plan", {
                flags: ["listen_zhuge"],
                policyLabel: "準備・請賢完成",
                afterLine: { who: "諸葛亮", text: "安頓百姓，亦係新野要做嘅準備。請賢，我認。" }
              })
            ]
          },
          fail: {
            setFlags: ["zhuge_refused"],
            special: "recruit",
            dialogue: "諸葛亮擰晒頭：「我出山要睇新野有冇人信你，同你個名立咗未。而家街坊未跟得實，個名亦未穩。呢度門我唔開住。」",
            choices: [
              opt("轉去請龐統", { people: 1, prestige: 2 }, "p2_other", {
                recruit: "龐統",
                add: ["龐統"],
                flags: ["alt_advisor"],
                fallback: instead("龐統已喺營，改聽佢講一條險計", { prestige: 2, food: -1 }, ["pangtong_trick"])
              }),
              opt("去請徐庶落場", { people: 2, prestige: 1 }, "p2_other", {
                recruit: "徐庶",
                add: ["徐庶"],
                flags: ["alt_advisor"],
                fallback: instead("徐庶已喺營，改請佢巡城", { army: 200, people: 1 }, ["xushu_patrol"])
              }),
              opt("唔請人，兄弟自己頂", { army: 200, prestige: 1 }, "p2_brothers", { flags: ["brothers_only"] })
            ]
          }
        },
        choices: [
          opt("再敲一次門", {}, null)
        ]
      },
{
        id: "p2_revisit",
        stage: 2,
        year: 207,
        character: "諸葛亮",
        title: "改日再訪",
        dialogue: "你照返之前嘅約定，再上隆中。諸葛亮企喺門口：「你爭嗰一截，依家補返未？度門開唔開，我依然要睇新野有冇人信你，同你個名立咗未。得呢一次機會。」",
        choices: [
          opt("再貼安民榜，把名做響", { army: 300, people: 2, food: 2, prestige: 1 }, "p2_visits", {
            policy: { track: "anmin", delta: 1 },
            policyLabel: "準備・安民 +1",
            reopenZhuge: true,
            afterLine: { who: "司馬徽", text: "榜同稅連住做，個名先會響。呢一步係安民。" }
          }),
          opt("直接再敲草廬門", {}, "p2_visits", {
            reopenZhuge: true,
            afterLine: { who: "劉備", text: "糧已留下，而家再敲一次。" }
          })
        ]
      },
{
        id: "p2_plan",
        stage: 2,
        year: 207,
        character: "諸葛亮",
        title: "孔明出計",
        requireFlags: ["zhuge_accept"],
        dialogue: "孔明喺個沙盤度畫咗兩條路。曹操話咁快就殺到埋嚟，新野呢邊，一係準備放把火燒咗佢，一係即刻收埋晒啲糧草先。",
        choices: [
          opt("照佢講，先備火攻", { army: -200, food: -3, prestige: 2 }, "p2_ready", {
            flags: ["fire_ready"],
            holdStep: 5,
            policy: { track: "beizhan", delta: 1 },
            policyLabel: "準備・備戰 +1",
            afterLine: { who: "諸葛亮", text: "火先備住。呢一步係備戰。" }
          }),
          opt("先囤糧，火可以遲一遲", { army: 300, people: 1, food: 6, prestige: 1 }, "p2_ready", {
            flags: ["grain_first"],
            afterLine: { who: "諸葛亮", text: "糧入倉，唔損你備戰。火可以後補，但要記住仲未備。" }
          })
        ]
      },
{
        id: "p2_other",
        stage: 2,
        year: 207,
        special: "recruit",
        character: "司馬徽",
        title: "草廬之後",
        requireFlags: ["zhuge_refused"],
        dialogue: "你帶住新請嘅人返新野。水鏡先生喺路口等你。你可以留低佢、請法正幫手出謀獻策，或者上山寨。",
        choices: [
          opt("請水鏡先生留低指點", { people: 1, food: -1, prestige: 2 }, "p2_ready", {
            recruit: "司馬徽",
            add: ["司馬徽"],
            flags: ["sima_stays"],
            fallback: instead("水鏡已喺營，改聽佢再講半句", { prestige: 2 }, ["sima_hint"])
          }),
          opt("再請法正出計", { food: 2, prestige: 1 }, "p2_ready", {
            recruit: "法正",
            add: ["法正"],
            flags: ["alt_advisor"],
            fallback: instead("法正已喺營，改用佢嘅舊路", { food: 4, prestige: 1 }, ["fazheng_road"])
          }),
          opt("去山寨，只請一個", { food: -1, prestige: 1 }, "p2_wild", { flags: ["seek_wild"] })
        ]
      },
{
        id: "p2_wild",
        stage: 2,
        year: 207,
        special: "recruit",
        character: "劉備",
        title: "山寨奇人",
        requireFlags: ["zhuge_refused"],
        dialogue: "西山寨門半開。手上有火藥味嘅匠人叫李鐵，掛住酒葫蘆嘅叫胡三。兩個對望一眼，話寨裡只放一個人跟你走。另一個要留低守寨。",
        choices: [
          opt("請李鐵出山整火器", { army: 200, food: -2, prestige: 1 }, "p2_ready", {
            recruit: "李鐵",
            add: ["李鐵"],
            flags: ["wild_path", "got_liti"],
            fallback: instead("李鐵入唔到營，改叫人再整一輪火雷", { prestige: 1, food: -1 }, ["liti_more"])
          }),
          opt("請胡三帶住酒同怪招", { people: 1, prestige: 2, food: -1 }, "p2_ready", {
            recruit: "胡三",
            add: ["胡三"],
            flags: ["wild_path", "got_husan"],
            fallback: instead("胡三入唔到營，改聽人再講一招", { prestige: 2 }, ["husan_more"])
          }),
          opt("兩個都唔請，掩門返去", { army: 100, prestige: 1 }, "p2_ready", { flags: ["left_camp"] })
        ]
      },
{
        id: "p2_brothers",
        stage: 2,
        year: 207,
        character: "張飛",
        title: "兄弟自己頂",
        requireFlags: ["zhuge_refused"],
        dialogue: "草廬度門掩返埋。你冇再請人。關羽、張飛、趙雲圍埋喺你身邊。下一場仗冇人幫你出計。",
        choices: [
          opt("叫兄弟聽令", { army: 300, prestige: 1 }, "p2_ready", { flags: ["brothers_ready"] }),
          opt("自己默好打法", { army: 200, food: 1 }, "p2_ready"),
          opt("再望一眼草廬，門還係關", { people: 1, prestige: 1 }, "p2_ready", { flags: ["looked_back"] })
        ]
      },
{
        id: "p2_ready",
        stage: 2,
        year: 208,
        character: "趙雲",
        title: "曹軍探子",
        dialogue: "趙雲捉到隻曹操探子。個探子話大軍已經過咗河，新野係頭啖湯。你點處置佢，博望坡就點開波。",
        choices: [
          opt("放佢走，叫佢帶話：新野有備", { people: 2, prestige: -1 }, null, {
            flags: ["spared_spy"],
            holdStep: 6,
            policy: { track: "beizhan", delta: 1 },
            policyLabel: "準備・備戰 +1",
            afterLine: { who: "趙雲", text: "話帶出去：新野有備。呢一步係備戰。" }
          }),
          opt("斬佢立威", { army: 100, people: -2, prestige: 3 }, null, {
            flags: ["killed_spy"],
            policy: { track: "beizhan", delta: -1 },
            policyLabel: "準備・備戰 -1",
            afterLine: { who: "趙雲", text: "人頭可立威，但『新野有備』呢句就傳唔出去。備戰退咗一步。準備未散，要靠後手補。" }
          }),
          opt("問出糧道再放人", { army: 200, food: 5, prestige: 1 }, null, {
            flags: ["spy_grain"],
            afterLine: { who: "趙雲", text: "糧道問到，但未叫做把『有備』傳出去。" }
          })
        ]
      }
  ]);
})();
