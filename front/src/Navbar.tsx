import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import './Navbar.css';
import axios from "axios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouseUser, faBars, faMagnifyingGlass, faUser, faUserGroup, faGear, faPowerOff} from '@fortawesome/free-solid-svg-icons'
import JoinPOP from "./Popup/JoinPop";

interface User {
    id: number,
    username: string,
    image:string
}
const Navbar = () => {
    const [User, SetUSer] = useState<User | null>();
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isMobile, setIsMobile] = useState(false);
    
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
    const toggleSearch = () => {
      setSearchVisible(!searchVisible);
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

const[JoinBool, setJoinBool] = useState(false);
  
  return (
    <nav>
         <div className="menu-icon" onClick={handleToggleMobileMenu}>
        <FontAwesomeIcon icon={faBars} />
      </div>

      <ul className={`navIcons ${isMobile ? 'mobile-menu' : ''}`}>
        <li>
          <Link to="/home" className="homeIcon"><FontAwesomeIcon icon={faHouseUser} /></Link>
        </li>
        <li>
        <div className="searchIcon" onClick={toggleSearch}>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
          {searchVisible && (
            <JoinPOP ClosePop={setJoinBool} />
              // {/* Additional search functionality or results can be displayed here */}
          )}
        </li>
        <li>
            <Link to="/profile" className="ProfileIcon"><FontAwesomeIcon icon={faUser} /></Link>
        </li>
        <li>
          <Link to="/chat" className="friendsIcon"><FontAwesomeIcon icon={faUserGroup} /></Link>
        </li>
        <li>
          <Link to="/settings" className="settingIcon"><FontAwesomeIcon icon={faGear} /></Link>
        </li>
        <li>
          <Link to="/" className="logIcon" onClick={handleLogout}><FontAwesomeIcon icon={faPowerOff} /></Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
