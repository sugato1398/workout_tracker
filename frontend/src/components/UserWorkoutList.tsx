import  { useState, type KeyboardEvent,  type SubmitEvent } from 'react'
import './UserWorkoutList.css'
import type SetModel from '../models/ExerciseSetModel'
import ExerciseSetModal from './ExerciseSetModal';

export default function UserWorkoutList() {
    const exOptions: SetModel[] = [ {id: crypto.randomUUID(), name: "bench press",date: new Date("2026-11-20") },
                                    {id: crypto.randomUUID(), name: "barbell press",date: new Date("2026-11-21") },
                                    {id: crypto.randomUUID(), name: "chest press machine",date: new Date("2026-11-21") }
                                    ];
    const [isEditing, setIsEditing] = useState<boolean>(false)
    const [title, setTitle] = useState('Workout Day 1')
    const [titleDraft, setTitleDraft] = useState(title)
    const [options, setOptions] = useState<SetModel[]>(exOptions)
    const [currExercises, setCurrExercises] = useState<SetModel[]>([])
    const [showInputForm, setShowInputForm] = useState(false)
    const [newWorkout, setNewWorkout] = useState('')
    const [selectedWorkout, setSelectedWorkout] = useState<SetModel>()

    var counter=0;


    const handleSave = () => {
        console.log('blurred')
        setTitle(titleDraft)
        setIsEditing(false);
        // send axios request to save in database
        }
    const uploadData = () => {}

    const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {setIsEditing(false); setTitle(titleDraft);}
        if (e.key === "Escape") { setIsEditing(false);setTitleDraft(title); }
    }

    const addExercises = (e: string) => {
        const newWorkoutModel = { id: crypto.randomUUID(), name: e, date: new Date()}
        setCurrExercises(prev => [...prev,newWorkoutModel])
    }

    const handeAddNewWorkout = (e: SubmitEvent<HTMLFormElement>) => { 
        e.preventDefault()
        const newWorkoutModel: SetModel = { id: crypto.randomUUID(), name: newWorkout, date: new Date()}

        setOptions(prev => [...prev, newWorkoutModel])
        setCurrExercises(prev => [...prev, newWorkoutModel])
        setNewWorkout('')
        setShowInputForm(false)
    }

    const cancelAdd = () => {
        setShowInputForm(false)
    }

    const closeModal = () => {
        setSelectedWorkout(undefined)
    }

    const addWorkoutData = (exercise: SetModel) => {
        setSelectedWorkout(exercise);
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
                {options.map( (op) => 
                <option key={op.name} value = {op.name}> {op.name} </option>)}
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
                ( <div key ={counter++} className='exerciseCard' onClick={() => addWorkoutData(exercise) }> {exercise.name}</div>))}
        </div>

        { selectedWorkout &&
        <ExerciseSetModal data={selectedWorkout} onClose= {closeModal}/>
        }

        <button onClick={uploadData}> End Day </button>

        
    </div>
  )
}
