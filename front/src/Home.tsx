import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import './Home.css'
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
import FirstPop from "./Popup/firstLoginPop";
import { io } from "socket.io-client";
import JoinQ from "./joinQ";

const socket = io('http://192.168.8.114:3003/game', {transports: ['websocket']})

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
}

function Home(): JSX.Element {
    const [inGame, setInGame] = useState<boolean>()
    const [User, SetUSer] = useState<User | null>();
    const [friends, setFriends] = useState<Friend[]>([]);
    const [showPopup, setPop] = useState(
        localStorage.getItem('show') !== 'false'
        )
  const canvasRef = useRef<HTMLCanvasElement|null>(null)
    const handleJoinQ = () => {
        socket.emit('JoinQueue')}

    const fetchUser = () => {
        const fetchUser = axios.get("http://192.168.8.114:3003/user/me", { withCredentials: true })
        fetchUser.then((response) => {
            if (response.status === 200) {
                const fetchedUser = response.data;
                console.log(response.data);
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
        axios.get("http://192.168.8.114:3003/friend", { withCredentials: true })
            .then((response) => {
                if (response.status === 200) {
                    setFriends(response.data);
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

    const handleLogout = () => {
        const req = axios.get('http://192.168.8.114:3003/user/logout', { withCredentials: true })
        req.then((response) => {
            if (response.status === 200) {
                localStorage.setItem('Logged', 'false')
                localStorage.setItem('show', 'true')
                window.location.reload()
            }
        }).catch((error) => {
            if (error.code === "ERR_BAD_REQUEST") {
                localStorage.setItem('Logged', 'false')
                localStorage.setItem('show', 'true')
                window.location.reload()
            }
            console.error("Logout error:", error)
        })
    }

    useEffect(() => {
        fetchUser();
        fetchFriends();
    }, []);

    return (
        <div className="parent">
            <div className="home">
                <Link to="/game"><button className="gameBtn"><FontAwesomeIcon icon={faGamepad} />Play</button></Link>
            </div>
            <div className="friends">
            <Link to="/chat" className="chatlink"> 
                <h2 className="friends-title">Friends:</h2>
                <ul className="friends-list">
                    {friends.map((friend) => (
                    <li key={friend.id}>
                        <img src={friend.image} alt={friend.name} style={{ width: "50px", borderRadius: "50%" }} />
                        <span>{friend.name} </span>
                        <span>({friend.login})</span>
                    </li>
                    ))}
                </ul>
            </Link>
            </div>
            <div className="profile"> </div>
            <div className="anno"><h1>Hated is Here YAAAAAAAAAAAAAY !!!!!!!</h1></div>

            {showPopup && <FirstPop close={closePopup} />}
        </div>
    );
}

export default Home;
