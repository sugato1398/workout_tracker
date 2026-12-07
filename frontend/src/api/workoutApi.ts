import apiClient from './client'
import type WorkoutRequest from './types';
import type { ExerciseList } from './types'


export const getExerciseList = async (userId: string) :Promise<string[]>=> {

    const {data} = await apiClient.get<ExerciseList[]>(`workout/list/${userId}`)

    return data.map( e => e.exerciseName);
}



export const getCurrentDay = async (userId: string, date: string): Promise<WorkoutRequest> => {
    const {data} = await apiClient.get<WorkoutRequest>(`/user/${userId}/date/${date}`)
    return data
}


export const addWorkout = async (userId: string, payload: string):Promise<void>  => {
    await apiClient.post(`workout/user/${userId}`, payload)
}

export const addExercise = async (userId:string, name:string): Promise<void> => {
    const payload :ExerciseList = { exerciseName: name}
    const {data} = await apiClient.post(`workout/addExercise/${userId}`, payload)
    return data
}

export const updateWorkout = async( userId:string, payload: WorkoutRequest) :Promise<void> => {
    const{data} = await apiClient.post(`/workout/add/${userId}`,payload)
    return data
}