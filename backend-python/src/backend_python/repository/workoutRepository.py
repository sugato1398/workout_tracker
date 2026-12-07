
from datetime import date
from uuid import UUID

from sqlalchemy.orm import Session

from backend_python.models.workoutModel import Workout


class workoutRepository:

    def __init__(self,db: Session):
        self.db = db

    def find_all(self) -> list[Workout]:
        return self.db.query(Workout).all()



    def find_by_id(self,id:UUID) -> Workout| None:
        return self.db.get(Workout,id)


    def find_by_user_and_date(self, userId:str, date:date) -> list[Workout]:
        return self.db.query(Workout).filter(Workout.userId==userId,
                                             Workout.date==date).all()


    def add(self,workout:Workout) -> Workout:
        self.db.add(workout)
        self.db.commit()
        self.db.refresh(workout)
        return workout

    def add_all(self, workout_rows: list[Workout]):
        self.db.add_all(workout_rows)
        self.db.commit()
