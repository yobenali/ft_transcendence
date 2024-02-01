import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client';
import User from './Game'
import axios from 'axios';
import Login from './login';
import ChatContainer from './ChatContainer';
import ListContainer from './ListContainer';
import { join } from 'path';
import JoinPOP from './Popup/JoinPop';
import ChatView from './ChatView';
import CreatePop from './Popup/CreatePop';
import ChatPlaceHolder from './ChatPlaceHolder';


const socket = io('http://localhost:3003', {transports: ['websocket']})

interface Msg{
  login: string,
  sendID: number,
  roomName: string
  reveiveID: number,
  msg: string
}

export const Context = React.createContext();
export interface User {
  id: number,
  name: string,
  image:string,
  login:string,
  channelID: string
}
const Chat = () => {

    const [conv, setConv] = useState<string>('');
    const [messages, setMsg] = useState<Msg[]>([]);
    const [newMsg, setNewMsg] = useState<string>('');
    const sendMessage = () => {
      if(newMsg.trim() === ''){
        return;
      }
      socket.emit('message', {
        roomName:  conv,
        msg: newMsg,
        login: Login,
      })
      setNewMsg('')
    }
    const [SelectedUser, setSelectedUser] = useState<User | null>(null);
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
  }, []);

  useEffect(() => {
    socket.on('message', (message) => {
        console.log('==', message);
        setMsg([...messages, message]);
        // fetch();
    });
}, [messages]);

const[JoinBool, setJoinBool] = useState(false);
const[CreateBool, setCreateBool] = useState(false);

console.log("Join: " + JoinBool);
console.log("Create: " + CreateBool);
  
  //TODO:Instead of using Name, let's use login for optimal resizability.
  return (
   <Context.Provider value={[JoinBool, setJoinBool, CreateBool, setCreateBool]}>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
        {SelectedUser ?(
        <ChatContainer
          SelectedUser={SelectedUser}
          messages={messages}
          newMsg={newMsg}
          setNewMsg={setNewMsg}
          sendMessage={sendMessage}
        />) : (
          <ChatPlaceHolder/>
        )
        }
        <ListContainer
          users={users}
          setConv={setConv}
          joinGroup={joinGroup}
          handleFriendClick={handleFriendClick}
        />
      </div>
      {JoinBool && <JoinPOP ClosePop={setJoinBool} />}
      {CreateBool && <CreatePop ClosePop={setCreateBool}/>}
    </div>
  </Context.Provider> 
  )
}

export default Chat;