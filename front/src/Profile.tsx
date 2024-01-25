import React from "react";
import { useLocation } from 'react-router-dom';

import './Profile.css';

interface User {
    id: number;
    name: string;
    image: string;
    login: string;
}

interface ProfileProps {
    user: User;
}

const Profile=() => {
    const location = useLocation();
    const user = location.state.user;
    const userImage = "./assets/mcharouh.jpg";

    return (
      <div className="Profile">
        <div className="Container" style={{ backgroundSize: 'cover', backgroundImage: `url(${user?.image || userImage})` }}>
          <div className="overview">
            <img src={user?.image} alt="UserImg" className="UserImg" style={{ width: "100px" }} />
            <p>{user?.name}</p>
            <div className="progress">
              <div className="progress-value"></div>
            </div>
          </div>
        </div>
        <div className="History"></div>
      </div>
    );
    
}

export default Profile;
