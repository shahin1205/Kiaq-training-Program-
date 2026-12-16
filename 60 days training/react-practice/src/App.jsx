import React from 'react'
import RegisterForm from './component/RegisterForm'
import LoginForm from './component/LoginForm'
// import UserList from './component/UserList'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import ManagerDashBord from './component/ManagerDashBord'
import StudentDashBord from './component/StudentDashBord'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginForm/>}/>
        <Route path='/registerForm' element={<RegisterForm/>}/>
        <Route path='/managerDashBord' element={<ManagerDashBord/>}/>
        <Route path='/studentDashBord' element={<StudentDashBord/>}/>
      
      
      {/* <UserList/> */}
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App