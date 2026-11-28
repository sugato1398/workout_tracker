import React from 'react'
import WorkoutPanel from './WorkoutPanel'
import { Link } from 'react-router-dom'
import './Dashboard.css'

export default function() {
  return (
    <div  className='dashboard'>
            
            <Link to='/workouts'  className='card'> Start your day</Link>
            <Link to='/stats' className='card'> Statistics</Link>
            <Link to='/history' className='card' > Workout History</Link>

    </div>
  )
}
