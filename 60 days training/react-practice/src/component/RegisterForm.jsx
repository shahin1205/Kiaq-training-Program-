import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import{useForm} from 'react-hook-form'
import { registerUser } from '../store/Userslice';
import { useNavigate } from 'react-router-dom';
import "../css/RegisterForm.css"
const RegisterForm = () => {

    const dispatch=useDispatch();
    const navigate=useNavigate();
    const {error,loading}=useSelector((state)=>state.users)

    const{register,handleSubmit,watch,formState:{errors}}=useForm()

    const submitForm=(data)=>{
        const updateUser={
            ...data,addcoursetoStudent:[]
        }
        
        console.log(updateUser)
        dispatch(registerUser(updateUser))
        alert("Register Successfull")
    }

    const navigateToLogin=()=>{
        navigate("/")
    }
  return (
    <>
    
    <div>RegisterForm</div>
    <form onSubmit={handleSubmit(submitForm)}>
        <div>
            <label htmlFor="">name</label>
            <input type="text"
            {...register("name",{required:"email is required"})}
            />
            {errors.name && <p>{errors.name.message}</p>}
        </div>
        <div>
            <label htmlFor="">email</label>
            <input type="text" 
            {...register("email" , {required:"email is required",
                pattern:{
                    value:/^[a-z0-9]+@[a-z]{3,5}.[a-z]{2,5}$/,message:"invalid email"
                }
            })}
            />
            {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
            <label htmlFor="">Role</label>
            <select {...register("role",{required:"role is required"})}>
                <option value="">select Role</option>
                <option value="manager">Manager</option>
                <option value="triner">Trinare</option>
                <option value="student">Student</option>
            </select>
            {errors.role && <p>{errors.role.message}</p>}
        </div>

        <div>
            <label htmlFor="">password</label>
            <input type="password" 
            {...register("password",{required:"password is required",
                pattern:{
                    value:/^[A-Z][a-z0-9]+$/,message:"use one caps later"
                }
            })}
            />
            {errors.password && <p>{errors.password.message}</p>}
        </div>

        <div>
            <label htmlFor="">Confirm Password</label>
            <input type="cPassword" 
            {...register("cPassword",{required:"confir password is required",
                validate:(value)=>value===watch("password"),
                // pattern:{
                //     value:/^[A-Z][a-z0-9]+$/
                // }
            })}
            />
            {errors.cPassword && <p>{errors.cPassword.message}</p>}
        </div>
        {error && <p>{error}</p>}
        <button type='sunbmit'>Register</button>
    </form>
    <p>once you register go to login page</p>
    <button onClick={navigateToLogin}>Loging page</button>    
    </>
    
  )
}

export default RegisterForm