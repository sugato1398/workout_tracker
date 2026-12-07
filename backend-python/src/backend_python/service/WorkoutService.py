from backend_python.models.workoutModel import Workout
from backend_python.models.workoutRequest import WorkoutRequest
from backend_python.repository import exerciseRepository, workoutRepository


class WorkoutService:

    def __init__(self, workout_repo:workoutRepository, exercise_repo:exerciseRepository):
        self.workoutrepo = workout_repo
        self.exerciserepo = exercise_repo


    def updateWorkout(self,userid:str,payload: WorkoutRequest):
        rows = [ Workout(userId = userid, 
                         date= payload.date,
                         workoutDay = payload.workoutDay, 
                         workoutName = w.exerciseName, 
                         sets = [s.model_dump() for s in w.sets]) for w in payload.exercises]

        self.workoutrepo.add_all(rows)