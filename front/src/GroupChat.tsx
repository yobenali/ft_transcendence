import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import './GroupChat.css';
import axios from "axios";
import ListPop from './Popup/ListPop'

interface GroupChatProps {
    selectedGroup: string | null;
    messages: { login: string; msg: string; }[];
    newMsg: string;
    setNewMsg: (msg: string) => void;
    sendMessage: () => void;
    
}


const GroupChat = ({selectedGroup, messages, newMsg, setNewMsg, sendMessage} : GroupChatProps) => {

    const navigate = useNavigate();
    const [selects, setSelects] = useState('');
    const [list, setList] = useState<boolean>(false);
    // console.log("Selected Group in GroupChat", selectedGroup);

    const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = event.target.value;
        // setSelects(selectedValue);
        if (selectedValue !== selects) {
          setSelects(selectedValue);
        }
        if (selectedValue === 'leave'){
          // console.log(selectedGroup.id);
          axios.post('http://localhost:3003/chat/leave', {grpName:selectedGroup.id}, {withCredentials: true})
        
          console.log("leave triggered");
          //implimentation of blocking a guy
        }
        else if (selectedValue === 'list'){
          // axios.get('http://localhost:3003/chat/getGrpUsers/' + selectedGroup?.id, {withCredentials: true}).then((res)=>{
          //   console.log(res.data);
          //   const UserList = res.data;
          // })
          
          setList(true);
          // <list/>
          // impliment of inviting a guy (already exists z3ma ana 3arfha kayna)
        }
        else if (selectedValue === 'mute'){
          console.log("mute triggered");
          //impliment of muting a guy (already exists z3ma ana 3arfha kayna)
        }
        else if (selectedValue === 'viewProfile'){
          console.log("profile triggered");
        //   navigate('/profile', { state: { user: SelectedUser } });
          //la hadi ana sf dw
        }
        event.target.value = "Default";
      };

      return (
        <div className="GroupChat_Container">
            <div className="Group_Header">
                <img className='SelectedGroupImage' src={selectedGroup?.image} alt="img" />
                <span className='SelectedGroupName'>{selectedGroup.id}</span>
            <div className="GroupOptContainer">
              <div className="GroupCustomSelect">
                <select defaultValue={"Default"} className="GroupOpt" onChange={handleSelectChange}>
                  <option value="Default" disabled>Select an option</option>
                  <option value="leave" className="leave">leave group</option>
                  <option value="list" className="list">list users</option>
                  {/* <option value="list" className="list">list users</option> */}
                </select>
              </div>
            </div>
          </div>
            <div className="G_Msgs">
              {messages && messages.map((value, index) => (
                <div className='G_bubble' key={index}>
                  {value.login} {value.msg}
                </div>
              ))}
            </div>
            <div className='G_Com'>
            <input
              className="G_TBox"
              value={newMsg}
              placeholder='Type a message'
              onChange={(e) => {
                setNewMsg(e.target.value)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  sendMessage();}}}
            />
    
            <button className="G_Send" onClick={sendMessage}>
              <i className="fa-solid fa-paper-plane"></i>
            </button>
            </div>
            {list && <ListPop ClosePop={setList} SelectedGroup={selectedGroup} />}
          </div>
      );
};

export default GroupChat;