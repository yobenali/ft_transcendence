import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import "./Profile.css";
import History from './History';
import Statistics from './Statistics';
import { io } from "socket.io-client";
const socket = io("http://10.14.57.132:3003/notifs", {transports: ['websocket']})

const Profile = ({ user }) => {
  const [curruser, setCurrUser] = useState<null | User>(null);
  const [incomingUser, setIncomingUser] = useState<null | User>(null);
  const [friendRequestSent, setFriendRequestSent] = useState(() => {
    return localStorage.getItem("friendRequestSent") === "true" ? true : false;
  });
  const [friendBlocked, setFriendBlocked] = useState(() => {
    return localStorage.getItem("friendBlocked") === "true" ? true : false;
  });
  const [isFriend, setIsFriend] = useState(false); // New state to track if the incoming user is a friend
  const location = useLocation();

  useEffect(() => {
    setIncomingUser(location.state?.user);
  }, [location.state?.user]);

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (curruser && incomingUser) {
      checkFriendshipStatus();
    }
  }, [curruser, incomingUser]);

  useEffect(() => {
    localStorage.setItem("friendRequestSent", friendRequestSent);
  }, [friendRequestSent]);

  useEffect(() => {
    localStorage.setItem("friendBlocked", friendBlocked);
  }, [friendBlocked]);

  const fetchUser = async () => {
    try {
      const response = await axios.get("http://10.14.57.132:3003/user/me", { withCredentials: true });
      setCurrUser(response.data);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  }

  const notifyFriendInvite=()=>{
    console.log('sending' ,curruser)
    console.log('receinving' ,incomingUser)
    socket.emit('SetNotif', {
      'type': 'Friend',
      'receive': incomingUser.id
    })
  }

  const checkFriendshipStatus = async () => {
    try {
      const response = await axios.get("http://10.14.57.132:3003/friend", { withCredentials: true });
      const friends = response.data;
      const isFriend = friends.some(friend => friend.id === incomingUser.id);
      setIsFriend(isFriend);
      if (isFriend) {
        // If the incoming user is a friend, set friendRequestSent to false
        setFriendRequestSent(false);
      }
    } catch (error) {
      console.error("Error checking friendship status:", error);
    }
  }

  const handleFriendRequest = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
    const baseURL = "http://10.14.57.132:3003/friend";
    axios.post(`${baseURL}/invite`, { invited: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        setFriendRequestSent(true);
        console.log("Friend request sent:", response.data);
      })
      .catch((error) => {
        console.error("Error sending friend request:", error.message);
      });
  };

  const handleBlock = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }

    const baseURL = "http://10.14.57.132:3003/user";
    axios.post(`${baseURL}/block`, { blocked: incomingUser.login }, { withCredentials: true })
    .then((response) => {
      setFriendBlocked(true);
    })
    .catch((error) => {
      console.error("Error blocking user:", error.message);
    });
  };

  const handleRemove = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
  
    const baseURL = "http://10.14.57.132:3003/friend/remove";
    axios.post(baseURL, { removed: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        console.log("Friend removed successfully");
        setIsFriend(false);
        setFriendRequestSent(false);
      })
      .catch((error) => {
        console.error("Error removing friend:", error.message);
      });
  };

  const buttonText = isFriend ? "Remove User" : (friendRequestSent ? "Friend Request Sent" : "Send a friend request");

  return (
    <div className="Profile">
      {incomingUser && (
        <div
          className="overview"
          style={{
            backgroundSize: "cover",
            filter: "blur(50%)",
            backgroundImage: `url(${incomingUser.image})`,
          }}
        >
          <img
            src={incomingUser.image}
            alt="UserImg"
            className="UserImg"
            style={{ width: "100px" }}
          />
          <p className="Name">{incomingUser?.id}</p>
          {incomingUser && incomingUser.id !== curruser?.id && (
            <div className="status">
              <button
                className={`block ${friendBlocked ? "disabled" : ""}`}
                onClick={handleBlock}
                disabled={friendBlocked}
              >block
                {friendBlocked ? "Friend blocked" : "Block this person"}
              </button>
              <button
                className={`invite ${friendRequestSent ? "disabled" : ""}`}
                onClick={isFriend ? handleRemove : {
                  handleFriendRequest,
                  notifyFriendInvite
                }}
                disabled={friendRequestSent}
              >
                {buttonText}
              </button>
            </div>
          )}
        </div>
      )}
      <History user={incomingUser || curruser} />
      <Statistics user={incomingUser || curruser} />
    </div>
  );
};

export default Profile;

