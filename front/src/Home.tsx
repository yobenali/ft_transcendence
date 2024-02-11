import axios from "axios";
import React, { useEffect, useState } from "react";
import './Home.css'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
import FirstPop from "./Popup/firstLoginPop";

interface User {
    id: number,
    username: string,
    image:string
}
function Home(): JSX.Element {
    const [User, SetUSer] = useState<User | null>();
    const [showPopup, setPop] = useState(
        localStorage.getItem('show') !== 'false'
    )

    const fetchUser = () => {
        const fetchUser = axios.get("http://localhost:3003/user/me", {withCredentials: true})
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
    const handleLogout =() => {
        const req = axios.get('http://localhost:3003/user/logout', {withCredentials: true})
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
    useEffect(()=>{
    fetchUser();
}, []);
return (
    <div className="parent">

    {/* <div>
        <img src={User?.image} style={{width: 150,borderRadius: 100}}></img>
        <h1>L3eeeb lia mea krk a si {User?.username}</h1>
        <h5>Wanna <a onClick={handleLogout}>Logout</a></h5>
        
    </div> */}
    <div className="home">
        {/* <p>Welcome to our cutting-edge web project! Experience real-time multiplayer Pong, a sleek user interface, and interactive chat. Our NestJS backend and React frontend ensure a secure, seamless experience. With stringent security measures, OAuth login, two-factor authentication, and comprehensive user profiles, we prioritize user safety. Our chat feature allows channel creation, direct messaging, and seamless player interaction. The game offers live Pong matches, a matchmaking system, and customizable gameplay options, all within a responsive environment. Join us as we redefine online gaming with innovation and excitement.</p> */}
        <Link to="/game"><button className="gameBtn"><FontAwesomeIcon icon={faGamepad} />Play</button></Link>    
    </div>
    <div className="friends"> </div>
    <div className="profile"> </div>
    <div className="anno"><h1>Hated is Here YAAAAAAAAAAAAAY !!!!!!!</h1></div>
    
    {showPopup && <FirstPop close={closePopup}/>}

    </div>
    );
}
export default Home;