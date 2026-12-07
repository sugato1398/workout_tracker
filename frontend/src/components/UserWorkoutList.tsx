import  { useEffect, useState, type KeyboardEvent,  type SubmitEvent } from 'react'
import './UserWorkoutList.css'
import type SetModel from '../models/ExerciseSetModel'
import ExerciseSetModal from './ExerciseSetModal';
import { addExercise, getExerciseList, updateWorkout } from '../api/workoutApi';

import { USER } from '../constants';
import type { ExerciseSet } from '../models/ExerciseSetModel';
import type WorkoutRequest from '../api/types';
import type { Exercises } from '../api/types';
export default function UserWorkoutList() {

    const [isEditing, setIsEditing] = useState<boolean>(false)
    const [currDate, _] = useState(new Date().toISOString().split("T")[0] )
    const [title, setTitle] = useState('Workout Day 1')
    const [titleDraft, setTitleDraft] = useState(title)
    const [options, setOptions] = useState<string[]>([])
    const [currExercises, setCurrExercises] = useState<SetModel[]>([])
    const [showInputForm, setShowInputForm] = useState(false)
    const [newWorkout, setNewWorkout] = useState('')
    const [selectedWorkout, setSelectedWorkout] = useState<SetModel>()

    var counter=0;


    useEffect( ()=> {

        const load = async () => {
            try{
            const dropdown: string[] = await getExerciseList(USER)

            setOptions(dropdown);
            }
            catch(err){
                console.log("error fetching stuffs")
            }
        }

        load();

        
    },[])

    const handleSave = () => {
        setTitle(titleDraft)
        setIsEditing(false);
        // send axios request to save in database
        }


    const uploadData = () => {
        console.log(currDate)
        const exercisePayload: Exercises[] = currExercises.map( curr => ({exerciseName: curr.name,
                                                                    sets: (curr.setInfo??[]).map( s=> ({setnumber: s.setNumber,
                                                                                                    weight: s.weight,
                                                                                                    reps: s.repCount
                                                                    }))
        }))
        const payload:WorkoutRequest = {workoutDay: title, date:currDate, userId: USER,exercises: exercisePayload}

        const updatedata = async () => {
            try{
            await updateWorkout(USER, payload);
        }catch(err){
            console.log(err)
        }
        }

        updatedata()
        
    }

    const uploadNewExercise = async (exercise: string) => {
        try{
            await addExercise(USER, exercise)
        }catch(err){
            console.log(err)
        }
    }

    const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {setIsEditing(false); setTitle(titleDraft);}
        if (e.key === "Escape") { setIsEditing(false);setTitleDraft(title); }
    }

    const addExercises = (e: string) => {
        const newWorkoutModel = { id: crypto.randomUUID(), name: e}
        setCurrExercises(prev => [...prev,newWorkoutModel])
    }

    const handeAddNewWorkout = (e: SubmitEvent<HTMLFormElement>) => { 
        e.preventDefault()
        const newWorkoutModel: SetModel = { id: crypto.randomUUID(), name: newWorkout}

        setOptions(prev => [...prev, newWorkout])
        setCurrExercises(prev => [...prev, newWorkoutModel])
        uploadNewExercise(newWorkout)
        setNewWorkout('')
        setShowInputForm(false)

        

    }

    const cancelAdd = () => {
        setShowInputForm(false)
    }

    const closeModal = (exercises:ExerciseSet[] ) => {
        const id = selectedWorkout?.id
        setCurrExercises(prev=> prev.map(ex => ex.id === id? {...ex, setInfo:exercises}: ex))

        setSelectedWorkout(undefined)
    }


  return (
    <div className='workoutday'>
    {/* Display editable exercise day heading*/}
        {isEditing ?
        (<input className='dayTitle'
        autoFocus
        value={titleDraft} 
        onChange = {e => setTitleDraft(e.target.value)}
        onKeyDown={handleKey}
        onBlur = {handleSave}/>) 
        : (
            <h1 onClick = { () => setIsEditing(true)}>
                {title}
            </h1>
        )}

        <div className='dayContainer'>

            <select className='select' value='' onChange={(e) => addExercises(e.target.value)}>
                <option value="" disabled>Choose workout...</option>
                {options.map( (op,id) => 
                <option key={id} value = {op}> {op} </option>)}
            </select>
            

        {/* Modify button for input of exercise name*/}
        {showInputForm ?
        <form className='add-form' onSubmit={handeAddNewWorkout}>
            <input 
            autoFocus
            value={newWorkout}
            onChange = {(e) => setNewWorkout(e.target.value)}
            />
            <button className='btn btn-primary' type="submit"> Add</button>
            <button className='btn btn-ghost' type="button" onClick={cancelAdd}> Cancel</button>

        </form>
        : 
        <button className='btn btn-primary' onClick={() => setShowInputForm(true)}> Add new workout</button>
        }
            

        </div>
        <div className='exerciseList'>
            { currExercises.map( (exercise) => 
                ( <div key ={counter++} className='exerciseCard' onClick={() => setSelectedWorkout(exercise) }> {exercise.name}</div>))}
        </div>

        { selectedWorkout &&
        <ExerciseSetModal data={selectedWorkout} onClose= {closeModal}/>
        }

        <button onClick={uploadData}> End Day </button>

        
    </div>
  )
}
