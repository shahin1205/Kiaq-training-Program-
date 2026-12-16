import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../store/Userslice'
import SearchUser from './SearchUser'

const UserList = () => {
    const dispatch=useDispatch()
    const {registers,loading,error}=useSelector((state)=>state.users)
    const [searchUser,setSearchUser]=useState("");

    useEffect(()=>{
        dispatch(loginUser())
    },[])

    const filterUser=registers.filter((user)=>{
        return user.name.toLowerCase().trim().includes(searchUser.toLowerCase().trim())
    })
  return (
    <>
    <div>UserList</div>
    <SearchUser onSearch={setSearchUser} />
    <div>

        {filterUser.length===0?(<p>User not found</p>):(filterUser.map((user)=>
        <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
        </div>
        ))}
    </div>
    </>
  )
}

export default UserList