import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import './Home.css'
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad, faTableTennisPaddleBall, faTrophy } from '@fortawesome/free-solid-svg-icons'
import FirstPop from "./Popup/firstLoginPop";
import { io } from "socket.io-client";
import JoinQ from "./joinQ";
import Notifs from "./Notifs";
import TWOFAPop from "./Popup/TWOFAPop";
import GamePop from "./GamePop";

const socket = io(process.env.REACT_APP_backURL+'/game', {transports: ['websocket']})
const notifSock = io(process.env.REACT_APP_backURL+'/notifs', {transports: ['websocket']})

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

        const fetchUser = async () => {
            try{

                const fetchUser = await axios.get(process.env.REACT_APP_backURL+"/user/me", {withCredentials: true})
                    if (fetchUser.status === 200){
                        const fetchedUser = fetchUser.data;
                        const user: User = {
                            id: fetchedUser.id,
                            name: fetchedUser.name,
                            image: fetchedUser.image
                        }
                        SetUSer(user);
                    }
            }
                catch(error){
                        console.error("Error fetching user:", error);
                }
    }
    const fetchFriends = () => {
        axios.get(process.env.REACT_APP_backURL+"/friend", { withCredentials: true })
            .then(async (response) => {
                if (response.status === 200) {
                    const friendsData: Friend[] = response.data;
                    // Fetch status for each friend
                    const friendsWithStatus = await Promise.all(
                        friendsData.map(async (friend) => {
                            try {
                                const statusResponse = await axios.get(process.env.REACT_APP_backURL+ '/user/Status/' + friend.id, { withCredentials: true });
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
    // const [gamePop, setGamePop] = useState()
    // const [showgamePop, setshowGamePop] = useState<boolean>()
    const fetchFirstLog = async () => {
        await axios.get(process.env.REACT_APP_backURL+"/user/isFirstLog", {withCredentials: true})
        .then((responce)=>{
            if (responce.status === 200){
                SetisFirstLogin(responce.data)
                console.log("First log is ",responce.data)
            }
        }
        ).catch((error)=>{
            console.log("error in first log")
        })
    }
        // socket.on("getMatchResult", (msg)=>{
        //     console.log("===>",msg)
        //     setGamePop(msg)
        //     setshowGamePop(true)
        // })   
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
        fetchFastatus();
        fetchFirstLog();
        fetchUser();
        fetchFriends();
    }, []);


    const [TwoFapop, setTwoFAPop] = useState<boolean>(false)

    const fetchFastatus = async () => {
        try{
            const response = await axios.get(process.env.REACT_APP_backURL+'/2fa/status', { withCredentials: true });
            const is2FA = response.data;
            if (is2FA){
                setTwoFAPop(true)
            }
        }catch(e){
            console.log('in game', e)
        }
    }
    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        const fetchLeaderboard = async () => {
          try {
            const response = await axios.get(process.env.REACT_APP_backURL+'/game/leaderboard', { withCredentials: true });
            setLeaderboard(response.data);
          } catch (error) {
            console.error('Error fetching leaderboard:', error);
          }
        };
    
        fetchLeaderboard();
      }, []);
    
    return (
        <div className="parent">
        {/* <button onClick={()=>{setShowNotifs(true)}}>See notifs</button> */}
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
                        <span>{friend.login} </span>
                        <span>({friend.name})</span>
                        <span className="fStat">Status: {friend.status && friend.status.userState}</span>
                    </li>
                    ))}
                </ul>
            </Link>
            </div>
            <div className="leaderb">
                <h2 className="board">Leaderboard <FontAwesomeIcon icon={faTrophy} />:</h2>
                <ol className="Nleader">
                    {leaderboard.map((player, index) => (
                         <li key={player.id}>
                         {/* <span>{index + 1}. </span> */}
                        <img className="Pleader" src={player.image} alt={player.name} style={{width : "50px"}} />
                        <span>  {player.name}</span>
                        <span>   XP: {player.xp}</span>
                        </li>
                    ))}
                </ol>
            </div>
            <div className="anno" style={{ whiteSpace: 'pre-wrap' }}>
                <h1>بكسل من المغرب احب نوم في الطابق ٣ في المدرسة&emsp;&emsp;&emsp;انا ريم من الدار البيضاء انا وصديقاتي نحب ريمي&emsp;&emsp;&emsp;اسمي يوسف ابيع نحاس حبال نشر ملابس لاشتري الاعاب&emsp;&emsp;&emsp;انا رياض احب الهاشمية&emsp;&emsp;&emsp;اسمي ريان احب القطط و الجبن</h1>
            </div>


            {showPopup && isFirstLogin && <FirstPop close={closePopup} isFirstlog={isFirstLogin}/>}
            {/* {TwoFapop && <TWOFAPop ClosePop={setTwoFAPop} />} */}
            {/* {showNotifs && <Notifs setShowNotifs={setShowNotifs} notifs={notifs} notifSocket={notifSock} gameSocket={socket}/> } */}
        </div>
    );
}

export default Home;
