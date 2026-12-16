import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux';
import { addCourse, deleteCourse, getCourse } from '../store/Userslice';
import { useNavigate } from 'react-router-dom';
import "../css/ManagerDashBord.css"

const ManagerDashBord = () => {
    const dispatch=useDispatch()
    const navigate =useNavigate()
    const {register,handleSubmit,watch,formState:{errors}}=useForm();

    const {currentUser,courseDetails}=useSelector((state)=>state.users)

    if(currentUser===null){
        navigate("/")
    }

    useEffect(()=>{
        dispatch(getCourse())
    },[dispatch])
    const formSubmit=(data)=>{
        dispatch(addCourse(data))
        console.log(data)
    }

    const deletes=(id)=>{
        dispatch(deleteCourse(id))
    }
  return (
    <>
        <div>ManagerDashBord</div>
        <form onSubmit={handleSubmit(formSubmit)}>
            <div>
                <label htmlFor="">Course Name</label>
                <input type="text" 
            {...register("courseName",{required:"name is required"})}
             />{errors.courseName && <p>{errors.courseName.message}</p>}
            </div>
            <div>
                <label htmlFor="">Course Price</label>
                <input type="number"
                {...register("price",{required:"price is required"
                })}
                />{errors.price && <p>{errors.price.message}</p>}
            </div>
            <div>
                <label htmlFor="">Course Duration</label>
                <select {...register("duration",{required:"duration is required"})}>
                    <option value="">select Duration</option>
                    <option value="1 month">1 Month</option>
                    <option value="3 month">3 Month</option>
                    <option value="6 month">6 Month</option>
                    <option value="12 month">12 Month</option>
                    
                </select>
            </div>
            <div>
                <label htmlFor="">Discriptio</label>
                <input type="discriptio" 
                {...register("discription",{required:"discription is required"})}
                />{errors.discription && <p>{errors.discription.message}</p>}
            </div>

            <button type='submit'>Add Course</button>
        </form>
        <div>
            {courseDetails.map((course)=>
            <div key={course.id}>
                <h2>course Name: {course.courseName}</h2>
                <p>Price:  {course.price}</p>
                <p>Duration: {course.duration}</p>
                <p>Discriptio: {course.discription}</p>
                <button onClick={()=>deletes(course.id)}>Delete</button>
            </div>
            )}
        </div>
    </>
  )
}

export default ManagerDashBord