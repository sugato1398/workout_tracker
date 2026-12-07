
from sqlalchemy.orm import Session

from backend_python.models.exerciseModel import UserExercises


class exerciseRepository:

    def __init__(self, session:Session):
        self.db = session

    def find_by_user(self, user_id: str):
        return self.db.query(UserExercises).filter(UserExercises.userId==user_id).all()


    def insert_exercise(self,user_id:str , exerciseName: str):
        newExercise = UserExercises(userId = user_id,exerciseName= exerciseName)
        self.db.add(newExercise)
        self.db.commit()
        self.db.refresh(newExercise)

        return newExercise