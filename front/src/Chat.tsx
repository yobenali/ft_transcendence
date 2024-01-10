import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client';
import User from './Game'
import './Chat.css'
import axios from 'axios';
import { seteuid } from 'process';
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
  image:string
}
const Chat = () => {

    const [messages, setMsg] = useState<Msg[]>([
      // {sendID: 89,msg: "hi"}
    ]);
    const [newMsg, setNewMsg] = useState<string>('');
    const sendMessage = () => {
        socket.emit('message', {
          sendID: 99099,
          roomName: '7a597ef5-7891-46a2-a65c-2b087f8e5a4e' ,
          msg: newMsg, receiveID:99053
        })
        setNewMsg('')
    }
    const [users, setUser] = useState<User[] | null >([]);
    const fetch = () => {

      const fetFriends = axios.get("http://localhost:3003/friend", {withCredentials:true})
      fetFriends.then((resp)=>{
        if (resp.status === 200){
          setUser(resp.data)
        }
        // console.log(resp.data)
      }
        )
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

    return (<div>
              <div className="chat">
                <div className="ChatBox">
                  <div className="User"></div>
                  <div className="Msgs"></div>
                  <input className="TBox">
                  </input>
                    <button className="Send"></button>
                </div>
                <div className='List'>
                  {/* <div className='Toggle'></div> */}
                  <div className='friend-container'>
                {users && users.map((User, index) => (
                  <button onClick={()=>{console.log(User)}} className='friend' key={index}>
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