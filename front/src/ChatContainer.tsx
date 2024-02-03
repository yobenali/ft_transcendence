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

interface ChatContainerProps {
  SelectedUser: User | null;
  selectedGroup: string | null;
  messages: { login: string; msg: string; }[];
  newMsg: string;
  setNewMsg: (msg: string) => void;
  sendMessage: () => void;
}

const ChatContainer = ({ SelectedUser, selectedGroup ,messages, newMsg, setNewMsg, sendMessage }: ChatContainerProps) => {
  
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