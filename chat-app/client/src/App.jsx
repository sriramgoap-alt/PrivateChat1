
import React, { useState } from 'react'
import Login from './Login'
import Chat from './Chat'

export default function App(){
  const [user, setUser] = useState(null)
  return (
    <div className="container">
      <div className="header">Family Temple — Chat</div>
      {user ? <Chat username={user}/> : <Login onLogin={setUser}/>}
    </div>
  )
}
