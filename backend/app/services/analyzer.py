from typing import Any

from app.services.categories import (
    TEXT_PATTERNS,
    get_archetypes,
    get_category_meta,
    get_questions,
)
from app.services.safety import SAFETY_RESOURCES, SafetyResult, check_safety


def _severity_from_flags(red: int, green: int) -> str:
    net = red - green * 0.5
    if net <= 2:
        return "LOW"
    if net <= 6:
        return "MODERATE"
    if net <= 12:
        return "HIGH"
    return "CRITICAL"


def _pick_archetype(category: str, red_flags: int) -> dict[str, str]:
    archetypes = sorted(get_archetypes(category), key=lambda a: a["min_flags"], reverse=True)
    for arch in archetypes:
        if red_flags >= arch["min_flags"]:
            return {"name": arch["name"], "description": arch["desc"]}
    fallback = archetypes[-1] if archetypes else {"name": "Unknown Pattern", "desc": ""}
    return {"name": fallback["name"], "description": fallback["desc"]}


def _analyze_quiz_answers(category: str, answers: dict[str, int]) -> tuple[int, int, list[str], list[str]]:
    questions = {q["id"]: q for q in get_questions(category)}
    red = 0
    green = 0
    red_evidence: list[str] = []
    green_evidence: list[str] = []

    for qid, option_idx in answers.items():
        q = questions.get(qid)
        if not q:
            continue
        if option_idx < 0 or option_idx >= len(q["options"]):
            continue
        opt = q["options"][option_idx]
        weight = opt.get("weight", 0)
        if opt.get("green") or weight < 0:
            green += 1
            green_evidence.append(f"{q['text'][:60]}… → {opt['label']}")
        elif weight > 0:
            red += weight
            red_evidence.append(f"{q['text'][:60]}… → {opt['label']}")

    return red, green, red_evidence[:5], green_evidence[:5]


def _analyze_free_text(category: str, text: str) -> tuple[int, int, list[str], list[str]]:
    lower = text.lower()
    red = 0
    green = 0
    red_evidence: list[str] = []
    green_evidence: list[str] = []

    for rule in TEXT_PATTERNS.get(category, []):
        hits = [p for p in rule["patterns"] if p in lower]
        if not hits:
            continue
        weight = rule.get("weight", 1)
        flag_text = rule.get("flag", rule["patterns"][0])
        if rule.get("green") or weight < 0:
            green += 1
            green_evidence.append(flag_text)
        else:
            red += weight * len(hits)
            red_evidence.append(flag_text)

    word_count = len(text.split())
    if word_count > 100:
        red_evidence.append(f"Extended testimony submitted ({word_count} words) — pattern density elevated")
        red += min(3, word_count // 100)

    return red, green, red_evidence[:6], green_evidence[:4]


def _verdict_copy(category: str, red: int, green: int, severity: str) -> str:
    meta = get_category_meta(category)
    tone = meta.get("tone", "investigation")

    if severity == "LOW":
        return f"The evidence is mostly clean. A few anomalies, nothing that screams {tone} — yet."
    if severity == "MODERATE":
        return f"Pattern detected. Not a catastrophe, but this {meta.get('label', 'situation').lower()} has tells worth watching."
    if severity == "HIGH":
        return f"The case file is thick. Multiple independent signals point the same direction — and it's not flattering to the situation."
    return f"Overwhelming evidence. By every metric we track, this {meta.get('label', 'dynamic').lower()} is running a playbook you didn't consent to."


def analyze_case(
    category: str,
    input_mode: str,
    answers: dict[str, int] | None = None,
    free_text: str | None = None,
    safety: SafetyResult | None = None,
) -> dict[str, Any]:
    combined_text = free_text or ""
    if answers:
        for q in get_questions(category):
            qid = q["id"]
            if qid in answers:
                idx = answers[qid]
                if 0 <= idx < len(q["options"]):
                    combined_text += " " + q["options"][idx]["label"]

    if safety is None:
        safety = check_safety(combined_text)

    if safety.triggered:
        return {
            "safety_mode": True,
            "safety_severity": safety.severity,
            "safety_message": safety.message,
            "resources": SAFETY_RESOURCES.get(safety.severity, SAFETY_RESOURCES["moderate"]),
            "red_flags": 0,
            "green_flags": 0,
            "severity": "SAFETY",
            "archetype": None,
            "signal_strength": 100,
            "verdict": None,
            "red_evidence": [],
            "green_evidence": [],
            "category_meta": get_category_meta(category),
        }

    red, green, red_ev, green_ev = 0, 0, [], []

    if answers:
        r, g, re, ge = _analyze_quiz_answers(category, answers)
        red += r
        green += g
        red_ev.extend(re)
        green_ev.extend(ge)

    if free_text and free_text.strip():
        r, g, re, ge = _analyze_free_text(category, free_text)
        red += r
        green += g
        red_ev.extend(re)
        green_ev.extend(ge)

    red = max(0, red)
    green = max(0, green)
    severity = _severity_from_flags(red, green)
    archetype = _pick_archetype(category, red)
    meta = get_category_meta(category)

    total_steps = max(1, len(get_questions(category)) + (1 if free_text else 0))
    answered = len(answers or {}) + (1 if free_text else 0)
    base_signal = (answered / total_steps) * 60
    flag_signal = min(40, red * 3)
    signal_strength = min(100, base_signal + flag_signal)

    return {
        "safety_mode": False,
        "red_flags": red,
        "green_flags": green,
        "severity": severity,
        "archetype": archetype,
        "signal_strength": round(signal_strength, 1),
        "verdict": _verdict_copy(category, red, green, severity),
        "red_evidence": red_ev[:6],
        "green_evidence": green_ev[:4],
        "category_meta": meta,
        "share_text": (
            f"CtrlAltDelete Verdict: {archetype['name']} | "
            f"{red} red flags, {green} green flags | {severity} severity"
        ),
    }
