import React, { useContext, useState } from 'react';
import './ListContainer.css';
// import Msg from './Chat';
import User from './Chat';
import Create from './Buttons/CreateGroup.png'
import Join from './Buttons/JoinGroup.png'
import JoinPOP from './Popup/JoinPop';
import { Context } from './Chat';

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
  const [JoinBool, setJoinBool] = useContext(Context);
  const [activeFriend, setActiveFriend] = useState<string | null>(null);

  const setConvAndHandleClick = (channelID: string, user: User) => {
    setConv(channelID);
    handleFriendClick(user);
    setActiveFriend(user.channelID); // Set the active friend
  };

  return (
    <div className="list_Container">
      
      //bool to check if the toggle value is set to groups or friends

    {/* <div className="Group_Container"> </div> */}
    <div className="Group_container">
      {groups && groups.map((group, index) => ( btn.group))}
    </div>
    <div className='friend-container'>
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
        <button className='JoinGroup'> <img src={Join} alt="Join Group"  onClick={()=>{setJoinBool(true)}}/></button>
        <button className='CreateGroup'> <img src={Create} alt="Create Group" /></button>
      </div>
    </div>
    </div>
  );
}

export default ListContainer;