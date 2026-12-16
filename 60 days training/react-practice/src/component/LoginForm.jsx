import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch,useSelector } from 'react-redux'
import { loginUser,setCurrentUser } from '../store/Userslice';
import { useNavigate } from 'react-router-dom';
import "../css/LoginForm.css";
const LoginForm = () => {
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const{registers,error,loading}=useSelector((state)=>state.users);

    const {register,handleSubmit,watch,formState:{errors}}=useForm();

    useEffect(()=>{
        dispatch(loginUser())
    },[dispatch])

    const logForm=(data)=>{
        const user=registers.find(
            (user)=>user.email===data.email && user.password===data.password
        )
        if(user){
            dispatch(setCurrentUser(user))
            if(user.role==="manager"){
                navigate("/managerDashBord")
            }
            else if(user.role==="student"){
                navigate("/studentDashBord")
            }
            else{
                navigate("/RegisterForm")
            }
            

            console.log("login successfull")
        }else{
            console.log("invalid email or password")
        }
        console.log(data)
    }

    const navigateToRegister=()=>{
        navigate("/registerForm")
    }

    
  return (
    <>
    <div>LoginForm</div>
    <form onSubmit={handleSubmit(logForm)}>
        <div>
            <label htmlFor="">Email</label>
            <input type="text" 
            {...register("email",{required:"email is required",
                pattern:{
                    value:/^[a-z0-9]+@[a-z]{3,5}.[a-z]{2,5}$/,message:"invalid email"
                }
            })}
            />
            {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
            <label htmlFor="">password</label>
            <input type="text"
            {...register("password",{required:"password is required"})}
            />
            {errors.password && <p>{errors.password.message}</p>}
        </div>
        <button type='submit'>Login</button>
        
    </form>

    <button onClick={navigateToRegister}>Register</button>
    </>
  )
}

export default LoginForm