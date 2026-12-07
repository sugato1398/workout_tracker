from backend_python.models.database import Base
from sqlalchemy.orm import Mapped,mapped_column, relationship
from uuid import UUID, uuid4
from datetime import date as date_type
from sqlalchemy.dialects.postgresql import JSONB

class Workout(Base):
    __tablename__ = "workout_tracker"
    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    userId: Mapped[UUID]
    date: Mapped[date_type]
    workoutDay: Mapped[str]
    workoutName: Mapped[str]
    sets: Mapped[list[dict]] = mapped_column(JSONB, default=list) 