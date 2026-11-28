import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import GetProduct from './component/GetProduct.jsx'
import AddProduct from './component/AddProduct.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AddProduct/>
    <GetProduct />
    </>
  )
}

export default App
