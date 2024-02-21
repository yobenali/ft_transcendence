import React, {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import './GroupChat.css';
import axios from "axios";
import ListPop from './Popup/ListPop'
import AddPop from './Popup/AddPop'
import EditPop from './Popup/EditPop'
import { type } from "os";
import toast, { Toaster } from 'react-hot-toast';
import userEvent from "@testing-library/user-event";

interface Group{
  id: string;
  image: string;
  users: User[];
  admins: User[];
  ownerId: number;
  members: User[];
  type: string;
  code: string;
}

interface User{
  id: number;
  image: string;
  login: string;
  name: string;
}

interface Msg{
  login: string,
  sendID: string,
  roomName: string
  reveiveID: number,
  msg: string
}

interface GroupChatProps {
    selectedGroup: Group | null;
    messages: Msg[];
    newMsg: string;
    setMsg: (msg: Msg[]) => void;
    setNewMsg: (msg: string) => void;
    sendMessage: () => void;
    
}


const GroupChat = ({selectedGroup, setMsg ,messages, newMsg, setNewMsg, sendMessage} : GroupChatProps) => {

    const navigate = useNavigate();
    const [selects, setSelects] = useState('');
    const [blocked_list, setBlockList] = useState([]);
    const [list, setList] = useState<boolean>(false);
    const [add, setAdd] = useState<boolean>(false);
    const [edit, setEdit] = useState<boolean>(false);
    const [currUser, setCurrUser] = useState<User | null>(null);
    const [ismute, setIsMute] = useState<boolean>(false);
    const [Banned, setIsBanned] = useState<boolean>(false);
    // const [Msg, setMsg] = useState<{ login: string; msg: string; }[]>([]);
    // console.log("Selected Group in GroupChat", selectedGroup);
    const getCurrentUser = () => {
      axios.get(process.env.REACT_APP_backURL+'/user/me', { withCredentials: true })
          .then((res) => {
              // console.log(res.data);
              setCurrUser(res.data);
              console.log("id :", currUser);
          })
          .catch((error) => {
              console.error("Error fetching user:", error);
          });
  }

  // useEffect(() => {}

  useEffect(() => {
    handleListMsg();
  },[setMsg,selectedGroup]);

    useEffect(() => {

      // if (selectedGroup)
      // console.log("Selected Group in GroupChat", selectedGroup?.admins.);
      getCurrentUser();
      fetchBlockedUsers();
      isMuted();
      isBanned();
      return () => {
        console.log("DualChat component unmounted.");
      };
    },[selectedGroup]);
    
    const handleListMsg = () => {
      console.log("Selected Group in GroupChat", selectedGroup);
      if (selectedGroup) {
        axios.get(process.env.REACT_APP_backURL+'/chat/' + selectedGroup.id, { withCredentials: true })
          .then((res) => {
            console.log("Messages response:", res.data);
            setNewMsg(''); // Reset the newMsg state when fetching messages
            setMsg(Array.isArray(res.data) ? res.data : []); // Ensure messages is always an array
          })
          .catch((error) => {
            console.error("Error fetching messages:", error);
          });
      } else {
        console.log("No selected group to fetch messages for.");
      }
    };
    
    // useEffect(() => {
    //   console.log("Curruser id : ", currUser?.id);
    //   console.log("selectedgroup owner id : ", selectedGroup?.ownerId);
    //   console.log("selectedgroup owner id : ", selectedGroup?.admins);
    //   // console.log("Selected Group in GroupChat", selectedGroup?.admins);
    // }
    // , [currUser]);

    const el = document.getElementById('chitty');
    useEffect(() => {
        if (el) {
            el.scrollTop = el.scrollHeight;
        }
    });

    const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = event.target.value;
        // setSelects(selectedValue);
        if (selectedValue !== selects) {
          setSelects(selectedValue);
        }
        if (selectedValue === 'leave'){
          // console.log(selectedGroup.id);
          axios.post(process.env.REACT_APP_backURL+'/chat/leave', {grpName:selectedGroup.id}, {withCredentials: true})
        
          console.log("leave triggered");
          //implimentation of blocking a guy
        }
        else if (selectedValue === 'list'){
          setList(true);
        }
        else if (selectedValue === 'add'){
          setAdd(true);
          console.log("add triggered");
        }
        else if (selectedValue === 'edit')
          setEdit(true);
        event.target.value = "Default";
      };

      const fetchBlockedUsers = () => {
        axios.get(process.env.REACT_APP_backURL+"/user/blocked_list", { withCredentials: true })
            .then((resp) => {
                console.log("resp: ", resp.data);
                setBlockList(resp.data);
              })
              .catch(error => {
                console.error("Error fetching blocked users:", error);
              });
            }
            
            const isMuted = () => {
              axios.post(process.env.REACT_APP_backURL+'/chat/isMuted', { room: selectedGroup?.id }, { withCredentials: true }).then((res) => {
                setIsMute(res.data);
                if (ismute == true)
                  toast.error("You are muted in this group for some time. You can't send messages.");
              // console.log("IS mdute? : ", ismute);
            });
          }
          const isBanned = () => {
            axios.post(process.env.REACT_APP_backURL+'/chat/isBanned', { grpName: selectedGroup?.id , userID:currUser?.id}, { withCredentials: true }).then((res) => {
              setIsBanned(res.data);
              console.log (">>>>>>>>>>>>>>>>",res.data)
              if (Banned == true)
                toast.error("You are banned from this group. You can't send messages.");
            });
          }
      

          const blocked_ids = blocked_list.map(user => user.id);

          // Filter messages based on blocked_ids
          const filteredMessages = messages.filter(msg => !blocked_ids.includes(parseInt(msg.sendID)));


          return (
            <>
              {/* <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} /> */}
              
              <div className="GroupChat_Container">
                {!Banned && (
                  <div className="Group_Header">
                    <img className='SelectedGroupImage' src={selectedGroup?.image} alt="img" />
                    <span className='SelectedGroupName'>{selectedGroup.id}</span>
                    <div className="GroupOptContainer">
                      <div className="GroupCustomSelect">
                        <select defaultValue={"Default"} className="GroupOpt" onChange={handleSelectChange}>
                          <option value="Default" disabled>Select an option</option>
                          <option value="leave" className="leave">Leave group</option>
                          <option value="list" className="list">List users</option>
                          {/* Check if user is admin/owner */}
                          {currUser && (currUser.id === selectedGroup?.ownerId || selectedGroup?.admins.some(admin => admin.id === currUser?.id)) && (
                            <>
                            {/* groupInfoRes.data.admins.some(admin => admin.id === currentUserRes.data.id) */}
                              <option value="add" className="add">Add user</option>
                            </>
                          )}
                          {currUser && (currUser.id === selectedGroup?.ownerId) && (
                          <option value="edit" className="edit">Edit Group</option>
                          )}
                          {/* <option value="list" className="list">list users</option> */}
                        </select>
                      </div>
                    </div>
                  </div>
                )}
                {/* <p>wwswgrs</p> */}
                {!Banned && (
                  <div className="G_Msgs" id="chitty">
                    {filteredMessages && Array.isArray(filteredMessages) && filteredMessages.map((value, index) => (
                      <div className={'G_bubbleContainer' + (currUser?.id == value.sendID ? ' right' : ' left')} key={index}>
                        <div className={'G_bubble' + (currUser?.id == value.sendID ? ' rightBubble' : ' leftBubble')}>
                          <span className="SenderName">{value.login} </span>{/* Display sender's name */}
                          {value.msg}
                        </div>
                      </div>
                    ))}

                  </div>
                )}
                {!ismute && !Banned && (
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
                          sendMessage();
                        }
                      }}
                    />
                    <button className="G_Send" onClick={sendMessage}>
                      <i className="fa-solid fa-paper-plane"></i>
                    </button>
                  </div>
                )}
                {list && <ListPop ClosePop={setList} SelectedGroup={selectedGroup} />}
                {add && <AddPop ClosePop={setAdd} SelectedGroup={selectedGroup} />}
                {edit && <EditPop ClosePop={setEdit} SelectedGroup={selectedGroup} />}
              </div>
            </>
          );
          
    
};

export default GroupChat;