import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


import React, { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";

const AddProduct = lazy(() => import("./component/AddProduct"));
const GetProduct = lazy(() => import("./component/GetProduct"));

function Loading() {
  return <div className="page-loader">Loading page...</div>;
}
export default function App() {
  const [count, setCount] = useState(0)

  return (
    <AuthProvider>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/addProduct" element={<AddProduct />} />
            <Route path="/getProduct" element={<GetProduct />} />
          </Route>
          <Route path="/" element={<Navigate to="/addProduct" replace />} />
          <Route path="*" element={<Navigate to="/getProduct" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  )
}

// export default App
