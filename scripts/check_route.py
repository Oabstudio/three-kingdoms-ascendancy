#!/usr/bin/env python3
"""本地劇情初篩。只讀、不呼叫 AI、不改被檢查的檔。

用法：
  python3 scripts/check_route.py
  python3 scripts/check_route.py data/caocao.js
  python3 scripts/check_route.py data/sunquan.js data/liubei.js
  python3 scripts/check_route.py path/to/route.json

預設檢查現有 data/caocao.js、data/sunquan.js，以及 data/liubei.js
加上 data/liubei/*.js。可指定一個或多個檔案路徑。

支援範圍：
  - JSON：物件或陣列；檢查必要欄位、next / nextEventId 斷線、重複選項、明顯簡體字。
  - 曹操 / 孫權 JS：window.SCENARIOS.* 的 events、choices、nextEventId。
  - 劉備 JS：kit.registerEvents 事件、opt() 第三參數、nextIf.next、
    failNext、death.next、routeLiving.yes/no。單檔檢查劉備章節時，
    會用整條劉備線的事件 ID 判斷斷線，避免跨檔誤報。
  - 重複選項：只看同一個 choices 陣列。文字相同但 meet / needFlags /
    ending 等條件不同，視為條件分支，不報重複。

結束碼：0 無問題；1 有檢查問題；2 用法或讀檔失敗。
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any


REPO_ROOT = Path(__file__).resolve().parent.parent

# 常見簡體專用字。避開繁簡同形或繁體也常用的字，例如 后、里、台、准、云。
SIMPLIFIED_CHARS = set(
    "国这说为会过还对开关门东车马龙风电与从众个们来时现点样么没让给听问间头实体学业动产长"
    "见观觉应经进远连运达选边邓郑邮医华发变号"
)

JSON_EVENT_KEYS = ("id",)
JSON_CHOICE_TEXT_KEYS = ("text", "label", "title")
NEXT_KEYS = ("next", "nextEventId", "next_event_id", "failNext", "deathNext")


class Issue:
    def __init__(self, path: str, kind: str, message: str) -> None:
        self.path = path
        self.kind = kind
        self.message = message

    def line(self) -> str:
        return f"[{self.kind}] {self.path}: {self.message}"


def rel(path: Path) -> str:
    try:
        return str(path.resolve().relative_to(REPO_ROOT))
    except ValueError:
        return str(path)


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def find_simplified(text: str) -> list[str]:
    found = []
    seen = set()
    for ch in text:
        if ch in SIMPLIFIED_CHARS and ch not in seen:
            seen.add(ch)
            found.append(ch)
    return found


def scan_simplified_in_strings(path_label: str, strings: list[tuple[str, str]]) -> list[Issue]:
    issues: list[Issue] = []
    for where, text in strings:
        bad = find_simplified(text)
        if bad:
            issues.append(
                Issue(path_label, "簡繁", f"{where} 出現明顯簡體字：{' '.join(bad)}")
            )
    return issues


def extract_js_strings(source: str) -> list[str]:
    strings: list[str] = []
    i = 0
    n = len(source)
    while i < n:
        ch = source[i]
        if ch in ("'", '"'):
            quote = ch
            i += 1
            buf: list[str] = []
            while i < n:
                cur = source[i]
                if cur == "\\":
                    if i + 1 < n:
                        buf.append(source[i + 1])
                        i += 2
                        continue
                if cur == quote:
                    i += 1
                    break
                buf.append(cur)
                i += 1
            strings.append("".join(buf))
            continue
        if ch == "/" and i + 1 < n and source[i + 1] == "/":
            i = source.find("\n", i)
            if i < 0:
                break
            continue
        if ch == "/" and i + 1 < n and source[i + 1] == "*":
            end = source.find("*/", i + 2)
            i = n if end < 0 else end + 2
            continue
        i += 1
    return strings


def skip_ws(source: str, i: int) -> int:
    n = len(source)
    while i < n and source[i] in " \t\r\n":
        i += 1
    return i


def parse_js_string(source: str, i: int) -> tuple[str, int] | None:
    if i >= len(source) or source[i] not in ("'", '"'):
        return None
    quote = source[i]
    i += 1
    buf: list[str] = []
    n = len(source)
    while i < n:
        cur = source[i]
        if cur == "\\":
            if i + 1 < n:
                buf.append(source[i + 1])
                i += 2
                continue
        if cur == quote:
            return "".join(buf), i + 1
        buf.append(cur)
        i += 1
    return None


def parse_js_value_span(source: str, i: int) -> tuple[str, int]:
    """Return a raw slice for one JS argument / value, respecting strings and nesting."""
    i = skip_ws(source, i)
    start = i
    n = len(source)
    depth_paren = depth_brace = depth_brack = 0
    while i < n:
        ch = source[i]
        if ch in ("'", '"'):
            parsed = parse_js_string(source, i)
            if parsed is None:
                break
            i = parsed[1]
            continue
        if ch == "/" and i + 1 < n and source[i + 1] == "/":
            nl = source.find("\n", i)
            i = n if nl < 0 else nl
            continue
        if ch == "/" and i + 1 < n and source[i + 1] == "*":
            end = source.find("*/", i + 2)
            i = n if end < 0 else end + 2
            continue
        if ch == "(":
            depth_paren += 1
        elif ch == ")":
            if depth_paren == 0 and depth_brace == 0 and depth_brack == 0:
                break
            depth_paren -= 1
        elif ch == "{":
            depth_brace += 1
        elif ch == "}":
            if depth_brace == 0 and depth_paren == 0 and depth_brack == 0:
                break
            depth_brace -= 1
        elif ch == "[":
            depth_brack += 1
        elif ch == "]":
            if depth_brack == 0 and depth_paren == 0 and depth_brace == 0:
                break
            depth_brack -= 1
        elif ch == "," and depth_paren == 0 and depth_brace == 0 and depth_brack == 0:
            break
        i += 1
    return source[start:i].strip(), i


def parse_call_args(source: str, open_paren: int) -> tuple[list[str], int]:
    args: list[str] = []
    i = open_paren + 1
    n = len(source)
    while i < n:
        i = skip_ws(source, i)
        if i < n and source[i] == ")":
            return args, i + 1
        raw, i = parse_js_value_span(source, i)
        args.append(raw)
        i = skip_ws(source, i)
        if i < n and source[i] == ",":
            i += 1
            continue
        if i < n and source[i] == ")":
            return args, i + 1
        break
    return args, i


def unquote_js(raw: str) -> str | None:
    raw = raw.strip()
    if raw in ("null", "undefined", ""):
        return None
    parsed = parse_js_string(raw, 0)
    if parsed and parsed[1] == len(raw):
        return parsed[0]
    return None


def collect_quoted_ids(source: str, key: str) -> list[str]:
    pattern = re.compile(rf"""\b{re.escape(key)}\s*:\s*(['"])(.*?)\1""")
    return [m.group(2) for m in pattern.finditer(source)]


def collect_next_targets_from_js(source: str) -> list[tuple[str, str]]:
    targets: list[tuple[str, str]] = []

    for match in re.finditer(r"""\bnextEventId\s*:\s*(null|['"][^'"]*['"])""", source):
        raw = match.group(1)
        if raw == "null":
            continue
        value = unquote_js(raw)
        if value:
            targets.append(("nextEventId", value))

    for key in ("failNext", "deathNext", "success", "fail"):
        for value in collect_quoted_ids(source, key):
            if value:
                targets.append((key, value))

    for match in re.finditer(r"""\bnext\s*:\s*(['"])(.*?)\1""", source):
        targets.append(("next", match.group(2)))

    for match in re.finditer(r"""\b(?:yes|no)\s*:\s*(['"])(.*?)\1""", source):
        value = match.group(2)
        if re.match(r"^[A-Za-z0-9_]+$", value):
            targets.append(("routeLiving", value))

    for fn in ("opt", "gone"):
        start = 0
        needle = fn + "("
        while True:
            pos = source.find(needle, start)
            if pos < 0:
                break
            # Avoid matching kit.opt assignment or function definitions named opt.
            before = source[max(0, pos - 9) : pos]
            if "function " in before or before.endswith("."):
                # kit.opt( is a call; function opt( is a definition.
                if "function " in before:
                    start = pos + len(needle)
                    continue
            args, end = parse_call_args(source, pos + len(fn))
            if fn == "opt" and len(args) >= 3:
                nxt = unquote_js(args[2])
                if nxt:
                    targets.append(("opt.next", nxt))
            if fn == "gone" and len(args) >= 3:
                nxt = unquote_js(args[2])
                if nxt:
                    targets.append(("gone.next", nxt))
            start = end if end > pos else pos + len(needle)

    # wake(id, stage, year, title, line, nextId, rageText)
    start = 0
    while True:
        pos = source.find("wake(", start)
        if pos < 0:
            break
        before = source[max(0, pos - 9) : pos]
        if "function " in before:
            start = pos + 5
            continue
        args, end = parse_call_args(source, pos + 4)
        if len(args) >= 6:
            nxt = unquote_js(args[5])
            if nxt:
                targets.append(("wake.next", nxt))
        start = end if end > pos else pos + 5

    return targets


def extract_choices_arrays(source: str) -> list[tuple[int, str]]:
    arrays: list[tuple[int, str]] = []
    for match in re.finditer(r"\bchoices\s*:", source):
        i = skip_ws(source, match.end())
        if i >= len(source) or source[i] != "[":
            continue
        raw, _end = parse_js_value_span(source, i)
        arrays.append((match.start(), raw))
    return arrays


def extract_quoted_field(obj_src: str, key: str) -> str | None:
    match = re.search(rf"""\b{re.escape(key)}\s*:\s*""", obj_src)
    if not match:
        return None
    parsed = parse_js_string(obj_src, skip_ws(obj_src, match.end()))
    if not parsed:
        return None
    return parsed[0]


def choice_signatures_in_array(array_src: str) -> list[tuple[str, str]]:
    """Return (visible_text, condition_signature) for choices in one array."""
    found: list[tuple[str, str]] = []
    start = 0
    while True:
        pos = array_src.find("opt(", start)
        if pos < 0:
            break
        args, end = parse_call_args(array_src, pos + 3)
        if args:
            text = unquote_js(args[0])
            extra = args[3] if len(args) >= 4 else ""
            if text:
                found.append((text, extra))
        start = end if end > pos else pos + 4

    if found:
        return found

    # 曹操 / 孫權：choices 內是 { text, nextEventId } 物件。
    i = 0
    n = len(array_src)
    while i < n:
        if array_src[i] == "{":
            raw, end = parse_js_value_span(array_src, i)
            text = extract_quoted_field(raw, "text")
            if text and ("nextEventId" in raw or "setFlags" in raw):
                found.append((text, raw))
            i = end if end > i else i + 1
            continue
        i += 1
    return found


def texts_in_choices_array(array_src: str) -> list[str]:
    return [text for text, _sig in choice_signatures_in_array(array_src)]


def collect_choice_texts_from_js(source: str) -> list[tuple[str, list[str]]]:
    """只檢查同一個 choices 陣列內的選項文字，不把對白或 afterLine 算進去。"""
    events: list[tuple[str, list[str]]] = []
    event_ids = [(m.start(), m.group(2)) for m in re.finditer(r"""\bid\s*:\s*(['"])(.*?)\1""", source)]

    def event_at(pos: int) -> str:
        current = event_ids[0][1] if event_ids else "?"
        for start, eid in event_ids:
            if start <= pos:
                current = eid
            else:
                break
        return current

    grouped: dict[str, list[tuple[str, str]]] = {}
    order: list[str] = []
    for pos, array_src in extract_choices_arrays(source):
        eid = event_at(pos)
        key = f"{eid}@{pos}"
        grouped[key] = choice_signatures_in_array(array_src)
        order.append(key)
    for key in order:
        eid = key.split("@", 1)[0]
        events.append((eid, grouped[key]))
    return events


def collect_event_ids_from_js(source: str) -> list[str]:
    ids = []
    # Event objects use id: "..."
    for match in re.finditer(r"""\bid\s*:\s*(['"])(.*?)\1""", source):
        ids.append(match.group(2))
    # wake("id", ...)
    start = 0
    while True:
        pos = source.find("wake(", start)
        if pos < 0:
            break
        before = source[max(0, pos - 9) : pos]
        if "function " in before:
            start = pos + 5
            continue
        args, end = parse_call_args(source, pos + 4)
        if args:
            eid = unquote_js(args[0])
            if eid:
                ids.append(eid)
        start = end if end > pos else pos + 5
    return ids


def check_duplicate_choices(path_label: str, grouped: list[tuple[str, list[tuple[str, str]]]]) -> list[Issue]:
    issues: list[Issue] = []
    for eid, choices in grouped:
        seen: dict[tuple[str, str], int] = {}
        for text, signature in choices:
            key_text = text.strip()
            if not key_text:
                continue
            key = (key_text, signature.strip())
            seen[key] = seen.get(key, 0) + 1
        for (text, _signature), count in seen.items():
            if count > 1:
                issues.append(
                    Issue(path_label, "重複選項", f"事件 {eid} 有重複選項「{text}」×{count}")
                )
    return issues


def check_js_required_fields(path: Path, source: str) -> list[Issue]:
    issues: list[Issue] = []
    label = rel(path)
    name = path.name

    if name in ("caocao.js", "sunquan.js") or "SCENARIOS." in source:
        if "events:" not in source and "events :" not in source:
            issues.append(Issue(label, "欄位", "找不到 events 陣列"))
        for field in ("id:", "stage:", "year:", "character:", "dialogue:", "choices:"):
            if field not in source:
                issues.append(Issue(label, "欄位", f"缺少常見欄位 {field[:-1]}"))
        if "nextEventId" not in source:
            issues.append(Issue(label, "欄位", "選項缺少 nextEventId"))

    if "registerEvents" in source:
        if "id:" not in source:
            issues.append(Issue(label, "欄位", "劉備事件缺少 id"))
        if "choices:" not in source:
            issues.append(Issue(label, "欄位", "劉備事件缺少 choices"))
        if "opt(" not in source and "text:" not in source:
            issues.append(Issue(label, "欄位", "劉備事件缺少選項文字"))

    return issues


def load_liubei_event_ids() -> set[str]:
    ids: set[str] = set()
    liubei_root = REPO_ROOT / "data" / "liubei.js"
    chapter_dir = REPO_ROOT / "data" / "liubei"
    files = []
    if liubei_root.exists():
        files.append(liubei_root)
    if chapter_dir.is_dir():
        files.extend(sorted(chapter_dir.glob("*.js")))
    for path in files:
        ids.update(collect_event_ids_from_js(read_text(path)))
    return ids


def is_liubei_path(path: Path) -> bool:
    resolved = path.resolve()
    liubei_js = (REPO_ROOT / "data" / "liubei.js").resolve()
    liubei_dir = (REPO_ROOT / "data" / "liubei").resolve()
    return resolved == liubei_js or liubei_dir in resolved.parents or resolved == liubei_dir


def check_js_file(path: Path, known_ids: set[str] | None = None) -> list[Issue]:
    source = read_text(path)
    label = rel(path)
    issues: list[Issue] = []
    issues.extend(check_js_required_fields(path, source))

    local_ids = set(collect_event_ids_from_js(source))
    ids = set(known_ids) if known_ids is not None else set(local_ids)
    if is_liubei_path(path):
        ids |= load_liubei_event_ids()

    # Ending ids are valid terminals even when they are not playable events.
    ending_ids = set(collect_quoted_ids(source, "id"))
    ids |= ending_ids

    for kind, target in collect_next_targets_from_js(source):
        if target not in ids:
            issues.append(Issue(label, "斷線", f"{kind} 指向不存在節點：{target}"))

    issues.extend(check_duplicate_choices(label, collect_choice_texts_from_js(source)))

    strings = [(f"字串#{i+1}", text) for i, text in enumerate(extract_js_strings(source))]
    issues.extend(scan_simplified_in_strings(label, strings))
    return issues


def walk_json_nodes(data: Any) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    events: list[dict[str, Any]] = []
    choices: list[dict[str, Any]] = []

    def visit(node: Any) -> None:
        if isinstance(node, dict):
            if "id" in node and ("choices" in node or "dialogue" in node or "text" in node or "next" in node):
                events.append(node)
            if any(k in node for k in JSON_CHOICE_TEXT_KEYS) and any(k in node for k in NEXT_KEYS + ("endingId",)):
                choices.append(node)
            for value in node.values():
                visit(value)
        elif isinstance(node, list):
            for item in node:
                visit(item)

    visit(data)
    return events, choices


def json_strings(node: Any, prefix: str = "$") -> list[tuple[str, str]]:
    found: list[tuple[str, str]] = []
    if isinstance(node, str):
        found.append((prefix, node))
    elif isinstance(node, dict):
        for key, value in node.items():
            found.extend(json_strings(value, f"{prefix}.{key}"))
    elif isinstance(node, list):
        for i, value in enumerate(node):
            found.extend(json_strings(value, f"{prefix}[{i}]"))
    return found


def check_json_file(path: Path) -> list[Issue]:
    label = rel(path)
    issues: list[Issue] = []
    try:
        data = json.loads(read_text(path))
    except json.JSONDecodeError as exc:
        return [Issue(label, "JSON", f"無法解析：{exc}")]

    if path.name == "task_card.json":
        required = [
            "task_id",
            "route",
            "owner",
            "goal",
            "input_files",
            "required_flags",
            "exit_criteria",
            "retries",
        ]
        if not isinstance(data, dict):
            return [Issue(label, "欄位", "工單卡必須是物件")]
        for key in required:
            if key not in data:
                issues.append(Issue(label, "欄位", f"缺少必要欄位 {key}"))
        return issues

    if path.name == "project_state.json":
        required = [
            "current_route",
            "current_stage",
            "current_chapter",
            "next_role",
            "state_machine",
            "stop_loss",
        ]
        if not isinstance(data, dict):
            return [Issue(label, "欄位", "project_state 必須是物件")]
        for key in required:
            if key not in data:
                issues.append(Issue(label, "欄位", f"缺少必要欄位 {key}"))
        return issues

    if path.name == "quota_ledger.json":
        if not isinstance(data, dict) or "roles" not in data:
            return [Issue(label, "欄位", "quota_ledger 缺少 roles")]
        allowed = {"WORKING", "RESTING", "WAITING", "BLOCKED"}
        for role in data.get("roles", []):
            name = role.get("name", "?")
            for key in ("weekly_limit", "used_tokens", "status", "status_text", "current_task_id"):
                if key not in role:
                    issues.append(Issue(label, "欄位", f"{name} 缺少 {key}"))
            status = role.get("status")
            if status not in allowed:
                issues.append(Issue(label, "欄位", f"{name} 狀態不合法：{status}"))
            text = str(role.get("status_text") or "")
            if not (5 <= len(text) <= 8):
                issues.append(Issue(label, "欄位", f"{name} status_text 必須 5–8 字，目前 {len(text)} 字"))
        return issues

    events, choices = walk_json_nodes(data)
    ids = {str(ev.get("id")) for ev in events if ev.get("id")}

    if not events and isinstance(data, dict) and "events" not in data and "nodes" not in data:
        issues.append(Issue(label, "欄位", "JSON 未找到 events / nodes / 帶 id 的節點"))

    for ev in events:
        eid = ev.get("id", "?")
        if "id" not in ev:
            issues.append(Issue(label, "欄位", "節點缺少 id"))
        if "choices" in ev and not isinstance(ev.get("choices"), list):
            issues.append(Issue(label, "欄位", f"節點 {eid} 的 choices 必須是陣列"))
        choice_list = ev.get("choices") if isinstance(ev.get("choices"), list) else []
        texts = []
        for choice in choice_list:
            if not isinstance(choice, dict):
                issues.append(Issue(label, "欄位", f"節點 {eid} 有非物件選項"))
                continue
            text = next((choice.get(k) for k in JSON_CHOICE_TEXT_KEYS if choice.get(k)), None)
            if not text:
                issues.append(Issue(label, "欄位", f"節點 {eid} 有選項缺少文字"))
            else:
                texts.append(str(text))
            nxt = None
            for key in NEXT_KEYS:
                if key in choice and choice.get(key) not in (None, ""):
                    nxt = str(choice.get(key))
                    break
            if nxt and nxt not in ids:
                issues.append(Issue(label, "斷線", f"節點 {eid} 的 next 指向不存在節點：{nxt}"))
        issues.extend(check_duplicate_choices(label, [(str(eid), [(t, "") for t in texts])]))

    for choice in choices:
        nxt = None
        for key in NEXT_KEYS:
            if key in choice and choice.get(key) not in (None, ""):
                nxt = str(choice.get(key))
                break
        if nxt and ids and nxt not in ids:
            issues.append(Issue(label, "斷線", f"選項 next 指向不存在節點：{nxt}"))

    issues.extend(scan_simplified_in_strings(label, json_strings(data)))
    return issues


def default_targets() -> list[Path]:
    targets = [
        REPO_ROOT / "data" / "caocao.js",
        REPO_ROOT / "data" / "sunquan.js",
        REPO_ROOT / "data" / "liubei.js",
    ]
    chapter_dir = REPO_ROOT / "data" / "liubei"
    if chapter_dir.is_dir():
        targets.extend(sorted(chapter_dir.glob("*.js")))
    return [p for p in targets if p.exists()]


def check_path(path: Path) -> list[Issue]:
    if not path.exists():
        return [Issue(rel(path), "讀檔", "檔案不存在")]
    suffix = path.suffix.lower()
    if suffix == ".json":
        return check_json_file(path)
    if suffix == ".js":
        return check_js_file(path)
    return [Issue(rel(path), "讀檔", f"暫不支援副檔名 {suffix}")]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="本地劇情初篩：欄位、斷線、重複選項、明顯簡繁錯字。只讀，不呼叫 AI。"
    )
    parser.add_argument("paths", nargs="*", help="要檢查的 JSON 或 JS 路徑；省略則檢查現有劇情資料")
    args = parser.parse_args(argv)

    paths = [Path(p) for p in args.paths] if args.paths else default_targets()
    if not paths:
        print("沒有可檢查的檔案。", file=sys.stderr)
        return 2

    all_issues: list[Issue] = []
    checked = 0
    for path in paths:
        resolved = path if path.is_absolute() else (Path.cwd() / path)
        if not resolved.exists():
            resolved = REPO_ROOT / path
        try:
            issues = check_path(resolved)
        except OSError as exc:
            print(f"讀檔失敗：{path} ({exc})", file=sys.stderr)
            return 2
        checked += 1
        all_issues.extend(issues)

    print(f"已檢查 {checked} 個檔。只讀，未改任何資料。")
    if not all_issues:
        print("結果：通過。未發現欄位缺失、斷線、重複選項或明顯簡體字。")
        return 0

    print(f"結果：發現 {len(all_issues)} 項。")
    for issue in all_issues:
        print(issue.line())
    return 1


if __name__ == "__main__":
    sys.exit(main())
