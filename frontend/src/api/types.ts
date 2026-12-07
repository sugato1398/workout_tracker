export default interface WorkoutRequest {
    userId: string,
    date: Date
    workoutDay: string,
    exercises: Exercises[] | [] 

}

export interface Exercises {
    exerciseName: string
    sets : SetItem[] | []
}

export interface SetItem {
    setnumber: number
    weight: number
    reps:number
}


export interface ExerciseList {
    exerciseName: string
}