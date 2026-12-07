from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from backend_python.models.database import get_db
from backend_python.repository import exerciseRepository, workoutRepository
from backend_python.service import WorkoutService

Db = Annotated[Session, Depends(get_db)]


def get_workout_repo(db: Session = Depends(get_db))  -> workoutRepository:
    return workoutRepository(db)

WorkoutRepo = Annotated[workoutRepository,Depends(get_workout_repo)]


def get_exercise_repo(db:Session = Depends(get_db)) -> exerciseRepository:
    return exerciseRepository(db)

ExerciseRepo = Annotated[exerciseRepository, Depends(get_exercise_repo)]


def get_workout_service(workout_repo: WorkoutRepo, exercise_repo: ExerciseRepo):
    return WorkoutService(workout_repo, exercise_repo)

WorkoutServ = Annotated[WorkoutService, Depends(get_workout_service)]