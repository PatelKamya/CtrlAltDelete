from enum import Enum
from typing import Any


class Category(str, Enum):
    SITUATIONSHIP = "situationship"
    FRIENDSHIP = "friendship"
    JOB = "job"
    FAMILY = "family"
    ROOMMATE = "roommate"


CATEGORY_META: dict[str, dict[str, str]] = {
    "situationship": {
        "label": "Situationship",
        "tagline": "Undefined. Unstable. Under investigation.",
        "investigator_title": "Romantic Forensics Unit",
        "tone": "late-night text archaeology",
    },
    "friendship": {
        "label": "Friendship",
        "tagline": "Loyalty under cross-examination.",
        "investigator_title": "Social Circle Intelligence",
        "tone": "group chat subpoena",
    },
    "job": {
        "label": "Work / Job",
        "tagline": "Your calendar is evidence.",
        "investigator_title": "Workplace Compliance Division",
        "tone": "HR-adjacent but honest",
    },
    "family": {
        "label": "Family Dynamic",
        "tagline": "Blood ties. Boundaries optional.",
        "investigator_title": "Domestic Pattern Analysis",
        "tone": "holiday dinner debrief",
    },
    "roommate": {
        "label": "Roommate Situation",
        "tagline": "Shared walls. Separate realities.",
        "investigator_title": "Domestic Dispute Lab",
        "tone": "passive-aggressive sticky note forensics",
    },
}


QUESTIONS: dict[str, list[dict[str, Any]]] = {
    "situationship": [
        {
            "id": "s1",
            "text": "How often do they actually make concrete plans vs. 'we should hang soon'?",
            "options": [
                {"label": "They follow through consistently", "weight": -2, "green": True},
                {"label": "Mixed — sometimes yes, sometimes vague", "weight": 1},
                {"label": "Mostly vague promises, rare follow-through", "weight": 3},
                {"label": "Only reaches out late at night", "weight": 4},
            ],
        },
        {
            "id": "s2",
            "text": "If you asked 'what are we?' — what would happen?",
            "options": [
                {"label": "We've had an honest conversation", "weight": -2, "green": True},
                {"label": "They'd deflect with humor", "weight": 2},
                {"label": "They'd change the subject", "weight": 3},
                {"label": "They'd disappear for a few days", "weight": 5},
            ],
        },
        {
            "id": "s3",
            "text": "Do they act differently in public vs. private?",
            "options": [
                {"label": "Same energy everywhere", "weight": -1, "green": True},
                {"label": "Slightly more distant in public", "weight": 2},
                {"label": "Acts like you're barely acquainted in public", "weight": 4},
                {"label": "Hot in private, cold everywhere else", "weight": 5},
            ],
        },
        {
            "id": "s4",
            "text": "How do they respond when you're upset about something they did?",
            "options": [
                {"label": "They listen and adjust", "weight": -2, "green": True},
                {"label": "They apologize but repeat the behavior", "weight": 2},
                {"label": "They flip it — you're 'too sensitive'", "weight": 4},
                {"label": "They go silent until you apologize", "weight": 5},
            ],
        },
        {
            "id": "s5",
            "text": "Are you allowed to date other people — or is that 'complicated'?",
            "options": [
                {"label": "We've agreed on boundaries", "weight": -2, "green": True},
                {"label": "Never discussed, assumed exclusive", "weight": 1},
                {"label": "They see others but get jealous if you do", "weight": 4},
                {"label": "Rules apply to you, not them", "weight": 5},
            ],
        },
    ],
    "friendship": [
        {
            "id": "f1",
            "text": "When you need support, they usually...",
            "options": [
                {"label": "Show up — calls, visits, the works", "weight": -2, "green": True},
                {"label": "Send a 'that sucks' text", "weight": 1},
                {"label": "Make it about their similar problem", "weight": 3},
                {"label": "Go mysteriously offline", "weight": 4},
            ],
        },
        {
            "id": "f2",
            "text": "How do they act when good things happen to YOU?",
            "options": [
                {"label": "Genuinely hyped for me", "weight": -2, "green": True},
                {"label": "Happy but quickly changes subject", "weight": 1},
                {"label": "One-upping or minimizing", "weight": 3},
                {"label": "Subtle shade or backhanded compliments", "weight": 4},
            ],
        },
        {
            "id": "f3",
            "text": "The friendship feels...",
            "options": [
                {"label": "Balanced — we both initiate", "weight": -2, "green": True},
                {"label": "I initiate more, but they try", "weight": 0},
                {"label": "I'm always the one reaching out", "weight": 3},
                {"label": "They only appear when they need something", "weight": 5},
            ],
        },
        {
            "id": "f4",
            "text": "Do they respect boundaries you set?",
            "options": [
                {"label": "Yes, even when they disagree", "weight": -2, "green": True},
                {"label": "Mostly, with occasional pushback", "weight": 1},
                {"label": "Treat boundaries as suggestions", "weight": 3},
                {"label": "Punish me for having them", "weight": 5},
            ],
        },
        {
            "id": "f5",
            "text": "How do they talk about you to others?",
            "options": [
                {"label": "I hear good things", "weight": -2, "green": True},
                {"label": "Don't know / never comes up", "weight": 0},
                {"label": "Mixed — some shade I've caught", "weight": 3},
                {"label": "I've heard they trash me behind my back", "weight": 5},
            ],
        },
    ],
    "job": [
        {
            "id": "j1",
            "text": "Your workload vs. what you were hired for:",
            "options": [
                {"label": "Reasonably aligned", "weight": -2, "green": True},
                {"label": "Occasionally stretched", "weight": 1},
                {"label": "Constantly doing two people's jobs", "weight": 4},
                {"label": "Scope creep with no compensation talk ever", "weight": 5},
            ],
        },
        {
            "id": "j2",
            "text": "When you do great work, credit goes to...",
            "options": [
                {"label": "Me, consistently", "weight": -2, "green": True},
                {"label": "Shared fairly", "weight": -1, "green": True},
                {"label": "Often redirected upward", "weight": 3},
                {"label": "Someone else every time", "weight": 5},
            ],
        },
        {
            "id": "j3",
            "text": "Your manager's communication style:",
            "options": [
                {"label": "Clear expectations, regular feedback", "weight": -2, "green": True},
                {"label": "Inconsistent but not hostile", "weight": 1},
                {"label": "Only appears when something's wrong", "weight": 3},
                {"label": "Ghost mode until crisis, then blame", "weight": 5},
            ],
        },
        {
            "id": "j4",
            "text": "How are boundaries around time treated?",
            "options": [
                {"label": "Off-hours respected", "weight": -2, "green": True},
                {"label": "Occasional late messages", "weight": 1},
                {"label": "Expected to be always available", "weight": 4},
                {"label": "Guilt-tripped for having a life", "weight": 5},
            ],
        },
        {
            "id": "j5",
            "text": "When you raise a concern, the response is...",
            "options": [
                {"label": "Taken seriously and addressed", "weight": -2, "green": True},
                {"label": "Acknowledged but slow to change", "weight": 1},
                {"label": "Defensive or dismissive", "weight": 3},
                {"label": "Retaliation or quiet punishment", "weight": 5},
            ],
        },
    ],
    "family": [
        {
            "id": "fa1",
            "text": "When you set a boundary with them:",
            "options": [
                {"label": "They respect it, even if they don't love it", "weight": -2, "green": True},
                {"label": "Pushback, then adjust", "weight": 1},
                {"label": "Guilt trip until I fold", "weight": 4},
                {"label": "Punishment — silent treatment, smear campaign", "weight": 5},
            ],
        },
        {
            "id": "fa2",
            "text": "Family gatherings feel like...",
            "options": [
                {"label": "Optional joy, not obligation", "weight": -2, "green": True},
                {"label": "Stressful but survivable", "weight": 1},
                {"label": "Walking on eggshells", "weight": 3},
                {"label": "A performance I can't win", "weight": 5},
            ],
        },
        {
            "id": "fa3",
            "text": "How is your success treated?",
            "options": [
                {"label": "Celebrated genuinely", "weight": -2, "green": True},
                {"label": "Acknowledged with caveats", "weight": 1},
                {"label": "Compared to someone else", "weight": 3},
                {"label": "Minimized or reframed as luck", "weight": 4},
            ],
        },
        {
            "id": "fa4",
            "text": "Do they know the real you?",
            "options": [
                {"label": "Yes — I can be honest", "weight": -2, "green": True},
                {"label": "Partially — some topics off limits", "weight": 0},
                {"label": "They prefer a version of me", "weight": 3},
                {"label": "Authenticity is punished", "weight": 5},
            ],
        },
        {
            "id": "fa5",
            "text": "After interacting with them, you usually feel...",
            "options": [
                {"label": "Energized or neutral", "weight": -2, "green": True},
                {"label": "Tired but okay", "weight": 1},
                {"label": "Emotionally drained", "weight": 3},
                {"label": "Questioning your own reality", "weight": 5},
            ],
        },
    ],
    "roommate": [
        {
            "id": "r1",
            "text": "Shared responsibilities (cleaning, bills, supplies):",
            "options": [
                {"label": "Fair split, communicated well", "weight": -2, "green": True},
                {"label": "Mostly fine, occasional friction", "weight": 1},
                {"label": "I'm doing most of it", "weight": 3},
                {"label": "They contribute chaos, not effort", "weight": 5},
            ],
        },
        {
            "id": "r2",
            "text": "How do they handle conflict?",
            "options": [
                {"label": "Direct conversation, problem solved", "weight": -2, "green": True},
                {"label": "Awkward but resolved", "weight": 0},
                {"label": "Passive-aggressive notes or behavior", "weight": 3},
                {"label": "Escalation, yelling, or retaliation", "weight": 5},
            ],
        },
        {
            "id": "r3",
            "text": "Your personal space and belongings:",
            "options": [
                {"label": "Respected completely", "weight": -2, "green": True},
                {"label": "Minor boundary slips", "weight": 1},
                {"label": "Regular 'borrowing' without asking", "weight": 3},
                {"label": "Invasion of privacy or property damage", "weight": 5},
            ],
        },
        {
            "id": "r4",
            "text": "Noise, guests, and shared schedules:",
            "options": [
                {"label": "We coordinate like adults", "weight": -2, "green": True},
                {"label": "Occasional surprises", "weight": 1},
                {"label": "Their lifestyle dominates", "weight": 3},
                {"label": "I feel like a guest in my own home", "weight": 4},
            ],
        },
        {
            "id": "r5",
            "text": "Financial transparency:",
            "options": [
                {"label": "Clear, on time, documented", "weight": -2, "green": True},
                {"label": "Late sometimes but honest", "weight": 1},
                {"label": "Vague about money, I cover gaps", "weight": 3},
                {"label": "I've been stiffed repeatedly", "weight": 5},
            ],
        },
    ],
}


ARCHETYPES: dict[str, list[dict[str, Any]]] = {
    "situationship": [
        {"name": "The Breadcrumber", "min_flags": 8, "desc": "Just enough warmth to keep you hungry. Never enough commitment to feed you."},
        {"name": "The Almost Boyfriend", "min_flags": 5, "desc": "All the intimacy, none of the Instagram officiality. A draft relationship that never ships."},
        {"name": "The Option Collector", "min_flags": 12, "desc": "You're in the rotation, not the roster. They'll get back to you when the bench clears."},
        {"name": "The Midnight Operator", "min_flags": 3, "desc": "Present after 11pm, absent by noon. A timezone problem disguised as chemistry."},
        {"name": "The Green Flag Mirage", "min_flags": 0, "desc": "Surprisingly healthy signals detected. Either this is real — or you're still in the honeymoon evidence window."},
    ],
    "friendship": [
        {"name": "The Energy Vampire", "min_flags": 10, "desc": "Every conversation is a transfusion. You leave lighter; they leave full."},
        {"name": "The One-Sided Bestie", "min_flags": 6, "desc": "You're their emergency contact. They're your 'maybe later'."},
        {"name": "The Frenemy", "min_flags": 8, "desc": "Compliments with teeth. Support with surveillance."},
        {"name": "The Seasonal Friend", "min_flags": 3, "desc": "Appears during their crises, vanishes during yours. Migration pattern: suspicious."},
        {"name": "The Ride-or-Die (Verified)", "min_flags": 0, "desc": "Mutual investment confirmed. Rare. Protect at all costs."},
    ],
    "job": [
        {"name": "The Ghost Manager", "min_flags": 8, "desc": "Absent for guidance, present for blame. A specter with a calendar invite."},
        {"name": "The Credit Thief", "min_flags": 6, "desc": "Your work enters the building under your name and exits under theirs."},
        {"name": "The Burnout Factory", "min_flags": 10, "desc": "Output up, boundaries down, PTO untouched. This isn't hustle — it's extraction."},
        {"name": "The Scope Creeper", "min_flags": 4, "desc": "Job description was a suggestion. Your job is whatever lands on your desk."},
        {"name": "The Actually Decent Gig", "min_flags": 0, "desc": "Functional management, fair credit, survivable hours. Hold onto this one."},
    ],
    "family": [
        {"name": "The Guilt Tripper", "min_flags": 7, "desc": "Love with conditions. Affection with invoices."},
        {"name": "The Boundary Bulldozer", "min_flags": 9, "desc": "Your 'no' is interpreted as 'convince me harder.'"},
        {"name": "The Scapegoat Script", "min_flags": 11, "desc": "You're cast in a role you didn't audition for. The plot never changes."},
        {"name": "The Conditional Approval", "min_flags": 4, "desc": "Warm when you perform, cold when you're human."},
        {"name": "The Complicated But Salvageable", "min_flags": 0, "desc": "Friction exists, but so does mutual care. Therapy might help. Leaving might not be required."},
    ],
    "roommate": [
        {"name": "The Passive-Aggressive Post-It Artist", "min_flags": 6, "desc": "Conflict expressed through notes, sighs, and strategically placed cleaning supplies."},
        {"name": "The Chaos Gremlin", "min_flags": 9, "desc": "Dishes evolve. Trash achieves sentience. You are the only adult in the apartment."},
        {"name": "The Silent Landlord", "min_flags": 4, "desc": "Pays rent on time, communicates never. A roommate-shaped furniture piece."},
        {"name": "The Entitled Guest Host", "min_flags": 8, "desc": "Your home is their venue. Your sleep schedule is their suggestion."},
        {"name": "The Functional Flatmate", "min_flags": 0, "desc": "Bills paid, space respected, drama minimal. Unicorn status achieved."},
    ],
}


TEXT_PATTERNS: dict[str, list[dict[str, Any]]] = {
    "situationship": [
        {"patterns": ["we should hang", "soon", "busy", "not ready", "complicated"], "weight": 1, "flag": "Vague future-planning language detected"},
        {"patterns": ["u up", "wyd", "come over", "late night"], "weight": 2, "flag": "Late-night-only contact pattern"},
        {"patterns": ["just friends", "no labels", "don't want anything serious"], "weight": 2, "flag": "Label avoidance in text record"},
        {"patterns": ["miss you", "thinking of you", "can't wait"], "weight": -1, "green": "Affirming language present", "flag": "Affirming language present"},
        {"patterns": ["sorry", "my bad", "won't happen again"], "weight": -1, "green": "Accountability language detected", "flag": "Accountability language detected"},
    ],
    "friendship": [
        {"patterns": ["can you", "need a favor", "quick question"], "weight": 1, "flag": "Transactional outreach pattern"},
        {"patterns": ["sorry been busy", "crazy week", "didn't see"], "weight": 1, "flag": "Chronic unavailability excuses"},
        {"patterns": ["proud of you", "so happy for you", "you got this"], "weight": -1, "green": "Supportive language confirmed", "flag": "Supportive language confirmed"},
        {"patterns": ["actually", "but I", "worse for me"], "weight": 2, "flag": "One-upping conversational pattern"},
    ],
    "job": [
        {"patterns": ["asap", "urgent", "end of day", "quick sync"], "weight": 1, "flag": "Artificial urgency language"},
        {"patterns": ["circle back", "per my last email", "just checking in"], "weight": 1, "flag": "Passive-aggressive workplace comms"},
        {"patterns": ["great job", "well done", "thanks for"], "weight": -1, "green": "Recognition language found", "flag": "Recognition language found"},
        {"patterns": ["that's not your role", "other priorities", "be a team player"], "weight": 2, "flag": "Scope/boundary pressure detected"},
    ],
    "family": [
        {"patterns": ["after everything", "family comes first", "you owe"], "weight": 2, "flag": "Obligation/guilt framing"},
        {"patterns": ["you've changed", "selfish", "ungrateful"], "weight": 2, "flag": "Identity attack language"},
        {"patterns": ["proud of you", "love you", "here for you"], "weight": -1, "green": "Warmth markers in communication", "flag": "Warmth markers in communication"},
        {"patterns": ["we don't talk about", "don't tell anyone"], "weight": 2, "flag": "Secrecy/control language"},
    ],
    "roommate": [
        {"patterns": ["your turn", "did you", "again", "notice"], "weight": 1, "flag": "Passive-aggressive accountability tone"},
        {"patterns": ["guests", "party", "loud", "music"], "weight": 1, "flag": "Boundary violation indicators"},
        {"patterns": ["thanks for cleaning", "split", "paid"], "weight": -1, "green": "Cooperative language detected", "flag": "Cooperative language detected"},
        {"patterns": ["don't touch", "my stuff", "move out"], "weight": 2, "flag": "Hostility escalation markers"},
    ],
}


def get_questions(category: str) -> list[dict]:
    return QUESTIONS.get(category, [])


def get_category_meta(category: str) -> dict:
    return CATEGORY_META.get(category, {})


def get_archetypes(category: str) -> list[dict]:
    return ARCHETYPES.get(category, [])
