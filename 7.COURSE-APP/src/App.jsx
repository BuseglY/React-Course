import { useState } from 'react'
import './App.css'
import Header from './Header'
import { courses } from './Data'
import Course from './Course'
import './css/Course.css'

function App() {

  return (
    <div>
      <Header></Header>
      <div className='course-main'>
        {
          courses?.map((course) => (
            <Course key={course.id} course={course}></Course>
          ))
        }
      </div>
    </div>
  )
}

export default App
