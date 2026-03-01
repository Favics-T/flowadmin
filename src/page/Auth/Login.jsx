import React, { useState } from 'react'
import AuthCard from '../../components/AuthCard'
import Input from '../../components/Input'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <AuthCard title="Welcome Back">
      <form className="flex flex-col gap-5">
        
        <Input
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          name="email"
        />

        <Input
          value={password}
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
          type="passwor"
          name="password"
        />

        <button
          type="submit"
          className="
            mt-4
            bg-amber-500
            text-black
            font-semibold
            py-3
            rounded-lg
            hover:bg-amber-400
            transition-all
            duration-300
          "
        >
          Login
        </button>

      </form>

      <p className='text-center text-sm mt-4 font-light text-green-300'>Do not have an account? <span className='text-amber-300 underline-offset-1 underline'>Sign up</span></p>
    </AuthCard>
  )
}

export default Login