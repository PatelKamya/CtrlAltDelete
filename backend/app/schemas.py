from typing import Any
from uuid import UUID

from pydantic import BaseModel, Field


class AnalyzeRequest(BaseModel):
    category: str
    input_mode: str = Field(description="quiz | text | both")
    answers: dict[str, int] | None = None
    free_text: str | None = None


class AnalyzeResponse(BaseModel):
    session_id: UUID
    safety_mode: bool
    safety_severity: str | None = None
    safety_message: str | None = None
    resources: list[dict[str, str]] | None = None
    red_flags: int = 0
    green_flags: int = 0
    severity: str | None = None
    archetype: dict[str, str] | None = None
    signal_strength: float = 0
    verdict: str | None = None
    red_evidence: list[str] = []
    green_evidence: list[str] = []
    category_meta: dict[str, str] = {}
    share_text: str | None = None


class CategoryResponse(BaseModel):
    id: str
    label: str
    tagline: str
    investigator_title: str


class QuestionOption(BaseModel):
    label: str
    weight: int | None = None
    green: bool | None = None


class QuestionResponse(BaseModel):
    id: str
    text: str
    options: list[QuestionOption]


class SessionResponse(BaseModel):
    id: UUID
    result_payload: dict[str, Any] | None
