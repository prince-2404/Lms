import { useState } from 'react'

import './App.css'
import { Route, Routes, useLocation, useMatch } from 'react-router-dom'
import Home from './pages/student/Home'
import CoursesList from './pages/student/CoursesList'
import CourseDetails from './pages/student/CourseDetails'
import MyEnrollments from './pages/student/MyEnrollments'
import Player from './pages/student/Player'
import Loading from './components/student/Loading'
import Dashbord from './pages/educator/Dashbord'
import AddCourse from './pages/educator/AddCourse'
import MyCourses from './pages/educator/MyCourses'
import Educator from './pages/educator/Educator'
import StudentEnrollment from './pages/educator/StudentEnrollment'
import Navbar from './components/student/Navbar'

function App() {

  const location = useLocation()

  const isEducatorRoute = useMatch('/educator/*')
 

  return (
    
 <div className='text-default min-h-screen bg-white'>
  {!isEducatorRoute && <Navbar/>}
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/course-list' element={<CoursesList/>}/>
    <Route path='/course-list/:input' element={<CoursesList/>}/>
    <Route path='/course/:id' element={<CourseDetails/>}/>
    <Route path='/my-enrollments' element={<MyEnrollments/>}/>
    <Route path='/player/:courseId' element={<Player/>}/>
    <Route path='/loading' element={<Loading/>}/>
    <Route path='/educator' element={<Educator/>}>
        <Route path='educator' element={<Dashbord/>}/>
        <Route path='add-course' element={<AddCourse/>}/>
        <Route path='my-course' element={<MyCourses/>}/>
        <Route path='student-enrolled' element={<StudentEnrollment/>}/>

    </Route>
    </Routes>
 </div>
  )
}


export default App  
