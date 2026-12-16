import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCourseStudent, deleteCoursetoStudent, getCourse, setCurrentUser } from '../store/Userslice'
import { useNavigate } from 'react-router-dom'

const StudentDashBord = () => {
    const {courseDetails,currentUser}=useSelector((state)=>state.users)
    const dispatch=useDispatch()
    const navigate=useNavigate();

    if(currentUser===null){
        navigate("/")
    }

    useEffect(()=>{
        dispatch(getCourse())
    },[dispatch])

   

    const addCourse=(data)=>{
        const updateStudent=[
        ...(currentUser.addcoursetoStudent||[]),data
    ];
        console.log(updateStudent)

        dispatch(addCourseStudent({id:currentUser.id,studentDetails:updateStudent}))
    }

    const deleteCourse = (id) => {

    const updatedCourses = currentUser.addcoursetoStudent.filter(
        (course) => course.id !== id
    );

    dispatch(deleteCoursetoStudent({
        userId: currentUser.id,
        updatedCourses: updatedCourses
    }));

}
  return (
    <>
    {currentUser?.addcoursetoStudent?.length > 0 ? (

    currentUser.addcoursetoStudent.map((course) => (
        <div key={course.id}>
            <h3>{course.courseName}</h3>
            <p>Price: {course.price}</p>
            <p>Duration: {course.duration}</p>
            <p>Description: {course.discription}</p>
            <button onClick={()=>deleteCourse(course.id)}>Delete</button>
        </div>
    ))

) : (
    <p>No courses added yet</p>
)}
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