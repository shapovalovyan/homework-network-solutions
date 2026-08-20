from enum import Enum
from datetime import datetime, timezone

from sqlalchemy import Integer, String, DateTime, Enum as SAEnum, Boolean, CheckConstraint, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base

class TicketStatusModel(str, Enum):
    NEW = "new"
    IN_PROGRESS = "in_progress"
    DONE = "done"

class TicketPriorityModel(str, Enum):
    LOW = "low"
    NORMAL = "normal"
    HIGH = "high"

class TicketModel(Base):
    __tablename__ = "tickets"


    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(120), nullable=False)
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    status: Mapped[TicketStatusModel] = mapped_column(SAEnum(TicketStatusModel), default=TicketStatusModel.NEW, nullable=False)
    priority: Mapped[TicketPriorityModel] = mapped_column(SAEnum(TicketPriorityModel), default=TicketPriorityModel.NORMAL, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False
    )

    closed_at: Mapped[datetime] = mapped_column(DateTime, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False) 

    __table_args__ = (
        CheckConstraint("LENGTH(title) BETWEEN 0 AND 120 AND LENGTH(description) BETWEEN 0 AND 1000"),
    )