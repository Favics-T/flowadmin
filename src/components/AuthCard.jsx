import React from 'react'

function AuthCard({ title, children }) {
  return (
    <div className="
      relative
      w-full 
      max-w-md 
      bg-[#27391C]/95
      backdrop-blur-md
      p-8 
      rounded-2xl 
      shadow-2xl
      border border-[#324a23]
    ">
      <h1 className="
        text-3xl 
        font-bold 
        text-amber-400 
        mb-8 
        text-center
      ">
        {title}
      </h1>

      {children}

      <p></p>
    </div>
  )
}

export default AuthCard