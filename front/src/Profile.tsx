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

  const handleFriendRequest = () => {
    const baseURL = "http://localhost:3003/friend";

    axios
      .get(`${baseURL}/invite/${user.login}` , {withCredentials:true})
      .then((response) => {
        console.log(response.data);
        // Handle success, update UI, show a success message, etc.
        setFriendRequestSent(true); // Set state to indicate that the request has been sent
      })
      .catch((error) => {
        console.error("Error sending friend request:", error.message);
        // Handle errors, show an error message to the user, etc.
      });
  };

  return (
    <div className="Profile">
      <div className="overview" style={{ backgroundSize: 'cover', backgroundImage: `url(${user?.image || userImage})` }}>
          <img src={user?.image} alt="UserImg" className="UserImg" style={{ width: "100px" }} />
          <p className="Name">{user?.name}</p>
          <button
            className={`invite ${friendRequestSent ? "disabled" : ""}`}
            onClick={handleFriendRequest}
            disabled={friendRequestSent}
          >
            {friendRequestSent ? "Friend Request Sent" : "Send a friend request"}
          </button>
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
        
      </div>

    </div>
  );
};

export default Profile;
