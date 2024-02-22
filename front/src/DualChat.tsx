import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './DualChat.css';
import axios from "axios";
import { io, Socket } from "socket.io-client";

interface User { 
    image: string;
    login: string;
    name: string;
    id: number;
}

interface DualChatProps {
    SelectedUser: User | null;
    messages: Msg[];
    setMsg: (msg: Msg[]) => void;
    newMsg: string;
    setNewMsg: (msg: string) => void;
    sendMessage: () => void;
}

interface Msg {
    login: string;
    sendID: number;
    roomName: string;
    receiveID: number;
    msg: string;
}

const notifSock = io(process.env.REACT_APP_backURL+'/notifs',{transports: ['websocket']})

const DualChat = ({ SelectedUser, messages, setMsg, newMsg, setNewMsg, sendMessage }: DualChatProps) => {
    const navigate = useNavigate();
    const [selects, setSelects] = useState('');
    const [currUser, setCurrUser] = useState('');


    const getCurrentUser = () => {
        axios.get(process.env.REACT_APP_backURL+'/user/me', { withCredentials: true })
            .then((res) => {
                // console.log(res.data);
                setCurrUser(res.data);
                // console.log("id :", currUser.id);
            })
            .catch((error) => {
                console.error("Error fetching user:", error);
            });
    }

    const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = event.target.value;
        if (selectedValue !== selects) {
            setSelects(selectedValue);
        }
        if (selectedValue === 'block') {
            console.log("ana :", currUser.id)
            console.log("howa : ", SelectedUser.id);
            axios.post(process.env.REACT_APP_backURL+'/user/block', { grpName: SelectedUser?.channelID, blocked: SelectedUser?.login }, { withCredentials: true }).then((res) => {
                console.log(res.data);
            });
        } else if (selectedValue === 'invite') {
            inviteToGame();
            console.log("invite triggered");
        } else if (selectedValue === '5' || selectedValue === '10' || selectedValue === '30') {
            console.log('mute triggered');
            axios.post(process.env.REACT_APP_backURL+'/chat/mute', { bannedID: SelectedUser?.id }, { withCredentials: true });
        } else if (selectedValue === 'viewProfile') {
            console.log("profile triggered");
            navigate(`/profile/${SelectedUser?.name}`, { state: { user: SelectedUser } });
        }
    };
    const el = document.getElementById('chitty');
    useEffect(() => {
        if (el) {
            el.scrollTop = el.scrollHeight;
        }
    });
    useEffect(() => {
        handleListMsg();
    },[setMsg, SelectedUser]);
    useEffect(() => {
        // if (SelectedUser) {
        // }
        getCurrentUser();
        console.log("Selected User : ", SelectedUser)
        isMuted();
        return () => {
            console.log("DualChat component unmounted.");
          };
    }, []);

    const inviteToGame = () =>{
        console.log("====<<>>====",SelectedUser?.id)
        notifSock.emit("SetNotif", {
            'type': 'Game',
            'receive': SelectedUser?.id
        })
    }
    const handleListMsg = () => {
        // debugger;
        axios.get(process.env.REACT_APP_backURL+'/chat/' + SelectedUser?.channelID, { withCredentials: true })
            .then((res) => {
                console.log("DATA")
                console.log(res.data);
                setMsg(Array.isArray(res.data) ? res.data : []); // Update messages state directly
                setNewMsg(''); // Reset the newMsg state when fetching messages
            })
            .catch((error) => {
                console.error("Error fetching messages:", error);
            });
    };
    

    const isMuted = () => {
        axios.post(process.env.REACT_APP_backURL+'/chat/isMuted', { room: SelectedUser?.channelID }, { withCredentials: true }).then((res) => {
            console.log("IS mute? : ", res.data);
        });
    }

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
                            <option value="viewProfile" className="viewProfile">View Profile</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="Msgs" id="chitty">
                {messages && Array.isArray(messages) && messages.map((value, index) => (
                    <div className={'bubbleContainer' + (currUser.id == value.sendID ? ' right' : ' left')} key={index}>
                        <div className={'bubble' + (currUser.id == value.sendID ? ' rightBubble' : ' leftBubble')}>
                            {value.msg}
                        </div>
                    </div>
                ))}
            </div>
            <div className='Com'>
                <input
                    className="TBox"
                    value={newMsg}
                    placeholder='Type a message'
                    onChange={(e) => {
                        setNewMsg(e.target.value);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            sendMessage();
                        }
                    }}
                />
                <button className="Send" onClick={sendMessage}>
                    <i className="fa-solid fa-paper-plane"></i>
                </button>
            </div>
        </div>
    );
};

export default DualChat;
