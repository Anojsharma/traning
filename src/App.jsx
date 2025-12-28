import React from 'react'
import Navbar from './Components/Navbar' 
import { Routes, Route } from 'react-router' 
import Home from './Pages/Home' 

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* <Service/> */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  )
}

export default App