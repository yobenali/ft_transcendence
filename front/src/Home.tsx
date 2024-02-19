import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import './Home.css'
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
import FirstPop from "./Popup/firstLoginPop";
import { io } from "socket.io-client";
import JoinQ from "./joinQ";
import Notifs from "./Notifs";

const socket = io('http://localhost:3003/game', {transports: ['websocket']})
const notifSock = io('http://localhost:3003/notifs', {transports: ['websocket']})

interface User {
    id: number,
    name: string,
    image: string
}

interface Friend {
    id: number;
    name: string;
    image: string;
    login: string;
    status: string;
}

export interface notif{
    type: string,
    sendID: number,
    receiveID: number,
    content: string
}

function Home(): JSX.Element {
    const [inGame, setInGame] = useState<boolean>()
    const [User, SetUSer] = useState<User | null>();
    const [friends, setFriends] = useState<Friend[]>([]);
    const [showPopup, setPop] = useState(
        localStorage.getItem('show') !== 'false'
        )
  const canvasRef = useRef<HTMLCanvasElement|null>(null)
  const [notifs, setNotifs] = useState<notif[]>([])
  const [showNotifs, setShowNotifs] = useState<boolean>(false)

  const handleJoinQ = () => {
        socket.emit('JoinQueue')}

        const handleQuit= () =>{
            socket.emit('quitGame')
        }
        const fetchUser = () => {
        const fetchUser = axios.get("http://localhost:3003/user/me", {withCredentials: true})
        fetchUser.then((responce)=>{
            if (responce.status === 200){
                const fetchedUser = responce.data;
                const user: User = {
                    id: fetchedUser.id,
                    name: fetchedUser.name,
                    image: fetchedUser.image
                }
                SetUSer(user);
            }
        }).catch((error) => {
            console.error("Error fetching user:", error);
        })
    }

    const fetchFriends = () => {
        axios.get("http://localhost:3003/friend", { withCredentials: true })
            .then(async (response) => {
                if (response.status === 200) {
                    const friendsData: Friend[] = response.data;
                    // Fetch status for each friend
                    const friendsWithStatus = await Promise.all(
                        friendsData.map(async (friend) => {
                            try {
                                const statusResponse = await axios.get(`http://localhost:3003/user/Status/${friend.id}`, { withCredentials: true });
                                const status = statusResponse.data;
                                return { ...friend, status };
                            } catch (error) {
                                console.error(`Error fetching status for friend with ID ${friend.id}:`, error);
                                return { ...friend, status: 'offline' };
                            }
                        })
                    );
                    setFriends(friendsWithStatus);
                } else {
                    console.error("Failed to fetch friends data:", response.statusText);
                }
            })
            .catch((error) => {
                console.error("Error fetching friends:", error);
            });
    };

    const closePopup = (value: boolean) => {
        setPop(value);
        localStorage.setItem('show', value ? 'true' : 'false');
    }

    const [isFirstLogin, SetisFirstLogin] = useState<boolean>();
    
    const fetchFirstLog = () => {
        axios.get("http://localhost:3003/user/isFirstLog", {withCredentials: true})
        .then((responce)=>{
            if (responce.status === 200){
                SetisFirstLogin(responce.data)
                console.log("First log is ",responce.data)
            }
        }
        )
    }
            
        notifSock.on('GetNotif', (data:notif[])=>{
            // console.log('notifs are',data)
            // if (notifs.find((value)=>{
                //     if ( value === data)
                //         return true
                //     return false
                // }) == undefined)
                if (notifs !== data)
                setNotifs(data)
        })

        setInterval(()=>{
            // console.log("=>>>>")
            notifSock.emit('GetNotif')
        }, 5000)
        
        useEffect(() => {
        fetchFirstLog();
        fetchUser();
        fetchFriends();
    }, []);
    
    return (
        <div className="parent">
        <button onClick={()=>{setShowNotifs(true)}}>See notifs</button>
            <div className="home">
        <button className="gameBtn" onClick={handleJoinQ}><FontAwesomeIcon icon={faGamepad}/>Play</button>    
            </div>
            <div className="friends">
            <Link to="/chat" className="chatlink"> 
                <h2 className="friends-title">Friends:</h2>
                <ul className="friends-list">
                    {friends.map((friend) => (
                        <li key={friend.id}>
                        <div className="friend-container">
                            <img src={friend.image} alt={friend.name} style={{ width: "50px", borderRadius: "50%" }} />
                            <span className={`status-indicator ${friend.status && friend.status.userState.toLowerCase()}`}></span>
                        </div>
                        <span>{friend.name} </span>
                        <span>({friend.login})</span>
                        <span className="fStat">Status: {friend.status && friend.status.userState}</span>

                    </li>
                    ))}
                </ul>
            </Link>
            </div>
            <div className="profile"> </div>
            <div className="anno"><h1>Hated is Here YAAAAAAAAAAAAAY !!!!!!!</h1></div>

            {showPopup && isFirstLogin && <FirstPop close={closePopup} isFirstlog={isFirstLogin}/>}
            {showNotifs && <Notifs setShowNotifs={setShowNotifs} notifs={notifs} notifSocket={notifSock} gameSocket={socket}/> }
        </div>
    );
}

export default Home;
