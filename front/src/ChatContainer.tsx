import React from 'react';
import './ChatContainer.css';

interface User {
  image: string;
  login: string;
  name: string;
}

interface ChatContainerProps {
  SelectedUser: User | null;
  messages: { login: string; msg: string; }[];
  newMsg: string;
  setNewMsg: (msg: string) => void;
  sendMessage: () => void;
}

const ChatContainer = ({ SelectedUser, messages, newMsg, setNewMsg, sendMessage }: ChatContainerProps) => {

  
  return (
      <div className="Chat_Container">
        <div className="User_Header">
          <img className='SelectedUserImage' src={SelectedUser?.image} alt="img" />
          <span className='SelectedUserName'> {SelectedUser?.name} ({SelectedUser?.login}) </span>
        </div>
        <div className="Msgs">
          {messages && messages.map((value, index) => (
            <div className='bubble' key={index}>
              {value.login} {value.msg}
            </div>
          ))}
        </div>
        <div className='Com'>
        <input
          className="TBox"
          value={newMsg}
          onChange={(e) => {
            setNewMsg(e.target.value)
          }}
        />
        <button className="Send" onClick={sendMessage}></button>
        </div>
      </div>
  );
}

export default ChatContainer;