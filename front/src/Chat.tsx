import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client';
import User from './Game'
import './Chat.css'
import axios from 'axios';

const socket = io('http://localhost:3003', {transports: ['websocket']})

interface Msg{
  sendID: number,
  roomName: string
  reveiveID: number,
  msg: string
}

interface User {
  id: number,
  name: string,
  image:string,
  channelID: string
}
const Chat = () => {

    const [conv, setConv] = useState<string>('');
    const [messages, setMsg] = useState<Msg[]>([ ]);
    const [newMsg, setNewMsg] = useState<string>('');
    const sendMessage = () => {
        socket.emit('message', {
          roomName:  conv,
          msg: newMsg,
        })
        
        setNewMsg('')
    }

    const [users, setUser] = useState<User[] | null >([]);
    const fetch = () => {
      const fetFriends = axios.get("http://localhost:3003/friend", {withCredentials:true})
      fetFriends.then((resp)=>{
        if (resp.status === 200){
          setUser(resp.data)
        }})
      }
  const joinGroup = () =>{
      socket.emit('join_group')
  }
  useEffect(() =>{
    fetch();
  }, []);
  useEffect(() => {
    
    socket.on('message', (message) => {
        console.log('==', message)
      setMsg([...messages, message]);
    });
  }, [messages]);

    return (
    <div>
              <div className="chat">
                <div className="ChatBox">
                <div className="User"></div>
                  <div className="Msgs">
                    <div>

                    {messages && messages.map((value, index) => (
                      <div key={index}> {value.sendID} {value.msg}
                  </div>
                ))}
                </div>
                  </div>
                  <input className="TBox"
                  value={newMsg}
                  onChange={(e)=>{
                    setNewMsg(e.target.value)
                  }}>
                  </input>
                    <button className="Send" onClick={sendMessage}></button>
                </div>
                <div className='List'>
                  {/* <div className='Toggle'></div> */}
                  <div className='friend-container'>
                {users && users.map((User, index) => (
                  <button onClick={()=>{setConv(User.channelID)}}
                   className='friend' key={index}>
                    <img className='img' src={User.image} alt={User.name} />
                    {User.name}
                  </button>
                ))}
                <button className='CreateGroup'></button>
                <button className='JoinGroup'></button>
                </div>
                </div>
                {/* <h1>HEEE</h1> */}

      </div>
      <div>
        {/* "HELLLO" */}
        {/* <input type='text' value={newMsg} onChange={(e)=>setNewMsg(e.target.value)}/> */}
        {/* <button onClick={sendMessage}>Send</button> */}
        {/* <button onClick={joinGroup}>join grp</button> */}
      </div> 
    </div>)
}

export default Chat;