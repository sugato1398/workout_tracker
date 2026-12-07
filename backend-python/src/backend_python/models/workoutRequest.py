from uuid import UUID
from datetime import date


from pydantic import BaseModel, Field

class WorkoutRequest(BaseModel):
    workoutDay : str
    date: date
    exercises: list["ExerciseItem"] = []


class ExerciseItem(BaseModel):
    exerciseName: str
    sets: list["SetItem"] =[]

class SetItem(BaseModel):
    setnumber: int
    weight: int = Field(gt=0)
    reps:int = Field(gt=0)

class UserExerciseRequest(BaseModel):
    exerciseName: str