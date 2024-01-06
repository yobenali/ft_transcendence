import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client';

const socket = io('http://localhost:3003', {transports: ['websocket']})
interface Msg{
  id: number,
  msg: string
}
const Chat = () => {
    const [messages, setMsg] = useState<Msg[]>([]);
    const [newMsg, setNewMsg] = useState<string>('');
    const sendMessage = () => {
        socket.emit('message', newMsg)
        setNewMsg('')
    }

  const joinGroup = () =>{
      socket.emit('join_group')
  }
  useEffect(() => {
    socket.on('message', (message) => {
        console.log('==', message)
      setMsg([...messages, message]);
    });
  }, [messages]);
    return (<div>
              <div className="chat">
        {messages.map((msg, index) => (
          <div key={index}>{msg.id} {msg.msg}</div>
        ))}
      </div>
      <div>
        <input type='text' value={newMsg} onChange={(e)=>setNewMsg(e.target.value)}/>
        <button onClick={sendMessage}>Send</button>
        <button onClick={joinGroup}>join grp</button>
      </div>
    </div>)
}

export default Chat;