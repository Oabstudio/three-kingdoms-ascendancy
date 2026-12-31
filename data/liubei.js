/* 劉備劇本：由新野起家，到赤壁之戰收科。 */
(function () {
  function opt(text, effect, next, extra) {
    extra = extra || {};
    var choice = {
      text: text,
      effect: effect || {},
      setFlags: extra.flags || [],
      addRoster: extra.add || [],
      removeRoster: extra.remove || [],
      nextEventId: next || null
    };
    if (extra.ending) choice.endingId = extra.ending;
    if (extra.recruit) choice.recruit = extra.recruit;
    if (extra.map) choice.setControl = extra.map;
    if (extra.here) choice.setHere = extra.here;
    if (extra.fallback) choice.fallback = extra.fallback;
    if (extra.hold) choice.hold = extra.hold;
    if (extra.need) choice.need = extra.need;
    if (extra.ifGone) choice.ifGone = extra.ifGone;
    if (extra.holdStep) choice.holdStep = extra.holdStep;
    if (extra.holdDone) choice.holdDone = true;
    if (typeof extra.setArmy === "number") choice.setArmy = extra.setArmy;
    if (extra.skipIfFlags) choice.skipIfFlags = extra.skipIfFlags;
    if (extra.needFlags) choice.needFlags = extra.needFlags;
    if (extra.hideFlags) choice.hideFlags = extra.hideFlags;
    if (typeof extra.anminBelow === "number") choice.anminBelow = extra.anminBelow;
    if (typeof extra.armyBelow === "number") choice.armyBelow = extra.armyBelow;
    if (extra.policy) choice.policy = extra.policy;
    if (extra.policyLabel) choice.policyLabel = extra.policyLabel;
    if (extra.afterLine) choice.afterLine = extra.afterLine;
    if (extra.afterLines) choice.afterLines = extra.afterLines;
    if (extra.c15Route) choice.c15Route = true;
    if (extra.c15Discord) choice.c15Discord = true;
    if (extra.guardGranary) choice.guardGranary = true;
    if (extra.hardLine) choice.hardLine = extra.hardLine;
    if (extra.crisis) choice.crisis = extra.crisis;
    if (extra.reopenZhuge) choice.reopenZhuge = true;
    if (extra.gateGroup) choice.gateGroup = extra.gateGroup;
    if (extra.jlKind) choice.jlKind = extra.jlKind;
    if (extra.deathRoll) choice.deathRoll = extra.deathRoll;
    if (extra.guanDecide) choice.guanDecide = true;
    if (extra.feiGate) choice.feiGate = true;
    if (extra.meet) choice.meet = extra.meet;
    if (extra.hideWhenDead) choice.hideWhenDead = true;
    if (extra.unlockCard) choice.unlockCard = true;
    if (extra.death && extra.death.name) {
      choice.deathChance = typeof extra.death.chance === "number" ? extra.death.chance : 0.1;
      choice.deathTarget = extra.death.name;
      choice.deathBattle = extra.death.battle || "";
      choice.deathNext = extra.death.next || "";
      if (extra.death.holdNext) choice.deathHoldNext = extra.death.holdNext;
    }
    if (extra.routeLiving && extra.routeLiving.name) {
      choice.routeLiving = {
        name: extra.routeLiving.name,
        yes: extra.routeLiving.yes || "",
        no: extra.routeLiving.no || ""
      };
    }
    if (extra.clear) choice.clearFlags = extra.clear.slice();
    if (extra.needAny) choice.needAnyFlags = extra.needAny.slice();
    if (extra.nextIf) choice.nextIf = extra.nextIf;
    if (extra.hideUnlessLiving) choice.hideUnlessLiving = extra.hideUnlessLiving;
    if (extra.untilFlags && extra.untilFlags.while && extra.untilFlags.until) {
      choice.untilFlags = {
        while: extra.untilFlags.while.slice(),
        until: extra.untilFlags.until.slice()
      };
    }
    if (extra.effectIf) choice.effectIf = extra.effectIf;
    if (extra.fork && typeof extra.fork.chance === "number") {
      choice.fork = {
        chance: extra.fork.chance,
        failNext: extra.fork.failNext || "",
        failFlags: extra.fork.failFlags ? extra.fork.failFlags.slice() : []
      };
    }
    return choice;
  }

  /* 戰死之後先悼念，或者叫餘部改打法，再駁返原定下一關。 */
  function wake(id, stage, year, title, line, nextId, rageText, mournText) {
    return {
      id: id,
      stage: stage,
      year: year,
      special: "fork",
      character: "劉備",
      title: title,
      dialogue: line,
      choices: [
        opt(mournText || "營中悼念，先收殮", { people: -1, prestige: 1 }, nextId, { flags: ["mourn_" + id] }),
        opt(rageText, { army: -200, prestige: 1 }, nextId, { flags: ["rage_" + id] })
      ]
    };
  }

  function instead(text, effect, flags) {
    return {
      text: text,
      effect: effect || {},
      setFlags: flags || [],
      addRoster: [],
      removeRoster: []
    };
  }

  /* 要嘅人唔喺班底時，成條選項換走。 */
  function gone(text, effect, next, extra) {
    extra = extra || {};
    var alt = {
      text: text,
      effect: effect || {},
      nextEventId: next,
      setFlags: extra.flags || [],
      addRoster: extra.add || [],
      removeRoster: extra.remove || []
    };
    if (extra.lock) alt.lock = true;
    if (extra.death) alt.death = extra.death;
    if (extra.hold) alt.hold = extra.hold;
    if (extra.need) alt.need = extra.need;
    if (extra.ifGone) alt.ifGone = extra.ifGone;
    if (extra.map) alt.setControl = extra.map;
    if (extra.ending) alt.endingId = extra.ending;
    if (typeof extra.setArmy === "number") alt.setArmy = extra.setArmy;
    return alt;
  }

  var xinyeHold = {
    needFlags: ["xinye_hold_ready"],
    success: "p4_hold_win",
    fail: "p4_stand",
    setFlags: ["held_xinye"]
  };

  var army0 = { id: "liubei_army_0", category: "death", title: "全軍覆沒", epithet: "未見火光，全軍已盡", desc: "兵打到一個人都冇剩。未見到赤壁火光，你已經死喺亂軍入面。" };
  var army100 = { id: "liubei_army_100", category: "death", title: "軍餉崩潰", epithet: "人多過糧，未開戰自己先散", desc: "兵多到八萬，船未開出江夏，糧餉先爆。自己人嘈完，仗就打唔成。" };
  var people0 = { id: "liubei_people_0", category: "death", title: "百姓散晒", epithet: "使君再喚，街坊已經走清", desc: "街坊唔再跟你走。長坂同江夏都冇人幫你擋，隊伍自己散。" };
  var people100 = { id: "liubei_people_100", category: "glory", title: "百姓擁你", epithet: "一槍未開，班街坊夾硬推你做大佬", desc: "逃難嘅人都肯叫你一聲使君。未打赤壁，民心已經幫你站穩江夏。" };
  var food0 = { id: "liubei_food_0", category: "death", title: "糧盡兵散", epithet: "倉空之後，軍未動已散", desc: "飯都冇得食，軍隊自己散。赤壁未開打，你已經輸喺糧倉。" };
  var food100 = { id: "liubei_food_100", category: "glory", title: "糧足可戰", epithet: "米夠開船，敵我都睇住你嘅倉", desc: "糧倉滿到可以開船。你用米同乾糧撐住聯軍，先有資格談火攻。" };
  var prestige0 = { id: "liubei_prestige_0", category: "death", title: "威望墜地", epithet: "名一臭，江東同舊部都唔再聽", desc: "江東唔信你，舊部都唔想再聽令。名一臭，赤壁就冇你份。" };
  var prestige100 = { id: "liubei_prestige_100", category: "glory", title: "威名過江", epithet: "個名過咗江，亦招來更多探子", desc: "個名過咗江。孫權肯見你，曹操都要多派探子，呢份威望就係你嘅本錢。" };
  var eastWind = { id: "liubei_east_wind", category: "glory", title: "借東風火攻破曹", epithet: "借刀放火界KOL", desc: "東風一到，火船貼住連環。曹營燒成一條火龍，你同江東一齊睇住北軍崩潰。", requireFlags: ["claimed_fire"] };
  var raid = { id: "liubei_raid", category: "glory", title: "赤壁奇襲大勝", epithet: "正經仗唔打，專做偷米老鼠", desc: "你揀咗夜襲烏林，唔同人硬碰硬。糧營先亂，曹軍自己踩自己，赤壁以奇襲收科。", requireFlags: ["claimed_raid"] };
  var retreat = { id: "liubei_retreat", category: "death", title: "兵敗退守江夏", epithet: "江上未守住，只保得返城門", desc: "江上頂唔住。你帶住殘兵退返江夏，城門還開，但赤壁呢一仗你輸咗。", requireFlags: ["fell_back"] };
  var deathBattle = { id: "liubei_death_battle", category: "death", title: "戰死沙場", epithet: "船未回岸，人已留喺火裡", desc: "你衝入火海唔再退。船沉之前，軍中都見到你仲企喺船頭。", requireFlags: ["died_fighting"] };
  var truth = { id: "liubei_true", category: "glory", title: "江面未分勝負", epithet: "踢完半場當完場，自己吹雞收工", desc: "火光停咗，兩邊都未追盡。你仲守住江夏，赤壁只係打完上半場。" };
  var noAdvisor = { id: "liubei_no_advisor", category: "death", title: "冇軍師敗亡", epithet: "帳裡冇人出計，令未出已亂", desc: "帳裡一個能出計嘅人都冇。要出計嘅一程，冇軍師獻策，令出唔到，前軍自己亂。你敗喺冇人獻策，唔係敗喺兵力。" };
  var moodBreak = { id: "liubei_mood_break", category: "death", title: "情緒崩潰", epithet: "兄弟倒得太密，令下唔出", desc: "關羽、張飛、趙雲倒得太密。你企喺營中，令都下唔出。呢仗唔再係打仗，係你自己先崩。" };
  var griefEnd = { id: "liubei_grief", category: "death", title: "悲憤失算", epithet: "血未乾就衝出去，輸喺怒", desc: "兄弟嘅血未乾，你就揮軍衝出去。曹軍等緊呢一下。你輸喺自己嘅怒，唔係輸喺兵力。" };
  var warlord = { id: "liubei_warlord", category: "path", title: "西南軍閥", epithet: "仁義道德派完街坊，轉頭西南做土皇帝", desc: "你同張飛講明：佢帶十萬人向東南引開曹操，之後返到江陵。你佔住江陵同武陵，沙摩柯嘅人跟住你。曹操後路一斷就崩，周瑜喺江上收成。東吳同你翻臉。你守住西南，靠結拜同刀，兄弟仲喺你身邊。", addRoster: ["張飛"] };
  var liedBrother = { id: "liubei_lied_brother", category: "path", title: "兄弟唔認", epithet: "十萬人作餌，細佬最後一個知", desc: "你冇同張飛講穿，只話去江夏就有糧。十萬人被衝散之後，佢先知自己係餌。江陵同武陵你守住，曹操崩咗，東吳同你翻臉。張飛人未死，但唔再入你帳，亦唔再叫你大哥。" };
  var wuxiGrudge = { id: "liubei_wuxi_grudge", category: "path", title: "五溪記仇", epithet: "趁山洪搶倉，五溪過後記仇", desc: "你趁山洪搶過五溪嘅倉。沙摩柯帶你打下江陵，事後帶人返山，武陵唔再歸你。江陵你守住，曹操後路斷咗，東吳同你翻臉。你喺江陵做西南一邊嘅主，五溪記仇。", addRoster: ["張飛"], removeRoster: ["沙摩柯"], setControl: { wuling: "man" }, removeIfFlags: [{ flags: ["lied_to_people"], names: ["張飛"] }] };
  var emptyHands = { id: "liubei_empty_hands", category: "death", title: "兩頭落空", epithet: "兩頭都空，只剩山裡一個臭名", desc: "你斷過曹操嘅糧，但江陵你冇守住。百姓已經散，東吳亦唔再當你係盟友。你退回武陵山裡，只剩蠻兵，同一個臭咗嘅名。" };
  var cityFire = { id: "liubei_city_fire", category: "glory", title: "帶城破曹", epithet: "城還在，江上照樣做借刀放火界KOL", desc: "新野仲係你嘅。你帶住自己座城嘅米同兵上聯盟嘅船。東風一到，火船貼住連環，曹營燒成一條火龍。你同江東一齊睇住北軍崩潰，之後你返到自己嘅城。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var cityRaid = { id: "liubei_city_raid", category: "glory", title: "帶城夜襲", epithet: "個竇都未穿，半夜先去偷人飯盒", desc: "新野仲係你嘅。你帶住自己嘅兵夜襲烏林，糧營先亂，曹軍自己踩自己。赤壁以奇襲收科。仗打完，你仲有座城可以返。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var cityRetreat = { id: "liubei_city_retreat", category: "death", title: "城還在", epithet: "輸到甩褲返屋企，塊招牌仲死頂掛喺度", desc: "江上頂唔住。你帶住殘兵退返新野。赤壁呢一仗你輸咗，城門還開，新野仲係你嘅。", setHere: "xinye", setControl: { xinye: "liubei", chibi: "cao" } };
  eastWind.alts = [{ flags: ["held_xinye"], id: "liubei_city_fire" }];
  raid.alts = [{ flags: ["held_xinye"], id: "liubei_city_raid" }];
  retreat.alts = [{ flags: ["held_xinye"], id: "liubei_city_retreat" }];
  var cityTrue = { id: "liubei_city_true", category: "glory", title: "帶城未分勝負", epithet: "兩座城都未穿，半場仲吹唔成雞", desc: "新野仲係你嘅。火光停咗，兩邊都未追盡。你仲守住江夏，亦守住自己座城。赤壁只係打完上半場。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var huarongRelease = { id: "liubei_huarong_release", category: "path", title: "華容放曹", epithet: "狹路放過，把人送還北地", desc: "華容泥路截住曹操殘軍。你下令放行。關羽若在，收刀讓路；張飛若在，記呢一筆。曹操沒入北路。江上已破過曹軍，狹路但係把人送還。孫劉尚未為呢一座城翻臉，南郡一路，風雲未定。", setHere: "huarong", setControl: { huarong: "cao" } };
  var cityHuarongRelease = { id: "liubei_city_huarong_release", category: "path", title: "華容放曹", epithet: "城還在，狹路但係把人放走", desc: "新野仲係你嘅。華容泥路截住曹操殘軍。你下令放行。關羽若在，收刀讓路；張飛若在，記呢一筆。曹操沒入北路。江上已破過曹軍，狹路但係把人送還。孫劉尚未為呢一座城翻臉，南郡一路，風雲未定。", setHere: "xinye", setControl: { xinye: "liubei", huarong: "cao" } };
  var huarongSlay = { id: "liubei_huarong_slay", category: "glory", title: "華容誅曹", epithet: "火未熄透，狹路先送終", desc: "華容泥路裡，你冇放人。曹操倒在窄路，殘騎散盡。江上破軍之後，北軍再無呢一個主。聯盟未破，地圖但係已經唔再係舊時嗰盤。後面條路，未定。", setControl: { huarong: "liubei" } };
  var cityHuarongSlay = { id: "liubei_city_huarong_slay", category: "glory", title: "華容誅曹", epithet: "城還在，華容唔再留人", desc: "新野仲係你嘅。華容泥路裡，你冇放人。曹操倒在窄路，殘騎散盡。江上破軍之後，北軍再無呢一個主。聯盟未破，地圖但係已經唔再係舊時嗰盤。後面條路，未定。", setHere: "xinye", setControl: { xinye: "liubei", huarong: "liubei" } };
  var huarongCapture = { id: "liubei_huarong_capture", category: "glory", title: "華容擒曹", epithet: "泥路一索，把奸雄縛返營", desc: "你要嘅唔係放，亦唔止係斬。華容窄路裡，曹操被縛住，再講唔出第二句求饒。人在你營，北軍群龍無首。江上嘅火之後，呢一索改咗往後所有帳。後面條路，未定。" };
  var cityHuarongCapture = { id: "liubei_city_huarong_capture", category: "glory", title: "華容擒曹", epithet: "城還在，營裡多囚一個", desc: "新野仲係你嘅。你要嘅唔係放，亦唔止係斬。華容窄路裡，曹操被縛住，再講唔出第二句求饒。人在你營，北軍群龍無首。江上嘅火之後，呢一索改咗往後所有帳。後面條路，未定。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var huarongFled = { id: "liubei_huarong_fled", category: "path", title: "華容走脫", epithet: "要殺嘅人，喺泥裡走甩咗", desc: "你在華容下令動手，泥路一亂，曹操沒入北林。放，你冇放；斬，你亦未斬到。江上已經打過一仗，狹路但係交白卷。南郡一路，風雲未定。" };
  var cityHuarongFled = { id: "liubei_city_huarong_fled", category: "path", title: "華容走脫", epithet: "城還在，該截嘅人截唔住", desc: "新野仲係你嘅。你在華容下令動手，泥路一亂，曹操沒入北林。放，你冇放；斬，你亦未斬到。江上已經打過一仗，狹路但係交白卷。南郡一路，風雲未定。", setHere: "xinye", setControl: { xinye: "liubei" } };
  huarongRelease.alts = [{ flags: ["held_xinye"], id: "liubei_city_huarong_release" }];
  huarongSlay.alts = [{ flags: ["held_xinye"], id: "liubei_city_huarong_slay" }];
  huarongCapture.alts = [{ flags: ["held_xinye"], id: "liubei_city_huarong_capture" }];
  huarongFled.alts = [{ flags: ["held_xinye"], id: "liubei_city_huarong_fled" }];
  var trueHold = { id: "liubei_true_hold", category: "path", title: "江夏還在，南北未分", epithet: "江上未分，先守住眼前呢座城", desc: "你冇再出江。周瑜冇再同你一齊將仗打完。曹軍仲喺北岸收攏，江夏城門還開。兩邊都未追盡。赤壁呢一仗，到此仲係上半場。", setHere: "jiangxia" };
  var cityTrueHold = { id: "liubei_city_true_hold", category: "path", title: "兩城還在，江上未分", epithet: "屋企同江夏都在，仗但係未完", desc: "新野仲係你嘅。你守住江夏，亦守住自己座城，冇再出江將未完嘅仗打穿。北軍未潰，東吳未再同你將江上收成。赤壁只係打完上半場，兩座城但係都還在。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var trueRift = { id: "liubei_true_rift", category: "path", title: "盟未破，心先涼", epithet: "聯軍二字仲掛住，帳裡已經各坐各", desc: "江上未分勝負。你冇同東吳再強求出江，兩邊各守各岸。周瑜不再將你當完場盟友。你守住江夏，北軍仲喺對面。盟旗未撕，往後各行各路。", setHere: "jiangxia" };
  var cityTrueRift = { id: "liubei_city_true_rift", category: "path", title: "兩城還在，盟心已涼", epithet: "城門各自守，聯軍只剩一個名", desc: "新野仲係你嘅。江上未分勝負，你同東吳各守各岸，不再強求一齊打。你守住江夏，亦守住自己座城。北軍未潰。盟旗未撕，往後各行各路。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var truePress = { id: "liubei_true_press", category: "path", title: "再出江，仍然未分", epithet: "第二場都未打完，兩邊又收兵", desc: "你再出江打過一場。船一交手，兩邊都有損傷。曹軍仲係未潰，東吳亦未再讓你做主。你收兵回江夏，城門還開，勝負仍然未定。", setHere: "jiangxia" };
  var cityTruePress = { id: "liubei_city_true_press", category: "path", title: "再出江，兩城仲在", epithet: "第二場未完，屋企門還沒關", desc: "新野仲係你嘅。你再出江打過一場，兩邊都有損傷，曹軍仲係未潰。你收兵回來，江夏同新野都還在。勝負仍然未定。", setHere: "xinye", setControl: { xinye: "liubei" } };
  var trueGain = { id: "liubei_true_press_gain", category: "glory", title: "再迫一程，南北仲在", epithet: "火未燒盡，又撞多一場先收", desc: "你再出江，迫近北岸又撞過一回。對岸冇潰，可係亦知你唔係收工嗰種人。東吳在側，未必將功記在你身上。江夏還在，勝負未定，可係呢一場你冇先退。", setHere: "jiangxia" };
  var cityTrueGain = { id: "liubei_city_true_press_gain", category: "glory", title: "再迫一程，兩城仲在", epithet: "又撞一場，屋企火燭都未救完", desc: "新野仲係你嘅。你再出江，迫近北岸又撞過一回。對岸冇潰，你亦冇先退。江夏同新野都還在。勝負未定，可係兩座城都冇丟在呢一場。", setHere: "xinye", setControl: { xinye: "liubei" } };
  trueHold.alts = [{ flags: ["held_xinye"], id: "liubei_city_true_hold" }];
  trueRift.alts = [{ flags: ["held_xinye"], id: "liubei_city_true_rift" }];
  truePress.alts = [{ flags: ["held_xinye"], id: "liubei_city_true_press" }];
  trueGain.alts = [{ flags: ["held_xinye"], id: "liubei_city_true_press_gain" }];
  var jlStand = { id: "liubei_jl_stand", category: "path", title: "江陵還在，城頭無盟", epithet: "東吳要城，城門當面回咗一句唔", desc: "東吳來索江陵，你冇交城。城下打過或守過，對方退了一程。周瑜仲係唔認你呢座城，北面一時未再壓大軍。江陵還在你手上。盟已經冇。你唔係回到佔領當天嗰一句「西南軍閥」——你係由守城，走到斷盟之後，將城再守住一場。", setHere: "jiangling" };
  var jlTruce = { id: "liubei_jl_truce", category: "path", title: "城下暫和", epithet: "城門未開，亦未再動手", desc: "東吳兵臨城下。你冇交城，亦冇將仗打穿。兩邊先各退一箭嘅地。江陵仲係你嘅，倉或曾分開一截米，盟但係冇回來。城下呢一份安靜，只係暫時。", setHere: "jiangling" };
  var jlFeiLeave = { id: "liubei_jl_fei_leave", category: "path", title: "城在人走", epithet: "城守住咗，細佬但係不再回頭", desc: "江陵你守住，東吳未必破門。張飛終於離開城門，不再入你帳，亦不再在呢支軍裡。當日十萬人嗰一筆，冇因為你佔住城就勾銷，而家連人亦冇留下。結拜到此已盡。城還在，只係帳裡再冇細佬。", setHere: "jiangling", removeRoster: ["張飛"] };
  var jlWuxiStill = { id: "liubei_jl_wuxi_still", category: "path", title: "武陵一山之隔", epithet: "五溪記仇未消，江陵獨自守", desc: "沙摩柯冇回來。武陵不歸你，五溪記仇未消。你擋過東吳一程，江陵還在，山界嗰一側但係始終唔係自己人。你在江陵做一邊嘅主，背後是一層未合嘅傷口。", setHere: "jiangling", setControl: { wuling: "man" } };
  var jlWuxiEase = { id: "liubei_jl_wuxi_ease", category: "path", title: "記仇未消，刀暫時未出", epithet: "倉搶過，鹽同鐵先送返一截", desc: "你冇當五溪已經算完。鹽鐵送上山，沙摩柯冇立刻回來，武陵亦冇歸你。可係山路暫時冇夜襲。江陵你守住，東吳亦未破門。記仇未消，刀暫時未出。", setHere: "jiangling", setControl: { wuling: "man" } };
  var jlFall = { id: "liubei_jl_fall", category: "death", title: "江陵不守", epithet: "搶來的城，守不住第二場", desc: "東吳兵抵城下。糧或者門撐不住，江陵不再是你嘅。你曾斷過曹操之後路，亦同東吳翻過臉，而家連腳下呢座城都冇了。武陵若本就不歸你，山亦唔係退路；若武陵仲在，你也只係從一座守不住的城向外走。", setControl: { jiangling: "sun" } };
  var c14West = { id: "liubei_c14_west_gate", category: "path", title: "西望門開", epithet: "峽口外見門，未入先留一縫", desc: "你冇攻入益州。遣使問峽，來得門檻嘅形狀。荊上有基，或東邊暫緩，令你敢將「西望」寫進帳冊。成都仲遠，劉璋嘅城門未因你呢一眼而開。前奏到呢度為止，成都仲係遠。" };
  var c14Hold = { id: "liubei_c14_hold_jing", category: "path", title: "守荊不西", epithet: "西風入耳，腳仲在荊", desc: "你收下西面嘅議論，冇遣大隊問峽。荊南或眼前城嘅佈局繼續，降將與鄰聲留在本章之後嘅日子裡慢慢熬。入蜀嘅行，有待展開。你選嘅是厚基，唔係捷徑。" };
  var c14Pause = { id: "liubei_c14_wu_pause", category: "path", title: "聯吳暫緩", epithet: "刀放低一寸，峽口暫不叩", desc: "你與東吳換來一截暫緩——還期、巡船或北窺，總有一項放下。西望冇在今朝寫成開門，但係換來東邊燈距拉開。無盟可重結；有嘅只係把刀放低一寸嘅時間。" };
  var c14Alone = { id: "liubei_c14_alone_probe", category: "path", title: "孤軍探蜀", epithet: "無伴問峽，路瘦仲標在圖", desc: "你少帶人，止喺峽口外見。無東吳旗在側，回報瘦，路但係標進自己圖裡。益州腹地未入，成都未望見城磚。前奏以探路收束——孤軍二字，既是無奈，亦是決心。" };
  var c14Back = { id: "liubei_c14_back_pressed", category: "path", title: "腹背未解", epithet: "西面記下，身後仲熱", desc: "你望過西面，或只聽過風聲，但係承認腹背未解——東鄰仲熱，或內裂未消，或山界不友善。西望冇寫成開門，只寫成警惕。荊還在手上；入蜀呢條路，暫時未開。" };
  var cityC14West = { id: "liubei_city_c14_west_gate", category: "path", title: "西望門開·新野仲在", epithet: "峽口外見門，未入先留一縫", desc: c14West.desc, setHere: "xinye", setControl: { xinye: "liubei" } };
  var cityC14Hold = { id: "liubei_city_c14_hold_jing", category: "path", title: "守荊不西·新野仲在", epithet: "西風入耳，腳仲在荊", desc: c14Hold.desc, setHere: "xinye", setControl: { xinye: "liubei" } };
  var cityC14Pause = { id: "liubei_city_c14_wu_pause", category: "path", title: "聯吳暫緩·新野仲在", epithet: "刀放低一寸，峽口暫不叩", desc: c14Pause.desc, setHere: "xinye", setControl: { xinye: "liubei" } };
  var cityC14Alone = { id: "liubei_city_c14_alone_probe", category: "path", title: "孤軍探蜀·新野仲在", epithet: "無伴問峽，路瘦仲標在圖", desc: c14Alone.desc, setHere: "xinye", setControl: { xinye: "liubei" } };
  var cityC14Back = { id: "liubei_city_c14_back_pressed", category: "path", title: "腹背未解·新野仲在", epithet: "西面記下，身後仲熱", desc: c14Back.desc, setHere: "xinye", setControl: { xinye: "liubei" } };
  c14West.alts = [{ flags: ["held_xinye"], id: "liubei_city_c14_west_gate" }];
  c14Hold.alts = [{ flags: ["held_xinye"], id: "liubei_city_c14_hold_jing" }];
  c14Pause.alts = [{ flags: ["held_xinye"], id: "liubei_city_c14_wu_pause" }];
  c14Alone.alts = [{ flags: ["held_xinye"], id: "liubei_city_c14_alone_probe" }];
  c14Back.alts = [{ flags: ["held_xinye"], id: "liubei_city_c14_back_pressed" }];
  var c15Stay = { id: "liubei_c15_price", category: "path", title: "呢一季的價", epithet: "城池冇易手", desc: "呢一季嘅價，有人接了，有人頂了。城池冇易手。下一程，才輪到望北或望西。" };
  var c15Flag = { id: "liubei_c15_flag", category: "path", title: "旗號換了", epithet: "城池仲冇易手", desc: "東邊嘅旗號換了。帳裡少了一人，江上多了一面旗。城池仲冇易手。" };
  var c15Left = { id: "liubei_c15_left", category: "path", title: "旗號換了", epithet: "城池仲冇易手", desc: "帳議不歡而散。次日江上，船隊掛出臥龍旗號。蜀軍師欄裡，已經冇咗諸葛亮；東吳軍師欄，在魯肅之外多了一人。東邊嘅旗號換了。帳裡少了一人，江上多了一面旗。城池仲冇易手。" };
  var c20Death = { id: "liubei_c20_death", category: "path", title: "未能一統", epithet: "天下仲是分開的", desc: "退守之後，劉備病了。病冇好。佢走咗。天下仲係分開嘅。一統，冇成。" };
  var unifyLost = { id: "liubei_unify_lost", category: "path", title: "未能一統", epithet: "錯選之後，天下仍是分開的", desc: "爭一統途中揀錯了。北邊或東邊沒有收到一處。天下，仍是分開的。一統，冇成。" };
  var baoAssassinate = { id: "liubei_bao_assassinate", category: "death", title: "帳中遇刺", epithet: "鹽車入帳，刀從鹽袋底下出來", desc: "燈芯跳咗一下。鮑娘從鹽袋底下抽出一把短刀，欺近身前。帳裡冇人來得及攔。劉備倒喺案邊，鹽冊散咗一地。江陵呢一夜，就停喺呢度。" };
  var c20Unify = { id: "liubei_c20_unify", category: "glory", title: "天下一統", epithet: "兩邊都對過了", desc: "北邊壓住了。東邊也輸咗。天下，收到一處。" };
  var c4Jing = { id: "liubei_c4_jing_autonomy", category: "path", title: "荊州自治・偏安一隅", epithet: "孤城不爭，日子仲在荊上", desc: "你守荊不西，亦未北窺。西、北、天下，都不再問。城門按時開閉，倉廩按季入冊。荊州不再是問鼎的跳板，只係一隅可以過夜的地方。" };
  var c5Fields = { id: "liubei_c5_fields", category: "path", title: "歸隱田園", epithet: "印綬放下，旗不再叫人去死", desc: "三向都不揭之後，你把印綬放下。城交給留下的人守。田壟上的草比旗高。江上有船經過，冇靠岸。你冇追問是誰的旗。" };
  c15Stay.alts = [
    { flags: ["zhuge_left_liu"], id: "liubei_c15_left" },
    { flags: ["zhuge_to_wu"], id: "liubei_c15_flag" }
  ];
  warlord.alts = [
    { flags: ["robbed_tribe"], id: "liubei_wuxi_grudge" },
    { flags: ["lied_to_people"], id: "liubei_lied_brother" }
  ];

  function tagged(ending, slot) {
    return {
      id: ending.id,
      title: ending.title,
      epithet: ending.epithet || "",
      desc: ending.desc,
      category: ending.category,
      type: ending.category,
      slot: slot,
      requireFlags: ending.requireFlags,
      alts: ending.alts || null,
      addRoster: ending.addRoster || null,
      removeRoster: ending.removeRoster || null,
      removeIfFlags: ending.removeIfFlags || null,
      setControl: ending.setControl || null,
      setHere: ending.setHere || null
    };
  }

  var inserts = [
    {
      id: "crisis_pay",
      stage: 0,
      insert: true,
      requireFlags: ["army_crisis_pending"],
      character: "劉備",
      title: "軍餉告急",
      dialogue: "啲兵已經多到八萬，船都未開，營入面已經為軍糧嘈先。再養落去，未見曹操軍隊，自己人已經散先。你可以裁減啲兵就返啲糧、開倉硬養，或者開口求糧；開倉如果唔夠糧，會即刻散晒。",
      choices: [
        opt("裁兵就糧", { food: 6, people: -2, prestige: -1 }, null, {
          setArmy: 50000,
          crisis: "cut",
          afterLine: { who: "劉備", text: "兵裁到還打得住。糧鬆返嚟，只係街坊同個名會記呢一刀。" }
        }),
        opt("開倉硬養", { food: -12, people: 1 }, null, {
          crisis: "granary",
          afterLine: { who: "劉備", text: "倉打開就養呢一場。糧若見底，人就即散；養得住，下一程仲要再燒倉。" }
        }),
        opt("向劉琦求糧", { prestige: -3, food: 8 }, null, {
          crisis: "beg",
          afterLine: { who: "劉備", text: "向劉琦開口借糧。糧可解一時，只係個名會薄一截。" }
        })
      ]
    },
    {
      id: "ins1_zhou",
      stage: 1,
      year: 201,
      insert: true,
      special: "recruit",
      character: "周倉",
      title: "黑臉大漢擋路",
      dialogue: "行出城未遠，一個黑口黑面大漢攔住條路，話想跟你。佢成身泥水，話唔求大官，淨係想跟住你打場痛快仗。",
      choices: [
        opt("收留周倉", { army: 200 }, null, {
          recruit: "周倉",
          add: ["周倉"],
          flags: ["got_zhoucang"],
          fallback: instead("周倉入唔到營，改叫佢搬糧", { food: 2 }, ["zhoucang_carry"])
        }),
        opt("畀兩斗米，叫佢自己走", { food: -1 }, null)
      ]
    },
    {
      id: "ins1_bandit",
      stage: 1,
      year: 201,
      insert: true,
      special: "attack",
      character: "張飛",
      title: "路口撞見山賊",
      dialogue: "得三幾個山賊搶糧，張飛已經拔咗刀。呢場係順手打埋，打完先返去正路。",
      choices: [
        opt("順手打散佢哋", { army: -100, food: 2 }, null),
        opt("嚇走就算，唔追", { food: 1 }, null)
      ]
    },
    {
      id: "ins2_market",
      stage: 2,
      year: 207,
      insert: true,
      special: "fork",
      character: "劉備",
      title: "市集有人講你",
      dialogue: "市集有人話你請唔到臥龍，你可以出面講清楚，或者由得佢哋講。",
      choices: [
        opt("出面講清楚你嘅路", { people: 1 }, null),
        opt("由得佢哋講，你去忙", { food: 1 }, null),
        opt("而家補安民，把榜同稅補返", { food: -2 }, null, {
          anminBelow: 2,
          policy: { track: "anmin", delta: 1 },
          policyLabel: "準備・安民 +1",
          afterLine: { who: "劉備", text: "榜同稅而家先補，係慢咗一拍。街坊未必即刻改口，但安民仲補得返。" }
        })
      ]
    },
    {
      id: "ins2_scout",
      stage: 2,
      year: 207,
      insert: true,
      special: "attack",
      character: "趙雲",
      title: "草廬外有探子",
      dialogue: "趙雲喺路上見到一個曹軍探子，你可以捉佢返嚟問話，或者放走當冇事發生。",
      choices: [
        opt("捉低問兩句", { army: 100 }, null),
        opt("放走，唔好打草驚蛇", { people: 1 }, null)
      ]
    },
    {
      id: "ins3_horse",
      stage: 3,
      year: 208,
      insert: true,
      special: "attack",
      character: "張飛",
      title: "坡下撞見探馬",
      dialogue: "博望坡山腳有兩匹探馬，張飛想斬咗佢哋，趙雲話留活口，打完先返去正路。",
      choices: [
        opt("斬探馬立威", { army: -100 }, null),
        opt("留活口，問清人數", { food: 1, prestige: 1 }, null)
      ]
    },
    {
      id: "ins3_toast",
      stage: 3,
      year: 208,
      insert: true,
      special: "fork",
      character: "關羽",
      title: "伏兵要唔要飲酒",
      dialogue: "有人想喺擺埋伏之前飲一杯壯膽，關羽話飲完會慢半步。",
      choices: [
        opt("准飲一杯，就當壯膽", { people: 1, food: -1 }, null),
        opt("唔准飲，刀先要穩", { prestige: 1 }, null)
      ]
    },
    {
      id: "ins4_rice",
      stage: 4,
      year: 208,
      insert: true,
      special: "fork",
      character: "劉備",
      title: "燒城前嘅米",
      dialogue: "準備郁身之前，糧倉入面仲有米，你可以帶走，或者倒落河，唔好留畀追兵。",
      choices: [
        opt("帶走，路上要食", { food: 3, army: -100 }, null),
        opt("倒落河，追兵冇得食", { food: -1, prestige: 1 }, null)
      ]
    },
    {
      id: "ins4_lane",
      stage: 4,
      year: 208,
      insert: true,
      special: "attack",
      character: "張飛",
      title: "巷口先打一場",
      dialogue: "未出到城，巷口已經有一小隊曹兵，張飛話順手打散佢哋，再返去正路。",
      choices: [
        opt("打散再走", { army: -200 }, null),
        opt("繞巷，唔好喺度糾纏", { people: 1 }, null)
      ]
    },
    {
      id: "ins5_cart",
      stage: 5,
      year: 208,
      insert: true,
      special: "fork",
      character: "劉備",
      title: "路中有架車",
      dialogue: "亂軍入面有架車擋住條路，你可以棄車保命，或者叫人推開先走。",
      choices: [
        opt("棄車，人先要過", { people: 1, food: -1 }, null),
        opt("推開架車再走", { army: -100, prestige: 1 }, null)
      ]
    },
    {
      id: "ins5_shield",
      stage: 5,
      year: 208,
      insert: true,
      special: "attack",
      character: "趙雲",
      title: "殘兵想結陣",
      dialogue: "有幾個散兵想埋嚟加入你哋。趙雲話可以收留佢哋，不過行軍就會拖慢少少。",
      choices: [
        opt("收留佢哋，個陣可以實淨啲。", { army: 300, food: -1 }, null),
        opt("叫佢哋自己走，大隊唔停", { prestige: 1 }, null)
      ]
    },
    {
      id: "ins6_ahai",
      stage: 6,
      year: 208,
      insert: true,
      special: "recruit",
      character: "阿海",
      title: "江夏漁家靠岸",
      dialogue: "一個漁家少年划埋岸，話識得夜航。佢話只要肯帶佢入隊，黑夜過江佢幫你睇實暗礁。",
      choices: [
        opt("收留阿海", { army: 100, food: 1 }, null, {
          recruit: "阿海",
          add: ["阿海"],
          flags: ["got_ahai"],
          fallback: instead("阿海入唔到營，改問佢水路", { food: 2 }, ["ahai_water"])
        }),
        opt("買兩條魚就放人", { food: 2 }, null)
      ]
    },
    {
      id: "ins6_rain",
      stage: 6,
      year: 208,
      insert: true,
      special: "fork",
      character: "劉備",
      title: "江夏落大雨",
      dialogue: "城出面落大雨，你可以叫人搭定棚，或者趁落雨派人去望吓曹操啲船。",
      choices: [
        opt("先修棚，等人瞓得落", { people: 1, food: -1 }, null),
        opt("趁雨去看對岸", { army: -100, prestige: 1 }, null)
      ]
    },
    {
      id: "ins7_gate",
      stage: 7,
      year: 208,
      insert: true,
      special: "attack",
      character: "趙雲",
      title: "柴桑門外小衝突",
      dialogue: "門出面有江東兵同你啲人嘈交，趙雲問你要唔要出面壓住佢哋。",
      choices: [
        opt("喺出面頂住先，千祈唔好同佢哋開大仗。", { army: -100 }, null),
        opt("叫自己人先退後", { people: 1 }, null)
      ]
    },
    {
      id: "ins8_boat",
      stage: 8,
      year: 208,
      insert: true,
      special: "attack",
      character: "周瑜",
      title: "哨船撞見北船",
      dialogue: "一隻哨船撞見曹操探路船，周瑜話可以打沉佢，亦可以跟住睇吓佢去邊。",
      choices: [
        opt("打沉探船", { army: -100 }, null),
        opt("跟住睇，唔好先動手", { food: 1 }, null)
      ]
    },
    {
      id: "ins8_rite",
      stage: 8,
      year: 208,
      insert: true,
      special: "fork",
      character: "劉備",
      title: "開船前祭旗",
      dialogue: "有人話要拜祭軍旗，周瑜覺得多餘，你班老兵就想拜一拜。",
      choices: [
        opt("祭旗，等老兵安心", { people: 1, food: -1 }, null),
        opt("唔祭，直接點兵", { prestige: 1 }, null)
      ]
    },
    {
      id: "ins9_bet",
      stage: 9,
      year: 208,
      insert: true,
      special: "fork",
      character: "周瑜",
      title: "營裡有人賭風向",
      dialogue: "有人開賭估東南風幾時吹到，你可以禁賭，或者由得佢哋講。",
      choices: [
        opt("禁賭，軍令先要清", { army: 100 }, null),
        opt("由得佢哋講，你去看船", { food: -1, people: 1 }, null)
      ]
    },
    {
      id: "ins9_shot",
      stage: 9,
      year: 208,
      insert: true,
      special: "attack",
      character: "黃蓋",
      title: "對岸試射一輪",
      dialogue: "黃蓋想對住連環船試射一輪，睇吓條鐵鏈撞唔撞得響，射完先返去正路。",
      choices: [
        opt("准佢試射", { army: -100, food: -1 }, null),
        opt("唔准，留箭畀正戰", { food: 1 }, null)
      ]
    },
    {
      id: "ins10_word",
      stage: 10,
      year: 208,
      insert: true,
      special: "fork",
      character: "劉備",
      title: "開打前最後一句",
      dialogue: "啲船撞上去之前，你仲可以同身邊人講最後一句，講完就返去正路。",
      choices: [
        opt("叫大家保命，打完再聚", { people: 1 }, null),
        opt("叫大家唔好退，退就散", { prestige: 1, food: -1 }, null)
      ]
    }
  ];

  window.SCENARIOS = window.SCENARIOS || {};
  window.SCENARIOS.liubei = {
    id: "liubei",
    name: "劉備",
    faction: "蜀",
    title: "落難皇叔",
    armyScale: { max: 80000, segments: [8000, 20000, 50000, 80000] },
    initialStats: { army: 3000, people: 50, food: 50, prestige: 50 },
    initialMood: 100,
    initialRoster: ["關羽", "張飛", "趙雲"],
    ownerNames: {
      cao: "曹操",
      sun: "孫權",
      liubei: "劉備",
      liubiao: "劉表",
      liuqi: "劉琦",
      liuzhang: "劉璋",
      zhanglu: "張魯",
      contested: "拉鋸未分",
      allied: "劉備·孫權",
      man: "五溪蠻"
    },
    mapRegions: [
      { id: "changan", name: "長安", area: "關中", owner: "cao", x: 168, y: 168, blurb: "關中門戶。曹操西面就望住呢度，你而家仲未踏入。" },
      { id: "luoyang", name: "洛陽", area: "中原", owner: "cao", x: 390, y: 140, blurb: "舊都，黃河之南。而家係曹操中原西端。" },
      { id: "guandu", name: "官渡", area: "中原", owner: "cao", x: 500, y: 122, blurb: "黃河南岸要道。打完之後，北方都望住許昌。" },
      { id: "xuchang", name: "許昌", area: "中原", owner: "cao", x: 640, y: 168, blurb: "曹操根基。天子喺度，糧同令都由呢度發出。" },
      { id: "wancheng", name: "宛城", area: "中原", owner: "cao", x: 455, y: 200, blurb: "南陽要衝。曹操南下新野，就係由呢度壓落。" },
      { id: "xinye", name: "新野", area: "荊北", owner: "liubei", x: 478, y: 286, blurb: "你而家嘅落腳點。城細，係劉表畀你嘅第一塊地。" },
      { id: "fancheng", name: "樊城", area: "荊北", owner: "liubiao", x: 378, y: 318, blurb: "襄陽對岸。你出兵幫到佢，呢點先會寫你個名。" },
      { id: "huarong", name: "華容", area: "荊北", owner: "contested", x: 560, y: 340, blurb: "窄路、泥濘。江上敗咗，北軍若要撤，多行呢條小道。" },
      { id: "xiangyang", name: "襄陽", area: "荊襄", owner: "liubiao", x: 328, y: 372, blurb: "荊州北大城。劉表、劉琮做主，城門唔係時時開。" },
      { id: "hanshui", name: "漢津", area: "漢水", owner: "liubiao", x: 240, y: 360, blurb: "漢水支流淺灘。大軍行唔到，熄燈嘅精騎可以摸黑西去。" },
      { id: "jingshan", name: "荊山", area: "荊西", owner: "contested", x: 468, y: 498, blurb: "襄陽同武陵之間嘅山。路窄到要牽馬，林密到旌旗都展開唔到。" },
      { id: "changban", name: "長坂", area: "荊襄", owner: "liubiao", x: 508, y: 348, blurb: "當陽一帶。南逃時曹軍騎兵就喺呢度插進來。" },
      { id: "jiangling", name: "江陵", area: "荊襄", owner: "liubiao", x: 300, y: 442, blurb: "長江北岸重鎮。誰佔江陵，誰就扼住西邊水道。曹操南下，糧同印都先堆喺呢度。" },
      { id: "wuling", name: "武陵", area: "五溪", owner: "man", x: 348, y: 568, blurb: "湖南西部山郡，五溪蠻嘅地方。人熟林裡奇襲，唔熟中原禮法。鹽同鐵器比刀有用。" },
      { id: "changsha", name: "長沙", area: "荊南", owner: "liubiao", x: 560, y: 520, blurb: "南面長沙、桂陽、零陵，可以打下來做基業。" },
      { id: "guiyang", name: "桂陽", area: "荊南", owner: "liubiao", x: 520, y: 590, blurb: "南面長沙、桂陽、零陵，可以打下來做基業。" },
      { id: "lingling", name: "零陵", area: "荊南", owner: "liubiao", x: 400, y: 600, blurb: "南面長沙、桂陽、零陵，可以打下來做基業。" },
      { id: "linjiang", name: "臨江", area: "巴東", owner: "liuzhang", x: 214, y: 456, blurb: "巴郡東口，長江出峽。益州同荊州喺呢度打個照面。" },
      { id: "jiangxia", name: "江夏", area: "江夏", owner: "liuqi", x: 520, y: 408, blurb: "漢水入江附近。劉琦守喺度，你退到呢度先有城。" },
      { id: "wulin", name: "烏林", area: "赤壁", owner: "cao", x: 730, y: 328, blurb: "長江北岸曹軍糧營。夜襲得手，赤壁就會亂。" },
      { id: "chibi", name: "赤壁", area: "赤壁", owner: "contested", x: 688, y: 398, blurb: "長江南岸戰場。火船一貼岸，呢度先分得出邊個贏。" },
      { id: "chaisang", name: "柴桑", area: "江東", owner: "sun", x: 778, y: 400, blurb: "孫權西面水寨。聯吳、舌戰、點兵都喺呢度。" },
      { id: "jianye", name: "建業", area: "江東", owner: "sun", x: 910, y: 268, blurb: "江東根本，長江下游。建業未動，孫權就仲有後路。" },
      { id: "wujun", name: "吳郡", area: "江東", owner: "sun", x: 948, y: 352, blurb: "建業東南腹地。水軍同糧多由呢一帶補上。" },
      { id: "hanzhong", name: "漢中", area: "巴蜀", owner: "zhanglu", x: 168, y: 308, blurb: "秦嶺以南。張魯據住，而家仲未入你嘅戰線。" },
      { id: "chengdu", name: "成都", area: "巴蜀", owner: "liuzhang", x: 138, y: 382, blurb: "巴蜀盆地。劉璋守城，益州唔喺赤壁呢一仗入面。" },
      { id: "bajun", name: "巴郡", area: "巴蜀", owner: "liuzhang", x: 156, y: 452, blurb: "成都南面嘅江邊郡。劉璋嘅人守住，仲未捲入赤壁。" }
    ],
    periods: [
      { stage: 1, name: "新野起家", startEventId: "p1_xinye", here: "xinye" },
      { stage: 2, name: "三顧草廬", startEventId: "p2_visits", here: "xinye" },
      { stage: 3, name: "博望坡", startEventId: "p3_bowang", here: "xinye" },
      {
        stage: 4,
        name: "新野決戰",
        manyName: "新野決戰",
        byAdvisor: {
          "諸葛亮": "新野大火",
          "龐統": "新野守險",
          "徐庶": "新野搬糧",
          "法正": "新野小路",
          "司馬徽": "新野收火",
          "李鐵": "新野火器",
          "胡三": "新野亂陣"
        },
        startEventId: "p4_fire",
        here: "xinye"
      },
      { stage: 5, name: "長坂坡", heldName: "新野出兵", startEventId: "p5_changban", here: "changban" },
      { stage: 6, name: "退守江夏", heldName: "帶城南下", startEventId: "p6_jiangxia", here: "jiangxia" },
      { stage: 7, name: "舌戰群儒", heldName: "以城會孫權", startEventId: "p7_chai", here: "chaisang" },
      { stage: 7.5, name: "東吳獨戰", startEventId: "sw_open", here: "jiangxia" },
      { stage: 8, name: "柴桑結盟", heldName: "兩城結盟", startEventId: "p8_prep", here: "chaisang" },
      { stage: 8.5, name: "草船借箭", startEventId: "p8b_order", here: "chibi" },
      { stage: 9, name: "赤壁佈陣", startEventId: "p9_chain", here: "chibi" },
      { stage: 10, name: "赤壁之戰", startEventId: "p10_battle", here: "chibi" },
      { stage: 11, name: "暗渡漢水", startEventId: "p11_split", here: "xiangyang" },
      { stage: 12, name: "武陵收蠻", startEventId: "p12_arrive", here: "wuling" },
      { stage: 13, name: "突襲江陵", startEventId: "p13_news", here: "wuling" },
      { stage: 14, name: "華容狹路", heldName: "帶城華容", startEventId: "p14_order", here: "huarong" },
      { stage: 15, name: "江面未收", startEventId: "p15_ash", here: "jiangxia" },
      { stage: 16, name: "江陵斷盟", startEventId: "p16_dawn", here: "jiangling" },
      { stage: 17, name: "借荊立基", heldName: "帶城借荊", displayChapter: 12, startEventId: "c12_open_win", here: "jiangxia" },
      { stage: 18, name: "荊南佈局", heldName: "帶城佈局", displayChapter: 13, startEventId: "c13_open", here: "jiangling" },
      { stage: 19, name: "入蜀前奏", heldName: "帶城西望", displayChapter: 14, startEventId: "c14_open", here: "jiangling" },
      { stage: 20, name: "東鄰要價", heldName: "帶城要價", startEventId: "c15_open", here: "jiangling" },
      { stage: 22, name: "前路分途", heldName: "帶城分途", startEventId: "c17_fork", here: "jiangling" },
      { stage: 23, name: "取益州", heldName: "帶城取益州", startEventId: "c18_canon_open", here: "linjiang" },
      { stage: 24, name: "北進壓曹", heldName: "帶城宛城", startEventId: "jia_north_muster", here: "wancheng" },
      { stage: "章乙占位，等統一重編", name: "南北轉折", heldName: "帶城轉折", startEventId: "yi_north_remnant", here: "wancheng" },
      { stage: 25, name: "三方並立", heldName: "帶城三分", startEventId: "c19_canon_open", here: "jiangling" },
      { stage: 26, name: "東征敗吳", heldName: "帶城東仗", startEventId: "bing_river", here: "jiangling" },
      { stage: 27, name: "失地之後", heldName: "帶城失地", startEventId: "c20_canon_open", here: "jiangling" },
      { stage: 28, name: "天下一統", heldName: "帶城一統", startEventId: "c20_unify", here: "jiangling" }
    ],
    bios: {
      "劉備": { name: "劉備", role: "主公", portrait: "assets/portraits/劉備.webp" },
      "關羽": { name: "關羽", role: "武將", portrait: "assets/portraits/關羽.webp", birthplace: "河東解縣", background: "賣棗出身，同你同張飛結拜。由涿郡跟到新野，刀都未放下。", personality: "傲、重義。最憎人背後話佢，對自己人可以忍。" },
      "張飛": { name: "張飛", role: "武將", portrait: "assets/portraits/張飛.webp", birthplace: "涿郡", background: "賣酒屠戶出身，把聲音大過鼓。衝陣永遠排第一。", personality: "直腸直肚。對兄弟真心，一發起上嚟連你都要拉住。" },
      "趙雲": { name: "趙雲", role: "武將", portrait: "assets/portraits/趙雲.webp", birthplace: "常山真定", background: "本來喺公孫瓚手下，後來睇中你先跟過嚟。衝陣係為護人。", personality: "穩陣、乾淨。唔肯用百姓擋刀。" },
      "諸葛亮": { name: "諸葛亮", role: "軍師", portrait: "assets/portraits/諸葛亮.webp", birthplace: "琅琊陽都", background: "避亂去荊州種田，人叫佢臥龍。未出山已經有人話佢睇得透三分。", personality: "腦轉得快，說話直接。你夠誠意先肯落場。" },
      "徐庶": { name: "徐庶", role: "軍師", portrait: "assets/portraits/徐庶.webp", birthplace: "潁川", background: "後生時喺江湖打滾，後來先讀書。人稱單福，識兵亦識做人。", personality: "講義氣。一講到阿媽同舊交情就心軟，佢做軍師，軍令就唔會亂。" },
      "司馬徽": { name: "司馬徽", role: "軍師", portrait: "assets/portraits/司馬徽.webp", birthplace: "潁川陽翟", background: "人稱水鏡先生，隱喺荊州識人。臥龍、鳳雛都係佢講出口。", personality: "說話留半句。你問一句，佢先肯再講多半句。" },
      "龐統": { name: "龐統", role: "軍師", portrait: "assets/portraits/龐統.webp", birthplace: "襄陽", background: "水鏡先生話佢係鳳雛。樣貌普通，所以好多人第一眼睇走寶。", personality: "計謀狠、性子直。最憎人只睇樣。" },
      "法正": { name: "法正", role: "軍師", portrait: "assets/portraits/法正.webp", birthplace: "扶風郿縣", background: "益州來嘅謀士，對城門同人情都熟，想搵個肯信佢嘅主。", personality: "有仇必報，計策偏陰。你信佢，佢就幫你開路。" },
      "張遼": { name: "張遼", role: "武將", portrait: "assets/portraits/張遼.webp", birthplace: "雁門馬邑", background: "曹操手下大將，打過好多場硬仗。敵人聽到個名都會停一停。", personality: "戰場清醒。唔食空話，但食誠意同勝算。" },
      "荀攸": { name: "荀攸", role: "軍師", portrait: "assets/portraits/荀攸.webp", birthplace: "潁川", background: "曹操身邊嘅軍師，好多仗未打已經喺佢盤度算完。", personality: "笑面，算數算到你底褲都乾。" },
      "徐晃": { name: "徐晃", role: "武將", portrait: "assets/portraits/徐晃.webp", birthplace: "河東楊縣", background: "曹操陣裡用大斧嘅穩陣大將，行軍唔易亂。", personality: "唔易被人煽動。酒可以飲，最後只跟道理走。" },
      "魯肅": { name: "魯肅", role: "軍師", portrait: "assets/portraits/魯肅.webp", birthplace: "臨淮東城", background: "孫權手下嘅謀士，主張聯劉抗曹。人未到，信先到江夏。", personality: "厚道、睇得遠。唔鐘意兩邊一齊爛。", },
      "周瑜": { name: "周瑜", role: "武將", portrait: "assets/portraits/周瑜.webp", birthplace: "廬江舒縣", background: "江東大都督，水軍係佢帶大。柴桑營裡把聲音好細，但令好硬。", personality: "傲、精明。肯同你聯盟，唔肯將帥印分你。" },
      "李鐵": { name: "李鐵", role: "軍師", portrait: "assets/portraits/李鐵.webp", birthplace: "南陽西山", background: "山寨匠人，寨裡專門整土炮同火雷。火藥味未散就肯跟你出山。", personality: "手穩、話少。一講到火器就眼亮。專長：土炮、火雷。" },
      "胡三": { name: "胡三", role: "軍師", portrait: "assets/portraits/胡三.webp", birthplace: "荊州山中", background: "江湖奇人，腰間永遠掛住酒葫蘆。酒未落肚，唔肯講正路。", personality: "飲酒之後先肯出怪招。專長：誘敵、亂陣。" },
      "周倉": { name: "周倉", role: "武將", portrait: "assets/portraits/周倉.webp", birthplace: "常山", background: "黑面大漢，本來喺山寨攔路。聽過你個名，就想跟住行。", personality: "力大、話直。專長：搬糧、開路。" },
      "阿海": { name: "阿海", role: "武將", portrait: "assets/portraits/阿海.webp", birthplace: "江夏", background: "江夏漁家出身，細個就識水性，船仔比刀熟。", personality: "嘴快、膽細，但水裡唔會慌。專長：夜航、探水。" },
      "沙摩柯": { name: "沙摩柯", role: "武將", portrait: "assets/portraits/沙摩柯.webp", birthplace: "武陵五溪", background: "五溪蠻首領。山洪同外族佢都見過，刀係最後先出。後尾肯帶山林精兵跟你出武陵。", personality: "話少、記仇亦記恩。鹽同鐵器說得動佢，空頭宗親就唔得。專長：山林奇襲。" },
      "劉琦": { name: "劉琦", role: "武將", portrait: "assets/portraits/劉琦.webp", background: "江夏劉表長子，開倉安頓過你嘅人。", personality: "城主架子，記帳分明。" },
      "孫權": { name: "孫權", role: "主公", portrait: "assets/portraits/孫權.webp" },
      "曹操": { name: "曹操", role: "主公", portrait: "assets/portraits/曹操.webp" },
      "黃忠": { name: "黃忠", role: "武將", portrait: "assets/portraits/黃忠.webp", birthplace: "不詳", background: "長沙方向來見的老將。荊南郡城易主之後，願意把刀橫過嚟。弓馬仍在，語短，不亢。", personality: "語短。城在，弓在。" },
      "魏延": { name: "魏延", role: "武將", portrait: "assets/portraits/魏延.webp", birthplace: "不詳", background: "自荊南郡兵中出列。眼亮、語急，求一個能戰的位置。", personality: "語急。給路就開。" },
      "費櫪": { name: "費櫪", role: "船工", background: "江陵碼頭上的人。", personality: "話少。" }
    },
    extremeEndings: {
      army_0: army0,
      army_100: army100,
      people_0: people0,
      people_100: people100,
      food_0: food0,
      food_100: food100,
      prestige_0: prestige0,
      prestige_100: prestige100
    },
    trueEnding: truth,
    hiddenEnding: eastWind,
    finalEndings: [eastWind, raid, retreat, deathBattle],
    endingCatalog: [
      tagged(army0, "兵力歸零"),
      tagged(army100, "兵力爆棚"),
      tagged(people0, "民心盡失"),
      tagged(food0, "糧草斷絕"),
      tagged(prestige0, "威望墜地"),
      tagged(people100, "民心歸附"),
      tagged(food100, "糧草充盈"),
      tagged(prestige100, "威望極盛"),
      tagged(eastWind, "借東風"),
      tagged(raid, "赤壁奇襲"),
      tagged(retreat, "退守江夏"),
      tagged(deathBattle, "戰死沙場"),
      tagged(truth, "未分勝負"),
      tagged(noAdvisor, "冇軍師敗亡"),
      tagged(moodBreak, "情緒崩潰"),
      tagged(griefEnd, "悲憤失算"),
      tagged(warlord, "奪江陵"),
      tagged(liedBrother, "兄弟唔認"),
      tagged(wuxiGrudge, "五溪記仇"),
      tagged(emptyHands, "兩頭落空"),
      tagged(cityFire, "帶城破曹"),
      tagged(cityRaid, "帶城夜襲"),
      tagged(cityRetreat, "城還在"),
      tagged(cityTrue, "帶城未分勝負"),
      tagged(huarongRelease, "華容放曹"),
      tagged(cityHuarongRelease, "帶城放曹"),
      tagged(huarongSlay, "華容誅曹"),
      tagged(cityHuarongSlay, "帶城誅曹"),
      tagged(huarongCapture, "華容擒曹"),
      tagged(cityHuarongCapture, "帶城擒曹"),
      tagged(huarongFled, "華容走脫"),
      tagged(cityHuarongFled, "帶城走脫"),
      tagged(trueHold, "守住未分"),
      tagged(cityTrueHold, "兩城未分"),
      tagged(trueRift, "各守各岸"),
      tagged(cityTrueRift, "兩城心涼"),
      tagged(truePress, "再出未分"),
      tagged(cityTruePress, "兩城再出"),
      tagged(trueGain, "再迫一程"),
      tagged(cityTrueGain, "兩城再迫"),
      tagged(jlStand, "江陵還在"),
      tagged(jlTruce, "城下暫和"),
      tagged(jlFeiLeave, "城在人走"),
      tagged(jlWuxiStill, "五溪未消"),
      tagged(jlWuxiEase, "刀未出"),
      tagged(jlFall, "江陵不守"),
      tagged(c14West, "西望門開"),
      tagged(c14Hold, "守荊不西"),
      tagged(c14Pause, "聯吳暫緩"),
      tagged(c14Alone, "孤軍探蜀"),
      tagged(c14Back, "腹背未解"),
      tagged(cityC14West, "帶城西望"),
      tagged(cityC14Hold, "帶城守荊"),
      tagged(cityC14Pause, "帶城暫緩"),
      tagged(cityC14Alone, "帶城探蜀"),
      tagged(cityC14Back, "帶城腹背"),
      tagged(c15Stay, "這一季的價"),
      tagged(c15Flag, "旗號換了"),
      tagged(c15Left, "臥龍旗號"),
      tagged(c20Death, "未能一統"),
      tagged(unifyLost, "失一統"),
      tagged(baoAssassinate, "帳中遇刺"),
      tagged(c20Unify, "天下一統"),
      tagged(c4Jing, "荊州自治"),
      tagged(c5Fields, "歸隱田園")
    ],
    events: [],
    scriptBeats: [
      {
        id: "beat_led_qi",
        beat: true,
        returnTo: "p6_qi",
        stage: 6,
        year: 208,
        character: "劉琦",
        title: "百姓舊願",
        dialogue: "劉琦望住跟你入城班街坊：「使君將啲人帶到嚟江夏，當日應承過唔會丟低佢哋。個倉可以開一截，或者留一隊人守住，你依家點樣落實？」",
        choices: [
          opt("開倉，先安頓跟到嘅人", { food: -2 }, null, {
            flags: ["led_debt_done"],
            afterLine: { who: "劉琦", text: "倉開一截。人先有口飯，城裡嘅米就緊咗。" }
          }),
          opt("留一隊，守住呢批人", { army: -200 }, null, {
            flags: ["led_debt_done"],
            afterLine: { who: "劉琦", text: "你留一隊喺城。街坊有人守，出江嘅人手就少一截。" }
          }),
          opt("先顧眼前，街坊以後再算", { people: -2, prestige: -1 }, null, {
            flags: ["led_debt_done"],
            afterLine: { who: "劉琦", text: "人你帶入嚟，安頓你但係推後。呢筆帳，江夏會記。" }
          })
        ]
      },
      {
        id: "beat_led_meet",
        beat: true,
        returnTo: "p6_meet",
        stage: 6,
        year: 208,
        character: "父老",
        title: "百姓舊願",
        dialogue: "城門口幾個跟到嚟嘅父老攔住：「使君，我哋跟你由新野行到嚟呢度，個倉開唔開、啲人留唔留，你當日講過一句話，依家要有個實質交代。」",
        choices: [
          opt("開倉，先安頓跟到嘅人", { food: -2 }, null, {
            flags: ["led_debt_done"],
            afterLine: { who: "父老", text: "倉門一開，跟到嘅人先肯住低。" }
          }),
          opt("留一隊，守住呢批人", { army: -200 }, null, {
            flags: ["led_debt_done"],
            afterLine: { who: "父老", text: "有兵守住營邊，我哋先敢歇。" }
          }),
          opt("先顧眼前，街坊以後再算", { people: -2, prestige: -1 }, null, {
            flags: ["led_debt_done"],
            afterLine: { who: "父老", text: "跟你走到呢度，原來倉亦不開，人亦不留。呢句說話，街坊記低咗。" }
          })
        ]
      },
      {
        id: "beat_ally_prep",
        beat: true,
        returnTo: "p8_prep",
        stage: 8,
        year: 208,
        character: "周瑜",
        title: "聯盟舊願",
        dialogue: "周瑜收埋張糧單，望你一眼：「大廳上面結盟已經定咗，荊州如果打得落嚟，點樣分，你讓唔讓一步？依家要有一句話。」",
        choices: [
          opt("照舊約，讓一步", { food: -2 }, null, {
            flags: ["alliance_debt_done"],
            afterLine: { who: "周瑜", text: "你讓呢一截。帥印仲在我度，糧但係先過到江東船上。" }
          }),
          opt("先出江，分地以後再算", { prestige: -2 }, null, {
            flags: ["alliance_debt_done", "broke_alliance"],
            afterLine: { who: "周瑜", text: "你當日稱過聯盟，而家但係把分地推後。呢句說話，往後入廳會再提起。" }
          })
        ]
      },
      {
        id: "beat_ally_cities",
        beat: true,
        returnTo: "p8_two_cities",
        stage: 8,
        year: 208,
        character: "魯肅",
        title: "聯盟舊願",
        dialogue: "魯肅喺船頭攔住：「當日大廳上面講過結盟，荊州打完點樣分，開船之前要有一句話。」",
        choices: [
          opt("照舊約，讓一步", { food: -2 }, null, {
            flags: ["alliance_debt_done"],
            afterLine: { who: "魯肅", text: "你肯讓一步。聯盟二字，今日先有個實。" }
          }),
          opt("先出江，分地以後再算", { prestige: -2 }, null, {
            flags: ["alliance_debt_done", "broke_alliance"],
            afterLine: { who: "魯肅", text: "盟約掛在口，分地但係不肯先讓。往後再入廳，人會記得今日呢一句。" }
          })
        ]
      },
      {
        id: "beat_zhuge_prep",
        beat: true,
        returnTo: "p8_prep",
        stage: 8,
        year: 208,
        character: "諸葛亮",
        title: "歸帳",
        dialogue: "諸葛亮行入營帳，收埋把扇：「江夏個糧倉我執理過一轉，應該帶走啲米，我帶返入營帳。」",
        beatResolve: { effect: { food: 2 }, rejoin: "諸葛亮", flags: ["zhuge_returned"] },
        choices: []
      },
      {
        id: "beat_zhuge_cities",
        beat: true,
        returnTo: "p8_two_cities",
        stage: 8,
        year: 208,
        character: "諸葛亮",
        title: "歸帳",
        dialogue: "諸葛亮行入營帳：「新野我守過，城頭支旗仲喺度，應該帶走啲米，我帶返入營帳。」",
        beatResolve: { effect: { food: 2 }, rejoin: "諸葛亮", flags: ["zhuge_returned"] },
        choices: []
      }
    ],
    insertEvents: inserts
  };

  /* 章檔按事件 ID 登記。呢度只記原本順序，跳轉唔靠載入次序。 */
  var eventOrder = [
    "p1_xinye",
    "p1_hearts",
    "p1_army",
    "p1_fan",
    "p1_gate",
    "p2_visits",
    "p2_revisit",
    "p2_plan",
    "p2_other",
    "p2_wild",
    "p2_brothers",
    "p2_ready",
    "p3_bowang",
    "p3_ambush",
    "p3_hold",
    "p3_liti",
    "p3_rock",
    "p3_husan",
    "p3_brush",
    "p3_charge",
    "p3_pangtong",
    "p3_xushu",
    "p3_fazheng",
    "p3_sima",
    "p3_recruit",
    "p3_after",
    "p4_fire",
    "p3_more",
    "p3_more2",
    "p4_more",
    "p4_more2",
    "p4_pangtong",
    "p4_xushu",
    "p4_fazheng",
    "p4_sima",
    "p4_flee",
    "p4_stand",
    "p4_people",
    "p4_xiang",
    "p4_refused",
    "p4_hold_win",
    "p4_counter",
    "p4_held_after",
    "p5_changban",
    "p5_zhao",
    "p5_fei",
    "p5_self",
    "p5_sally",
    "p5_held_join",
    "p5_cross",
    "p6_from_xinye",
    "p6_south_meet",
    "p7_city_name",
    "p7_city_hall",
    "p8_grain_ship",
    "p8_two_cities",
    "p6_jiangxia",
    "p6_qi",
    "p6_own",
    "p6_levy",
    "p6_meet",
    "p7_chai",
    "p7_debate",
    "p7_quan",
    "p7_yu",
    "p7_tea",
    "p7_hall",
    "sw_open",
    "sw_watch1",
    "sw_watch2",
    "sw_watch_fork",
    "sw_aid1",
    "sw_aid2",
    "sw_aid_fork",
    "sw_win_watch",
    "sw_win_aid",
    "sw_lose_watch",
    "sw_lose_aid",
    "sw_lose_after",
    "p8_prep",
    "p8_water",
    "p8_poach",
    "p8_split",
    "p8_eve",
    "p8b_order",
    "p8b_plan",
    "p8b_fog",
    "p8b_return",
    "p8b_fail_fog",
    "p8b_no_zhuge",
    "p8b_no_zhuge_result",
    "av_void",
    "av_beg",
    "av_beg_terms",
    "av_retreat",
    "av_follow",
    "av_solo_gate",
    "p9_chain",
    "p9_wind",
    "p9_grain",
    "p9_fake",
    "p9_ready",
    "p10_battle",
    "p10_fire",
    "p10_melee",
    "p10_raid",
    "p10_end",
    "p10_death",
    "p11_split",
    "p11_night",
    "p11_shan",
    "p12_arrive",
    "p12_flood",
    "p12_oath",
    "p12_oath_cold",
    "p13_news",
    "p13_fall",
    "p13_pincer",
    "p14_order",
    "p14_pass",
    "p14_meet",
    "p14_fight",
    "p15_ash",
    "p15_sun",
    "p15_city",
    "p15_fork",
    "p15_wave",
    "p16_dawn",
    "p16_house",
    "p16_wu",
    "p16_gate",
    "pb_downriver",
    "pb_reed",
    "pb_reed_saved",
    "pb_choice",
    "pb_fan_wall",
    "pb_fan_market",
    "pb_quay",
    "pb_salt",
    "pb_cure",
    "pb_recruit",
    "pb_salt_night",
    "pb_stay",
    "pb_sail",
    "die_huarong_guan",
    "die_huarong_fei",
    "die_huarong_zhao",
    "die_jl_fei",
    "die_jl_shamoke",
    "die_jiangling_guan",
    "die_bowang_fei",
    "die_bowang_guan",
    "die_lei_bowang",
    "die_hu_bowang",
    "die_xinye_guan",
    "die_xinye_fei",
    "die_xinye_zhao",
    "die_lei_xinye",
    "die_hu_xinye",
    "die_hu_hold",
    "die_lei_hold",
    "die_changban_zhao",
    "die_changban_fei",
    "die_changban_guan",
    "die_pang_oil",
    "die_huang_grain",
    "die_fa_fake",
    "die_lei_chibi",
    "die_hu_chibi",
    "die_xu_fire",
    "die_chibi_fei",
    "die_chibi_guan",
    "die_liao_ambush",
    "die_chibi_zhao",
    "die_han_zhao",
    "die_shamoke",
    "c12_open_win",
    "c12_ransom",
    "c12_wei_ash",
    "c12_open_hold",
    "c12_open_broke",
    "c12_open_rift",
    "c12_footing",
    "c12_south",
    "c12_south_camp",
    "c12_hold_city",
    "c12_borrow_wu",
    "c12_north",
    "c12_north_camp",
    "c12_settle",
    "c13_open",
    "c2_enter",
    "c2_meet",
    "c2_raid",
    "c2_return",
    "c13_people",
    "c13_generals",
    "c13_fei",
    "c13_fei_back",
    "c13_wuxi",
    "c13_sun",
    "c13_layout",
    "c14_open",
    "c14_council",
    "c14_hold_end",
    "c4_hold",
    "c4_rule",
    "c14_wu_pause",
    "c14_probe",
    "c14_threshold",
    "c15_open",
    "c15_rumor",
    "c15_choice",
    "c15_zhuge_break",
    "c15_settle",
    "pb_fei_contact",
    "c3_open",
    "c3_board",
    "c3_close",
    "c5_stir",
    "c5_leave",
    "c5_fields",
    "c5_after",
    "c17_fork",
    "c18_canon_open",
    "c18_shu",
    "c18_canon_settle",
    "jia_north_muster",
    "jia_wan_outer",
    "jia_wan_choice",
    "jia_cao_counter",
    "jia_wan_close",
    "yi_north_remnant",
    "yi_rear_alarm",
    "yi_east_or_not",
    "yi_east_prep",
    "bing_river",
    "bing_wu_general",
    "bing_supply",
    "bing_decisive",
    "bing_wu_close",
    "c19_canon_open",
    "c19_lose_jing",
    "c19_canon_settle",
    "c20_canon_open",
    "c20_wu_march",
    "c20_wu_fail",
    "c20_retreat",
    "c20_death",
    "c20_unify"
  ];
  var eventById = {};
  var eventOrderIndex = {};
  var eventOrderI;
  for (eventOrderI = 0; eventOrderI < eventOrder.length; eventOrderI++) {
    eventOrderIndex[eventOrder[eventOrderI]] = eventOrderI;
  }
  window.LIUBEI = {
    opt: opt,
    wake: wake,
    instead: instead,
    gone: gone,
    xinyeHold: xinyeHold,
    registerEvents: function (list) {
      var i;
      for (i = 0; i < list.length; i++) {
        var ev = list[i];
        if (!ev || !ev.id) throw new Error("事件缺少 ID");
        if (!Object.prototype.hasOwnProperty.call(eventOrderIndex, ev.id)) {
          throw new Error("未知事件 ID：" + ev.id);
        }
        eventById[ev.id] = ev;
      }
      var next = [];
      for (i = 0; i < eventOrder.length; i++) {
        if (eventById[eventOrder[i]]) next.push(eventById[eventOrder[i]]);
      }
      window.SCENARIOS.liubei.events = next;
    }
  };
})();
