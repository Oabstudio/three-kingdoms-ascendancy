/* 劉備線・赤壁之戰。事件按 ID 登記入路線，唔覆蓋成條路線。 */
(function () {
  var kit = window.LIUBEI;
  var opt = kit.opt;
  var wake = kit.wake;
  kit.registerEvents([
{
        id: "p10_battle",
        stage: 10,
        year: 208,
        face: "cao",
        needsAdvisor: true,
        character: "劉備",
        title: "赤壁開打",
        grief: {
          mourning: {
            dialogue: "赤壁水面塞滿晒船。你身邊少咗一個兄弟，落令都慢啲。你可以放火、同曹操正面打水戰，或者夜晚去偷襲烏林。你依家點樣開打，收尾就按呢場仗算。"
          },
          broken: {
            title: "你想自己跳上船",
            dialogue: "兩個兄弟都唔喺船上面，火光一照你就想跳過去。周瑜叫你等軍令，你可以跟住聯軍計劃行，或者畀怒火帶住你衝去最前面。",
            choices: [
              opt("照聯軍計劃放火", { army: -600, food: -1, prestige: 1 }, "p10_fire"),
              opt("悲憤跳去最前", { army: -1200, prestige: -2 }, null, { ending: "liubei_grief" })
            ]
          }
        },
        setControl: { chibi: "contested" },
        dialogue: "赤壁水面塞滿晒船。你可以放火、同曹操正面打水戰，或者夜晚去偷襲烏林。你依家點樣開打，收尾就按呢場仗算，唔好到時改口。",
        choices: [
          opt("放火燒連環", { army: -800, food: -2, prestige: 2 }, "p10_fire", { flags: ["opened_fire"], hardLine: "food" }),
          opt("正面打水戰", { army: -1500, people: -1, prestige: 1 }, "p10_melee", { flags: ["opened_melee"], hardLine: "food" }),
          opt("夜襲烏林", { army: -700, food: 1, prestige: 1 }, "p10_raid", { flags: ["opened_raid"], hardLine: "food" })
        ]
      },
{
        id: "p10_fire",
        stage: 10,
        year: 208,
        face: "cao",
        special: "attack",
        character: "周瑜",
        title: "火起",
        dialogue: "啲火船黐實曹操啲連環船。如果風勢順，就可以燒到盡；你亦可以燒一陣就收手，留返啖氣返江夏。",
        choices: [
          opt("順風燒盡曹營", { army: -400, prestige: 2, food: -1 }, "p10_end", {
            flags: ["fire_attack"],
            hardLine: "food",
            death: { name: "徐庶", battle: "赤壁順風火攻", next: "die_xu_fire", chance: 0.1 }
          }),
          opt("燒一陣就收兵", { army: 100, people: 1, food: -1 }, "p10_end", { flags: ["fire_short"] })
        ]
      },
{
        id: "p10_melee",
        stage: 10,
        year: 208,
        face: "cao",
        special: "attack",
        character: "張飛",
        title: "船撞船",
        dialogue: "船邊撞埋船邊，張飛已經跳咗過去。你可以死戰到底、退返江夏，或者再衝多一次去到盡。",
        whenGone: {
          "張飛": {
            character: "劉備",
            dialogue: "船邊撞埋船邊，張飛已經戰死咗，冇人跳得過去。你可以死戰到底、退返江夏，或者再衝多一次。"
          }
        },
        choices: [
          opt("死戰，等後隊接應", { army: -900, prestige: 1 }, "p10_end", {
            flags: ["bitter_fight"],
            death: { name: "張飛", battle: "赤壁船撞船", next: "die_chibi_fei", chance: 0.25 }
          }),
          opt("頂唔住，想退返江夏", { army: 200, people: 1, prestige: -1 }, "p10_death", { flags: ["fell_back"] }),
          opt("再衝一次，去到盡", { army: -1800, people: -1, food: -1 }, "p10_death", {
            flags: ["died_fighting"],
            death: { name: "關羽", battle: "赤壁死戰", next: "die_chibi_guan", chance: 0.4 }
          })
        ]
      },
{
        id: "p10_raid",
        stage: 10,
        year: 208,
        face: "cao",
        special: "attack",
        character: "趙雲",
        title: "烏林夜襲",
        dialogue: "趙雲帶住你靜靜雞摸入烏林，糧營一亂，曹軍就會自己踩自己；不過你亦有機會摸入去先中埋伏。",
        whenGone: {
          "趙雲": {
            character: "劉備",
            dialogue: "趙雲已經戰死咗，摸入烏林要你自己帶隊，糧營一亂，曹軍就會自己踩自己；不過你亦有機會摸入去先中埋伏。"
          }
        },
        choices: [
          opt("燒糧營，趁亂收功", { army: -300, food: 3, prestige: 2 }, "p10_end", { flags: ["raid_success"], map: { wulin: "liubei" } }),
          opt("中伏，硬打出返來", { army: -1200, prestige: -1 }, "p10_end", {
            flags: ["raid_ambushed"],
            death: { name: "張遼", battle: "烏林中伏", next: "die_liao_ambush", chance: 0.3 }
          }),
          opt("衝到最前，唔再退", { army: -1600, people: -1 }, "p10_death", {
            flags: ["died_fighting"],
            death: { name: "趙雲", battle: "烏林夜襲", next: "die_chibi_zhao", chance: 0.35 }
          })
        ]
      },
{
        id: "p10_end",
        stage: 10,
        year: 208,
        character: "劉備",
        title: "江上收科",
        dialogue: "火光同嗌喊聲都慢落嚟，呢場仗點樣開打已經過去，收尾就計到呢度，唔好到時改口唔認數。",
        voice: [
          { hasFlags: ["fire_attack"], dialogue: "啲火船已經黐實連環船，曹營燒成一條火龍，呢場仗係火攻收尾，唔好再改口。" },
          { hasFlags: ["fire_short"], dialogue: "火著咗一陣你就收兵，江上面未燒晒，亦未見成軍崩潰，呢場仗唔好改口話係火攻大勝。" },
          { hasFlags: ["raid_success"], dialogue: "烏林糧營已經亂晒，曹軍自己踩自己，呢場仗係夜襲收尾，唔好再改口。" },
          { hasFlags: ["raid_ambushed"], dialogue: "你摸入烏林，先中埋伏再殺返出嚟，糧營雖然亂過，但唔好話係大勝。" },
          { hasFlags: ["bitter_fight"], dialogue: "船邊撞過船邊，火光同嗌喊聲都慢落嚟。你冇放火燒連環船，亦冇夜晚去偷襲烏林，呢場仗係江上面正面硬撼，收尾就按呢個算。" }
        ],
        choices: [
          opt("火攻收科，睇住北軍崩潰", { army: -200, prestige: 1 }, "p14_order", {
            flags: ["claimed_fire"],
            needFlags: ["fire_attack"],
            map: { chibi: "allied", wulin: "allied" },
            afterLine: { who: "劉備", text: "江上火已收科。殘軍不走大路，改入華容小道。追，定唔追，下一場我定。" }
          }),
          opt("先收兵回江夏，唔即刻追", { people: 1, food: 1 }, null, {
            ending: "liubei_east_wind",
            needFlags: ["fire_attack"],
            unlockCard: true
          }),
          opt("收到呢度，兩邊都未追盡", { people: 1, prestige: 1 }, "p15_ash", {
            needFlags: ["fire_short"]
          }),
          opt("退守江夏，保住城", { army: 300, people: 1, prestige: -1 }, null, {
            ending: "liubei_retreat",
            flags: ["fell_back"],
            needFlags: ["fire_short"],
            here: "jiangxia",
            map: { chibi: "cao", jiangxia: "liubei" }
          }),
          opt("夜襲得手，收埋呢一仗", { people: 1, food: 1, prestige: 1 }, "p14_order", {
            flags: ["claimed_raid"],
            needFlags: ["raid_success"],
            map: { wulin: "allied", chibi: "allied" },
            afterLine: { who: "劉備", text: "烏林夜襲已收科。曹操殘騎改走華容泥路。截，定唔截，下一場我定。" }
          }),
          opt("先收兵回江夏，唔即刻追", { people: 1, food: 1 }, null, {
            ending: "liubei_raid",
            needFlags: ["raid_success"],
            unlockCard: true
          }),
          opt("收到呢度，兩邊都未追盡", { people: 1, prestige: 1 }, "p15_ash", {
            needFlags: ["raid_ambushed"]
          }),
          opt("退守江夏，保住城", { army: 300, people: 1, prestige: -1 }, null, {
            ending: "liubei_retreat",
            flags: ["fell_back"],
            needFlags: ["raid_ambushed"],
            here: "jiangxia",
            map: { chibi: "cao", jiangxia: "liubei" }
          }),
          opt("江面未分勝負，先收到呢度", { prestige: 1 }, "p15_ash", {
            needFlags: ["bitter_fight"]
          }),
          opt("退守江夏，保住城", { army: 300, people: 1, prestige: -1 }, null, {
            ending: "liubei_retreat",
            flags: ["fell_back"],
            needFlags: ["bitter_fight"],
            here: "jiangxia",
            map: { chibi: "cao", jiangxia: "liubei" }
          }),
          opt("收到呢度，兩邊都未追盡", { people: 1, prestige: 1 }, null, {
            ending: "liubei_true",
            hideFlags: ["fire_attack", "fire_short", "raid_success", "raid_ambushed", "bitter_fight"]
          })
        ]
      },
{
        id: "p10_death",
        stage: 10,
        year: 208,
        special: "fork",
        character: "劉備",
        title: "火海邊緣",
        dialogue: "啲火已經燒到埋你腳邊，你可以死喺度，或者最後一刻退返江夏。赤壁贏定輸，就睇呢一步。",
        choices: [
          opt("死喺船頭，唔再退", { army: -600, people: -1, food: -1 }, null, { ending: "liubei_death_battle", flags: ["died_fighting"] }),
          opt("最後一刻退返江夏", { army: 200, people: 1, prestige: -1 }, null, { ending: "liubei_retreat", flags: ["fell_back"], here: "jiangxia", map: { chibi: "cao", jiangxia: "liubei" } })
        ]
      },
wake("die_xu_fire", 10, 208, "徐庶火攻戰死", "順風火一著起，徐庶隻船黐得太近，人冇再返到去後隊。", "p10_end", "少咗軍師，逼住改打法"),
wake("die_chibi_fei", 10, 208, "張飛撞船戰死", "船邊撞埋一齊，張飛跳咗過去就冇再跳返嚟。", "p10_end", "兄弟暴怒，反撲一陣"),
wake("die_chibi_guan", 10, 208, "關羽死戰戰死", "關羽再衝多一次，去到火燒到最盡嗰度，冇再退過。", "p10_death", "兄弟暴怒，反撲一陣"),
wake("die_liao_ambush", 10, 208, "張遼中伏戰死", "張遼摸入烏林先中埋伏，未硬打出返嚟之前已經跌低咗。", "p10_end", "少咗佢，逼住改打法"),
wake("die_chibi_zhao", 10, 208, "趙雲夜襲戰死", "趙雲衝到烏林最前面，冇人跟得切。", "p10_death", "少咗子龍，逼住改打法")
  ]);
})();
