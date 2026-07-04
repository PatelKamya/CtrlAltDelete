from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import AnalysisSession
from app.schemas import AnalyzeRequest, AnalyzeResponse, CategoryResponse, QuestionResponse, SessionResponse
from app.services.analyzer import analyze_case
from app.services.categories import CATEGORY_META, get_questions
from app.services.safety import check_safety

router = APIRouter(prefix="/api", tags=["analysis"])


@router.get("/categories", response_model=list[CategoryResponse])
def list_categories():
    return [
        CategoryResponse(id=cid, label=meta["label"], tagline=meta["tagline"], investigator_title=meta["investigator_title"])
        for cid, meta in CATEGORY_META.items()
    ]


@router.get("/categories/{category}/questions", response_model=list[QuestionResponse])
def list_questions(category: str):
    if category not in CATEGORY_META:
        raise HTTPException(status_code=404, detail="Category not found")
    return get_questions(category)


@router.post("/analyze", response_model=AnalyzeResponse)
def run_analysis(payload: AnalyzeRequest, db: Session = Depends(get_db)):
    if payload.category not in CATEGORY_META:
        raise HTTPException(status_code=400, detail="Invalid category")

    combined = payload.free_text or ""
    if payload.answers:
        for q in get_questions(payload.category):
            qid = q["id"]
            if qid in payload.answers:
                idx = payload.answers[qid]
                if 0 <= idx < len(q["options"]):
                    combined += " " + q["options"][idx]["label"]
    safety = check_safety(combined)
    result = analyze_case(
        category=payload.category,
        input_mode=payload.input_mode,
        answers=payload.answers,
        free_text=payload.free_text,
        safety=safety,
    )

    session = AnalysisSession(
        category=payload.category,
        input_mode=payload.input_mode,
        answers=payload.answers,
        free_text=payload.free_text,
        red_flags=result.get("red_flags", 0),
        green_flags=result.get("green_flags", 0),
        severity=result.get("severity"),
        archetype=result.get("archetype", {}).get("name") if result.get("archetype") else None,
        signal_strength=result.get("signal_strength", 0),
        is_safety_mode=result.get("safety_mode", False),
        result_payload=result,
    )
    db.add(session)
    db.commit()
    db.refresh(session)

    if not result.get("safety_mode") and result.get("share_text"):
        result["share_text"] = (
            f"{result['share_text']} | View: https://ctrlaltdelete.app/session/{session.id}"
        )
    return AnalyzeResponse(session_id=session.id, **result)


@router.get("/sessions/{session_id}", response_model=SessionResponse)
def get_session(session_id: str, db: Session = Depends(get_db)):
    session = db.get(AnalysisSession, session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    return SessionResponse(id=session.id, result_payload=session.result_payload)
