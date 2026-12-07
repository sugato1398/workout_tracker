from fastapi import APIRouter, Depends
from backend_python.deps import ExerciseRepo, WorkoutServ
from backend_python.models.database import get_db
from sqlalchemy.orm import Session
from backend_python.models.workoutRequest import UserExerciseRequest, WorkoutRequest
from backend_python.repository import exerciseRepository, workoutRepository

router = APIRouter(prefix = "/workout")


def get_workout_repo(db: Session = Depends(get_db))  -> workoutRepository:
    return workoutRepository(db)

def get_exercise_repo(db:Session = Depends(get_db)) -> exerciseRepository:
    return exerciseRepository(db)

@router.get("/")
def get_workouts(repo = Depends(get_workout_repo)):
    return repo.find_all()

@router.get("/user/{userId}/date/{date}")
def get_workout_by_date(userId:str, date:str, repo = Depends(get_workout_repo)):
    return repo.find_by_user_and_date(userId,date)

@router.get("/list/{user_id}")
def get_exercise_list(user_id: str, repo = Depends(get_exercise_repo)) :
    return repo.find_by_user(user_id)



@router.post("/add/{user_id}")
def add_workout(user_id: str,request: WorkoutRequest,workoutSer: WorkoutServ):
    workoutSer.updateWorkout(userid=user_id, payload=request)
    print(request.workoutDay, request.exercises)

@router.post('/addExercise/{user_id}')
def add_user_exercise(user_id:str, exerciseName:UserExerciseRequest, repo :ExerciseRepo):
    return repo.insert_exercise(user_id, exerciseName.exerciseName)


