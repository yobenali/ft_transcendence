import React, { useContext, useEffect, useState } from 'react';
import './ListContainer.css';
// import Msg from './Chat';
import User from './Chat';
import Create from './Buttons/CreateGroup.png'
import Join from './Buttons/JoinGroup.png'
import JoinPOP from './Popup/JoinPop';
import { Context } from './Chat';
import axios from 'axios';
import { setgroups } from 'process';
import { group } from 'console';

interface User {
  id: number;
  name: string;
  image: string;
  login: string;
  channelID: string;
}

interface Group {
  id: string;
  channelID: string;
  image: string;
}

interface ListContainerProps {
  users: User[] | null;
  groups: Group | null;
  setConv: (channelID: string) => void;
  handleFriendClick: (user: User) => void;
  joinGroup: () => void;
  handleGroupClick: (data: Group) => void;
  setMsg: (msg: any) => void;
}



const ListContainer = ({groups, users, setConv, handleFriendClick, handleGroupClick, setMsg }: ListContainerProps) => {
  const [JoinBool, setJoinBool, CreateBool, setCreateBool, BlockBool, setBlockBool, messages] = useContext(Context);
  const [activeFriend, setActiveFriend] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  // const [Messages, setmessages] = useState<Msg[] | null> (null);
  // const [groups, setGroups] = useState([]);
  
  // const ListGroups = () => {
  //   axios.get(process.env.REACT_APP_backURL+"/chat/groups", { withCredentials: true })
  //     .then((response) => {
  //       setGroups(response.data);
  //       console.log(response);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching groups:", error);
  //     });
  // };
  console.log(groups);

  const setGroupAndHandleClick = (channelID: string, data: Group) => {
    setConv(data.id);
    handleGroupClick(data);
    setActiveGroup(data.id);
    setActiveFriend(null); // Reset activeFriend state
    // console.log("=>", data.id);
    // console.log(data);
  }

  const setConvAndHandleClick = (channelID: string, user: User) => {
    if (activeFriend != user.channelID) {
        setConv(channelID);
        // console.log("=>" ,channelID);
        handleFriendClick(user);
        setActiveGroup(null); // Reset activeGroup state
        setActiveFriend(user.channelID);
        axios.get(process.env.REACT_APP_backURL+'/chat/' + channelID , { withCredentials: true }).then((response) => {
          setMsg(response);
        }
      );
    }
  }
  useEffect(() => {
    console.log("=>", users);
  },[])
  // useEffect(() => {
  // }, [users, groups]);

  return (
    <div className="list_Container">
      <div className='GF-container'>
      <div className="group-container">
        {groups && groups.map((data, index) => (
          <button
          onClick={() => setGroupAndHandleClick(data.id, data)}
          className={`friend ${activeGroup === data.id ? 'active' : ''}`}
          key={index}>
            <img className='img' src={data.image} style={{ width: 35, height: 35 }} alt={data.id} />
          </button>
        ))}
        </div>
        <div className="friend-container">
        {users && users.map((user, index) => (
          <button
            onClick={() => setConvAndHandleClick(user.channelID, user)}
            className={`friend ${activeFriend === user.channelID ? 'active' : ''}`}
            key={index}
          >
            <img className='img' src={user.image} style={{ width: 35, height: 35 }} alt={user.login} />
          </button>
        ))}
        </div>
        <div className='Join_Create'>
          <button className='JoinGroup' onClick={() => { setJoinBool(true); }}>
            <i className="fas fa-users"></i>
          </button>
          <button className='CreateGroup' onClick={() => { setCreateBool(true); }}>
            <i className="fas fa-plus"></i>
          </button>
        </div>
        <button className='ListBlock' onClick={() => { setBlockBool(true); }}>
              <i className="fas fa-ban"></i>
          </button>
      </div>
    </div>
  );
}

export default ListContainer;
