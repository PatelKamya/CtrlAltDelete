import uuid
from datetime import datetime

from sqlalchemy import DateTime, Float, Integer, String, Text, func
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class AnalysisSession(Base):
    __tablename__ = "analysis_sessions"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    category: Mapped[str] = mapped_column(String(50), nullable=False)
    input_mode: Mapped[str] = mapped_column(String(20), nullable=False)
    answers: Mapped[dict | None] = mapped_column(JSONB, nullable=True)
    free_text: Mapped[str | None] = mapped_column(Text, nullable=True)
    red_flags: Mapped[int] = mapped_column(Integer, default=0)
    green_flags: Mapped[int] = mapped_column(Integer, default=0)
    severity: Mapped[str | None] = mapped_column(String(30), nullable=True)
    archetype: Mapped[str | None] = mapped_column(String(100), nullable=True)
    signal_strength: Mapped[float] = mapped_column(Float, default=0.0)
    is_safety_mode: Mapped[bool] = mapped_column(default=False)
    result_payload: Mapped[dict | None] = mapped_column(JSONB, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
