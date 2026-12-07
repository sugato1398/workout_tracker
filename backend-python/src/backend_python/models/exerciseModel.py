from sqlalchemy.orm import Mapped,mapped_column
from uuid import UUID, uuid4

from backend_python.models.database import Base

class UserExercises(Base):
    __tablename__="exercises"
    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    userId: Mapped[UUID] = mapped_column("user_id")
    exerciseName : Mapped[str] = mapped_column("exercise_name")