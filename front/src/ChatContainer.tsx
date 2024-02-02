import React, {useState} from 'react';
import './ChatContainer.css';
import {useNavigate} from 'react-router-dom';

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

  const navigate = useNavigate();
  const [selects, setSelects] = useState('');
  console.log("Group ID in Chat Container ", selectedGroup);
  console.log(SelectedUser);


  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = event.target.value;
    // setSelects(selectedValue);
    if (selectedValue !== selects) {
      setSelects(selectedValue);
    }
    if (selectedValue === 'block'){
      console.log("Blocking triggered");
      //implimentation of blocking a guy
    }
    else if (selectedValue === 'invite for a game'){
      console.log("invite triggered");
      //impliment of inviting a guy (already exists z3ma ana 3arfha kayna)
    }
    else if (selectedValue === 'mute'){
      console.log("mute triggered");
      //impliment of muting a guy (already exists z3ma ana 3arfha kayna)
    }
    else if (selectedValue === 'viewProfile'){
      console.log("profile triggered");
      navigate('/profile', { state: { user: SelectedUser } });
      //la hadi ana sf dw
    }
  };
    
  return (
      <div className="Chat_Container">
        <div className="User_Header">
        <img className='SelectedUserImage' src={SelectedUser?.image} alt="img" />
        <span className='SelectedUserName'> {SelectedUser?.name} ({SelectedUser?.login}) </span>
        <div className="UserOptContainer">
          <div className="CustomSelect">
            <select defaultValue={"Default"} className="UserOpt" onChange={handleSelectChange}>
              <option value="Default" disabled>Select an option</option>
              <option value="block" className="block">Block</option>
              <option value="invite" className="invite">Invite for a game</option>
              <option value="mute" className="mute">Mute</option>
              <option value="viewProfile" className="viewProfile">View Profile</option>
            </select>
          </div>
        </div>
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
          placeholder='Type a message'
          onChange={(e) => {
            setNewMsg(e.target.value)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              sendMessage();}}}
        />

        <button className="Send" onClick={sendMessage}>
          <i className="fa-solid fa-paper-plane"></i>
        </button>
        </div>
      </div>
  );
}

export default ChatContainer;