import React from 'react'
import { Outlet } from 'react-router-dom'

function AuthLayout() {
  return (
    <div className="
      min-h-screen 
      flex 
      items-center 
      justify-center 
      bg-[#18230F]
      px-4
    ">
      <div className="
        absolute 
        w-125 
        h-125
       
        blur-3xl 
        rounded-full
      " />

      <Outlet />
    </div>
  )
}

export default AuthLayout