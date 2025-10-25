
import React, { useEffect, useState, useRef } from 'react'
import socket from './socket'

export default function Chat({ username }){
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const boxRef = useRef()

  useEffect(()=>{
    socket.emit('join', username)
    socket.on('chatHistory', (data)=> setMessages(data || []))
    socket.on('message', (m)=> setMessages(prev=>[...prev, m]))
    socket.on('errorMessage', (t)=> alert(t))

    return ()=>{ socket.off('message'); socket.off('chatHistory'); socket.off('errorMessage') }
  },[username])

  useEffect(()=>{ if(boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight },[messages])

  function send(){
    if(!text.trim()) return
    socket.emit('sendMessage', text.trim())
    setText('')
  }

  return (
    <div className="chatBox">
      <h3>Logged in as: {username}</h3>
      <div className="messages" ref={boxRef}>
        {messages.map((m,i)=> (
          <div key={i} className={'message ' + (m.user==='system' ? 'system' : 'user')}>
            <strong>{m.user}</strong>: {m.text}
          </div>
        ))}
      </div>
      <div className="inputRow">
        <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') send() }} placeholder="Type message..." />
        <button className="button" onClick={send}>Send</button>
      </div>
    </div>
  )
}
