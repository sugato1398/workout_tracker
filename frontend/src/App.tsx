import './App.css'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import {Routes,Route} from 'react-router-dom'
import UserWorkoutList from './components/UserWorkoutList'
import AppLayout from './components/AppLayout'
import Page404 from './components/Page404'
import StatisticsPage from './components/StatisticsPage'
import HistoryPage from './components/HistoryPage'


function App() {

  return (
    <div className='app'>

    <Routes>
      <Route path='/' element={<AppLayout/>} >
        <Route index element = {<Dashboard/>} />
        <Route path='/workouts' element ={<UserWorkoutList/>}/>
        <Route path='/stats' element = {<StatisticsPage/>}/>
        <Route path='/history' element= {<HistoryPage/>}/>
        <Route path='*' element = {<Page404/>}/>
      </Route>
      
    </Routes>
  
    </div>
  )

}

export default App
