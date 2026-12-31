/* v5.2 route checks. Not a game file. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map((m) => m[1]);

const context = {
  window: {},
  console,
  Math,
  Date,
  JSON,
  setTimeout,
  clearTimeout
};
context.window = context;
context.window.localStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; }
};
context.localStorage = context.window.localStorage;
vm.createContext(context);

for (const src of scripts) {
  if (src === "js/ui.js" || src === "js/sound.js") continue;
  const code = fs.readFileSync(path.join(root, src), "utf8");
  vm.runInContext(code, context, { filename: src });
}

const Engine = context.window.GameEngine;
const FactionMap = context.window.FactionMap;
const results = [];

function ok(name, cond, detail) {
  results.push({ name, pass: !!cond, detail: detail || "" });
  if (!cond) console.error("FAIL", name, detail || "");
  else console.log("PASS", name, detail || "");
}

function baseSave(eventId, flags, extra) {
  extra = extra || {};
  return {
    version: 1,
    factionId: "liubei",
    lordName: "劉備",
    stats: extra.stats || { army: 8000, people: 50, food: 50, prestige: 50 },
    flags: flags || [],
    roster: extra.roster || ["劉備", "關羽", "張飛", "趙雲", "諸葛亮"],
    historyIds: extra.historyIds || [],
    turnCount: 10,
    currentEventId: eventId,
    period: extra.period || 14,
    entryResolved: {},
    pendingBios: [],
    seenBios: [],
    fallen: extra.fallen || [],
    resumeEventId: "",
    sceneAtId: "",
    insertUsed: {},
    control: {},
    here: extra.here || "jiangling",
    mood: 50,
    notices: [],
    seenStages: extra.seenStages || [1, 2, 3, 4, 14],
    xinyeSacked: false,
    xinyeHeld: false,
    decoyLeader: "",
    anminPoints: 0,
    beizhanPoints: 0,
    pendingEndingId: "",
    deferEndingId: "",
    beatHostId: "",
    passLead: "",
    saveSeq: 1
  };
}

function resume(eventId, flags, extra) {
  return Engine.resumeRun(baseSave(eventId, flags, extra));
}

function choiceTexts(state) {
  return ((state.view && state.view.choices) || []).map((c) => ({
    text: c.text,
    locked: !!c.locked
  }));
}

function pick(state, pred) {
  const choices = (state.view && state.view.choices) || [];
  const idx = choices.findIndex(pred);
  if (idx < 0) throw new Error("no choice: " + JSON.stringify(choiceTexts(state)));
  return Engine.chooseOption(idx);
}

function pickText(state, text) {
  return pick(state, (c) => c.text === text || (c.text && c.text.indexOf(text) !== -1));
}

// Load / register
try {
  Engine.startGame("liubei", "劉備");
  ok("scripts load and start", true);
} catch (err) {
  ok("scripts load and start", false, String(err));
}

// Huarong let_half Guan
{
  let s = resume("p14_meet", ["let_half", "sent_guan_huarong", "claimed_fire"]);
  const texts = choiceTexts(s);
  const cut = texts.find((c) => c.text === "下令截殺");
  const release = texts.find((c) => c.text === "下令放行");
  const self = texts.find((c) => c.text === "交俾關羽自己決");
  ok("let_half guan: cut locked", cut && cut.locked, JSON.stringify(texts));
  ok("let_half guan: release open", release && !release.locked, JSON.stringify(texts));
  ok("let_half guan: self-decide open", self && !self.locked, JSON.stringify(texts));
  ok("let_half guan: no capture", !texts.some((c) => c.text.indexOf("生擒") !== -1), JSON.stringify(texts));
}

// Huarong let_half Fei / Yun / Liu
{
  let s = resume("p14_meet", ["let_half", "sent_fei_huarong", "claimed_fire"], { roster: ["劉備", "張飛", "趙雲"] });
  const texts = choiceTexts(s);
  const cut = texts.find((c) => c.text.indexOf("讓張飛截殺") !== -1);
  const release = texts.find((c) => c.text.indexOf("攔張飛") !== -1);
  ok("let_half fei: cut locked", cut && cut.locked, JSON.stringify(texts));
  ok("let_half fei: release open", release && !release.locked, JSON.stringify(texts));
}
{
  let s = resume("p14_meet", ["let_half", "sent_yun_huarong", "claimed_fire"], { roster: ["劉備", "趙雲"] });
  const texts = choiceTexts(s);
  const cut = texts.find((c) => c.text === "下令截殺");
  const release = texts.find((c) => c.text === "下令放行");
  ok("let_half yun: cut locked", cut && cut.locked, JSON.stringify(texts));
  ok("let_half yun: release open", release && !release.locked, JSON.stringify(texts));
}
{
  let s = resume("p14_meet", ["let_half", "liu_at_huarong", "claimed_fire"], { roster: ["劉備"] });
  const texts = choiceTexts(s);
  const cut = texts.find((c) => c.text === "下令截殺");
  const release = texts.find((c) => c.text === "下令放行");
  ok("let_half liu: cut locked", cut && cut.locked, JSON.stringify(texts));
  ok("let_half liu: release open", release && !release.locked, JSON.stringify(texts));
}

// sealed_pass can cut into fight, slay unlocked
{
  let s = resume("p14_meet", ["sealed_pass", "sent_guan_huarong", "claimed_fire"]);
  s = pickText(s, "下令截殺");
  ok("sealed cut enters fight", s.currentEvent && s.currentEvent.id === "p14_fight", s.currentEvent && s.currentEvent.id);
  const texts = choiceTexts(s);
  const slay = texts.find((c) => c.text === "當面斬死曹操");
  ok("sealed fight slay open", slay && !slay.locked, JSON.stringify(texts));
  ok("fight no capture/flee", texts.length === 1, JSON.stringify(texts));
}

// let_half fight fallback
{
  let s = resume("p14_fight", ["let_half", "sent_guan_huarong", "claimed_fire"]);
  const texts = choiceTexts(s);
  ok("let_half fight not dead-end", texts.some((c) => !c.locked), JSON.stringify(texts));
}

// Guan self-decide no rage -> release continue jing
{
  let s = resume("p14_meet", ["sealed_pass", "sent_guan_huarong", "claimed_fire"]);
  s = pickText(s, "交俾關羽自己決");
  ok("guan no rage goes borrow jing", s.currentEvent && (s.currentEvent.id === "c12_open_win" || s.currentEvent.id === "c12_footing"), (s.currentEvent && s.currentEvent.id) + " ending=" + (s.ending && s.ending.endingId));
}

// Guan self-decide rage -> borrow jing, not fight
{
  let s = resume("p14_meet", ["sealed_pass", "sent_guan_huarong", "claimed_fire", "rage_die_changban_fei"]);
  s = pickText(s, "交俾關羽自己決");
  ok("guan rage goes borrow jing", s.currentEvent && (s.currentEvent.id === "c12_open_win" || s.currentEvent.id === "c12_footing"), (s.currentEvent && s.currentEvent.id) + " ending=" + (s.ending && s.ending.endingId));
  ok("guan rage does not enter fight", !(s.currentEvent && s.currentEvent.id === "p14_fight"));
}

// Guan self-decide stats 0 first
{
  let s = resume("p14_meet", ["sealed_pass", "sent_guan_huarong", "claimed_fire", "rage_die_changban_zhao"], {
    stats: { army: 0, people: 50, food: 50, prestige: 50 }
  });
  s = pickText(s, "交俾關羽自己決");
  ok("guan rage army 0 extreme first", s.ending && String(s.ending.endingId).indexOf("army_0") !== -1, s.ending && s.ending.endingId);
}

// Bao Niang
{
  let s = resume("pb_recruit", [], { period: 16, seenStages: [1, 2, 3, 4, 11, 12, 13, 16] });
  const texts = choiceTexts(s).map((c) => c.text);
  ok("recruit no both", !texts.some((t) => t.indexOf("請兩位") !== -1), JSON.stringify(texts));
  ok("recruit three choices", texts.length === 3, JSON.stringify(texts));
  s = pickText(s, "只請鮑娘留下理鹽");
  ok("bao only goes salt night", s.currentEvent && s.currentEvent.id === "pb_salt_night", s.currentEvent && s.currentEvent.id);
  s = pickText(s, "請佢入帳交收鹽冊");
  ok("salt night to assassinate", s.ending && s.ending.endingId === "liubei_bao_assassinate", s.ending && s.ending.endingId);
}
{
  let s = resume("pb_recruit", [], { period: 16, seenStages: [1, 2, 3, 4, 11, 12, 13, 16] });
  s = pickText(s, "只請尹岐留下行醫");
  ok("yin only goes sail", s.currentEvent && s.currentEvent.id === "pb_sail", s.currentEvent && s.currentEvent.id);
}
{
  let s = resume("pb_sail", ["pb_pu_stays", "pb_ling_stays"], { period: 16, seenStages: [1, 2, 3, 4, 11, 12, 13, 16] });
  const dialogue = (s.view && s.view.dialogue) || "";
  ok("old save bao echo kept", dialogue.indexOf("鮑娘") !== -1, dialogue.slice(0, 200));
}

// Fei contact thresholds
function afterC15(flags) {
  let s = resume("c15_choice", flags, { period: 20, seenStages: [1, 2, 3, 4, 11, 12, 13, 16, 17, 18, 19, 20] });
  s = pickText(s, "不接呢次價");
  if (s.currentEvent && s.currentEvent.id === "c15_zhuge_break") {
    s = pickText(s, "聽孔明");
  }
  return s;
}
{
  const s = afterC15(["pb_tan_north", "held_jiangling"]);
  ok("fei held_jiangling contacts", s.currentEvent && s.currentEvent.id === "pb_fei_contact", s.currentEvent && s.currentEvent.id);
}
{
  const s = afterC15(["pb_tan_north", "c12_from_broke"]);
  ok("fei c12_from_broke contacts", s.currentEvent && s.currentEvent.id === "pb_fei_contact", s.currentEvent && s.currentEvent.id);
}
{
  const s = afterC15(["pb_tan_north", "c12_from_rift"]);
  ok("fei c12_from_rift contacts", s.currentEvent && s.currentEvent.id === "pb_fei_contact", s.currentEvent && s.currentEvent.id);
}
{
  const s = afterC15(["pb_tan_north", "jingnan_base"]);
  ok("fei jingnan_base contacts", s.currentEvent && s.currentEvent.id === "pb_fei_contact", s.currentEvent && s.currentEvent.id);
}
{
  const s = afterC15(["pb_tan_north", "jingnan_push"]);
  ok("fei jingnan_push contacts", s.currentEvent && s.currentEvent.id === "pb_fei_contact", s.currentEvent && s.currentEvent.id);
}
{
  const s = afterC15(["pb_tan_north", "took_changsha"]);
  ok("fei took_changsha alone does not contact", s.currentEvent && s.currentEvent.id === "c17_fork", s.currentEvent && s.currentEvent.id);
}
{
  const s = afterC15(["pb_tan_north", "held_jiangling", "pb_tan_stayed"]);
  ok("fei stayed does not contact", s.currentEvent && s.currentEvent.id === "c17_fork", s.currentEvent && s.currentEvent.id);
}
{
  let s = resume("pb_fei_contact", ["pb_tan_north", "held_jiangling"], { period: 22, seenStages: [1, 2, 3, 4, 11, 12, 13, 16, 17, 18, 19, 20] });
  const before = JSON.stringify(s.control || {});
  s = pickText(s, "記下呢次聯絡");
  ok("fei contact files flag", (s.flags || []).indexOf("pb_tan_filed") !== -1, JSON.stringify(s.flags));
  ok("fei contact goes fork", s.currentEvent && s.currentEvent.id === "c17_fork", s.currentEvent && s.currentEvent.id);
  ok("fei contact does not take wan", !(s.control && s.control.wancheng === "liubei"), JSON.stringify(s.control));
  const board = FactionMap.build(s);
  const weiHas = JSON.stringify(board.wei).indexOf("費櫪") !== -1 && JSON.stringify(board.wei).indexOf("暗線") !== -1;
  const shuHas = JSON.stringify(board.shu).indexOf("費櫪") !== -1 && JSON.stringify(board.shu).indexOf("暗線") !== -1;
  ok("faction wei/shu 暗線", weiHas && shuHas, JSON.stringify({ wei: board.wei.branches, shu: board.shu.branches[2] }));
}

// Jia3 does not pay Fei; Jia5 does
{
  let s = resume("jia_wan_choice", ["pb_tan_filed", "c17_change"], { period: 24, seenStages: [1, 2, 3, 4, 14, 17, 18, 19, 20, 22, 24] });
  s = pickText(s, "圍點打援");
  ok("jia3 does not take wan", !(s.control && s.control.wancheng === "liubei"), JSON.stringify(s.control) + " at " + (s.currentEvent && s.currentEvent.id));
}
{
  let s = resume("jia_wan_close", ["pb_tan_filed", "c17_change"], { period: 24, seenStages: [1, 2, 3, 4, 14, 17, 18, 19, 20, 22, 24] });
  const dialogue = (s.view && s.view.dialogue) || "";
  ok("jia5 shows fei door", dialogue.indexOf("費櫪") !== -1, dialogue);
  s = pickText(s, "佔城作北門");
  ok("jia5 filed takes wan", s.control && s.control.wancheng === "liubei", JSON.stringify(s.control));
}
{
  let s = resume("jia_wan_close", ["pb_tan_filed", "c17_change"], { period: 24 });
  s = pickText(s, "退守保兵力");
  ok("jia5 filed retreat still takes wan", s.control && s.control.wancheng === "liubei", JSON.stringify(s.control));
  ok("jia5 continues yi", s.currentEvent && s.currentEvent.id === "yi_north_remnant", s.currentEvent && s.currentEvent.id);
  ok("chapter yi name", s.periodName === "南北轉折", s.periodName + " / " + s.period);
}
{
  let s = resume("jia_wan_close", ["c17_change"], { period: 24 });
  const dialogue = (s.view && s.view.dialogue) || "";
  ok("jia5 unfiled no fei door", dialogue.indexOf("費櫪") === -1, dialogue);
}

// Fork / C5 / canon death / unify
{
  let s = resume("c17_fork", [], { period: 22, seenStages: [1, 2, 3, 4, 14, 17, 18, 19, 20, 22] });
  const texts = choiceTexts(s).map((c) => c.text);
  ok("fork has canon/change/c5", texts.some((t) => t.indexOf("正史") !== -1) && texts.some((t) => t.indexOf("離開正史") !== -1) && texts.some((t) => t.indexOf("歸田") !== -1), JSON.stringify(texts));
  const c5 = pickText(s, "歸田");
  ok("c5 starts", c5.currentEvent && c5.currentEvent.id === "c5_stir", c5.currentEvent && c5.currentEvent.id);
}
{
  let s = resume("c17_fork", [], { period: 22 });
  s = pickText(s, "走正史");
  ok("canon goes yizhou", s.currentEvent && (s.currentEvent.id === "c18_canon_open" || s.currentEvent.id === "c18_canon_settle" || s.currentEvent.id === "c18_shu"), s.currentEvent && s.currentEvent.id);
}
{
  let s = resume("c20_death", [], { period: 27, seenStages: [1, 2, 3, 4, 14, 17, 18, 19, 20, 22, 23, 25, 27] });
  s = pickText(s, "天下仲係分開的");
  ok("canon death ending", s.ending && s.ending.endingId === "liubei_c20_death", s.ending && s.ending.endingId);
}
{
  let s = resume("c17_fork", [], { period: 22 });
  s = pickText(s, "離開正史");
  ok("change goes jia", s.currentEvent && s.currentEvent.id === "jia_north_muster", s.currentEvent && s.currentEvent.id);
  ok("jia chapter name", s.periodName === "北進壓曹", s.periodName);
}

// Unify success path and star fails
function unifyWalk() {
  let s = resume("jia_north_muster", ["c17_change"], { period: 24, seenStages: [1, 2, 3, 4, 14, 17, 18, 19, 20, 22, 24] });
  s = pickText(s, "全力北上");
  s = pickText(s, "斷糧道");
  s = pickText(s, "圍點打援");
  s = pickText(s, "頂住中軍");
  s = pickText(s, "佔城作北門");
  s = pickText(s, "停進修整");
  s = pickText(s, "回師救");
  s = pickText(s, "即時東征");
  s = pickText(s, "水軍優先");
  ok("bing chapter name", s.periodName === "東征敗吳", s.periodName);
  s = pickText(s, "截船陣");
  s = pickText(s, "避其銳氣");
  s = pickText(s, "等風");
  s = pickText(s, "截船決勝");
  s = pickText(s, "允降收地");
  ok("full unify reaches ending screen", s.currentEvent && s.currentEvent.id === "c20_unify", s.currentEvent && s.currentEvent.id);
  s = pickText(s, "天下收到一處");
  ok("full unify ending", s.ending && s.ending.endingId === "liubei_c20_unify", s.ending && s.ending.endingId);
}
try { unifyWalk(); } catch (err) { ok("full unify path", false, String(err)); }

{
  let s = resume("jia_north_muster", ["c17_change"], { period: 24 });
  s = pickText(s, "賭援軍");
  ok("jia1 gamble loses unify", s.ending && s.ending.endingId === "liubei_unify_lost", s.ending && s.ending.endingId);
}
{
  let s = resume("yi_east_or_not", ["c17_change"], { period: "章乙占位，等統一重編" });
  s = pickText(s, "再等一季");
  ok("yi3 wait loses unify", s.ending && s.ending.endingId === "liubei_unify_lost", s.ending && s.ending.endingId);
}
{
  let s = resume("bing_decisive", ["c17_change"], { period: 26 });
  s = pickText(s, "誘敵登岸");
  ok("bing4 wrong formation loses unify", s.ending && s.ending.endingId === "liubei_unify_lost", s.ending && s.ending.endingId);
}

// Four-char names
{
  const periods = context.window.SCENARIOS.liubei.periods;
  const names = periods.map((p) => p.name + (p.heldName ? "/" + p.heldName : ""));
  ok("name 華容狹路", periods.some((p) => p.stage === 14 && p.name === "華容狹路" && p.heldName === "帶城華容"));
  ok("name 前路分途", periods.some((p) => p.stage === 22 && p.name === "前路分途"));
  ok("name 北進壓曹", periods.some((p) => p.stage === 24 && p.name === "北進壓曹"));
  ok("name 南北轉折 placeholder", periods.some((p) => p.stage === "章乙占位，等統一重編" && p.name === "南北轉折"));
  ok("stage 25 unused by yi", !periods.some((p) => p.stage === 25 && p.name === "南北轉折"));
  ok("name 東征敗吳", periods.some((p) => p.stage === 26 && p.name === "東征敗吳"));
  ok("name 帶城失地", periods.some((p) => p.stage === 27 && p.heldName === "帶城失地"));
  ok("no stage 21", !periods.some((p) => p.stage === 21), names.join(","));
}

// C2 threshold still present
{
  const ev = context.window.SCENARIOS.liubei.events.find((e) => e.id === "c13_open");
  const c2 = ev.choices.find((c) => c.nextEventId === "c2_enter");
  ok("c2 entry kept", !!c2 && c2.armyBelow === 20000, JSON.stringify(c2 && { armyBelow: c2.armyBelow, need: c2.needAnyFlags }));
}

// leftover ids
{
  const ids = context.window.SCENARIOS.liubei.events.map((e) => e.id);
  ok("half-step events gone", !ids.some((id) => id.indexOf("c16_") === 0), ids.filter((id) => id.indexOf("c16_") === 0).join(","));
  ok("c12_ransom kept", ids.indexOf("c12_ransom") !== -1);
  ok("c3 kept", ids.indexOf("c3_open") !== -1);
  ok("c17_door events gone", ids.indexOf("c17_open") === -1 && ids.indexOf("c17_stay") === -1);
}

// section 10 post checks
{
  const src = fs.readFileSync(path.join(root, "js/engine.js"), "utf8") +
    fs.readFileSync(path.join(root, "data/liubei/劉備-費櫪聯絡.js"), "utf8") +
    fs.readFileSync(path.join(root, "data/liubei/劉備-北進壓曹.js"), "utf8");
  ok("no fei army 20000 gate", src.indexOf("armyBelow: 20000") === -1 && !/費櫪[\s\S]{0,80}20000/.test(src));
  ok("fei gate no took_changsha", fs.readFileSync(path.join(root, "js/engine.js"), "utf8").indexOf('feiLandReady') !== -1 &&
    fs.readFileSync(path.join(root, "js/engine.js"), "utf8").indexOf('["held_jiangling", "c12_from_broke", "c12_from_rift", "jingnan_base", "jingnan_push"]') !== -1);
}

const failed = results.filter((r) => !r.pass);
console.log("\nSUMMARY", results.length - failed.length + "/" + results.length, "passed");
if (failed.length) {
  console.log("FAILED ITEMS:");
  failed.forEach((f) => console.log("-", f.name, f.detail));
  process.exit(1);
}
