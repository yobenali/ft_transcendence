import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import './Navbar.css';
import axios from "axios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouseUser, faBars, faMagnifyingGlass, faUser, faUserGroup, faGear, faPowerOff, faBell} from '@fortawesome/free-solid-svg-icons'
import SearchPop from "./Popup/SearchPop";
import { useNavigate } from "react-router-dom";
import Notifs from "./Notifs";
import { io } from "socket.io-client";


const socket = io(process.env.REACT_APP_backURL+'/game', {transports: ['websocket']})
const notifSock = io(process.env.REACT_APP_backURL+'/notifs', {transports: ['websocket']})


export interface notif{
  type: string,
  sendID: number,
  receiveID: number,
  content: string
}


interface User {
    id: number,
    username: string,
    image:string
}
const Navbar = () => {
    const [CurrUser, SetUSer] = useState<User | null>();
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isMobile, setIsMobile] = useState(false);
    const navigate = useNavigate();
    const [notifs, setNotifs] = useState<notif[]>([])
    const [showNotifs, setShowNotifs] = useState<boolean>(false)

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

    const fetchUser = () => {
        const fetchUser = axios.get(process.env.REACT_APP_backURL+"/user/me", {withCredentials: true})
        fetchUser.then((responce)=>{
            if (responce.status === 200){

                const fetchedUser = responce.data;
                const user: User = {
                    id: fetchedUser.id,
                    username: fetchedUser.name,
                    image: fetchedUser.image
                } 
                SetUSer(responce.data);
            }
        })
        .catch((err)=>{
            console.log(err);
        })
    }
    const handleLogout =() => {
        const req = axios.get(process.env.REACT_APP_backURL+'/user/logout', {withCredentials: true})
        req.then((responce)=>{
            if (responce.status===200){
                localStorage.setItem('Logged', 'false')
                localStorage.setItem('2facheck', 'false')
                window.location.reload()
            }
        }).catch((err)=>{
            if (err.code === "ERR_BAD_REQUEST"){
                localStorage.setItem('Logged', 'false')
                localStorage.setItem('2facheck', 'false')
                window.location.reload()
            }
            console.log(err)
        })    
    }
    const toggleSearch = () => {
      setSearchVisible(!searchVisible);
  };

  const handleOwnProfile = () => {
    navigate(`/profile/${CurrUser.name}`, { state: { user: CurrUser} });      // Your logic for handling your own profile
  };
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
      // Your search logic
  };
  const handleToggleMobileMenu = () => {
    setIsMobile(!isMobile);
  };

    useEffect(()=>{
    fetchUser();
}, []);

// const[JoinBool, setJoinBool] = useState(false);
const[SearchBool, setSearchBool] = useState<boolean>(false);
const[NotifBool, setNotifBool] = useState<boolean>(false);
  
  return (
    <>
    <nav>
         <div className="menu-icon" onClick={handleToggleMobileMenu}>
        <FontAwesomeIcon icon={faBars} />
      </div>

      <ul className={`navIcons ${isMobile ? 'mobile-menu' : ''}`}>
        <li>
          <Link to="/home" className="homeIcon"><FontAwesomeIcon icon={faHouseUser} /></Link>
        </li>
        <li>
        <div className="searchIcon" style={{cursor:"pointer"}} onClick={() => {setSearchBool(true)}}>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
        </li>
        <li>
            <div className="ProfileIcon" onClick={handleOwnProfile}><FontAwesomeIcon icon={faUser} /></div>
        </li>
        <li>
          <Link to="/chat" className="friendsIcon"><FontAwesomeIcon icon={faUserGroup} /></Link>
        </li>
        <li>
          <Link to="/settings" className="settingIcon"><FontAwesomeIcon icon={faGear} /></Link>
        </li>
        <li>
          <div className="notifsIcon" onClick={()=>{setShowNotifs(true)}} style={{cursor:"pointer"}} >
          <FontAwesomeIcon icon={faBell}/>
             </div>
        </li>
        <li>
          <Link to="/" className="logIcon" onClick={handleLogout}><FontAwesomeIcon icon={faPowerOff} /></Link>
        </li>
      </ul>
    </nav>
       {SearchBool && (
        <SearchPop ClosePop={setSearchBool} />)}
      {showNotifs && <Notifs setShowNotifs={setShowNotifs} notifs={notifs} notifSocket={notifSock} gameSocket={socket}/> }
    </>
  );
};

export default Navbar;
