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
  login:string,
  channelID: string
}
const Chat = () => {

    const [conv, setConv] = useState<string>('');
    const [messages, setMsg] = useState<Msg[]>([ ]);
    const [newMsg, setNewMsg] = useState<string>('');
    const [SelectedUser, setSelectedUser] = useState<User | null>(null);
    const sendMessage = () => {
        socket.emit('message', {
          roomName:  conv,
          msg: newMsg,
        })
        
        setNewMsg('')
    }
    const handleFriendClick = (user: User) => {
      setSelectedUser(user);
    };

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
  }, [User]);

  useEffect(() => {
    
    socket.on('message', (message) => {
        console.log('==', message)
      setMsg([...messages, message]);
    });
  }, [messages]);
  
  //TODO:Instead of using Name, let's use login for optimal resizability.
    return (
    <div>
              <div className="chat">
                <div className="ChatBox">
                <div className="User"> <img className='SelectedUserImage' src={SelectedUser?.image} alt="img" /></div>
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
                  <button onClick={()=>{setConv(User.channelID); handleFriendClick(User);}}
                   className='friend' key={index}>
                    <img placeholder='login' className='img' src={User.image} style={{width:35, height:35}} alt={User.login} />
                    {User.login}

                  </button>
                ))}
                <button> <img className='CreateGroup' /></button>
                <button> <img className='JoinGroup' /></button>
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