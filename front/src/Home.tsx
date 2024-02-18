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

const socket = io('http://10.14.57.132:3003/game', {transports: ['websocket']})
const notifSock = io('http://10.14.57.132:3003/notifs', {transports: ['websocket']})

interface User {
    id: number,
    username: string,
    image:string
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
        const fetchUser = axios.get("http://10.14.57.132:3003/user/me", {withCredentials: true})
        fetchUser.then((responce)=>{
            if (responce.status === 200){
                const fetchedUser = responce.data;
                const user: User = {
                    id: fetchedUser.id,
                    username: fetchedUser.name,
                    image: fetchedUser.image
                } 
                SetUSer(user);
            }
        })
        .catch((err)=>{
            console.log(err);
        })
    }

    const closePopup = (value: boolean) => {
        setPop(value);
        localStorage.setItem('show', value ? 'true' : 'false');
    }

    const [isFirstLogin, SetisFirstLogin] = useState<boolean>();
    
    const fetchFirstLog = () => {
        axios.get("http://10.14.57.132:3003/user/isFirstLog", {withCredentials: true})
        .then((responce)=>{
            if (responce.status === 200){
                SetisFirstLogin(responce.data)
                console.log("First log is ",responce.data)
            }
        }
        )
    }

    const handleLogout =() => {
        const req = axios.get('http://10.14.57.132:3003/user/logout', {withCredentials: true})
        req.then((responce)=>{
            if (responce.status===200){
                localStorage.setItem('Logged', 'false')
                localStorage.setItem('show', 'true')
                window.location.reload()
            }
        }).catch((err)=>{
            if (err.code === "ERR_BAD_REQUEST"){
                localStorage.setItem('Logged', 'false')
                localStorage.setItem('show', 'true')
                window.location.reload()
            }
            console.log(err)
        })        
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
        console.log("=>>>>")
        notifSock.emit('GetNotif')
    }, 5000)

    useEffect(()=>{
        fetchFirstLog();
    fetchUser();
}, []);

return (
    <div className="parent">
        <button onClick={()=>{setShowNotifs(true)}}>See notifs</button>
    <div className="home">
        {/* <p>Welcome to our cutting-edge web project! Experience real-time multiplayer Pong, a sleek user interface, and interactive chat. Our NestJS backend and React frontend ensure a secure, seamless experience. With stringent security measures, OAuth login, two-factor authentication, and comprehensive user profiles, we prioritize user safety. Our chat feature allows channel creation, direct messaging, and seamless player interaction. The game offers live Pong matches, a matchmaking system, and customizable gameplay options, all within a responsive environment. Join us as we redefine online gaming with innovation and excitement.</p> */}
        <button className="gameBtn" onClick={handleJoinQ}><FontAwesomeIcon icon={faGamepad}/>Play</button>    
    </div>
    <div className="friends"> </div>
    <div className="profile"> </div>
    <div className="anno"><h1>Hated is Here YAAAAAAAAAAAAAY !!!!!!!</h1></div>
    
    {showPopup && isFirstLogin && <FirstPop close={closePopup} isFirstlog={isFirstLogin}/>}
    {showNotifs && <Notifs setShowNotifs={setShowNotifs} notifs={notifs} notifSocket={notifSock} gameSocket={socket}/> }
    {/* <canvas ref={canvasRef} width={width} height={}/>) */}
    </div>
    );
}
export default Home;