import  { useState, type MouseEvent} from 'react'
import type SetModel from '../models/ExerciseSetModel'
import './ExerciseSetModal.css'
import type { ExerciseSet } from '../models/ExerciseSetModel';

type ExerciseProps = {
    data: SetModel;
    onClose: (sets: ExerciseSet[]) => void;

}
export default function ExerciseSetModal( {data , onClose}:ExerciseProps) {

    const [exerciseSets, setExerciseSets] = useState<ExerciseSet[]>(data.setInfo ?? [])
    const [currWeight, setCurrWeight] = useState('');
    const [currReps, setCurrReps] = useState('');

const closeCard = (e:MouseEvent<HTMLDivElement>) => {
    if (e.target == e.currentTarget)
        onClose(exerciseSets);
}

const addRow = () => {
    if (currReps=='' || currWeight=='')
        return 

    const newSet:ExerciseSet  = { setNumber: exerciseSets.length+1 , 
                                  weight: Number(currWeight),
                                  repCount: Number(currReps)
     }
    setExerciseSets(prev => [...prev,newSet])
    setCurrReps('')
    setCurrWeight('')
}

const updateRow = (id: number, field: 'repCount'| 'weight', value:string) => {
    setExerciseSets( prev=> prev.map((r,i)=>i===id ? {...r,[field]:Number(value)} : r ))
}

const removeRow = (id:number) => {
    setExerciseSets(prev => prev.filter( (_,i) => i!==id))
}


  return (
    <div className='modal-backdrop' onClick={closeCard}>
        <div className='modal-card'>
            <h2 className='modal-title'> {data.name} </h2>
            { exerciseSets.map( (s,idx )=> (
                <>
                    <p  className='set-heading'> Set {s.setNumber}</p>
                    <label  className='field-label'>Weight: </label><input className='field-input' value={s.weight} onChange = {(e)=> updateRow(idx,"weight",e.target.value)}/>
                    <label   className='field-label'>Reps: </label><input className='field-input' value={s.repCount} onChange = {(e) =>updateRow(idx,"repCount",e.target.value)}/>
                    <button className='btn btn-danger' onClick = {()=>removeRow(idx)} > Remove set</button>
                </>
            ))}
            <p className='set-heading'> Set {exerciseSets.length +1}</p>
            <label className='field-label'>Weight:<input value = {currWeight} className='field-input' onChange = {e => setCurrWeight(e.target.value)}/>lb </label>
            <label className='field-label'>Reps:<input value = {currReps} className='field-input' onChange={e => setCurrReps(e.target.value)}/></label>
            <button className='btn btn-ghost' onClick = {addRow}> Add sets</button>      
            
            <button className='btn btn-primary modal-close' onClick={() => onClose(exerciseSets)} aria-label='Close'>×</button>
        </div>
    </div>
  )
}
