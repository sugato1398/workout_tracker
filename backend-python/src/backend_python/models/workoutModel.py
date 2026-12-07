from backend_python.models.database import Base
from sqlalchemy.orm import Mapped,mapped_column, relationship
from uuid import UUID, uuid4
from datetime import date as date_type
from sqlalchemy.dialects.postgresql import JSONB

class Workout(Base):
    __tablename__ = "workout_tracker"
    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    userId: Mapped[UUID]=mapped_column("user")
    date: Mapped[date_type]
    workoutDay: Mapped[str]=mapped_column("workout_day")
    workoutName: Mapped[str]=mapped_column("workout_name")
    sets: Mapped[list[dict]] = mapped_column("rep_data",JSONB, default=list) 