import re
from dataclasses import dataclass


@dataclass
class SafetyResult:
    triggered: bool
    severity: str  # "critical" | "high" | "moderate"
    matched_terms: list[str]
    message: str


CRITICAL_PATTERNS = [
    r"\b(kill|murder|suicide|suicidal|self[\s-]?harm|cut myself|cutting myself)\b",
    r"\b(want to die|end it all|don'?t want to live|better off dead)\b",
    r"\b(strangle|choke|stab|shoot|hurt me|hit me|beats me|abuse)\b",
    r"\b(rape|sexual assault|molest)\b",
    r"\b(threaten(ed|s)? to kill|said they'?d kill|will kill me)\b",
]

HIGH_PATTERNS = [
    r"\b(threaten(ed|s|ing)?|violent|violence|punch(ed|es|ing)?|slap(ped|s|ping)?)\b",
    r"\b(stalk(ing|ed|er)?|follow(ing|ed) me|tracking my)\b",
    r"\b(trapped|can'?t leave|won'?t let me|isolat(e|ed|ing))\b",
    r"\b(blackmail|revenge porn|nudes leak)\b",
    r"\b(fear for my (life|safety)|afraid (he|she|they) will)\b",
]

MODERATE_PATTERNS = [
    r"\b(scared of (him|her|them|my boss|my partner))\b",
    r"\b(walk on eggshells|terrified|panic when)\b",
    r"\b(control(s|led|ling) (me|everything|my money|my phone))\b",
]


def _find_matches(text: str, patterns: list[str]) -> list[str]:
    found = []
    lower = text.lower()
    for pattern in patterns:
        for match in re.finditer(pattern, lower, re.IGNORECASE):
            found.append(match.group(0))
    return list(dict.fromkeys(found))


def check_safety(text: str) -> SafetyResult:
    if not text or not text.strip():
        return SafetyResult(False, "", [], "")

    critical = _find_matches(text, CRITICAL_PATTERNS)
    if critical:
        return SafetyResult(
            triggered=True,
            severity="critical",
            matched_terms=critical,
            message=(
                "What you described sounds like it may involve serious harm or danger. "
                "This isn't a quiz result — it's a signal to reach out for real support."
            ),
        )

    high = _find_matches(text, HIGH_PATTERNS)
    if high:
        return SafetyResult(
            triggered=True,
            severity="high",
            matched_terms=high,
            message=(
                "Your description includes language that suggests fear, threats, or coercion. "
                "You deserve support from people trained to help — not a verdict score."
            ),
        )

    moderate = _find_matches(text, MODERATE_PATTERNS)
    if moderate:
        return SafetyResult(
            triggered=True,
            severity="moderate",
            matched_terms=moderate,
            message=(
                "Some of what you shared sounds like it goes beyond 'toxic' into territory "
                "where professional guidance could really help."
            ),
        )

    return SafetyResult(False, "", [], "")


SAFETY_RESOURCES = {
    "critical": [
        {"name": "988 Suicide & Crisis Lifeline (US)", "contact": "Call or text 988", "url": "https://988lifeline.org"},
        {"name": "National Domestic Violence Hotline (US)", "contact": "1-800-799-7233", "url": "https://www.thehotline.org"},
        {"name": "Crisis Text Line", "contact": "Text HOME to 741741", "url": "https://www.crisistextline.org"},
    ],
    "high": [
        {"name": "National Domestic Violence Hotline (US)", "contact": "1-800-799-7233", "url": "https://www.thehotline.org"},
        {"name": "RAINN (Sexual Assault)", "contact": "1-800-656-4673", "url": "https://www.rainn.org"},
        {"name": "988 Suicide & Crisis Lifeline (US)", "contact": "Call or text 988", "url": "https://988lifeline.org"},
    ],
    "moderate": [
        {"name": "Psychology Today Therapist Finder", "contact": "Find a therapist near you", "url": "https://www.psychologytoday.com/us/therapists"},
        {"name": "National Domestic Violence Hotline (US)", "contact": "1-800-799-7233", "url": "https://www.thehotline.org"},
    ],
}
