import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AuthLayout from './components/AuthLayout.jsx'
import Login from './page/Auth/Login'
import SignUp from './page/Auth/SignUp'
import Home from './page/Home.jsx'

function App() {
  return (
    <div className='bg-[#18230F] min-h-screen w-full text-amber-50'>
      <Routes>
        {/* Home route */}
        <Route path="/" element={<Home />} />

        {/* Auth routes */}
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App