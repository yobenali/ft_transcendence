import React, { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import PlaceHolder from "./assets/mcharouh.jpg";
import "./Profile.css";

const Profile = () => {
  const location = useLocation();
  const user = location.state.user;
  const userImage = "./assets/mcharouh.jpg";

  const [friendRequestSent, setFriendRequestSent] = useState(false);
  const [friendBlocked, setFriendBlocked] = useState(false)

  const handleFriendRequest = () => {
    const baseURL = "http://localhost:3003/friend";

    axios
      .post(`${baseURL}/invite` , {invited:user.login} , {withCredentials:true})
      .then((response) => {
        // console.log(response.data);
        setFriendRequestSent(true);
      })
      .catch((error) => {
        console.error("7ala chaba khoya 7bibi:", error.message);
      });
  };

  const handleBlock = () => {
    const baseURL = "http://localhost:3003/user";
    axios
      .post(`${baseURL}/block`, {blocked:user.login} , {withCredentials:true})
      .then((response) => {
        console.log(response.data);
        setFriendBlocked(true);
      })
      .catch((error) => {
        console.error("7ala chaba khoya 7bibi:", error.message);
      }); 
  }

  return (
    <div className="Profile">
<div className="overview" style={{ backgroundSize: 'cover', filter: 'blur(50%)', backgroundImage: `url(${user?.image || userImage})` }}>
          <img src={user?.image} alt="UserImg" className="UserImg" style={{ width: "100px" }} />
          <p className="Name">{user?.name}</p>
          {/* <p className="Bio">{user?.bio}</p> */}

          <div className="status">
          <button 
          className={`block ${friendBlocked ? "disabled" : ""}`}
          onClick={handleBlock}
          disabled={friendBlocked}
          >
            {friendBlocked ? "Friend blocked" : "Block this nigga"}
          </button>
          <button
            className={`invite ${friendRequestSent ? "disabled" : ""}`}
            onClick={handleFriendRequest}
            disabled={friendRequestSent}
          >
            {friendRequestSent ? "Friend Request Sent" : "Send a friend request"}
          </button>
          </div>
      </div>
      <div className="History">
        <header className="_History">HISTORY</header>
        <div className="playerVsPlayer">
          <img className="PLeft" src={user.image} alt="msg" style={{ width: "50px" }}/> 
          <span className="Score">VS</span>
          <img className="PRight" src={PlaceHolder} alt="msg" style={{ width: "50px" }}/> 
        </div>
        <div className="playerVsPlayer">
          <img className="PLeft" src={user.image} alt="msg" style={{ width: "50px" }}/> 
          <span className="Score">VS</span>
          <img className="PRight" src={PlaceHolder} alt="msg" style={{ width: "50px" }}/> 
        </div>
        </div>
      <div className="LeaderBoard">
        <header className="_LeaderBoard">LeaderBoard</header>
        <ul className="leader">
          <li className="userlist"> <img src={user.image} alt="msg" style={{ width: "50px", borderRadius: "50px" }} /> {user.name} </li>
          <li className="userlist">ONE</li>
          <li className="userlist">ONE</li>
        </ul>
        
      </div>

    </div>
  );
};

export default Profile;
