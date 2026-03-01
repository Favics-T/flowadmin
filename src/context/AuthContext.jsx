import React, { createContext, useState } from 'react'

export const AuthContext = createContext();

export default function AuthProvider({ children = null }) {

 
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({fullName:"", email:"", password:""})

  const signUp = (email, fullName, password) => {
    
    const users = JSON.parse(localStorage.getItem('users')) || [];

   
    if (users.some(user => user.email === email)) {
      alert('Email already exists');
      return;
    }

    
    const newUser = { email, fullName, password };
    users.push(newUser);

   
    localStorage.setItem('users', JSON.stringify(users));

   
    setUserData(newUser);

    alert('Registration is successful');
  }

  return (
    <AuthContext.Provider value={{ signUp, userData,formData,setFormData }}>
      {children}
    </AuthContext.Provider>
  )
}