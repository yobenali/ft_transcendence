import React, {useState} from 'react';
// import './ChatContainer.css';
import {useNavigate} from 'react-router-dom';
import DualChat from './DualChat';
import GroupChat from './GroupChat';

interface User {
  image: string;
  login: string;
  name: string;
}
interface Group {
  id: string;
  image: string;
  users: User[];
}
interface Msg{
  login: string,
  sendID: number,
  roomName: string
  reveiveID: number,
  msg: string
}

interface ChatContainerProps {
  SelectedUser: User | null;
  selectedGroup: string | null;
  messages: Msg[];
  newMsg: string;
  setMsg: (msg: Msg[]) => void;
  setNewMsg: (msg: string) => void;
  sendMessage: () => void;
}

const ChatContainer = ({ SelectedUser, selectedGroup ,messages, setMsg , newMsg, setNewMsg, sendMessage }: ChatContainerProps) => {
  
    // console.log("SELECTED GROUP",selectedGroup);
  
    // console.log("Group ID in Chat Container ", selectedGroup);
    // console.log("User ID in Chat Container ", SelectedUser);


  return (
    <>
      {SelectedUser && !selectedGroup && (
        <DualChat
          SelectedUser={SelectedUser}
          messages={messages}
          newMsg={newMsg}
          setNewMsg={setNewMsg}
          setMsg={setMsg}
          sendMessage={sendMessage}
        />
      )}

      {selectedGroup && (
        <GroupChat
          selectedGroup={selectedGroup}
          messages={messages}
          newMsg={newMsg}
          setNewMsg={setNewMsg}
          sendMessage={sendMessage}
        />
      )}
    </>
  );
}

export default ChatContainer;