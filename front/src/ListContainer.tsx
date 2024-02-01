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

interface User {
  id: number;
  name: string;
  image: string;
  login: string;
  channelID: string;
}

interface ListContainerProps {
  users: User[] | null;
  setConv: (channelID: string) => void;
  handleFriendClick: (user: User) => void;
  joinGroup: () => void;
}



const ListContainer = ({ users, setConv, handleFriendClick, joinGroup }: ListContainerProps) => {
  const [JoinBool, setJoinBool, CreateBool, setCreateBool] = useContext(Context);
  const [activeFriend, setActiveFriend] = useState<string | null>(null);
  const [groups, setGroups] = useState([]);

  const ListGroups = () => {
    axios.get("http://localhost:3003/chat/groups", { withCredentials: true })
      .then((response) => {
        setGroups(response.data);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching groups:", error);
      });
  };

  const setConvAndHandleClick = (channelID: string, user: User) => {
    setConv(channelID);
    handleFriendClick(user);
    setActiveFriend(user.channelID);
  };

  useEffect(() => {
    ListGroups();
  }, [users]);

  return (
    <div className="list_Container">
      <div className='friend-container'>
        {groups && groups.map((data, index) => (
          <p key={index}>{data.id}</p>
        ))}
        {users && users.map((user, index) => (
          <button
            onClick={() => setConvAndHandleClick(user.channelID, user)}
            className={`friend ${activeFriend === user.channelID ? 'active' : ''}`}
            key={index}
          >
            <img className='img' src={user.image} style={{ width: 35, height: 35 }} alt={user.login} />
          </button>
        ))}
        <div className='Join_Create'>
          <button className='JoinGroup'>
            <img src={Join} alt="Join Group" onClick={() => { setJoinBool(true); }} />
          </button>
          <button className='CreateGroup'>
            <img src={Create} alt="Create Group" onClick={() => { setCreateBool(!CreateBool); }} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ListContainer;
