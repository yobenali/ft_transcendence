import React from 'react';
import './ListContainer.css';
// import Msg from './Chat';
import User from './Chat';


interface User {
  id: number,
  name: string,
  image:string,
  login:string,
  channelID: string
}
interface ListContainerProps {
  users: User[] | null;
  setConv: (channelID: string) => void;
  handleFriendClick: (user: User) => void;
  joinGroup: () => void;
}

const ListContainer = ({ users, setConv, handleFriendClick, joinGroup }: ListContainerProps) => {
  return (
    // <div className='list-container'>
      <div className='friend-container'>
        {users && users.map((user, index) => (
          <button onClick={() => { setConv(user.channelID); handleFriendClick(user); }}
            className='friend' key={index}>
            <img className='img' src={user.image} style={{ width: 35, height: 35 }} alt={user.login} />
          </button>
        ))}
        <div className='Join_Create'>
          <button  onClick={joinGroup}> </button>
          <button> <img className='JoinGroup' /></button>
        </div>
      </div>
    // </div>
  );
}

export default ListContainer;