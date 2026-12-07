export default interface SetModel {
    id: string,
    name: string,
    setInfo ?: ExerciseSet[]
}

export interface ExerciseSet{
    setNumber: number,
    repCount: number,
    weight: number
}