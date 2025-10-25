
import React, { useState } from 'react'

export default function Login({ onLogin }){
  const [name, setName] = useState('')

  const allowed = ['sriram','metta','rash']

  function handle(){
    const n = name.trim().toLowerCase()
    if(allowed.includes(n)){
      onLogin(n)
    } else {
      alert('Allowed users: sriram, metta, rash')
    }
  }

  return (
    <div className="loginBox">
      <h2>Login (type one of: sriram, metta, rash)</h2>
      <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="username"/>
      <button className="button" onClick={handle}>Enter Chat</button>
    </div>
  )
}
