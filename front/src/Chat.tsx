import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client';
import User from './Home'
import './Chat.css'
import axios from 'axios';
import Login from './login';
import ChatContainer from './ChatContainer';
import ListContainer from './ListContainer';
import { join } from 'path';
import JoinPOP from './Popup/JoinPop';
import ChatView from './ChatView';
import CreatePop from './Popup/CreatePop';
import ListBlock from './Popup/ListBlock';
import ChatPlaceHolder from './ChatPlaceHolder';
import './Chat.css'
import { SocketAddress } from 'net';
import { measureMemory } from 'vm';


const socket = io(process.env.REACT_APP_backURL, {
  transports: ['websocket']
});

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

interface Group {
  id: string;
  channelID: string;
  image: string;
  Users: User[];
}
const Chat = () => {

    const [conv, setConv] = useState<string>('');
    const [messages, setMsg] = useState<Msg[]>([]);
    const [newMsg, setNewMsg] = useState<string>('');
    const [groups, setGroups] = useState<Group | null>(null);
    // const [activeGroup, setActiveGroup] = useState<string | null>(null);
    const [SelectedUser, setSelectedUser] = useState<User | null>(null);
    const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
    const [users, setUser] = useState<User[] | null >([]);
    
    const[JoinBool, setJoinBool] = useState(false);
    const[CreateBool, setCreateBool] = useState(false);
    const[BlockBool, setBlockBool] = useState(false);
    
    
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
    const handleFriendClick = (user: User) => {
      setSelectedUser(user);
      setSelectedGroup(null)
      console.log("this is the user id in ChatTsx", SelectedUser);

    };
    const handleGroupClick = (group: Group) => {
      setSelectedGroup(group);
      setSelectedUser(null);
      console.log("this is the group id in ChatTsx", selectedGroup);
    };

    const ListFriends = () => {
      const fetFriends = axios.get(process.env.REACT_APP_backURL+"/friend", {withCredentials:true})
      fetFriends.then((resp)=>{
        if (resp.status === 200){
          setUser(resp.data)
        }})
      }
    const ListGroups = () => {
      axios.get(process.env.REACT_APP_backURL+"/chat/groups", { withCredentials: true })
        .then((response) => {
          setGroups(response.data);
          console.log("Groups : ",response.data);
        })
        .catch((error) => {
          console.error("Error fetching groups:", error);
        });
    };

  const joinGroup = () =>{
      socket.emit('join_group')
    }
    useEffect(() =>{
      ListFriends();
      ListGroups();
    }, [JoinBool,CreateBool, BlockBool, selectedGroup]);
 
    
    useEffect(() => {
      // if (SelectedUser){
        //   axios.get("http://192.168.8.130:3003/chat/" + SelectedUser?.channelID  , { withCredentials: true })
        //   .then((response) => {
          //     setMsg(response.data);
          //   })
          // }
          socket.on('message', (message:Msg) => {
            let room:string|undefined
            if (selectedGroup && !SelectedUser)
              room = selectedGroup?.id
            else if (!selectedGroup && SelectedUser)
              room = SelectedUser?.channelID
            
          // selectedGroup ? room = selectedGroup.channelID: room = SelectedUser?.channelID
            // console.log('message 454454545: ', message );
            // if (message.roomName == SelectedUser?.channelID && message.roomName != selectedGroup?.id 
            //   || message.roomName != SelectedUser?.channelID && message.roomName == selectedGroup?.id){
              
            //     }
            console.log(room, '==========>>>>>>>>>>', message.roomName);
            if (room === message.roomName){
              setMsg((prevMessages) => [...prevMessages, message]);
              console.log('new message');
            }
            
            
            // sendMessage();
            // fetch();
          });
          // else if (selectedGroup){
            //   axios.get("http://192.168.8.1300:3003/chat/" + selectedGroup?.id, { withCredentials: true })
            //   .then((response) => {
              //     setMsg(response.data);
              //   })
              // }
              console.log('selectedGrp on socket erijgeeairg:', selectedGroup?.id);
              console.log('selectedUsr on socket erijgeeairg:', SelectedUser?.channelID);
              return () => {
                socket.removeAllListeners('message');
              }


});

  
  //TODO:Instead of using Name, let's use login for optimal resizability.
  return (
<Context.Provider value={[JoinBool, setJoinBool, CreateBool, setCreateBool, BlockBool, setBlockBool, messages]}>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className='ChatCont'>
      {(SelectedUser || selectedGroup) ? (
          <ChatContainer
            SelectedUser={SelectedUser}
            selectedGroup={selectedGroup}
            messages={messages}
            setMsg={setMsg}
            newMsg={newMsg}
            setNewMsg={setNewMsg}
            sendMessage={sendMessage}
          />
        ) : (
          <ChatPlaceHolder />
        )}
        <ListContainer
          groups={groups}
          users={users}
          setMsg={setMsg}
          setConv={setConv}
          joinGroup={joinGroup}
          handleFriendClick={handleFriendClick}
          handleGroupClick={handleGroupClick}
        />
      </div>
      {JoinBool && <JoinPOP ClosePop={setJoinBool} />}
      {CreateBool && <CreatePop ClosePop={setCreateBool}/>}
      {BlockBool && <ListBlock ClosePop={setBlockBool} />}
    </div>
  </Context.Provider> 
  )
}

export default Chat;