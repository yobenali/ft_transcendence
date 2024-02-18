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

const notifSock = io('http://192.168.8.130:3003/notifs',{transports: ['websocket']})

const DualChat = ({ SelectedUser, messages, setMsg, newMsg, setNewMsg, sendMessage }: DualChatProps) => {
    const navigate = useNavigate();
    const [selects, setSelects] = useState('');
    const [currUser, setCurrUser] = useState('');


    const getCurrentUser = () => {
        axios.get('http://192.168.8.130:3003/user/me', { withCredentials: true })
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
            axios.post('http://192.168.8.130:3003/user/block', { grpName: SelectedUser?.channelID, blocked: SelectedUser?.login }, { withCredentials: true }).then((res) => {
                console.log(res.data);
            });
        } else if (selectedValue === 'invite') {
            console.log("invite triggered");
        } else if (selectedValue === '5' || selectedValue === '10' || selectedValue === '30') {
            console.log('mute triggered');
            axios.post('http://192.168.8.130:3003/chat/mute', { bannedID: SelectedUser?.id }, { withCredentials: true });
        } else if (selectedValue === 'viewProfile') {
            console.log("profile triggered");
            navigate(`/profile/${SelectedUser?.name}`, { state: { user: SelectedUser } });
        }
    };

    useEffect(() => {
        // if (SelectedUser) {
        handleListMsg();
        // }
        getCurrentUser();
        console.log("Selected User : ", SelectedUser)
        isMuted();
        return () => {
            console.log("DualChat component unmounted.");
          };
    }, [SelectedUser]);

    const inviteToGame = () =>{
        console.log("====<<>>====",SelectedUser?.id)
        notifSock.emit("SetNotif", {
            'type': 'Game',
            'receive': SelectedUser?.id
        })
    }
    const handleListMsg = () => {
        axios.get('http://192.168.8.130:3003/chat/' + SelectedUser?.channelID, { withCredentials: true })
            .then((res) => {
                console.log("DATA")
                console.log(res.data);
                setNewMsg(''); // Reset the newMsg state when fetching messages
                setMsg(Array.isArray(res.data) ? res.data : []); // Ensure messages is always an array
            })
            .catch((error) => {
                console.error("Error fetching messages:", error);
            });
    };

    const isMuted = () => {
        axios.post('http://192.168.8.130:3003/chat/isMuted', { room: SelectedUser?.channelID }, { withCredentials: true }).then((res) => {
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
                            <option value="invite" onClick={inviteToGame} className="invite">Invite for a game</option>
                            {/* <optgroup label="Mute" style={{color: "black"}}>
                                <option value="5" className="5min">5 Minutes</option>
                                <option value="10" className="10min">10 Minutes</option>
                                <option value="30" className="30min">30 Minutes</option>
                            </optgroup> */}
                            <option value="viewProfile" className="viewProfile">View Profile</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="Msgs">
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
