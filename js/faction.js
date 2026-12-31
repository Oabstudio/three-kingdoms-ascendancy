/* 魏蜀吳勢力圖。只讀旗標同班底，唔改局內狀態，亦唔寫新人物文案。 */
(function (root) {
  var SHU_ADVISORS = ["諸葛亮", "龐統", "徐庶", "法正", "司馬徽", "李鐵", "胡三"];

  function has(flags, name) {
    return flags.indexOf(name) !== -1;
  }

  function listed(list, name) {
    return list.indexOf(name) !== -1;
  }

  function node(name, seat, status, tag) {
    return { name: name, seat: seat, status: status, empty: false, tag: tag || "" };
  }

  function emptySeat(label, seat) {
    return { name: "", seat: seat, status: "", empty: true, label: label };
  }

  /* 主公：cao_slain 或 cao_caught 先換曹丕。贖回會清 cao_caught，於是返曹操。
     扣押留住 cao_caught。營中處決清 cao_caught 但寫 cao_slain，仍然係曹丕。 */
  function weiLord(flags) {
    if (has(flags, "cao_slain") || has(flags, "cao_caught")) return "曹丕";
    return "曹操";
  }

  /* 張飛暫離：呢幾支先算人離開中軍。
     fei_estranged — 人在城、唔入帳。
     ignored_fei — 由得佢，未歸隊之前唔算在陣。
     fei_left_aside — 暫不尋，缺口留住。
     fei_gate_only — 守一門，唔入中軍帳。
     c12_via_fei — 城在人走，人已離冊；未重新入列就係暫離。
     fei_returned 並且人在班底、又冇再被 fei_estranged，先算歸隊在陣。
     戰死蓋過以上全部。 */
  function feiStatus(flags, roster, fallen) {
    if (listed(fallen, "張飛")) return "戰死";
    if (has(flags, "fei_returned") && listed(roster, "張飛") && !has(flags, "fei_estranged")) return "在陣";
    if (has(flags, "fei_estranged")) return "暫離";
    if (has(flags, "fei_gate_only") && !has(flags, "fei_returned")) return "暫離";
    if (has(flags, "fei_left_aside") && !has(flags, "fei_returned")) return "暫離";
    if (has(flags, "ignored_fei") && !has(flags, "fei_returned")) return "暫離";
    if (has(flags, "c12_via_fei") && !listed(roster, "張飛")) return "暫離";
    if (listed(roster, "張飛")) return "在陣";
    return "暫離";
  }

  function coreStatus(name, roster, fallen) {
    if (listed(fallen, name)) return "戰死";
    if (listed(roster, name)) return "在陣";
    return "暫離";
  }

  function campStatus(name, roster, fallen) {
    if (listed(fallen, name)) return "戰死";
    if (listed(roster, name)) return "在陣";
    return "";
  }

  /* 諸葛亮：班底優先。唔在班底而又有 zhuge_to_wu，先由蜀缺席、改坐吳軍師欄。
     否則 zhuge_rear 未配合 zhuge_returned 就係暫離。zhuge_refused 或未請過就唔出列。 */
  function zhugePlace(flags, roster, fallen) {
    if (listed(fallen, "諸葛亮")) return { side: "shu", status: "戰死" };
    if (listed(roster, "諸葛亮")) return { side: "shu", status: "在陣" };
    if (has(flags, "zhuge_to_wu")) return { side: "wu", status: "在陣" };
    if (has(flags, "zhuge_rear") && !has(flags, "zhuge_returned")) return { side: "shu", status: "暫離" };
    return null;
  }

  function advisorNodes(flags, roster, fallen) {
    var zhuge = zhugePlace(flags, roster, fallen);
    var list = [];
    var i;
    for (i = 0; i < SHU_ADVISORS.length; i++) {
      var name = SHU_ADVISORS[i];
      if (name === "諸葛亮") {
        if (zhuge && zhuge.side === "shu") list.push(node(name, "軍師", zhuge.status));
        continue;
      }
      if (listed(fallen, name)) list.push(node(name, "軍師", "戰死"));
      else if (listed(roster, name)) list.push(node(name, "軍師", "在陣"));
    }
    return list;
  }

  /* 只收黃忠：魏延 weiyan_held_back。兩者暫觀：generals_deferred。入冊或旗標先出列。 */
  function jingnanStatus(name, flags, roster, fallen) {
    if (listed(fallen, name)) return "戰死";
    if (listed(roster, name)) return "在陣";
    if (name === "魏延" && has(flags, "weiyan_held_back")) return "暫離";
    if (has(flags, "generals_deferred")) return "暫離";
    if (name === "黃忠" && has(flags, "roster_huang")) return listed(roster, name) ? "在陣" : "暫離";
    if (name === "魏延" && has(flags, "roster_weiyan")) return listed(roster, name) ? "在陣" : "暫離";
    return "";
  }

  function showJingnan(name, flags, roster, fallen) {
    if (listed(roster, name) || listed(fallen, name)) return true;
    if (has(flags, "generals_deferred")) return true;
    if (name === "黃忠" && has(flags, "roster_huang")) return true;
    if (name === "魏延" && (has(flags, "roster_weiyan") || has(flags, "weiyan_held_back"))) return true;
    return false;
  }

  /* 張遼、徐晃只睇有冇入劉備班底。唔睇 got_liao／got_xuhuang。戰死以 fallen 為準。 */
  function defector(name, roster, fallen) {
    if (listed(fallen, name)) return { shu: "戰死", wei: "戰死" };
    if (listed(roster, name)) return { shu: "收降", wei: "已投蜀" };
    return { shu: "", wei: "在陣" };
  }

  function pushCamp(list, name, roster, fallen) {
    var status = campStatus(name, roster, fallen);
    if (!status) return;
    list.push(node(name, "隸屬武將", status));
  }

  function branch(heads, children) {
    return { heads: heads, children: children || [] };
  }

  function build(state) {
    var flags = state && state.flags ? state.flags : [];
    var roster = state && state.roster ? state.roster : [];
    var fallen = state && state.fallen ? state.fallen : [];
    var liao = defector("張遼", roster, fallen);
    var huang = defector("徐晃", roster, fallen);
    var zhuge = zhugePlace(flags, roster, fallen);
    var advisors = advisorNodes(flags, roster, fallen);
    if (!advisors.length) advisors = [emptySeat("軍師", "軍師")];

    /* 主公同時連關羽、軍師位、張飛。軍師下面只接軍師。
       趙雲、周倉歸關羽。其餘隸屬武將歸張飛，唔掛喺軍師下面。 */
    var underGuan = [node("趙雲", "隸屬武將", coreStatus("趙雲", roster, fallen))];
    pushCamp(underGuan, "周倉", roster, fallen);
    var underFei = [];
    pushCamp(underFei, "阿海", roster, fallen);
    pushCamp(underFei, "沙摩柯", roster, fallen);
    if (showJingnan("黃忠", flags, roster, fallen)) {
      underFei.push(node("黃忠", "隸屬武將", jingnanStatus("黃忠", flags, roster, fallen)));
    }
    if (showJingnan("魏延", flags, roster, fallen)) {
      underFei.push(node("魏延", "隸屬武將", jingnanStatus("魏延", flags, roster, fallen)));
    }
    if (liao.shu) underFei.push(node("張遼", "隸屬武將", liao.shu));
    if (huang.shu) underFei.push(node("徐晃", "隸屬武將", huang.shu));
    if (has(flags, "pb_tan_filed")) underFei.push(node("費櫪", "船工", "在陣", "暗線"));

    var xun = listed(fallen, "荀攸") ? "戰死" : "在陣";
    var wuAdvisors = [node("魯肅", "軍師", listed(fallen, "魯肅") ? "戰死" : "在陣")];
    if (zhuge && zhuge.side === "wu") wuAdvisors.push(node("諸葛亮", "軍師", zhuge.status));

    return {
      wei: {
        id: "wei",
        name: "魏",
        lord: node(weiLord(flags), "主公", "在陣"),
        branches: [
          branch([node("荀攸", "軍師", xun)], []),
          branch([node("張遼", "核心大將", liao.wei)], [node("曹仁", "隸屬武將", "在陣")]),
          branch([node("徐晃", "核心大將", huang.wei)], has(flags, "pb_tan_filed") ? [node("費櫪", "船工", "在陣", "暗線")] : [])
        ]
      },
      shu: {
        id: "shu",
        name: "蜀",
        lord: node("劉備", "主公", "在陣"),
        branches: [
          branch([node("關羽", "核心大將", coreStatus("關羽", roster, fallen))], underGuan),
          branch(advisors, []),
          branch([node("張飛", "核心大將", feiStatus(flags, roster, fallen))], underFei)
        ]
      },
      wu: {
        id: "wu",
        name: "吳",
        lord: node("孫權", "主公", "在陣"),
        branches: [
          branch([node("周瑜", "核心大將", listed(fallen, "周瑜") ? "戰死" : "在陣")], [
            node("黃蓋", "隸屬武將", listed(fallen, "黃蓋") ? "戰死" : "在陣"),
            node("呂蒙", "隸屬武將", "在陣"),
            node("陸遜", "隸屬武將", "在陣")
          ]),
          branch(wuAdvisors, [])
        ]
      }
    };
  }

  root.FactionMap = { build: build };
})(typeof window !== "undefined" ? window : this);
