import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCourseStudent, getCourse } from '../store/Userslice'

const StudentDashBord = () => {
    const {courseDetails,currentUser}=useSelector((state)=>state.users)
    const dispatch=useDispatch()

    useEffect(()=>{
        dispatch(getCourse())
    })

    const addCourse=(data)=>{
        const updateStudent=[
            ...currentUser.addStudentcourseDetail,data
        ];
        console.log(updateStudent)

        dispatch(addCourseStudent({id:currentUser.id,studentDeteils:updateStudent}))
    }
  return (
    <>
    <div>StudentDashBord</div>
    {courseDetails.map((course)=>
    <div key={course.id}>
        <h2>course Name: {course.courseName}</h2>
                <p>Price:  {course.price}</p>
                <p>Duration: {course.duration}</p>
                <p>Discriptio: {course.discription}</p>
                <button onClick={()=>addCourse(course)}>Add Course</button>
    </div>
    )}
    </>
    
  )
}

export default StudentDashBord